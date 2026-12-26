"use client";

import Image from "next/image";
import { getPlace } from "../_lib/taxonomy";
import type { Project } from "../projects";

type ProjectMediaProps = {
  project: Project;
  sizes: string;
};

/** Bir projenin kapağı: tam kadraj, ortalanmış ya da yan yana telefon ekranları. */
export function ProjectMedia({ project, sizes }: ProjectMediaProps) {
  const { area, group } = getPlace(project);
  const layout = project.cardLayout ?? (project.category === "mobile" ? "stack" : "cover");

  if (layout === "stack") {
    const pages = group.id === "design-zine";
    const shots = project.images.slice(0, pages ? 2 : 3);
    return (
      <div className={`media media-stack${pages ? " media-pages" : ""}`}>
        {shots.map((image) => (
          <span className="mediaShot" key={image.src}>
            <Image src={image.src} alt="" fill sizes="200px" />
          </span>
        ))}
      </div>
    );
  }

  // Arayüz ekranlarında başlık üsttedir; oyun karelerinde konu ortadadır.
  const focus = project.coverPosition ?? (area.id === "games" ? "center" : "center top");

  return (
    <div className={`media media-${layout}`}>
      <Image
        src={project.images[0].src}
        alt=""
        fill
        sizes={sizes}
       
        style={{ objectPosition: layout === "contain" ? "center" : focus }}
      />
    </div>
  );
}
