"use client";

import { useI18n } from "../_lib/i18n";
import { selectGroup, toggleSection, usePageState } from "../_lib/page-state";
import { getLocalizedProjects } from "../_lib/projects-en";
import {
  areas,
  getAreaProjects,
  getFeaturedProjects,
  getGroupProjects,
  type Area,
} from "../_lib/taxonomy";
import { projects as allProjects, type Project } from "../projects";
import { BlackHole } from "./BlackHole";
import { CvCard } from "./CvCard";
import { Fold } from "./Fold";
import { IconPlus } from "./icons";
import { ProjectGrid } from "./ProjectGrid";

/** Bir kategori: adı, alt kategorileri ve olduğu yerde açılan işleri. */
function AreaRow({ area, projects }: { area: Area; projects: Project[] }) {
  const { locale, t } = useI18n();
  const page = usePageState();
  const open = page.open.includes(area.id);
  const group = area.groups.find((item) => item.id === page.groups[area.id]) ?? area.groups[0];
  const bodyId = `isler-${area.slug}`;

  return (
    <li id={area.slug} className="row" data-section={area.id} data-open={open || undefined}>
      <div className="rowHead">
        <h3>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={bodyId}
            onClick={() => toggleSection(area.id)}
          >
            {area.label[locale]}
            <span className="count">{getAreaProjects(area, projects).length}</span>
          </button>
        </h3>
        <div className="rowGroups" role="group" aria-label={t.works.groups(area.label[locale])}>
          {area.groups.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={open && item === group}
              onClick={() => selectGroup(area.id, item.id)}
            >
              {item.label[locale]}
              <span className="count">{getGroupProjects(item, projects).length}</span>
            </button>
          ))}
        </div>
        <IconPlus size={24} />
      </div>
      <Fold id={bodyId} open={open}>
        <div className="rowBody">
          <p className="muted">{group.note[locale]}</p>
          <ProjectGrid
            key={group.id}
            projects={getGroupProjects(group, projects)}
            where={area.id}
          />
        </div>
      </Fold>
    </li>
  );
}

/** Sitenin tamamı: açılış, CV, seçilmiş işler ve kategoriler. */
export function HomePage() {
  const { locale, t } = useI18n();
  const projects = getLocalizedProjects(allProjects, locale);

  return (
    <>
      <section id="top" className="hero" aria-labelledby="hero-title">
        <BlackHole />
        <div className="container heroText">
          <h1 id="hero-title" lang="tr">
            <span>{t.home.motto[0]}</span>{" "}
            <span>
              {t.home.motto[1]}
              <i className="dot" aria-hidden="true" />
            </span>
          </h1>
          <p>{t.home.lead}</p>
        </div>
      </section>

      <CvCard />

      <section id="projeler" className="container section" aria-labelledby="works-title">
        <h2 id="works-title" className="sectionTitle">
          {t.home.works}
        </h2>
        <ProjectGrid projects={getFeaturedProjects(projects)} where="featured" />
      </section>

      <section className="container section" aria-labelledby="categories-title">
        <h2 id="categories-title" className="sectionTitle">
          {t.home.categories}
        </h2>
        <ul className="rows">
          {areas.map((area) => (
            <AreaRow key={area.id} area={area} projects={projects} />
          ))}
        </ul>
      </section>
    </>
  );
}
