"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { useI18n } from "../_lib/i18n";
import { showProject, showSection } from "../_lib/page-state";
import { getKind } from "../_lib/project-kinds";
import { getLocalizedProjects } from "../_lib/projects-en";
import { findPlaces, scoreProjects, type PlaceResult } from "../_lib/search";
import {
  areas,
  getFeaturedProjects,
  getOrderedProjects,
  getPlace,
} from "../_lib/taxonomy";
import { projects as rawProjects, type Project } from "../projects";
import { IconArrowRight, IconClose, IconSearch } from "./icons";

const MAX_RESULTS = 20;

type Row =
  | { kind: "place"; key: string; place: PlaceResult }
  | { kind: "project"; key: string; project: Project };

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { locale, t } = useI18n();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  const projects = useMemo(() => getLocalizedProjects(rawProjects, locale), [locale]);
  const trimmed = query.trim();

  const { places, found } = useMemo(() => {
    if (!trimmed) {
      return {
        places: areas.map((area): PlaceResult => ({ area, group: null })),
        found: getFeaturedProjects(projects),
      };
    }
    const scores = scoreProjects(projects, trimmed);
    return {
      places: findPlaces(trimmed),
      found: getOrderedProjects(projects)
        .filter((project) => scores.has(project.id))
        .sort((a, b) => (scores.get(b.id) ?? 0) - (scores.get(a.id) ?? 0)),
    };
  }, [projects, trimmed]);

  const rows: Row[] = [
    ...places.map((place): Row => ({ kind: "place", key: place.group?.id ?? place.area.id, place })),
    ...found
      .slice(0, MAX_RESULTS)
      .map((project): Row => ({ kind: "project", key: project.id, project })),
  ];
  const current = rows.length ? Math.min(selected, rows.length - 1) : -1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
      inputRef.current?.select();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [current]);

  const choose = (row: Row) => {
    onClose();
    setQuery("");
    setSelected(0);
    // Arama penceresi kapandıktan sonra sayfadaki yer açılır.
    window.requestAnimationFrame(() => {
      if (row.kind === "project") showProject(row.project.id);
      else showSection(row.place.area.id, row.place.group?.id);
    });
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!rows.length) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      setSelected((current + step + rows.length) % rows.length);
    } else if (event.key === "Enter" && rows[current]) {
      event.preventDefault();
      choose(rows[current]);
    }
  };

  const optionId = (index: number) => `${listId}-${index}`;

  const renderRow = (row: Row, index: number) => {
    const area = row.kind === "place" ? row.place.area : getPlace(row.project).area;
    return (
      <button
        key={row.key}
        id={optionId(index)}
        type="button"
        role="option"
        tabIndex={-1}
        aria-selected={index === current}
        className="searchRow"
        onMouseMove={() => setSelected(index)}
        onClick={() => choose(row)}
      >
        {row.kind === "place" ? (
          <>
            <span className="searchPlace">
              {row.place.group ? row.place.group.title[locale] : area.label[locale]}
            </span>
            <IconArrowRight size={16} />
          </>
        ) : (
          <>
            <span className="searchThumb">
              <Image src={row.project.images[0].src} alt="" fill sizes="64px" />
            </span>
            <span className="searchText">
              <strong>{row.project.title}</strong>
              <span>{getKind(row.project, locale)}</span>
            </span>
            <span className="searchArea">{getPlace(row.project).group.title[locale]}</span>
          </>
        )}
      </button>
    );
  };

  return (
    <dialog
      ref={dialogRef}
      className="searchDialog"
      aria-label={t.search.label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="searchPanel">
        <div className="searchHead">
          <IconSearch size={19} />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={current >= 0 ? optionId(current) : undefined}
            aria-label={t.search.label}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelected(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder={t.search.placeholder}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="go"
          />
          <button type="button" className="iconButton" onClick={onClose} aria-label={t.sheet.close}>
            <IconClose size={17} />
          </button>
        </div>

        <div className="searchBody" id={listId} role="listbox" aria-label={t.search.label} ref={listRef}>
          {places.length ? (
            <div role="group" aria-label={t.search.places}>
              <p className="searchLabel" aria-hidden="true">
                {t.search.places}
              </p>
              {rows.slice(0, places.length).map((row, index) => renderRow(row, index))}
            </div>
          ) : null}
          {found.length ? (
            <div role="group" aria-label={trimmed ? t.search.results(found.length) : t.search.featured}>
              <p className="searchLabel" aria-hidden="true">
                {trimmed ? t.search.results(found.length) : t.search.featured}
              </p>
              {rows
                .slice(places.length)
                .map((row, index) => renderRow(row, places.length + index))}
            </div>
          ) : null}
          {rows.length === 0 ? <p className="searchEmpty">{t.search.empty(trimmed)}</p> : null}
        </div>

        <p className="searchHints" aria-hidden="true">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> {t.search.hintNav}
          </span>
          <span>
            <kbd>↵</kbd> {t.search.hintOpen}
          </span>
          <span>
            <kbd>Esc</kbd> {t.search.hintClose}
          </span>
        </p>
      </div>
    </dialog>
  );
}
