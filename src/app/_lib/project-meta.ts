import { documents } from "../documents";
import type { Project, ProjectCategory } from "../projects";

export type ProjectSubcategory =
  | "science-labs"
  | "science-research"
  | "science-hardware"
  | "game-pc"
  | "game-3d-ai"
  | "game-story"
  | "game-board"
  | "game-arcade"
  | "mobile-store"
  | "mobile-android"
  | "mobile-prototype"
  | "web-tools"
  | "web-apps"
  | "web-worlds"
  | "design-publishing"
  | "design-visuals";

export type SubcategoryDef = {
  id: ProjectSubcategory;
  category: ProjectCategory;
  label: { tr: string; en: string };
  shortLabel: { tr: string; en: string };
  description: { tr: string; en: string };
};

export type CategoryDef = {
  id: ProjectCategory;
  label: { tr: string; en: string };
  plural: { tr: string; en: string };
  description: { tr: string; en: string };
  subcategories: SubcategoryDef[];
};

export const categoryOrder: ProjectCategory[] = [
  "science",
  "game",
  "mobile",
  "web",
  "design",
];

export const categoryTaxonomy: Record<ProjectCategory, CategoryDef> = {
  science: {
    id: "science",
    label: { tr: "Bilim & Fizik", en: "Science & Physics" },
    plural: { tr: "Bilim ve fizik çalışmaları", en: "Science & physics works" },
    description: {
      tr: "Doğrulanmış 3B fizik laboratuvarları, akademik araştırmalar ve elektronik donanım maketleri.",
      en: "Verified 3D physics laboratories, academic research, and electronic hardware prototypes.",
    },
    subcategories: [
      {
        id: "science-labs",
        category: "science",
        label: { tr: "İnteraktif Laboratuvarlar", en: "Interactive Labs" },
        shortLabel: { tr: "İnteraktif Lab", en: "Interactive Lab" },
        description: {
          tr: "Tarayıcıda gerçek fizik denklemleriyle çalışan, doğrulanmış 3B/2B simülasyon laboratuvarları.",
          en: "Verified 3D/2D interactive laboratories running real physics equations in the browser.",
        },
      },
      {
        id: "science-research",
        category: "science",
        label: { tr: "Akademik & Araştırma", en: "Academic & Research" },
        shortLabel: { tr: "Akademik", en: "Research" },
        description: {
          tr: "TÜBİTAK 2209-A önerisi, sayısal analiz posteri, makine öğrenmesi ve fizik sunumları.",
          en: "TÜBİTAK proposal, numerical analysis poster, machine learning study, and physics talks.",
        },
      },
      {
        id: "science-hardware",
        category: "science",
        label: { tr: "Donanım & Elektronik", en: "Hardware & Electronics" },
        shortLabel: { tr: "Donanım", en: "Hardware" },
        description: {
          tr: "Arduino ve servo motorlarla üretilen fiziksel elektronik maket çalışmaları.",
          en: "Physical electronics and mechatronics models built with Arduino and servos.",
        },
      },
    ],
  },
  game: {
    id: "game",
    label: { tr: "Oyunlar", en: "Games" },
    plural: { tr: "Oyunlar ve etkileşimli hikâyeler", en: "Games & interactive stories" },
    description: {
      tr: "PC/Windows oyunlarından AI destekli 3B deneyimlere, etkileşimli hikâyelerden mobil/web mini oyunlara.",
      en: "From downloadable PC/Windows releases and 3D AI sandboxes to interactive stories and browser/mobile mini games.",
    },
    subcategories: [
      {
        id: "game-pc",
        category: "game",
        label: { tr: "PC & Windows", en: "PC & Windows" },
        shortLabel: { tr: "PC · Windows", en: "PC · Windows" },
        description: {
          tr: "Windows için indirilebilir, kendini güncelleyen tam sürüm masaüstü oyunları (itch.io / Godot).",
          en: "Full desktop games for Windows (itch.io / Godot) that update themselves.",
        },
      },
      {
        id: "game-3d-ai",
        category: "game",
        label: { tr: "Web 3B, AI & Sandbox", en: "Web 3D, AI & Sandbox" },
        shortLabel: { tr: "Web 3B & AI", en: "Web 3D & AI" },
        description: {
          tr: "Bilgisayarlı görü, SHA-256 doğrulama ve 3B taktik sandbox odaklı deneysel oyunlar.",
          en: "Experimental games built with computer vision, SHA-256 verification, and 3D tactical sandboxes.",
        },
      },
      {
        id: "game-story",
        category: "game",
        label: { tr: "Etkileşimli Hikâye", en: "Interactive Stories" },
        shortLabel: { tr: "Hikâye", en: "Story" },
        description: {
          tr: "Masaüstü ve mobilde kaydırarak ya da yürüyerek keşfedilen üç boyutlu kısa hikâyeler.",
          en: "Playable 3D short stories explored by scrolling or walking on desktop and mobile.",
        },
      },
      {
        id: "game-board",
        category: "game",
        label: { tr: "Kart, Masa & Kelime", en: "Card, Board & Word" },
        shortLabel: { tr: "Web/Mobil · Masa", en: "Web/Mobile · Board" },
        description: {
          tr: "Hem masaüstü hem mobil tarayıcıda anında oynanan kart, masa ve kelime oyunları.",
          en: "Instant-play card, board, and word games for both mobile and desktop browsers.",
        },
      },
      {
        id: "game-arcade",
        category: "game",
        label: { tr: "Mini Arcade", en: "Mini Arcade" },
        shortLabel: { tr: "Web/Mobil · Arcade", en: "Web/Mobile · Arcade" },
        description: {
          tr: "Hem masaüstü hem mobil tarayıcıda hızlı refleks ve yüksek skor odaklı arcade oyunları.",
          en: "Fast-paced reflex and high-score arcade mini games for mobile and desktop browsers.",
        },
      },
    ],
  },
  mobile: {
    id: "mobile",
    label: { tr: "Mobil", en: "Mobile" },
    plural: { tr: "Mobil uygulamalar", en: "Mobile applications" },
    description: {
      tr: "App Store ve Google Play'de yayında ürünler, Android özel donanım yazılımı ve UI/UX prototipleri.",
      en: "Live App Store & Google Play products, custom Android hardware software, and UI/UX prototypes.",
    },
    subcategories: [
      {
        id: "mobile-store",
        category: "mobile",
        label: { tr: "App Store & Google Play", en: "App Store & Google Play" },
        shortLabel: { tr: "iOS & Android", en: "iOS & Android" },
        description: {
          tr: "Hem iOS hem Android uygulama mağazalarında yayına çıkmış uçtan uca mobil ürünler.",
          en: "End-to-end mobile applications published live on both the App Store and Google Play.",
        },
      },
      {
        id: "mobile-android",
        category: "mobile",
        label: { tr: "Android Özel / APK", en: "Android Custom / APK" },
        shortLabel: { tr: "Android · APK", en: "Android · APK" },
        description: {
          tr: "Galaxy Z Flip kapak ekranı gibi özel donanımlar için geliştirilmiş yerli Android uygulamaları.",
          en: "Native Android software built specifically for foldable cover screens like Galaxy Z Flip.",
        },
      },
      {
        id: "mobile-prototype",
        category: "mobile",
        label: { tr: "Tasarım & Prototip", en: "UI/UX Prototype" },
        shortLabel: { tr: "Prototip", en: "Prototype" },
        description: {
          tr: "Etkileşimli Figma akışları ve erken aşama mobil ürün tasarımları.",
          en: "Interactive Figma flows and early-stage mobile product concepts.",
        },
      },
    ],
  },
  web: {
    id: "web",
    label: { tr: "Web & Araçlar", en: "Web & Tools" },
    plural: { tr: "Web ürünleri ve deneyimler", en: "Web products & experiences" },
    description: {
      tr: "Etkileşimli ölçüm/veri araçları, AI ve harita uygulamaları ile 3B web dünyaları.",
      en: "Interactive metrology & data tools, AI/map web applications, and 3D browser worlds.",
    },
    subcategories: [
      {
        id: "web-tools",
        category: "web",
        label: { tr: "Etkileşimli Araç & Veri", en: "Interactive Tools & Data" },
        shortLabel: { tr: "Araç & Veri", en: "Tools & Data" },
        description: {
          tr: "Algı kalibrasyonu, 1:1 ölçekli veri görselleştirme ve baskı uyumlu canlı web sistemleri.",
          en: "Perception calibration, true-scale interactive data experiences, and print-ready web systems.",
        },
      },
      {
        id: "web-apps",
        category: "web",
        label: { tr: "Yapay Zekâ, Harita & Ürün", en: "AI, Maps & Apps" },
        shortLabel: { tr: "Web Ürünü", en: "Web Product" },
        description: {
          tr: "Yöresel yemek siparişi, üretken AI sanal prova, 3B iç mekân editörü ve harita tabanlı web ürünleri.",
          en: "Regional food ordering, generative AI virtual try-on, 3D interior editor, and map-driven social web products.",
        },
      },
      {
        id: "web-worlds",
        category: "web",
        label: { tr: "3B Dünyalar & Kısa Film", en: "3D Worlds & Short Film" },
        shortLabel: { tr: "3B Dünyalar", en: "3D Worlds" },
        description: {
          tr: "Müzik albümlerini 3B evrenlere çeviren sahneler ve tarayıcıda akan gerçek zamanlı kısa film.",
          en: "Walkable 3D music album worlds and a real-time cinematic short film in the browser.",
        },
      },
    ],
  },
  design: {
    id: "design",
    label: { tr: "Tasarım & Yayın", en: "Design & Publishing" },
    plural: { tr: "Tasarım ve bağımsız yayınlar", en: "Design & independent publishing" },
    description: {
      tr: "Bağımsız kültür fanzini, illüstrasyon sticker serisi, 28 sayfalık yatırımcı sunumu ve tanıtım görselleri.",
      en: "Independent cultural zine, sticker series, 28-page investor deck, and visual campaign assets.",
    },
    subcategories: [
      {
        id: "design-publishing",
        category: "design",
        label: { tr: "Bağımsız Yayın & Fanzin", en: "Zine & Publishing" },
        shortLabel: { tr: "Fanzin & Baskı", en: "Zine & Print" },
        description: {
          tr: "Basılı ve dijital AtKafası Fanzin sayıları ile 18 parçalık özel sticker serisi.",
          en: "Print and digital AtKafası Zine issues alongside its 18-piece illustrated sticker collection.",
        },
      },
      {
        id: "design-visuals",
        category: "design",
        label: { tr: "Sunum, Poster & Görsel", en: "Decks, Posters & Visuals" },
        shortLabel: { tr: "Sunum & Görsel", en: "Decks & Visuals" },
        description: {
          tr: "Yatırımcı sunumları, ürün tanıtım videoları, broşürler ve kampanya posterleri.",
          en: "Investor pitch decks, promo video templates, flyers, and campaign posters.",
        },
      },
    ],
  },
};

