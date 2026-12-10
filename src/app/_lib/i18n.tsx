"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Locale = "tr" | "en";

export const siteCopy = {
  tr: {
    nav: {
      skip: "Projelere geç",
      projects: "Projeler",
      about: "Hakkında",
      fanzin: "Fanzin",
      contact: "İletişim",
    },
    hero: {
      eyebrow: "Çayan Kuzu · Ürün Tasarımı, UI/UX & Yaratıcı Mühendislik",
      motto1: "Bir şeyler",
      motto2: "deniyorum",
      mottoSubtitle: "",
      lead: "Aklıma düşen bir fikri sadece hayal etmekle yetinmiyorum; araştırıyor, arayüzünü çiziyor ve çalışan gerçek deneyimlere dönüştürüyorum. App Store ve Google Play'deki mobil ürünlerden doğrulanmış 3B fizik laboratuvarlarına, bilgisayarlı görü ve oyun teorisinden bağımsız yayına uzanan canlı bir üretim arşivi.",
      exploreBtn: "Projeleri keşfet",
      contactBtn: "İletişime geç",
      stats: {
        total: "Proje & Deneyim",
        mobile: "Mobil Ürün",
        science: "Bilim & Simülasyon",
        game: "Oyun & Etkileşim",
      },
    },
    projectsSection: {
      index: "01 — Projeler & Deneyimler",
      title: "Fikirler, ekranlar ve yaşayan ürünler.",
      lead: "Her çalışmanın arkasında çözülen bir problem, bir merak ve çalışan bir prototip var. Detaylara, canlı demoya ve süreçlere kartlardan göz atabilirsin.",
      allFilter: "Tümü",
      categories: {
        science: "Bilim & Fizik",
        game: "Oyunlar",
        mobile: "Mobil",
        web: "Web & Araçlar",
        design: "Tasarım & Yayın",
      },
      categoryPlurals: {
        science: "Bilim ve fizik çalışmaları",
        game: "Oyunlar",
        mobile: "Mobil uygulamalar",
        web: "Web ürünleri",
        design: "Tasarım ve yayın",
      },
      groups: {
        featured: "Öne çıkan işler",
        featuredSub: "Fizik, web, yapay zekâ, mobil ve masaüstü oyun alanlarından en kapsamlı 10 amiral gemisi.",
        spotlightBadge: "Vitrin · Öne çıkan",
        featuredBadge: "Öne çıkan",
        inspectDetails: "Detayları incele",
        directory: "Alanlara göre tüm çalışmalar",
        directorySub: "50 projenin tamamı — öne çıkanlar dahil — kendi disiplinleri ve alt kategorileri altında eksiksiz listelenir.",
        archive: "Alanlara göre tüm çalışmalar",
        archiveSub: "Öne çıkan işler de kendi disiplinleri altında yer alır; her bölüm içinde alt kategoriler arasında anında geçiş yapabilirsin.",
        viewAllInCategory: (label: string, total: number) => `${label} görünümünü aç (${total})`,
        moreInCategory: (remaining: number, label: string) => `+${remaining} çalışma daha göster · ${label}`,
        showLess: "Daha az göster",
        allSubcategories: "Tümü",
        backToAll: "Tüm projeler",
        backToCategory: (label: string) => `Tüm ${label}`,
        subFilterAria: "Alt kategoriye göre filtrele",
      },
      viewMode: {
        grid: "Izgara",
        list: "Liste",
        ariaLabel: "Görünüm modu",
      },
      collections: {
        label: "Küratörlü seçkiler",
        trilogy: {
          title: "Görelilik & Kaos Üçlemesi",
          note: "Klasik kaostan özel göreliliğe ve Kerr kara deliklerine uzanan doğrulanmış 3B fizik laboratuvarları serisi.",
        },
        webgl3d: {
          title: "Gerçek Zamanlı 3B & GLSL",
          note: "Bilim, oyun ve web alanlarını kesen; Three.js, WebGL 2 ve özel GLSL gölgelendiricileriyle kurulan 3B dünyalar.",
        },
        narrative: {
          title: "Hikâye, Müzik & Kısa Film",
          note: "Kaydırarak ya da yürüyerek keşfedilen etkileşimli kısa hikâyeler, 33 dakikalık gerçek zamanlı kısa film ve albüm evrenleri.",
        },
        aiAndCv: {
          title: "Yapay Zekâ, Görü & Veri",
          note: "MediaPipe gerçek zamanlı el izleme, üretken AI sanal prova, harita algoritmaları ve makine öğrenmesi çalışmaları.",
        },
        godotAndHardware: {
          title: "Godot 4 & Fiziksel Donanım",
          note: "Godot 4 + Jolt Physics ile geliştirilen yıkım/komedi oyunları ve 4 eksenli Arduino servo kepçe maketi.",
        },
        openSource: {
          title: "Testli & Açık Kaynak Seçki",
          note: "GitHub'da kaynak kodu açık, otomatik testlerle veya teknik/akademik raporla belgelenmiş başlıca mühendislik işleri.",
        },
      },
      palette: {
        trigger: "Hızlı geçiş",
        placeholder: "Proje, teknoloji (WebGL, Godot, iOS, KaTeX) veya kategori ara…",
        empty: "Eşleşen proje bulunamadı.",
        hintNav: "Gezin",
        hintOpen: "Detayı aç",
        hintEsc: "Kapat",
        projectsHeading: "Projeler",
        quickOpen: "Aç",
      },
      desktopBadge: "Masaüstü",
      heroStatHint: "Filtrele",
      search: {
        btn: "Ara",
        label: "Projelerde ara",
        placeholder: "Proje veya araç ara…",
        clear: "Aramayı temizle",
        summary: (query: string, count: number, category?: string) =>
          `“${query}” için ${count} proje${category ? ` · ${category}` : ""}`,
        announcement: (query: string, count: number) =>
          query.trim()
            ? `“${query}” için ${count} proje bulundu`
            : `${count} proje gösteriliyor`,
        emptyTitle: "Sonuç bulunamadı",
        emptyOther: (query: string, count: number) =>
          `Bu alanda “${query}” ile eşleşen proje yok, ama diğer alanlarda ${count} sonuç var.`,
        emptyNone: (query: string) =>
          `“${query}” ile eşleşen proje yok. Başka bir kelime dene: oyun, Figma, harita…`,
        showAllBtn: "Tüm alanlarda göster",
      },
    },
    aboutSection: {
      index: "02 — Hakkında & Yaklaşım",
      title: "Fizikten ürüne, meraktan gerçeğe.",
      lead: "Ben Çayan Kuzu. Marmara Üniversitesi Fizik Bölümü'nde okuyorum; fiziğin analitik modelleme, ölçüm ve sistem düşüncesini kullanıcı odaklı ürün tasarımı ve modern arayüz mimarisiyle buluşturuyorum.",
      body: "Benim için bir şeyleri denemek; boşta duran fikirleri çalışan prototiplere, kullanıcıların telefonunda yaşayan uygulamalara veya tarayıcıda gerçek fizik denklemleriyle akan üç boyutlu laboratuvarlara dönüştürmek demek. Problem tanımından kullanıcı akışlarına, Figma tasarım sisteminden WCAG erişilebilirliğine, teknik mimariden App Store ve Google Play yayınına kadar tüm ürün döngüsünü uçtan uca yürütüyorum.",
      viewCv: "CV'yi görüntüle",
      github: "GitHub profilim",
      pillars: [
        {
          index: "01",
          title: "Ürün & UI/UX Tasarımı",
          detail:
            "Problem tanımı, kullanıcı akışları, bilgi mimarisi, Figma tasarım sistemleri (auto-layout, component, variant) ve WCAG 2.2 AA erişilebilirlik odaklı arayüzler.",
        },
        {
          index: "02",
          title: "Bilimsel Simülasyon & Veri UX",
          detail:
            "Doğrulanmış sayısal çözücüler (RK4, Dormand–Prince), özel görelilik, renk bilimi ve karmaşık fiziksel verileri herkesin anlayacağı görsel panellere dönüştürme.",
        },
        {
          index: "03",
          title: "Mobil Ürün & Mağaza Yayını",
          detail:
            "React Native (Expo), Kotlin/Jetpack Compose ve Supabase ile App Store ve Google Play'de yayına çıkmış uçtan uca mobil uygulamalar.",
        },
        {
          index: "04",
          title: "3B Deneyim, Oyun & Bağımsız Yayın",
          detail:
            "Three.js/WebGL, GLSL gölgelendiricileri, Godot 4, gerçek zamanlı çok oyunculu sistemler, bilgisayarlı görü ve basılı kültür fanzini.",
        },
      ],
    },
    zineSection: {
      index: "03 — Bağımsız Yayın",
      title: "Ekranların ötesinde: AtKafası Fanzin.",
      body: "Sadece dijital ürünler değil; kağıdın, tipografinin ve bağımsız sözün gücünü de önemsiyorum. AtKafası; yazısından görsel diline, 18 parçalık sticker serisinden sayfa mizanpajına kadar bağımsız hazırladığım bir kültür fanzini. İki sayısı da yayında.",
      shopier: "Shopier'den edin",
      gumroad: "Gumroad'dan incele",
      note: "Fiziksel basılı kopyalar veya anında indirilebilir dijital PDF formatında inceleyebilirsin.",
    },
    footerSection: {
      index: "04 — İletişim",
      title: "Birlikte bir şeyler deneyelim.",
      lead: "Bir ürün fikrin mi var, portfolyodaki bir işle ilgili mi konuşmak istersin, yoksa ekibine dinamik bir Product Designer / UI-UX zihniyeti mi katmak istiyorsun? Çekinmeden yaz, konuşalım.",
      copyBtn: "Kopyala",
      copied: "Kopyalandı",
      byMeMoDe: "© 2026 Çayan Kuzu · MeMoDe tarafından",
      version: "Versiyon",
      backToTop: "Başa dön",
      groups: { work: "Profesyonel", games: "Oyunlar", social: "Video & topluluk" },
    },
    sheet: {
      aboutHeading: "Proje hakkında",
      highlightsHeading: "Öne çıkanlar",
      roleLabel: "Rol",
      platformLabel: "Platform",
      toolsLabel: "Araçlar",
      desktopOnly: "Masaüstü deneyimi",
      gateTitle: "Bu deneyim bilgisayar için tasarlandı",
      gateText:
        "Klavye, fare ve geniş ekran gerektiriyor. Bağlantıyı kopyalayıp bilgisayarından açman en iyi sonucu verir.",
      copyLink: "Bağlantıyı kopyala",
      copied: "Kopyalandı",
      openAnyway: "Yine de aç",
      sourceCode: "Kaynak kodu",
      comingSoon: "Yakında",
      contactHint:
        "Bu çalışma hakkında fikir alışverişi yapmak ya da benzer bir ürün tasarlamak istersen bana her zaman",
      writeMe: "yazabilirsin",
      prevProject: "Önceki",
      nextProject: "Sonraki",
      copyProjectLink: "Bu projenin bağlantısını kopyala",
      close: "Kapat",
      videoGameplay: "Oynanış videosu",
      videoScience: "Çalışma videosu",
      videoDefault: "Deneyim videosu",
      videoFull: "Tam video · sesli",
      actions: {
        tryDemo: "Demoyu dene",
        readDoc: "Dokümanı oku",
        playGame: "Oyunu oyna",
        playWeb: "Web'de oyna",
        openFigma: "Figma prototipini aç",
        openSite: "Siteyi aç",
        viewCv: "CV'yi görüntüle",
        downloadApk: "APK indir",
        promoSite: "Tanıtım sitesi",
        purchase: "Satın al",
        canva: "Canva'da incele",
        downloadDoc: (ext: string) => `İndir (${ext})`,
      },
      statuses: {
        inStore: "Mağazada",
        onSale: "Satışta",
        live: "Canlı",
        inDev: "Geliştiriliyor",
      },
    },
  },
  en: {
    nav: {
      skip: "Skip to projects",
      projects: "Projects",
      about: "About",
      fanzin: "Zine",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Çayan Kuzu · Product Design, UI/UX & Creative Engineering",
      motto1: "Bir şeyler",
      motto2: "deniyorum",
      mottoSubtitle: "Always trying things out.",
      lead: "I don't just imagine ideas; I research them, design the interfaces, and build them into living, functional products. A hands-on archive ranging from published mobile apps on the App Store & Google Play to verified 3D physics laboratories, computer vision & game theory, and an independent zine.",
      exploreBtn: "Explore projects",
      contactBtn: "Get in touch",
      stats: {
        total: "Projects & Work",
        mobile: "Mobile Products",
        science: "Science & Simulation",
        game: "Games & Interactive",
      },
    },
    projectsSection: {
      index: "01 — Projects & Work",
      title: "Ideas, screens, and living products.",
      lead: "Behind every project is a solved problem, an itch of curiosity, and a working prototype. Explore details, live demos, and workflows through the cards.",
      allFilter: "All",
      categories: {
        science: "Science & Physics",
        game: "Games",
        mobile: "Mobile",
        web: "Web & Tools",
        design: "Design & Publishing",
      },
      categoryPlurals: {
        science: "Science & physics works",
        game: "Games",
        mobile: "Mobile applications",
        web: "Web products",
        design: "Design & publishing",
      },
      groups: {
        featured: "Flagship work",
        featuredSub: "The 10 most comprehensive projects spanning physics, web, AI, mobile, and desktop games.",
        spotlightBadge: "Spotlight · Flagship",
        featuredBadge: "Flagship",
        inspectDetails: "Inspect details",
        directory: "All projects by discipline",
        directorySub: "All 50 works — including flagship projects — organized cleanly under their disciplines and subcategories.",
        archive: "All projects by discipline",
        archiveSub: "Flagship projects also appear in their home disciplines; switch subcategories inline inside every section.",
        viewAllInCategory: (label: string, total: number) => `Open ${label} view (${total})`,
        moreInCategory: (remaining: number, label: string) => `Show +${remaining} more · ${label}`,
        showLess: "Show less",
        allSubcategories: "All",
        backToAll: "All projects",
        backToCategory: (label: string) => `All ${label}`,
        subFilterAria: "Filter by subcategory",
      },
      viewMode: {
        grid: "Grid",
        list: "List",
        ariaLabel: "View mode",
      },
      collections: {
        label: "Curated collections",
        trilogy: {
          title: "Relativity & Chaos Trilogy",
          note: "Verified 3D physics laboratories spanning classical chaos, special relativity, and Kerr black holes.",
        },
        webgl3d: {
          title: "Real-Time 3D & GLSL",
          note: "Cross-category 3D worlds built with Three.js, WebGL 2, and custom GLSL shaders across science, games, and web.",
        },
        narrative: {
          title: "Stories, Music & Short Film",
          note: "Interactive 3D short stories, a 33-minute real-time cinematic short film, and walkable album worlds.",
        },
        aiAndCv: {
          title: "AI, Vision & Data",
          note: "Real-time MediaPipe hand tracking, generative AI virtual try-on, geospatial gameplay, and machine learning.",
        },
        godotAndHardware: {
          title: "Godot 4 & Physical Hardware",
          note: "Destruction & comedy games built in Godot 4 with Jolt Physics alongside a 4-axis Arduino servo scale model.",
        },
        openSource: {
          title: "Tested & Open-Source Picks",
          note: "Flagship engineering works with public GitHub source code, automated test suites, and technical dossiers.",
        },
      },
      palette: {
        trigger: "Quick jump",
        placeholder: "Search projects, tech (WebGL, Godot, iOS, KaTeX) or category…",
        empty: "No matching projects found.",
        hintNav: "Navigate",
        hintOpen: "Open details",
        hintEsc: "Close",
        projectsHeading: "Projects",
        quickOpen: "Open",
      },
      desktopBadge: "Desktop",
      heroStatHint: "Filter",
      search: {
        btn: "Search",
        label: "Search projects",
        placeholder: "Search projects…",
        clear: "Clear search",
        summary: (query: string, count: number, category?: string) =>
          `Found ${count} projects for “${query}”${category ? ` · ${category}` : ""}`,
        announcement: (query: string, count: number) =>
          query.trim()
            ? `Found ${count} projects for “${query}”`
            : `Showing ${count} projects`,
        emptyTitle: "No results found",
        emptyOther: (query: string, count: number) =>
          `No projects matching “${query}” in this category, but ${count} results found in other areas.`,
        emptyNone: (query: string) =>
          `No projects matching “${query}”. Try another keyword: game, Figma, map…`,
        showAllBtn: "Show across all categories",
      },
    },
    aboutSection: {
      index: "02 — About & Approach",
      title: "From physics to product, curiosity to reality.",
      lead: "I'm Çayan Kuzu. Studying Physics at Marmara University; combining the analytical modeling, measurement rigor, and systems thinking of physics with user-centered product design and modern interface architecture.",
      body: "For me, trying things out means turning idle ideas into working prototypes, apps living in users' pockets, or 3D interactive laboratories running real physics equations in the browser. I love driving the entire product lifecycle end-to-end: from problem framing and user journeys to Figma design systems, WCAG accessibility, technical architecture, and App Store & Google Play release.",
      viewCv: "View CV",
      github: "GitHub profile",
      pillars: [
        {
          index: "01",
          title: "Product & UI/UX Design",
          detail:
            "Problem framing, user flows, information architecture, Figma design systems (auto-layout, components, variants), and WCAG 2.2 AA accessible interfaces.",
        },
        {
          index: "02",
          title: "Scientific Simulation & Data UX",
          detail:
            "Verified numerical solvers (RK4, Dormand–Prince), special relativity, color science, and turning complex physical telemetry into intuitive visual panels.",
        },
        {
          index: "03",
          title: "Mobile Products & Store Releases",
          detail:
            "End-to-end mobile applications shipped to the App Store and Google Play with React Native (Expo), Kotlin/Jetpack Compose, and Supabase.",
        },
        {
          index: "04",
          title: "3D Worlds, Games & Zine",
          detail:
            "Three.js/WebGL, custom GLSL shaders, Godot 4, real-time multiplayer systems, computer vision, and independent print publishing.",
        },
      ],
    },
    zineSection: {
      index: "03 — Independent Publication",
      title: "Beyond screens: AtKafası Zine.",
      body: "Beyond digital interfaces, I care deeply about the tactile power of paper, typography, and independent expression. AtKafası is a self-published cultural zine I created independently—from writing and visual identity to an 18-piece sticker set and editorial layout. Both issues are published.",
      shopier: "Order on Shopier",
      gumroad: "Explore on Gumroad",
      note: "Available as physical printed editions or instant downloadable digital PDFs.",
    },
    footerSection: {
      index: "04 — Contact",
      title: "Let's try things out together.",
      lead: "Have a product idea, want to discuss a project in the portfolio, or looking to add a dynamic Product Design & UI/UX mindset to your team? Feel free to reach out, let's talk.",
      copyBtn: "Copy",
      copied: "Copied",
      byMeMoDe: "© 2026 Çayan Kuzu · by MeMoDe",
      version: "Version",
      backToTop: "Back to top",
      groups: { work: "Professional", games: "Games", social: "Video & community" },
    },
    sheet: {
      aboutHeading: "About the project",
      highlightsHeading: "Highlights",
      roleLabel: "Role",
      platformLabel: "Platform",
      toolsLabel: "Tools",
      desktopOnly: "Desktop experience",
      gateTitle: "Designed for desktop experience",
      gateText:
        "Requires a keyboard, mouse, and large display. Copying the link to open on your computer gives the best result.",
      copyLink: "Copy link",
      copied: "Copied",
      openAnyway: "Open anyway",
      sourceCode: "Source code",
      comingSoon: "Coming soon",
      contactHint:
        "If you'd like to exchange ideas on this work or design a similar product, feel free to",
      writeMe: "reach out",
      prevProject: "Previous",
      nextProject: "Next",
      copyProjectLink: "Copy project link",
      close: "Close",
      videoGameplay: "Gameplay video",
      videoScience: "Demo video",
      videoDefault: "Experience video",
      videoFull: "Full video · with sound",
      actions: {
        tryDemo: "Try demo",
        readDoc: "Read document",
        playGame: "Play game",
        playWeb: "Play in browser",
        openFigma: "Open Figma prototype",
        openSite: "Open site",
        viewCv: "View CV",
        downloadApk: "Download APK",
        promoSite: "Landing page",
        purchase: "Purchase",
        canva: "Explore on Canva",
        downloadDoc: (ext: string) => `Download (${ext})`,
      },
      statuses: {
        inStore: "In Store",
        onSale: "On Sale",
        live: "Live",
        inDev: "In Development",
      },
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
