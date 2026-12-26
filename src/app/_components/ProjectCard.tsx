"use client";

import type { MouseEvent } from "react";
import { useI18n } from "../_lib/i18n";
import { projectHash } from "../_lib/page-state";
import { getKind } from "../_lib/project-kinds";
import type { Project } from "../projects";
import { ProjectMedia } from "./ProjectMedia";

type ProjectCardProps = {
  id: string;
  project: Project;
  open: boolean;
  onOpen: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
};

/** Bir iş: görseli, adı ve ne olduğu. Gerisi kartın altında açılır. */
export function ProjectCard({ id, project, open, onOpen }: ProjectCardProps) {
  const { locale } = useI18n();

  return (
    <article id={id} className="card" data-open={open || undefined}>
      <a
        href={projectHash(project.id)}
        aria-expanded={open}
        onClick={(event) => {
          // Yeni sekmede açma isteği tarayıcıya bırakılır.
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          onOpen(event, project.id);
        }}
      >
        <span className="cardMedia">
          <ProjectMedia project={project} sizes="(max-width: 860px) 46vw, 30vw" />
        </span>
        <h4>{project.title}</h4>
        <p>{getKind(project, locale)}</p>
      </a>
    </article>
  );
}
