"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { copyText, useIsLimitedDevice } from "../_lib/browser";
import { useI18n } from "../_lib/i18n";
import { headerHeight } from "../_lib/page-state";
import { getProjectActions } from "../_lib/project-meta";
import type { ProjectAction } from "../_lib/project-meta";
import type { Project } from "../projects";
import {
  IconApple,
  IconArrowUpRight,
  IconBag,
  IconCheck,
  IconClose,
  IconDoc,
  IconDownload,
  IconFigma,
  IconGlobe,
  IconGooglePlay,
  IconLink,
  IconMonitor,
  IconPlus,
  IconVideo,
} from "./icons";
import { MediaViewer } from "./MediaViewer";
import { SourceLink } from "./SourceLink";
import { ComingSoonStore, isStoreAction } from "./StoreSoon";

const actionIcons: Record<ProjectAction["icon"], ReactNode> = {
  arrow: <IconArrowUpRight size={16} />,
  apple: <IconApple size={16} />,
  play: <IconGooglePlay size={16} />,
  figma: <IconFigma size={16} />,
  globe: <IconGlobe size={16} />,
  doc: <IconDoc size={16} />,
  download: <IconDownload size={16} />,
  video: <IconVideo size={16} />,
  bag: <IconBag size={16} />,
};

/** Ziyaretçi sayfadan ayrılmaz: bağlantılar yeni sekmede açılır, dosyalar iner. */
function ActionLink({ action }: { action: ProjectAction }) {
  return (
    <a
      className={`button button-${action.variant}`}
      href={action.href}
      {...(action.download
        ? { download: action.download }
        : { target: "_blank", rel: "noreferrer" })}
    >
      {actionIcons[action.icon]}
      {action.label}
    </a>
  );
}

function useCopyFeedback() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async (text: string) => {
    if (await copyText(text)) setCopied(true);
  };

  return { copied, copy };
}

/** Açılan ayrıntının tamamını, sığmıyorsa başını görünür yapar. */
async function reveal(detail: HTMLElement) {
  // Kategori satırı da açılıyorsa önce onun yerine oturması beklenir.
  const fold = detail.closest(".fold");
  await Promise.allSettled((fold?.getAnimations() ?? []).map((animation) => animation.finished));
  if (!detail.isConnected) return;

  const rowHead = detail.closest(".row")?.querySelector(".rowHead");
  const gap = 16;
  const ceiling = headerHeight() + (rowHead?.getBoundingClientRect().height ?? 0) + gap;
  const top = detail.getBoundingClientRect().top;
  const bottom = top + (detail.firstElementChild?.scrollHeight ?? 0) + gap;

  if (top < ceiling) window.scrollBy({ top: top - ceiling });
  else if (bottom > window.innerHeight) {
    window.scrollBy({ top: Math.min(top - ceiling, bottom - window.innerHeight) });
  }
}

type ProjectDetailProps = {
  project: Project;
  open: boolean;
  onClose: () => void;
  onClosed: () => void;
};

/** Bir işin ayrıntısı: ne olduğu, nereden açıldığı, görselleri ve künyesi. */
export function ProjectDetail({ project, open, onClose, onClosed }: ProjectDetailProps) {
  const { locale, t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const isLimitedDevice = useIsLimitedDevice();
  const { copied, copy } = useCopyFeedback();

  useEffect(() => {
    if (ref.current) void reveal(ref.current);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.querySelector("dialog[open]")) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const actions = getProjectActions(project, locale);
  const storeActions = actions.filter(isStoreAction);
  const otherActions = actions.filter((action) => !isStoreAction(action));
  const primaryHref = actions.find((action) => action.variant === "primary")?.href;
  const isGated = Boolean(project.desktopOnly && isLimitedDevice && primaryHref);
  const titleId = `detail-${project.id}`;

  return (
    <section
      ref={ref}
      className="fold detail"
      data-open={open || undefined}
      inert={!open}
      aria-labelledby={titleId}
      onTransitionEnd={(event) => {
        if (!open && event.target === event.currentTarget) onClosed();
      }}
    >
      <div>
        <div className="detailBox">
          <button
            type="button"
            className="iconButton detailClose"
            onClick={onClose}
            aria-label={t.sheet.close}
            title={t.sheet.close}
          >
            <IconClose size={20} />
          </button>

          <MediaViewer project={project} />

          <div className="detailText">
            <h4 id={titleId}>{project.title}</h4>
            <p>{project.hook}</p>

            {isGated && primaryHref ? (
              <div className="gate">
                <strong>
                  <IconMonitor size={18} />
                  {t.sheet.gateTitle}
                </strong>
                <p>{t.sheet.gateText}</p>
                <div className="actions">
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={() => copy(primaryHref)}
                  >
                    {copied ? <IconCheck size={16} /> : <IconLink size={16} />}
                    <span aria-live="polite">{copied ? t.sheet.copied : t.sheet.copyLink}</span>
                  </button>
                  {/* Satın alma telefondan da yapılabilir; oyun sonra bilgisayara indirilir. */}
                  {actions
                    .filter((action) => action.purchase && action.variant === "secondary")
                    .map((action) => (
                      <ActionLink key={action.href} action={action} />
                    ))}
                  <a
                    className="button button-secondary"
                    href={primaryHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.sheet.openAnyway}
                  </a>
                  <SourceLink href={project.sourceUrl} />
                </div>
              </div>
            ) : (
              <div className="actions">
                {storeActions.map((action) => (
                  <ActionLink key={action.href + action.label} action={action} />
                ))}
                {project.upcomingStores?.map((store) => (
                  <ComingSoonStore key={store} store={store} />
                ))}
                {otherActions.map((action) => (
                  <ActionLink key={action.href + action.label} action={action} />
                ))}
                <SourceLink href={project.sourceUrl} />
              </div>
            )}

            {project.downloadStatus && !project.storeLinks?.length ? (
              <p className="muted">{project.downloadStatus}</p>
            ) : null}

            <dl>
              {[
                [t.sheet.statusLabel, project.status],
                [t.sheet.platformLabel, project.platform],
                [t.sheet.roleLabel, project.role],
                [t.sheet.toolsLabel, project.tools.join(", ")],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <details className="more">
            <summary>
              {t.sheet.aboutHeading}
              <IconPlus size={18} />
            </summary>
            <div>
              <p>{project.description}</p>
              <ul className="dashes" aria-label={t.sheet.highlightsHeading}>
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