export const categoryLabels: Record<ProjectCategory, string> = {
  science: categoryTaxonomy.science.label.tr,
  game: categoryTaxonomy.game.label.tr,
  mobile: categoryTaxonomy.mobile.label.tr,
  web: categoryTaxonomy.web.label.tr,
  design: categoryTaxonomy.design.label.tr,
};

export const categoryPluralLabels: Record<ProjectCategory, string> = {
  science: categoryTaxonomy.science.plural.tr,
  game: categoryTaxonomy.game.plural.tr,
  mobile: categoryTaxonomy.mobile.plural.tr,
  web: categoryTaxonomy.web.plural.tr,
  design: categoryTaxonomy.design.plural.tr,
};

const allSubcategoriesMap: Record<ProjectSubcategory, SubcategoryDef> = Object.values(
  categoryTaxonomy,
)
  .flatMap((cat) => cat.subcategories)
  .reduce(
    (acc, sub) => {
      acc[sub.id] = sub;
      return acc;
    },
    {} as Record<ProjectSubcategory, SubcategoryDef>,
  );

/** Her projenin kesin alt kategorisi. */
export const projectSubcategoryMap: Record<string, ProjectSubcategory> = {
  // Bilim & Fizik — İnteraktif Laboratuvarlar
  "event-horizon": "science-labs",
  "life-of-a-photon": "science-labs",
  simulab: "science-labs",
  "pulse-plus": "science-labs",
  // Bilim & Fizik — Akademik & Araştırma
  "dyson-ring": "science-research",
  "damped-oscillator": "science-research",
  "quantum-entanglement": "science-research",
  "general-relativity": "science-research",
  "jump-analysis": "science-research",
  // Bilim & Fizik — Donanım & Elektronik
  "kepce-operatoru": "science-hardware",

  // Oyunlar — PC & Windows
  raddy: "game-pc",
  mort: "game-pc",
  futbox: "game-pc",
  "whats-in-the-box": "game-pc",
  wheatever: "game-pc",
  parking: "game-pc",
  "floor-13": "game-pc",
  "trophe-as-cat": "game-pc",
  merbut: "game-pc",
  stresst: "game-pc",
  // Oyunlar — Web 3B, AI & Sandbox
  "stack-drift": "game-3d-ai",
  beatter: "game-3d-ai",
  "battle-ground": "game-3d-ai",
  bibish: "game-3d-ai",
  // Oyunlar — Etkileşimli Hikâye
  strolly: "game-story",
  "dream-of-the-photo": "game-story",
  // Oyunlar — Kart, Masa & Kelime (Web + Mobil)
  asmaca: "game-board",
  "son-40-saniye": "game-board",
  "card-race": "game-board",
  battleship: "game-board",
  "old-maid": "game-board",
  tictactoe: "game-board",
  // Oyunlar — Mini Arcade (Web + Mobil)
  snake: "game-arcade",
  "monster-wrangler": "game-arcade",
  "catch-the-clown": "game-arcade",
  "burger-dog": "game-arcade",
  "feed-the-dragon": "game-arcade",

  // Mobil — App Store & Google Play
  universe: "mobile-store",
  sorita: "mobile-store",
  wmatch: "mobile-store",
  // Mobil — Android Özel / APK
  zlip: "mobile-android",
  // Mobil — Tasarım & Prototip
  etkinlink: "mobile-prototype",

  // Web & Araçlar — Etkileşimli Araç & Veri
  pichsel: "web-tools",
  pixcast: "web-tools",
  "ay-sonu": "web-tools",
  mizan: "web-tools",
  "how-to-spend-128b": "web-tools",
  "cayan-kuzu-cv": "web-tools",
  // Web & Araçlar — Yapay Zekâ, Harita & Ürün
  "asi-hatay": "web-apps",
  trai: "web-apps",
  desain: "web-apps",
  mrap: "web-apps",
  // Web & Araçlar — 3B Dünyalar & Kısa Film
  audioroom: "web-worlds",
  remember: "web-worlds",

  // Tasarım & Yayın — Bağımsız Yayın & Fanzin
  atkafasi: "design-publishing",
  "atkafasi-stickers": "design-publishing",
  // Tasarım & Yayın — Sunum, Poster & Görsel
  "universe-poster": "design-visuals",
  "sorita-promo": "design-visuals",
  "audio-room-poster": "design-visuals",
  "uniforumhub-flyer": "design-visuals",
};

