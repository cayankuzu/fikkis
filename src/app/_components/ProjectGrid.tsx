"use client";

import { Fragment, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { closeProject, showProject, usePageState, type OpenProject } from "../_lib/page-state";
import type { Project } from "../projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetail } from "./ProjectDetail";

const cardId = (where: OpenProject["where"], id: string) => `${where}-${id}`;

/** İş kartları. Basılan kartın ayrıntısı, kartın bulunduğu satırın hemen altında açılır. */
export function ProjectGrid({
  projects,
  where,
}: {
  projects: Project[];
  where: OpenProject["where"];
}) {
  const { project: active } = usePageState();
  const openId =
    active?.where === where && projects.some((project) => project.id === active.id)
      ? active.id
      : null;

  // Kapanırken ayrıntı küçülene kadar yerinde kalır; başka bir iş açıldıysa hemen kalkar.
  const [shown, setShown] = useState(openId);
  if (openId !== shown && (openId || active)) setShown(openId);

  const gridRef = useRef<HTMLDivElement>(null);
  const clicked = useRef<{ card: HTMLElement; top: number } | null>(null);

  // Yukarıdaki bir ayrıntı kalkınca basılan kart ekranda yerinden oynamasın.
  useLayoutEffect(() => {
    if (!clicked.current) return;
    const { card, top } = clicked.current;
    clicked.current = null;
    const shift = card.getBoundingClientRect().top - top;
    if (shift) window.scrollBy({ top: shift, behavior: "instant" });
  }, [shown]);

  // Ayrıntı kapanınca ziyaretçi, bastığı kartın yanına döner.
  useEffect(() => {
    if (openId || !shown || gridRef.current?.closest("[inert]")) return;
    document.getElementById(cardId(where, shown))?.scrollIntoView({ block: "nearest" });
  }, [openId, shown, where]);

  const handleOpen = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (id === openId) {
      closeProject();
      return;
    }
    clicked.current = {
      card: event.currentTarget,
      top: event.currentTarget.getBoundingClientRect().top,
    };
    showProject(id, where);
  };

  const handleClose = () => {
    if (openId) {
      document
        .getElementById(cardId(where, openId))
        ?.querySelector("a")
        ?.focus({ preventScroll: true });
    }
    closeProject();
  };

  return (
    <div className="grid" ref={gridRef}>
      {projects.map((project) => (
        <Fragment key={project.id}>
          <ProjectCard
            id={cardId(where, project.id)}
            project={project}
            open={project.id === openId}
            onOpen={handleOpen}
          />
          {project.id === shown ? (
            <ProjectDetail
              project={project}
              open={project.id === openId}
              onClose={handleClose}
              onClosed={() => setShown(null)}
            />
          ) : null}
        </Fragment>
      ))}
    </div>
  );
}
