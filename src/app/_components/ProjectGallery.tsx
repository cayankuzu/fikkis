"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent } from "react";
import { flushSync } from "react-dom";
import { replaceHash, useLocationHash } from "../_lib/browser";
import { useI18n } from "../_lib/i18n";
import {
  arrangeProjects,
  categoryLabels,
  categoryOrder,
  categoryTaxonomy,
  getCategorySubcategories,
  getProjectSubcategory,
  getQuickLink,
  getStatus,
  getSubcategoryDef,
  getSubcategoryLabel,
  groupProjectsByCategory,
  groupProjectsBySubcategory,
  isFeaturedProject,
  sortByPriority,
  type ProjectSubcategory,
} from "../_lib/project-meta";
import { getLocalizedProjects } from "../_lib/projects-en";
import { scoreProjects } from "../_lib/search";
import type { Project, ProjectCategory } from "../projects";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconClose,
  IconGithub,
  IconGridView,
  IconListView,
  IconSearch,
  IconSpark,
} from "./icons";
import { ProjectCard } from "./ProjectCard";
import { ProjectSheet } from "./ProjectSheet";

export type FilterValue = "all" | ProjectCategory;
type ViewMode = "grid" | "list";

const HASH_PREFIX = "#proje-";
const DOMAIN_PREVIEW_LIMIT = 6;

function isTypingTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

type ProjectGalleryProps = {
  projects: Project[];
  externalFilter?: { value: FilterValue; nonce: number } | null;
};

