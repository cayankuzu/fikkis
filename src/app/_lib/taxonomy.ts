import type { Project } from "../projects";

/**
 * Sitenin tek sınıflandırması.
 *
 * Kural: her projenin TEK bir yeri vardır (bir alan › bir grup). Seçilmiş işler
 * ayrı bir kategori değildir; aynı iş kendi grubunda da durur.
 * Bir alanın içindeki gruplar tek bir ölçüte göre ayrılır: oyun ve uygulamalarda
 * "nerede açılıyor?" (PC, mobil, web), bilim ve tasarımda "ne tür bir iş?".
 */

export type Text = { tr: string; en: string };

export type AreaId = "games" | "apps" | "science" | "design";

export type GroupId =
  | "games-pc"
  | "games-mobile"
  | "games-web"
  | "apps-mobile"
  | "apps-desktop"
  | "apps-web"
  | "science-simulation"
  | "science-research"
  | "design-zine"
  | "design-promo";

export type Group = {
  id: GroupId;
  /** Adresteki son parça: /#oyunlar/pc */
  slug: string;
  /** Alan adının yanında okunan kısa ad. */
  label: Text;
  /** Tek başına okunan tam ad. */
  title: Text;
  note: Text;
  /** En güçlüden en hafife. */
  projects: string[];
};

export type Area = {
  id: AreaId;
  slug: string;
  label: Text;
  groups: Group[];
};

export const areas: Area[] = [
  {
    id: "games",
    slug: "oyunlar",
    label: { tr: "Oyunlar", en: "Games" },
    groups: [
      {
        id: "games-pc",
        slug: "pc",
        label: { tr: "PC", en: "PC" },
        title: { tr: "PC oyunları", en: "PC games" },
        note: {
          tr: "Windows için, itch.io'dan indirilen oyunlar.",
          en: "Windows games you download from itch.io.",
        },
        projects: [
          "raddy",
          "mort",
          "futbox",
          "floor-13",
          "whats-in-the-box",
          "stresst",
          "speak-to-me",
          "wheatever",
          "parking",
          "trophe-as-cat",
          "merbut",
        ],
      },
      {
        id: "games-mobile",
        slug: "mobil",
        label: { tr: "Mobil", en: "Mobile" },
        title: { tr: "Mobil oyunlar", en: "Mobile games" },
        note: {
          tr: "Kurulum yok: telefonda da bilgisayarda da tarayıcıdan açılır.",
          en: "Nothing to install: they open in the browser, on your phone or your computer.",
        },
        projects: [
          "stack-drift",
          "strolly",
          "dream-of-the-photo",
          "asmaca",
          "son-40-saniye",
          "battleship",
          "card-race",
          "old-maid",
          "tictactoe",
          "monster-wrangler",
          "feed-the-dragon",
          "burger-dog",
          "snake",
          "catch-the-clown",
        ],
      },
      {
        id: "games-web",
        slug: "web",
        label: { tr: "Web", en: "Web" },
        title: { tr: "Web oyunları", en: "Web games" },
        note: {
          tr: "Tarayıcıda açılır, en iyisi bilgisayarda.",
          en: "They open in the browser and are at their best on a computer.",
        },
        projects: ["beatter", "battle-ground", "bibish"],
      },
    ],
  },
  {
    id: "apps",
    slug: "uygulamalar",
    label: { tr: "Uygulamalar", en: "Apps" },
    groups: [
      {
        id: "apps-mobile",
        slug: "mobil",
        label: { tr: "Mobil", en: "Mobile" },
        title: { tr: "Mobil uygulamalar", en: "Mobile apps" },
        note: {
          tr: "iOS ve Android uygulamaları ile bir Figma prototipi.",
          en: "iOS and Android apps, plus one Figma prototype.",
        },
        projects: ["universe", "sorita", "zlip", "makro-kopru", "wmatch", "etkinlink"],
      },
      {
        id: "apps-desktop",
        slug: "masaustu",
        label: { tr: "Masaüstü", en: "Desktop" },
        title: { tr: "Masaüstü uygulamaları", en: "Desktop apps" },
        note: {
          tr: "Bilgisayarına kurduğun, masaüstünde yaşayan uygulamalar.",
          en: "Apps you install on your computer that live on your desktop.",
        },
        projects: ["pichsel", "pixcast", "audioroom"],
      },
      {
        id: "apps-web",
        slug: "web",
        label: { tr: "Web", en: "Web" },
        title: { tr: "Web siteleri ve araçlar", en: "Websites and tools" },
        note: {
          tr: "Tarayıcıda açılan siteler, araçlar ve deneyler.",
          en: "Sites, tools and experiments that open in the browser.",
        },
        projects: [
          "mizan",
          "how-to-spend-128b",
          "asi-hatay",
          "ay-sonu",
          "trai",
          "desain",
          "mrap",
          "cayan-kuzu-cv",
          "remember",
        ],
      },
    ],
  },
  {
    id: "science",
    slug: "bilim",
    label: { tr: "Bilim", en: "Science" },
    groups: [
      {
        id: "science-simulation",
        slug: "simulasyon",
        label: { tr: "Simülasyon", en: "Simulation" },
        title: { tr: "Simülasyonlar", en: "Simulations" },
        note: {
          tr: "Tarayıcıda açılan fizik laboratuvarları.",
          en: "Physics labs that open in the browser.",
        },
        projects: ["event-horizon", "life-of-a-photon", "simulab", "pulse-plus"],
      },
      {
        id: "science-research",
        slug: "arastirma",
        label: { tr: "Araştırma ve deney", en: "Research and experiments" },
        title: { tr: "Araştırma ve deneyler", en: "Research and experiments" },
        note: {
          tr: "Araştırma önerisi, sunumlar, veri analizi ve Arduino maketi.",
          en: "A research proposal, talks, data analysis and an Arduino model.",
        },
        projects: [
          "dyson-ring",
          "damped-oscillator",
          "quantum-entanglement",
          "general-relativity",
          "jump-analysis",
          "kepce-operatoru",
        ],
      },
    ],
  },
  {
    id: "design",
    slug: "tasarim",
    label: { tr: "Tasarım", en: "Design" },
    groups: [
      {
        id: "design-zine",
        slug: "fanzin",
        label: { tr: "Fanzin ve sticker", en: "Zine and stickers" },
        title: { tr: "Fanzin ve sticker", en: "Zine and stickers" },
        note: {
          tr: "AtKafası'nın iki sayısı ve sticker serisi.",
          en: "Two issues of AtKafası and its sticker set.",
        },
        projects: ["atkafasi", "atkafasi-stickers"],
      },
      {
        id: "design-promo",
        slug: "tanitim",
        label: { tr: "Sunum ve tanıtım", en: "Decks and promos" },
        title: { tr: "Sunum ve tanıtım", en: "Decks and promos" },
        note: {
          tr: "Yatırımcı sunumu, broşür, poster ve tanıtım videosu.",
          en: "An investor deck, a flyer, a poster and a promo video.",
        },
        projects: [
          "universe-poster",
          "sorita-promo",
          "audio-room-poster",
          "uniforumhub-flyer",
        ],
      },
    ],
  },
];