/** Her kategori içindeki projelerin en iyiden en hafife gösterim sırası. */
const priorityOrder: string[] = [
  // Bilim & Fizik (En iyiden en hafife)
  "event-horizon",
  "life-of-a-photon",
  "simulab",
  "pulse-plus",
  "dyson-ring",
  "damped-oscillator",
  "quantum-entanglement",
  "general-relativity",
  "jump-analysis",
  "kepce-operatoru",
  // Oyunlar (En iyiden en hafife)
  "raddy",
  "mort",
  "futbox",
  "floor-13",
  "whats-in-the-box",
  "stresst",
  "wheatever",
  "parking",
  "trophe-as-cat",
  "merbut",
  "stack-drift",
  "beatter",
  "battle-ground",
  "bibish",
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
  // Mobil (En iyiden en hafife)
  "universe",
  "sorita",
  "zlip",
  "wmatch",
  "etkinlink",
  // Web & Araçlar (En iyiden en hafife)
  "cayan-kuzu-cv",
  "pichsel",
  "pixcast",
  "asi-hatay",
  "ay-sonu",
  "mizan",
  "how-to-spend-128b",
  "audioroom",
  "trai",
  "desain",
  "mrap",
  "remember",
  // Tasarım & Yayın (En iyiden en hafife)
  "atkafasi",
  "universe-poster",
  "atkafasi-stickers",
  "sorita-promo",
  "audio-room-poster",
  "uniforumhub-flyer",
];

