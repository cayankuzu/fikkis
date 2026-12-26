"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../_lib/browser";
import { useI18n, type Locale } from "../_lib/i18n";
import type { Project } from "../projects";
import { IconChevronLeft, IconChevronRight } from "./icons";

type MediaItem =
  | { kind: "image"; src: string; caption: string }
  | {
      kind: "video";
      src: string;
      caption: string;
      poster: string;
      withSound: boolean;
    };

function videoCaption(project: Project, locale: Locale) {
  if (project.category === "game") return locale === "en" ? "Gameplay video" : "Oynanış videosu";
  if (project.category === "science") return locale === "en" ? "Demo video" : "Çalışma videosu";
  return locale === "en" ? "Experience video" : "Deneyim videosu";
}

function buildItems(project: Project, locale: Locale): MediaItem[] {
  const items: MediaItem[] = [];
  const poster = project.images[0]?.src ?? "";

  if (project.fullVideo) {
    items.push({
      kind: "video",
      src: project.fullVideo,
      caption: locale === "en" ? "Full video · with sound" : "Tam video · sesli",
      poster,
      withSound: true,
    });
  } else if (project.video) {
    items.push({
      kind: "video",
      src: project.video,
      caption: videoCaption(project, locale),
      poster,
      withSound: false,
    });
  }

  for (const image of project.images) {
    items.push({ kind: "image", ...image });
  }

  return items;
}

export function MediaViewer({ project }: { project: Project }) {
  const { locale } = useI18n();
  const reducedMotion = usePrefersReducedMotion();
  const items = buildItems(project, locale);
  const [index, setIndex] = useState(0);
  const item = items[index] ?? items[0];
  const hasMany = items.length > 1;

  const go = (step: number) => {
    setIndex((current) => (current + step + items.length) % items.length);
  };

  useEffect(() => {
    if (items.length < 2) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.metaKey) return;
      if (event.target instanceof HTMLVideoElement) return;
      if (document.querySelector("dialog[open]")) return;

      if (event.key === "ArrowRight") {
        setIndex((current) => (current + 1) % items.length);
      } else if (event.key === "ArrowLeft") {
        setIndex((current) => (current - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [items.length]);

  if (!item) return null;

  return (
    <figure className="viewer">
      <div className="viewerStage">
        {item.kind === "video" ? (
          <video
            key={item.src}
            className="viewerMedia"
            src={item.src}
            poster={item.poster}
            controls
            playsInline
            preload="metadata"
            muted={!item.withSound}
            loop={!item.withSound}
            autoPlay={!item.withSound && !reducedMotion}
          />
        ) : (
          <Image
            key={item.src}
            className="viewerMedia"
            src={item.src}
            alt={`${project.title}: ${item.caption}`}
            fill
            sizes="(max-width: 860px) 100vw, 55vw"
            loading="eager"
          />
        )}

        {hasMany ? (
          <>
            <button
              type="button"
              className="viewerArrow viewerArrow-prev"
              aria-label={locale === "en" ? "Previous slide" : "Önceki görsel"}
              onClick={() => go(-1)}
            >
              <IconChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="viewerArrow viewerArrow-next"
              aria-label={locale === "en" ? "Next slide" : "Sonraki görsel"}
              onClick={() => go(1)}
            >
              <IconChevronRight size={20} />
            </button>
          </>
        ) : null}
      </div>

      <figcaption className="viewerCaption">
        <span>{item.caption}</span>
        {hasMany ? (
          <span className="viewerCount" aria-hidden="true">
            {index + 1} / {items.length}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
