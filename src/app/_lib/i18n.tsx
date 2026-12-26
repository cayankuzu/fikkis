"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Locale = "tr" | "en";

export const siteCopy = {
  tr: {
    nav: {
      skip: "İçeriğe geç",
      home: "fikkis, başa dön",
      main: "Ana menü",
      cv: "CV",
      works: "İşler",
      contact: "İletişim",
      search: "Ara",
    },
    home: {
      motto: ["Bir şeyler", "deniyorum"],
      lead: "Ben Çayan Kuzu. Fizik okuyorum; oyunlar, uygulamalar ve simülasyonlar tasarlayıp geliştiriyorum.",
      works: "Seçilmiş işler",
      categories: "Kategoriler",
    },
    cv: {
      title: "Ürün Tasarımı · UI/UX · Yaratıcı Mühendislik",
      summary: "Ürün tasarımı ve UI/UX alanında staj veya iş birliği arıyorum.",
      open: "CV'yi aç",
    },
    works: {
      groups: (area: string) => `${area}: alt kategoriler`,
    },
    footer: {
      title: "Birlikte bir şeyler deneyelim.",
      lead: "Bir ürün fikrin varsa, buradaki bir işi konuşmak ya da birlikte çalışmak istersen yaz.",
      groups: { work: "Profesyonel", games: "Oyunlar", social: "Video ve topluluk" },
      copyBtn: "Kopyala",
      copied: "Kopyalandı",
      rights: "© 2026 Çayan Kuzu · MeMoDe",
      version: "Sürüm",
      backToTop: "Başa dön",
    },
    search: {
      label: "Sitede ara",
      placeholder: "Proje, araç ya da alan ara",
      places: "Kategoriler",
      featured: "Seçilmiş işler",
      results: (count: number) => `${count} iş`,
      empty: (query: string) =>
        `“${query}” ile eşleşen bir iş yok. Başka bir kelime dene: oyun, Figma, harita.`,
      hintNav: "gezin",
      hintOpen: "aç",
      hintClose: "kapat",
    },
    sheet: {
      aboutHeading: "Proje hakkında",
      highlightsHeading: "Öne çıkanlar",
      statusLabel: "Durum",
      roleLabel: "Rol",
      platformLabel: "Platform",
      toolsLabel: "Araçlar",
      gateTitle: "Bu iş bilgisayar için tasarlandı",
      gateText:
        "Klavye, fare ve geniş ekran gerektiriyor. Bağlantıyı kopyalayıp bilgisayarından açman en iyisi.",
      copyLink: "Bağlantıyı kopyala",
      copied: "Kopyalandı",
      openAnyway: "Yine de aç",
      sourceCode: "Kaynak kodu",
      comingSoon: "Yakında",
      close: "Kapat",
    },
  },
  en: {
    nav: {
      skip: "Skip to content",
      home: "fikkis, back to top",
      main: "Main menu",
      cv: "CV",
      works: "Work",
      contact: "Contact",
      search: "Search",
    },
    home: {
      motto: ["Bir şeyler", "deniyorum"],
      lead: "That's Turkish for “I'm trying things out.” I'm Çayan Kuzu, a physics student who designs and builds games, apps and simulations.",
      works: "Selected work",
      categories: "Categories",
    },
    cv: {
      title: "Product Design · UI/UX · Creative Engineering",
      summary: "Seeking an internship or collaboration in Product Design & UI/UX.",
      open: "Open CV",
    },
    works: {
      groups: (area: string) => `${area}: subcategories`,
    },
    footer: {
      title: "Let's try something together.",
      lead: "If you have a product idea, want to talk about something here or would like to work together, write to me.",
      groups: { work: "Professional", games: "Games", social: "Video and community" },
      copyBtn: "Copy",
      copied: "Copied",
      rights: "© 2026 Çayan Kuzu · MeMoDe",
      version: "Version",
      backToTop: "Back to top",
    },
    search: {
      label: "Search the site",
      placeholder: "Search projects, tools or areas",
      places: "Categories",
      featured: "Selected work",
      results: (count: number) => `${count} ${count === 1 ? "project" : "projects"}`,
      empty: (query: string) =>
        `Nothing matches “${query}”. Try another word: game, Figma, map.`,
      hintNav: "move",
      hintOpen: "open",
      hintClose: "close",
    },
    sheet: {
      aboutHeading: "About the project",
      highlightsHeading: "Highlights",
      statusLabel: "Status",
      roleLabel: "Role",
      platformLabel: "Platform",
      toolsLabel: "Tools",
      gateTitle: "This one is made for a computer",
      gateText:
        "It needs a keyboard, a mouse and a large screen. Copy the link and open it on your computer.",
      copyLink: "Copy link",
      copied: "Copied",
      openAnyway: "Open anyway",
      sourceCode: "Source code",
      comingSoon: "Coming soon",
      close: "Close",
    },
  },
};

type I18nContextType = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (typeof siteCopy)["tr"];
};

const I18nContext = createContext<I18nContextType>({
  locale: "tr",
  setLocale: () => {},
  t: siteCopy.tr,
});

const STORAGE_KEY = "fikkis_lang";

/** Bu sekmede seçilen dil; localStorage kapalıyken de seçim çalışsın diye bellekte tutulur. */
let chosenLocale: Locale | null = null;
const localeListeners = new Set<() => void>();

function readLocale(): Locale {
  if (chosenLocale) return chosenLocale;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "tr" || saved === "en") return saved;
  } catch {
    // localStorage may be unavailable in incognito/iframe
  }
  return "tr";
}

function subscribeToLocale(listener: () => void) {
  localeListeners.add(listener);
  return () => {
    localeListeners.delete(listener);
  };
}

// Sunucu her zaman Türkçe çizer; kayıtlı dil hidrasyondan sonra okunur.
const serverLocale = (): Locale => "tr";

export function I18nProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribeToLocale, readLocale, serverLocale);

  const setLocale = (next: Locale) => {
    chosenLocale = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    localeListeners.forEach((listener) => listener());
  };

  // Ekran okuyucu ve tarayıcı çevirisi sayfanın dilini doğru bilsin.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = siteCopy[locale] ?? siteCopy.tr;

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
