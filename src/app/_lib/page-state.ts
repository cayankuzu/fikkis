"use client";

import { useSyncExternalStore } from "react";
import { projects } from "../projects";
import {
  areas,
  featuredIds,
  findPlaceByPath,
  getPlace,
  type AreaId,
  type GroupId,
} from "./taxonomy";

/*
 * Site tek sayfadır: her şey olduğu yerde açılıp kapanır. Neyin açık olduğu burada durur;
 * üst çubuk, arama ve adres çubuğu da aynı yeri kullanır.
 *
 * Paylaşılabilir adresler: /#oyunlar, /#oyunlar/pc, /#proje-raddy
 */

/** Açık iş ve açıldığı yer; seçilmiş bir iş kendi kategorisinden de açılabilir. */
export type OpenProject = { id: string; where: "featured" | AreaId };

type PageState = {
  open: readonly AreaId[];
  groups: Record<AreaId, GroupId>;
  project: OpenProject | null;
};

const initialState: PageState = {
  open: [],
  groups: Object.fromEntries(
    areas.map((area) => [area.id, area.groups[0].id]),
  ) as Record<AreaId, GroupId>,
  project: null,
};

let state = initialState;
let listening = false;
const listeners = new Set<() => void>();

function update(patch: Partial<PageState>) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

const withOpen = (id: AreaId) => (state.open.includes(id) ? state.open : [...state.open, id]);

/* ------------------------------------------------------------------- adres */

const PROJECT_HASH = "#proje-";

/** Eski sitedeki bağlantılar da çalışmaya devam eder. */
const oldHashes: Record<string, string> = {
  "#hakkinda": "#cv",
  "#fanzin": "#tasarim/fanzin",
};

export function projectHash(id: string) {
  return `${PROJECT_HASH}${id}`;
}

// İş sayfadayken açıldıysa kapatmak "geri" demektir; dışarıdan gelen bir bağlantıyla
// açıldıysa geri gitmek ziyaretçiyi siteden çıkarırdı.
let openedHere = false;

/** Son işlenen adres; geri tuşu aynı değişikliği iki olayla bildirir. */
let lastHash: string | null = null;

function setHash(method: "pushState" | "replaceState", hash: string) {
  const { pathname, search } = window.location;
  window.history[method](null, "", `${pathname}${search}${hash}`);
  lastHash = hash;
}

function syncWithHash() {
  const from = lastHash;
  const raw = window.location.hash;
  if (raw === from) return;
  lastHash = raw;

  const hash = oldHashes[raw] ?? raw;
  if (hash.startsWith(PROJECT_HASH)) {
    showProject(decodeURIComponent(hash.slice(PROJECT_HASH.length)));
    return;
  }

  if (state.project) {
    openedHere = false;
    update({ project: null });
  }
  // Açık bir işten geri dönüldüyse ziyaretçi zaten doğru yerdedir; sayfa kaydırılmaz.
  if (from?.startsWith(PROJECT_HASH)) return;

  if (hash === "#cv") {
    document.getElementById("cv")?.scrollIntoView({ block: "start" });
    return;
  }
  const [areaSlug, groupSlug] = hash.slice(1).split("/");
  const place = findPlaceByPath(areaSlug, groupSlug);
  if (place) showSection(place.area.id, place.group?.id);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!listening) {
    listening = true;
    window.addEventListener("hashchange", syncWithHash);
    window.addEventListener("popstate", syncWithHash);
    // Bir işi kapatmak geçmişte geri gider; tarayıcı bu sırada sayfayı eski yerine
    // kaydırmasın. Sayfadan çıkarken eski hâline döner ki yenileyince yer korunsun.
    window.history.scrollRestoration = "manual";
    window.addEventListener("pagehide", () => {
      window.history.scrollRestoration = "auto";
    });
    syncWithHash();
  }
  return () => {
    listeners.delete(listener);
  };
}

export function usePageState() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => initialState,
  );
}

/* --------------------------------------------------------------- bölümler */

function findSection(id: AreaId) {
  return document.querySelector(`[data-section="${id}"]`);
}

export function headerHeight() {
  return document.querySelector(".siteHeader")?.getBoundingClientRect().height ?? 0;
}

/** Uzun bir listenin ortasındayken bölümün başına döner. */
function returnToStart(id: AreaId) {
  const section = findSection(id);
  if (section && section.getBoundingClientRect().top < headerHeight() - 1) {
    section.scrollIntoView({ block: "start", behavior: "instant" });
  }
}

export function toggleSection(id: AreaId) {
  if (state.open.includes(id)) {
    if (state.project?.where === id) closeProject();
    returnToStart(id);
    update({ open: state.open.filter((item) => item !== id) });
    return;
  }

  // Ekranın altında kalan bir satır açılınca içeriği görünsün diye yukarı alınır.
  const top = findSection(id)?.getBoundingClientRect().top ?? 0;
  update({ open: withOpen(id) });
  if (top > window.innerHeight * 0.4) {
    requestAnimationFrame(() => findSection(id)?.scrollIntoView({ block: "start" }));
  }
}

/** Bölümü (kapalıysa) açar ve oraya gider. */
export function showSection(id: AreaId, group?: GroupId) {
  update({
    open: withOpen(id),
    groups: group ? { ...state.groups, [id]: group } : state.groups,
  });
  requestAnimationFrame(() => findSection(id)?.scrollIntoView({ block: "start" }));
}

export function selectGroup(area: AreaId, group: GroupId) {
  if (state.project?.where === area && state.groups[area] !== group) closeProject();
  const wasOpen = state.open.includes(area);
  if (wasOpen) returnToStart(area);
  update({ groups: { ...state.groups, [area]: group } });
  if (!wasOpen) toggleSection(area);
}

/* ------------------------------------------------------------------- işler */

/** Yer verilmezse iş, seçilmişler arasındaysa orada, değilse kendi kategorisinde açılır. */
export function showProject(id: string, where?: OpenProject["where"]) {
  const project = projects.find((item) => item.id === id);
  if (!project) return;

  const { area, group } = getPlace(project);
  const target = where ?? (featuredIds.includes(id) ? "featured" : area.id);

  if (window.location.hash !== projectHash(id)) {
    // Bir işten diğerine geçmek geçmişi doldurmaz; geri tuşu her zaman açık işi kapatır.
    setHash(state.project && openedHere ? "replaceState" : "pushState", projectHash(id));
    openedHere = true;
  }
  update({
    project: { id, where: target },
    ...(target === "featured"
      ? {}
      : { open: withOpen(area.id), groups: { ...state.groups, [area.id]: group.id } }),
  });
}

export function closeProject() {
  if (!state.project) return;
  if (openedHere) {
    openedHere = false;
    window.history.back();
  } else {
    setHash("replaceState", "");
  }
  update({ project: null });
}