/**
 * Öne çıkan 10 amiral gemisi: 1 tam-genişlik Spotlight (CV) + 3x3 kusursuz vitrin ızgarası.
 * En iyiden en iyiye sıralıdır.
 */
export const featuredOrder: string[] = [
  "cayan-kuzu-cv",
  "pichsel",
  "event-horizon",
  "life-of-a-photon",
  "simulab",
  "raddy",
  "mizan",
  "how-to-spend-128b",
  "beatter",
  "universe",
];

const featuredSet = new Set(featuredOrder);

export function isFeaturedProject(project: Project): boolean {
  return featuredSet.has(project.id);
}

export function getProjectSubcategory(project: Project): ProjectSubcategory {
  return (
    projectSubcategoryMap[project.id] ??
    categoryTaxonomy[project.category].subcategories[0].id
  );
}

export function getSubcategoryDef(id: ProjectSubcategory): SubcategoryDef {
  return allSubcategoriesMap[id];
}

export function getSubcategoryLabel(
  project: Project,
  locale: "tr" | "en" = "tr",
  short = false,
): string {
  const def = getSubcategoryDef(getProjectSubcategory(project));
  return short ? def.shortLabel[locale] : def.label[locale];
}

export function getCategorySubcategories(category: ProjectCategory): SubcategoryDef[] {
  return categoryTaxonomy[category].subcategories;
}

