import { documents } from "../documents";
import type { Project } from "../projects";

export type ProjectAction = {
  label: string;
  href: string;
  variant: "primary" | "secondary";
  icon:
    | "arrow"
    | "apple"
    | "play"
    | "figma"
    | "globe"
    | "doc"
    | "download"
    | "video"
    | "bag";
  external: boolean;
  download?: string;
  /** Satın alma bağlantısı; masaüstü uyarısında da gösterilir. */
  purchase?: boolean;
};

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

function defaultCtaLabel(project: Project, locale: "tr" | "en" = "tr") {
  if (project.href?.startsWith("/dokuman/"))
    return locale === "en" ? "Read document" : "Dokümanı oku";
  if (project.href?.includes("canva."))
    return locale === "en" ? "Explore on Canva" : "Canva'da incele";

  switch (project.category) {
    case "game":
      return project.purchase
        ? locale === "en"
          ? "Play in browser"
          : "Web'de oyna"
        : locale === "en"
          ? "Play game"
          : "Oyunu oyna";
    case "mobile":
      return locale === "en" ? "Open Figma prototype" : "Figma prototipini aç";
    default:
      return locale === "en" ? "Open site" : "Siteyi aç";
  }
}

function purchaseLabel(
  purchase: NonNullable<Project["purchase"]>,
  locale: "tr" | "en" = "tr",
) {
  return purchase.label ?? (locale === "en" ? "Purchase" : "Satın al");
}

const downloadNames = {
  windows: { tr: "Windows için indir (.exe)", en: "Download for Windows (.exe)" },
  mac: { tr: "macOS için indir (.dmg)", en: "Download for macOS (.dmg)" },
  linux: { tr: "Linux için indir (.AppImage)", en: "Download for Linux (.AppImage)" },
} as const;

function downloadLabel(
  os: NonNullable<Project["downloads"]>[number]["os"],
  locale: "tr" | "en" = "tr",
) {
  return downloadNames[os][locale];
}

/** İş ayrıntısındaki buton dizisini proje verisinden üretir. */
export function getProjectActions(
  project: Project,
  locale: "tr" | "en" = "tr",
): ProjectAction[] {
  const actions = getLinkActions(project, locale);
  const purchase = project.purchase;
  if (!purchase) return actions;

  const label = purchaseLabel(purchase, locale);
  // Ana bağlantı zaten satış sayfasıysa aynı yere giden iki düğme yerine tek düğme gösterilir.
  const samePage = actions.findIndex((action) => action.href === purchase.href);
  if (samePage !== -1) actions.splice(samePage, 1);

  const primaryIndex = actions.findIndex((action) => action.variant === "primary");
  actions.splice(primaryIndex + 1, 0, {
    label: purchase.store ? `${label} · ${purchase.store}` : label,
    href: purchase.href,
    variant: primaryIndex === -1 ? "primary" : "secondary",
    icon: "bag",
    external: isExternal(purchase.href),
    purchase: true,
  });

  return actions;
}

function getLinkActions(
  project: Project,
  locale: "tr" | "en" = "tr",
): ProjectAction[] {
  const actions: ProjectAction[] = [];

  if (project.category === "mobile") {
    project.storeLinks?.forEach((store, index) => {
      actions.push({
        label: store.label,
        href: store.href,
        variant: index === 0 ? "primary" : "secondary",
        icon: /apple|app store/i.test(store.label) ? "apple" : "play",
        external: true,
      });
    });

    if (project.apkUrl) {
      actions.push({
        label: locale === "en" ? "Download APK" : "APK indir",
        href: project.apkUrl,
        variant: project.storeLinks?.length ? "secondary" : "primary",
        icon: "download",
        external: true,
      });
    }

    if (project.href) {
      actions.push({
        label: project.storeLinks?.length
          ? locale === "en"
            ? "Figma prototype"
            : "Figma prototipi"
          : defaultCtaLabel(project, locale),
        href: project.href,
        variant: project.storeLinks?.length ? "secondary" : "primary",
        icon: "figma",
        external: true,
      });
    }

    if (project.websiteUrl) {
      actions.push({
        label: locale === "en" ? "Landing page" : "Tanıtım sitesi",
        href: project.websiteUrl,
        variant: "secondary",
        icon: "globe",
        external: true,
      });
    }

    return actions;
  }

  if (project.href) {
    const isDocument = project.href.startsWith("/dokuman/");
    actions.push({
      label: project.ctaLabel ?? defaultCtaLabel(project, locale),
      href: project.href,
      variant: "primary",
      icon: isDocument ? "doc" : "arrow",
      external: isExternal(project.href),
    });

    if (isDocument) {
      const document = documents.find(
        (item) => `/dokuman/${item.slug}` === project.href,
      );

      if (document) {
        const ext =
          document.kind === "pdf"
            ? "PDF"
            : document.file.split(".").pop()?.toUpperCase() ?? "DOC";
        actions.push({
          label: locale === "en" ? `Download (${ext})` : `İndir (${ext})`,
          href: document.file,
          variant: "secondary",
          icon: "download",
          external: false,
          download: document.downloadName,
        });
      }
    }
  }

  project.downloads?.forEach((item) => {
    actions.push({
      label: downloadLabel(item.os, locale),
      href: item.href,
      variant: "secondary",
      icon: "download",
      external: true,
      // aynı sekmede dosyayı başlatır; sayfadan ayrılmaz
      download: item.href.split("/").pop(),
    });
  });

  if (project.secondaryHref) {
    actions.push({
      label:
        project.secondaryLabel ?? (locale === "en" ? "Explore" : "İncele"),
      href: project.secondaryHref,
      variant: "secondary",
      icon: "arrow",
      external: isExternal(project.secondaryHref),
    });
  }

  if (project.fullVideo) {
    actions.push({
      label:
        locale === "en"
          ? "Open video in new tab"
          : "Videoyu yeni sekmede aç",
      href: project.fullVideo,
      variant: actions.length ? "secondary" : "primary",
      icon: "video",
      external: true,
    });
  }

  return actions;
}