export function ProjectGallery({ projects: rawProjects, externalFilter }: ProjectGalleryProps) {
  const { locale, t } = useI18n();
  const projects = getLocalizedProjects(rawProjects, locale);

  const [filter, setFilter] = useState<FilterValue>("all");
  const [subcategory, setSubcategory] = useState<ProjectSubcategory | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  // "Tümü" görünümünde her alan bloğunun kendi satır içi alt-kategori seçimi ve genişletme durumu
  const [domainSubFilter, setDomainSubFilter] = useState<
    Partial<Record<ProjectCategory, ProjectSubcategory | null>>
  >({});
  const [expandedDomains, setExpandedDomains] = useState<
    Partial<Record<ProjectCategory, boolean>>
  >({});

  const sectionRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const openedInApp = useRef(false);
  const pendingScroll = useRef<string | null>(null);
  const [prevExternalNonce, setPrevExternalNonce] = useState(0);

  // Hero istatistik kartlarından gelen kategori filtresi tetiklemesini yakala
  if (externalFilter && externalFilter.nonce !== prevExternalNonce) {
    setPrevExternalNonce(externalFilter.nonce);
    if (filter !== externalFilter.value) setFilter(externalFilter.value);
    if (subcategory !== null) setSubcategory(null);
  }

  const hash = useLocationHash();
  const activeId = hash.startsWith(HASH_PREFIX)
    ? decodeURIComponent(hash.slice(HASH_PREFIX.length))
    : null;
  const activeProject = projects.find((project) => project.id === activeId) ?? null;

  const filters: { value: FilterValue; label: string }[] = [
    { value: "all", label: t.projectsSection.allFilter },
    ...categoryOrder.map((value) => ({
      value,
      label: t.projectsSection.categories[value] ?? categoryLabels[value],
    })),
  ];

  const { featured, archive } = arrangeProjects(projects);
  const ordered = [...featured, ...archive];

  const searchText = query.trim();
  const isSearching = searchText.length > 0;
  const scores = isSearching ? scoreProjects(projects, searchText) : null;
  const pool = scores
    ? ordered
        .filter((project) => scores.has(project.id))
        .sort((a, b) => (scores.get(b.id) ?? 0) - (scores.get(a.id) ?? 0))
    : ordered;

  const counts = pool.reduce<Record<FilterValue, number>>(
    (result, project) => {
      result.all += 1;
      result[project.category] += 1;
      return result;
    },
    { all: 0, science: 0, game: 0, mobile: 0, web: 0, design: 0 },
  );

  // Aktif kategorinin alt kategori listesi ve dinamik sayıları
  const activeCategoryDefs = filter !== "all" ? getCategorySubcategories(filter) : [];
  const categoryPool =
    filter === "all" ? pool : sortByPriority(pool.filter((p) => p.category === filter));

  const subCounts = categoryPool.reduce<Record<string, number>>((result, project) => {
    const sub = getProjectSubcategory(project);
    result[sub] = (result[sub] ?? 0) + 1;
    return result;
  }, {});

  const visibleProjects = (() => {
    if (filter === "all") return pool;
    if (subcategory) {
      return categoryPool.filter((p) => getProjectSubcategory(p) === subcategory);
    }
    return categoryPool;
  })();

  const showHomeLayout = filter === "all" && !isSearching;
  const showSubcategoryGroups = filter !== "all" && !subcategory && !isSearching;

  const subcategoryGroups =
    filter !== "all" && !subcategory && !isSearching
      ? groupProjectsBySubcategory(filter, categoryPool)
      : [];

  // ÖNE ÇIKANLAR DAHİL tüm 50 projenin alanlara göre eksiksiz gruplanması
  const allCategoryGroups = showHomeLayout ? groupProjectsByCategory(projects) : [];

  const spotlightProject = featured[0] ?? null;
  const featuredRest = featured.slice(1);

  const navigationList =
    activeProject && visibleProjects.includes(activeProject)
      ? visibleProjects
      : ordered;

  const liveText = t.projectsSection.search.announcement(searchText, visibleProjects.length);
  const [announcement, setAnnouncement] = useState(liveText);

  useEffect(() => {
    const timer = window.setTimeout(() => setAnnouncement(liveText), 400);
    return () => window.clearTimeout(timer);
  }, [liveText]);

  useEffect(() => {
    if (activeProject || !pendingScroll.current) return;

    const target = pendingScroll.current;
    pendingScroll.current = null;
    window.requestAnimationFrame(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    });
  }, [activeProject]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTypingTarget(event.target) || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      setSearchOpen(true);
      window.requestAnimationFrame(() => inputRef.current?.focus());
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollToGalleryTop = (behavior: ScrollBehavior) => {
    const section = sectionRef.current;
    if (section && section.getBoundingClientRect().top < 0) {
      section.scrollIntoView({ behavior });
    }
  };

  const handleOpen = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    openedInApp.current = true;
  };

  const handleClose = (scrollTarget?: string) => {
    pendingScroll.current = scrollTarget ?? null;

    if (openedInApp.current) {
      openedInApp.current = false;
      window.history.back();
    } else {
      replaceHash("");
    }
  };

  const handleFilter = (value: FilterValue) => {
    setFilter(value);
    setSubcategory(null);
    scrollToGalleryTop("smooth");
  };

  const handleSelectPath = (cat: ProjectCategory, sub: ProjectSubcategory | null = null) => {
    setFilter(cat);
    setSubcategory(sub);
    scrollToGalleryTop("smooth");
  };

  const handleSubcategory = (sub: ProjectSubcategory | null) => {
    setSubcategory(sub);
    scrollToGalleryTop("smooth");
  };

  const handleQuery = (value: string) => {
    setQuery(value);
    scrollToGalleryTop("instant");
  };

  const closeSearch = () => {
    const toggle = toggleRef.current;
    if (toggle && toggle.offsetParent !== null) {
      setSearchOpen(false);
      toggle.focus();
    } else {
      inputRef.current?.focus();
    }
  };

  const clearSearch = (keepOpen: boolean) => {
    setQuery("");
    if (keepOpen) inputRef.current?.focus();
    else closeSearch();
  };

  const handleSearchKey = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    clearSearch(isSearching);
  };

  const toggleSearch = () => {
    if (searchOpen && !isSearching) {
      setQuery("");
      setSearchOpen(false);
      return;
    }
    flushSync(() => setSearchOpen(true));
    inputRef.current?.focus();
  };

  const showAllCategories = () => {
    setFilter("all");
    setSubcategory(null);
    inputRef.current?.focus();
  };

  const scrollToDomain = (catId: ProjectCategory) => {
    document.getElementById(`domain-${catId}`)?.scrollIntoView({ behavior: "smooth" });
  };

  const searchActive = searchOpen || isSearching;
  const otherCategoryMatches = filter !== "all" && isSearching ? counts.all : 0;

  const activeCategoryDef = filter !== "all" ? categoryTaxonomy[filter] : null;
  const activeSubDef = subcategory ? getSubcategoryDef(subcategory) : null;

  const renderListRows = (items: Project[], showFeaturedTag = false) => (
    <div className="projectList">
      {items.map((project) => {
        const status = getStatus(project, locale);
        const quick = getQuickLink(project, locale);
        const featuredItem = showFeaturedTag && isFeaturedProject(project);
        return (
          <article key={project.id} className={`listRow tone-${project.tone}`}>
            <a
              className="listRowMain"
              href={`#proje-${project.id}`}
              aria-haspopup="dialog"
              onClick={handleOpen}
            >
              <span className="listRowThumb">
                <Image src={project.images[0].src} alt="" fill sizes="88px" />
              </span>
              <span className="listRowInfo">
                <span className="listRowHead">
                  <strong>{project.title}</strong>
                  {featuredItem ? (
                    <span className="listFeaturedTag">
                      <IconSpark size={10} />
                      {t.projectsSection.groups.featuredBadge}
                    </span>
                  ) : null}
                  <span className="listRowCat">
                    {t.projectsSection.categories[project.category] ?? categoryLabels[project.category]}
                    {" › "}
                    {getSubcategoryLabel(project, locale, true)}
                  </span>
                  <span className={`status status-${status.tone}`}>{status.label}</span>
                </span>
                <span className="listRowHook">{project.hook}</span>
              </span>
              <ul className="listRowTools" aria-hidden="true">
                {project.tools.slice(0, 3).map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </a>
            <div className="listRowActions">
              {quick ? (
                <a
                  className="listActionBtn listActionBtn-primary"
                  href={quick.href}
                  target="_blank"
                  rel="noreferrer"
                  title={quick.label}
                >
                  <span>{t.projectsSection.palette.quickOpen}</span>
                  <IconArrowUpRight size={14} />
                </a>
              ) : null}
              {project.sourceUrl && !project.downloads?.length ? (
                <a
                  className="listActionBtn"
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} GitHub`}
                  title="GitHub"
                >
                  <IconGithub size={14} />
                </a>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );

  const renderGridOrList = (
    items: Project[],
    titleAs: "h3" | "h4" = "h4",
    showFeaturedBadge = false,
  ) =>
    viewMode === "list" ? (
      renderListRows(items, showFeaturedBadge)
    ) : (
      <div className="grid">
        {items.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpen={handleOpen}
            titleAs={titleAs}
            showFeaturedBadge={showFeaturedBadge}
          />
        ))}
      </div>
    );

  const renderSpotlight = (project: Project) => {
    const status = getStatus(project, locale);
    const quick = getQuickLink(project, locale);

    return (
      <article className={`spotlightCard tone-${project.tone}`}>
        <a
          className="spotlightMedia"
          href={`#proje-${project.id}`}
          aria-haspopup="dialog"
          onClick={handleOpen}
        >
          <Image
            src={project.images[0].src}
            alt={project.title}
            fill
            priority
            sizes="(max-width: 960px) 100vw, 56vw"
            style={{ objectPosition: project.coverPosition ?? "center" }}
          />
          <span className="spotlightBadge">
            <IconSpark size={12} />
            {t.projectsSection.groups.spotlightBadge}
          </span>
        </a>

        <div className="spotlightBody">
          <p className="spotlightMeta">
            <span className="cardTaxonomy">
              <span>
                {t.projectsSection.categories[project.category] ?? categoryLabels[project.category]}
              </span>
              <span className="cardTaxonomySep" aria-hidden="true">›</span>
              <span className="cardTaxonomySub">{getSubcategoryLabel(project, locale)}</span>
            </span>
            <span className={`status status-${status.tone}`}>{status.label}</span>
          </p>

          <h4 className="spotlightTitle">
            <a
              href={`#proje-${project.id}`}
              aria-haspopup="dialog"
              onClick={handleOpen}
            >
              {project.title}
            </a>
          </h4>

          <p className="spotlightHook">{project.hook}</p>

          <ul className="spotlightTools" aria-label={t.sheet.toolsLabel}>
            {project.tools.slice(0, 4).map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>

          <div className="spotlightActions">
            {quick ? (
              <a
                className="button button-primary"
                href={quick.href}
                target="_blank"
                rel="noreferrer"
              >
                {quick.label}
                <IconArrowUpRight size={15} />
              </a>
            ) : null}
            <a
              className="button button-secondary"
              href={`#proje-${project.id}`}
              aria-haspopup="dialog"
              onClick={handleOpen}
            >
              {t.projectsSection.groups.inspectDetails}
              <IconArrowRight size={15} />
            </a>
          </div>
        </div>
      </article>
    );
  };

  return (
    <>
      <div className="gallery" ref={sectionRef}>
        {/* 1. SEVİYE: ANA KATEGORİ FİLTRE ÇUBUĞU (STICKY) */}
        <div className="filterBar">
          <div
            className="filters"
            role="group"
            aria-label="Projeleri alana göre filtrele"
          >
            {filters.map((item) => (
              <button
                key={item.value}
                type="button"
                className="filter"
                aria-pressed={filter === item.value}
                onClick={() => handleFilter(item.value)}
              >
                {item.label}
                <span className="filterCount">{counts[item.value]}</span>
              </button>
            ))}
            <button
              ref={toggleRef}
              type="button"
              className={`filter searchToggle${searchActive ? " is-active" : ""}`}
              aria-expanded={searchActive}
              aria-controls="project-search"
              onClick={toggleSearch}
            >
              <IconSearch size={15} />
              {t.projectsSection.search.btn}
            </button>
          </div>

          <div className="filterBarRight">
            <div
              className={`search${searchActive ? " is-open" : ""}`}
              role="search"
            >
              <label className="srOnly" htmlFor="project-search">
                {t.projectsSection.search.label}
              </label>
              <IconSearch size={17} className="searchIcon" />
              <input
                ref={inputRef}
                id="project-search"
                className="searchInput"
                type="search"
                value={query}
                onChange={(event) => handleQuery(event.target.value)}
                onKeyDown={handleSearchKey}
                placeholder={t.projectsSection.search.placeholder}
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="search"
                aria-controls="project-results"
              />
              {isSearching ? (
                <button
                  type="button"
                  className="searchClear"
                  onClick={() => clearSearch(true)}
                  aria-label={t.projectsSection.search.clear}
                >
                  <IconClose size={14} />
                </button>
              ) : (
                <kbd className="searchKey" aria-hidden="true">
                  /
                </kbd>
              )}
            </div>

            <div
              className="viewSwitch"
              role="group"
              aria-label={t.projectsSection.viewMode.ariaLabel}
            >
              <button
                type="button"
                className="viewSwitchBtn"
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
                title={t.projectsSection.viewMode.grid}
              >
                <IconGridView size={15} />
                <span>{t.projectsSection.viewMode.grid}</span>
              </button>
              <button
                type="button"
                className="viewSwitchBtn"
                aria-pressed={viewMode === "list"}
                onClick={() => setViewMode("list")}
                title={t.projectsSection.viewMode.list}
              >
                <IconListView size={15} />
                <span>{t.projectsSection.viewMode.list}</span>
              </button>
            </div>
          </div>

          <p className="srOnly" aria-live="polite">
            {announcement}
          </p>
        </div>

        {/* 2. SEVİYE: BAĞLAMA DUYARLI ALT KATEGORİ ÇUBUĞU (Ana kategori seçilince açılır) */}
        {filter !== "all" && activeCategoryDef ? (
          <div className="subNavPanel">
            <div
              className="subNavBar"
              role="group"
              aria-label={t.projectsSection.groups.subFilterAria}
            >
              <span className="subNavBreadcrumb">
                <button
                  type="button"
                  className="subNavRootBtn"
                  onClick={() => handleFilter("all")}
                >
                  {t.projectsSection.allFilter}
                </button>
                <span className="subNavChevron" aria-hidden="true">›</span>
                <strong>{activeCategoryDef.label[locale]}</strong>
                <span className="subNavChevron" aria-hidden="true">›</span>
              </span>

              <div className="subNavPills">
                <button
                  type="button"
                  className="subPill"
                  aria-pressed={subcategory === null}
                  onClick={() => handleSubcategory(null)}
                >
                  <span>{t.projectsSection.groups.allSubcategories}</span>
                  <span className="filterCount">{categoryPool.length}</span>
                </button>
                {activeCategoryDefs.map((sub) => {
                  const subCount = subCounts[sub.id] ?? 0;
                  if (isSearching && subCount === 0) return null;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      className="subPill"
                      aria-pressed={subcategory === sub.id}
                      onClick={() => handleSubcategory(sub.id)}
                    >
                      <span>{sub.label[locale]}</span>
                      <span className="filterCount">{subCount}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="subNavContext">
              <p>
                {activeSubDef
                  ? activeSubDef.description[locale]
                  : activeCategoryDef.description[locale]}
              </p>
              {activeSubDef ? (
                <button
                  type="button"
                  className="textButton"
                  onClick={() => handleSubcategory(null)}
                >
                  {t.projectsSection.groups.backToCategory(activeCategoryDef.label[locale])} ({categoryPool.length})
                </button>
              ) : (
                <button
                  type="button"
                  className="textButton"
                  onClick={() => handleFilter("all")}
                >
                  {t.projectsSection.groups.backToAll} ({counts.all})
                </button>
              )}
            </div>
          </div>
        ) : null}

        <div id="project-results">
          {isSearching ? (
            <p className="searchSummary">
              <span>
                {t.projectsSection.search.summary(
                  searchText,
                  visibleProjects.length,
                  filter !== "all"
                    ? activeSubDef
                      ? `${activeCategoryDef?.label[locale]} › ${activeSubDef.label[locale]}`
                      : activeCategoryDef?.label[locale]
                    : undefined,
                )}
              </span>
              <button type="button" className="textButton" onClick={() => clearSearch(false)}>
                {t.projectsSection.search.clear}
              </button>
            </p>
          ) : null}

          {showHomeLayout ? (
            <>
              {/* BÖLÜM 1: ÖNE ÇIKAN 10 AMİRAL GEMİSİ (1 SPOTLIGHT + 3×3 VİTRİN) */}
              <section className="galleryGroup" aria-labelledby="group-featured">
                <div className="galleryGroupHeader">
                  <div>
                    <h3 className="galleryGroupTitle" id="group-featured">
                      <span className="subGroupIndex">01</span>
                      {t.projectsSection.groups.featured}
                      <span className="filterCount">{featured.length}</span>
                    </h3>
                    <p className="galleryGroupSub">{t.projectsSection.groups.featuredSub}</p>
                  </div>
                </div>

                {viewMode === "grid" && spotlightProject ? (
                  <>
                    {renderSpotlight(spotlightProject)}
                    {renderGridOrList(featuredRest, "h4", false)}
                  </>
                ) : (
                  renderGridOrList(featured, "h4", false)
                )}
              </section>

              {/* BÖLÜM 2: ALANLARA GÖRE TÜM ÇALIŞMALAR (ÖNE ÇIKANLAR DAHİL — EKSİKSİZ 50 PROJE) */}
              <section className="galleryGroup" aria-labelledby="group-domains">
                <div className="galleryGroupHeader">
                  <div>
                    <h3 className="galleryGroupTitle" id="group-domains">
                      <span className="subGroupIndex">02</span>
                      {t.projectsSection.groups.archive}
                      <span className="filterCount">{projects.length}</span>
                    </h3>
                    <p className="galleryGroupSub">{t.projectsSection.groups.archiveSub}</p>
                  </div>
                </div>

                {/* Hızlı Alan Atlama Şeridi */}
                <nav className="domainJumpBar" aria-label={t.projectsSection.groups.directory}>
                  {allCategoryGroups.map(({ def, items }, idx) => (
                    <button
                      key={def.id}
                      type="button"
                      className="domainJumpBtn"
                      onClick={() => scrollToDomain(def.id)}
                    >
                      <span className="domainJumpIndex">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{def.label[locale]}</span>
                      <span className="filterCount">{items.length}</span>
                    </button>
                  ))}
                </nav>

                <div className="archiveDomainList">
                  {allCategoryGroups.map(({ def, items }, idx) => {
                    const activeSub = domainSubFilter[def.id] ?? null;
                    const isExpanded = Boolean(expandedDomains[def.id]);

                    const filteredItems = activeSub
                      ? items.filter((p) => getProjectSubcategory(p) === activeSub)
                      : items;

                    const activeDomainSubDef = activeSub ? getSubcategoryDef(activeSub) : null;

                    const shouldCap =
                      viewMode === "grid" &&
                      !activeSub &&
                      !isExpanded &&
                      filteredItems.length > DOMAIN_PREVIEW_LIMIT + 1;

                    const shownItems = shouldCap
                      ? filteredItems.slice(0, DOMAIN_PREVIEW_LIMIT)
                      : filteredItems;
                    const remaining = filteredItems.length - shownItems.length;

                    const localSubCounts = items.reduce<Record<string, number>>((acc, item) => {
                      const sub = getProjectSubcategory(item);
                      acc[sub] = (acc[sub] ?? 0) + 1;
                      return acc;
                    }, {});

                    return (
                      <section
                        key={def.id}
                        id={`domain-${def.id}`}
                        className="domainSectionBlock"
                        aria-labelledby={`domain-title-${def.id}`}
                      >
                        <div className="domainSectionHead">
                          <div className="domainSectionTop">
                            <div className="domainSectionIntro">
                              <h4 className="domainSectionTitle" id={`domain-title-${def.id}`}>
                                <span className="subGroupIndex">
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                                <span>{def.label[locale]}</span>
                                <span className="domainCountPill">{items.length}</span>
                              </h4>
                              <p className="domainSectionDesc">
                                {activeDomainSubDef
                                  ? activeDomainSubDef.description[locale]
                                  : def.description[locale]}
                              </p>
                            </div>

                            <button
                              type="button"
                              className="archiveDomainMoreBtn"
                              onClick={() => handleSelectPath(def.id, activeSub)}
                            >
                              <span>
                                {t.projectsSection.groups.viewAllInCategory(
                                  def.label[locale],
                                  items.length,
                                )}
                              </span>
                              <IconArrowRight size={14} />
                            </button>
                          </div>

                          {/* Satır İçi (Inline) Alt-Kategori Sekmeleri */}
                          <div
                            className="domainInlineTabs"
                            role="group"
                            aria-label={`${def.label[locale]} — ${t.projectsSection.groups.subFilterAria}`}
                          >
                            <button
                              type="button"
                              className="subPill"
                              aria-pressed={activeSub === null}
                              onClick={() =>
                                setDomainSubFilter((prev) => ({ ...prev, [def.id]: null }))
                              }
                            >
                              <span>{t.projectsSection.groups.allSubcategories}</span>
                              <span className="filterCount">{items.length}</span>
                            </button>
                            {def.subcategories.map((sub) => {
                              const subCount = localSubCounts[sub.id] ?? 0;
                              if (subCount === 0) return null;
                              return (
                                <button
                                  key={sub.id}
                                  type="button"
                                  className="subPill"
                                  aria-pressed={activeSub === sub.id}
                                  onClick={() =>
                                    setDomainSubFilter((prev) => ({
                                      ...prev,
                                      [def.id]: prev[def.id] === sub.id ? null : sub.id,
                                    }))
                                  }
                                >
                                  <span>{sub.label[locale]}</span>
                                  <span className="filterCount">{subCount}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {renderGridOrList(shownItems, "h4", true)}

                        {remaining > 0 || (isExpanded && !activeSub && filteredItems.length > DOMAIN_PREVIEW_LIMIT + 1) ? (
                          <div className="archiveExpandRow">
                            {remaining > 0 ? (
                              <>
                                <button
                                  type="button"
                                  className="archiveExpandBtn"
                                  onClick={() =>
                                    setExpandedDomains((prev) => ({ ...prev, [def.id]: true }))
                                  }
                                >
                                  <span>
                                    {t.projectsSection.groups.moreInCategory(
                                      remaining,
                                      def.label[locale],
                                    )}
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  className="archiveExpandGhostBtn"
                                  onClick={() => handleSelectPath(def.id, null)}
                                >
                                  <span>
                                    {t.projectsSection.groups.viewAllInCategory(
                                      def.label[locale],
                                      items.length,
                                    )}
                                  </span>
                                  <IconArrowRight size={14} />
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                className="archiveExpandGhostBtn"
                                onClick={() =>
                                  setExpandedDomains((prev) => ({ ...prev, [def.id]: false }))
                                }
                              >
                                {t.projectsSection.groups.showLess}
                              </button>
                            )}
                          </div>
                        ) : null}
                      </section>
                    );
                  })}
                </div>
              </section>
            </>
          ) : showSubcategoryGroups && subcategoryGroups.length > 0 ? (
            /* ANA KATEGORİ SEÇİLİ + ALT KATEGORİ TÜMÜ: ALT KATEGORİLERE BÖLÜNMÜŞ NET GÖRÜNÜM */
            <div className="subGroupList">
              {subcategoryGroups.map(({ def, items }, idx) => (
                <section
                  key={def.id}
                  className="subGroupBlock"
                  aria-labelledby={`subgroup-${def.id}`}
                >
                  <div className="subGroupHead">
                    <div>
                      <h3 className="subGroupTitle" id={`subgroup-${def.id}`}>
                        <span className="subGroupIndex">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <button
                          type="button"
                          className="subGroupTitleBtn"
                          onClick={() => handleSubcategory(def.id)}
                        >
                          {def.label[locale]}
                        </button>
                        <span className="filterCount">{items.length}</span>
                      </h3>
                      <p className="subGroupDesc">{def.description[locale]}</p>
                    </div>
                  </div>
                  {renderGridOrList(items, "h4", true)}
                </section>
              ))}
            </div>
          ) : visibleProjects.length ? (
            renderGridOrList(visibleProjects, "h3", true)
          ) : (
            <div className="searchEmpty">
              <strong>{t.projectsSection.search.emptyTitle}</strong>
              <p>
                {otherCategoryMatches
                  ? t.projectsSection.search.emptyOther(searchText, otherCategoryMatches)
                  : t.projectsSection.search.emptyNone(searchText)}
              </p>
              <div className="actions">
                {otherCategoryMatches ? (
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={showAllCategories}
                  >
                    {t.projectsSection.search.showAllBtn}
                  </button>
                ) : null}
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => clearSearch(true)}
                >
                  {t.projectsSection.search.clear}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <ProjectSheet
        project={activeProject}
        list={navigationList}
        onClose={handleClose}
        onNavigate={(project) => replaceHash(`${HASH_PREFIX}${project.id}`)}
      />
    </>
  );
}