/** Sayfanın başındaki altı iş. Ölçüt: bitmiş, hemen denenebilen ve birbirinden farklı işler. */
export const featuredIds: string[] = [
  "raddy",
  "universe",
  "life-of-a-photon",
  "beatter",
  "pichsel",
  "atkafasi",
];

/* ------------------------------------------------------------------ yerler */

export type Place = { area: Area; group: Group };

const placeById = new Map<string, Place>(
  areas.flatMap((area) =>
    area.groups.flatMap((group) =>
      group.projects.map((id): [string, Place] => [id, { area, group }]),
    ),
  ),
);

const placeByGroup = new Map<GroupId, Place>(
  areas.flatMap((area) =>
    area.groups.map((group): [GroupId, Place] => [group.id, { area, group }]),
  ),
);

/** Listelere henüz eklenmemiş yeni bir proje de sitede kaybolmaz: verisinden yeri bulunur. */
function guessGroup(project: Project): GroupId {
  const installs = /windows|macos/i.test(project.platform);
  switch (project.category) {
    case "game":
      if (installs) return "games-pc";
      return project.desktopOnly ? "games-web" : "games-mobile";
    case "mobile":
      return "apps-mobile";
    case "web":
      return installs ? "apps-desktop" : "apps-web";
    case "science":
      return project.href?.startsWith("http") ? "science-simulation" : "science-research";
    case "design":
      return "design-promo";
  }
}

export function getPlace(project: Project): Place {
  return placeById.get(project.id) ?? placeByGroup.get(guessGroup(project))!;
}

export function getGroupProjects(group: Group, projects: Project[]): Project[] {
  const rank = (project: Project) => {
    const index = group.projects.indexOf(project.id);
    return index === -1 ? group.projects.length : index;
  };
  return projects
    .filter((project) => getPlace(project).group.id === group.id)
    .sort((a, b) => rank(a) - rank(b));
}

export function getAreaProjects(area: Area, projects: Project[]): Project[] {
  return area.groups.flatMap((group) => getGroupProjects(group, projects));
}

/** Bütün projeler, sitedeki gezinme sırasıyla. */
export function getOrderedProjects(projects: Project[]): Project[] {
  return areas.flatMap((area) => getAreaProjects(area, projects));
}

export function getFeaturedProjects(projects: Project[]): Project[] {
  return featuredIds.flatMap((id) => projects.find((project) => project.id === id) ?? []);
}

export function findPlaceByPath(
  areaSlug: string | undefined,
  groupSlug?: string,
): { area: Area; group: Group | null } | null {
  const area = areas.find((item) => item.slug === areaSlug);
  if (!area) return null;
  if (!groupSlug) return { area, group: null };
  const group = area.groups.find((item) => item.slug === groupSlug);
  return group ? { area, group } : null;
}