export type StatusTone = "live" | "progress" | "done";

export function getStatus(
  project: Project,
  locale: "tr" | "en" = "tr",
): { tone: StatusTone; label: string } {
  const status = project.status;

  if (project.storeLinks?.length)
    return { tone: "live", label: locale === "en" ? "In Store" : "Mağazada" };
  if (/satışta|on sale/i.test(status))
    return { tone: "live", label: locale === "en" ? "On Sale" : "Satışta" };
  if (/canlı|live/i.test(status))
    return { tone: "live", label: locale === "en" ? "Live" : "Canlı" };
  if (/geliştiriliyor|hazırlanıyor|in dev/i.test(status)) {
    return {
      tone: "progress",
      label: locale === "en" ? "In Development" : "Geliştiriliyor",
    };
  }

  return { tone: "done", label: status.split(" · ")[0] };
}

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

/** Detay panelindeki buton dizisini proje verisinden üretir. */
export function getProjectActions(
  project: Project,
  locale: "tr" | "en" = "tr",
): ProjectAction[] {
  const actions = getLinkActions(project, locale);
  const purchase = project.purchase;
  if (!purchase) return actions;

  const primaryIndex = actions.findIndex((action) => action.variant === "primary");
  const label = purchaseLabel(purchase, locale);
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

/** Karttaki hızlı bağlantı: yalnızca doğrudan açılabilir dış bağlantılar. */
export function getQuickLink(project: Project, locale: "tr" | "en" = "tr") {
  if (project.purchase) return null;

  const primary = getProjectActions(project, locale).find(
    (action) => action.variant === "primary",
  );

  if (!primary || !primary.external || primary.icon === "video") return null;
  return primary;
}

function rank(order: string[], id: string) {
  const index = order.indexOf(id);
  return index === -1 ? order.length : index;
}

export function sortByPriority(projects: Project[]) {
  return [...projects].sort(
    (a, b) => rank(priorityOrder, a.id) - rank(priorityOrder, b.id),
  );
}

/** Projeleri 9 amiral gemisi ("öne çıkanlar") ve kategori sırasına dizilmiş "arşiv" olarak ayırır. */
export function arrangeProjects(projects: Project[]) {
  const featured = projects
    .filter((project) => isFeaturedProject(project))
    .sort((a, b) => rank(featuredOrder, a.id) - rank(featuredOrder, b.id));

  const archive = sortByPriority(
    projects.filter((project) => !isFeaturedProject(project)),
  );

  return { featured, archive };
}

export function groupProjectsBySubcategory(
  category: ProjectCategory,
  projects: Project[],
): { def: SubcategoryDef; items: Project[] }[] {
  const sorted = sortByPriority(projects);
  return categoryTaxonomy[category].subcategories
    .map((def) => ({
      def,
      items: sorted.filter((p) => getProjectSubcategory(p) === def.id),
    }))
    .filter((group) => group.items.length > 0);
}

export function groupProjectsByCategory(
  projects: Project[],
): { def: CategoryDef; items: Project[] }[] {
  const sorted = sortByPriority(projects);
  return categoryOrder
    .map((cat) => ({
      def: categoryTaxonomy[cat],
      items: sorted.filter((p) => p.category === cat),
    }))
    .filter((group) => group.items.length > 0);
}

export function getArchiveStats(projects: Project[]) {
  const categoryCounts = projects.reduce(
    (counts, project) => {
      counts[project.category] += 1;
      return counts;
    },
    { science: 0, game: 0, mobile: 0, web: 0, design: 0 } as Record<
      ProjectCategory,
      number
    >,
  );

  return {
    total: projects.length,
    categoryCounts,
  };
}
