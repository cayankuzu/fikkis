export type ProjectCategory =
  | "science"
  | "game"
  | "mobile"
  | "web"
  | "design";

export type ProjectTone =
  | "amber"
  | "blue"
  | "red"
  | "green"
  | "violet"
  | "ink"
  | "lime"
  | "navy"
  | "cream"
  | "coral"
  | "orange";

/** Detay galerisindeki her görsel kısa bir açıklamayla birlikte gösterilir. */
export type ProjectImage = { src: string; caption: string };

export type Project = {
  id: string;
  category: ProjectCategory;
  tags?: string[];
  /** Arşivin başındaki "Öne çıkan çalışmalar" grubunda gösterilir. */
  featured?: boolean;
  title: string;
  /** Kartta görünen tek cümlelik vaat. */
  hook: string;
  /** Detay panelindeki ürün özeti. */
  description: string;
  platform: string;
  status: string;
  role: string;
  tools: string[];
  highlights: string[];
  /** Ana hedef bağlantı (canlı sürüm, doküman, mağaza vb.). */
  href?: string;
  /** Ana bağlantının buton metni; boşsa kategoriye göre seçilir. */
  ctaLabel?: string;
  websiteUrl?: string;
  storeLinks?: { label: string; href: string }[];
  /** Mağaza dışında doğrudan kurulabilen Android paketi; detay panelinde "APK indir" butonu olur. */
  apkUrl?: string;
  /**
   * Satın alma / indirme sayfası (ör. itch.io). Varsa kartın kapağı ana bağlantı
   * ve satın alma seçeneklerini açar; detay panelinde ikincil buton olur.
   */
  purchase?: {
    href: string;
    /** Buton metni; boşsa "Satın al". */
    label?: string;
    /** Mağaza adı, butonda etiketin yanında gösterilir (ör. "itch.io"). */
    store?: string;
  };
  /**
   * Doğrudan masaüstü indirmeleri (tek tık, mağaza/GitHub sayfası yok); detay panelinde
   * her işletim sistemi için bir "İndir" butonu olur. Etiket dile göre otomatik üretilir.
   */
  downloads?: { os: "windows" | "mac" | "linux"; href: string }[];
  downloadStatus?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  /** Klavye, fare ve geniş ekran gerektiren deneyimler. */
  desktopOnly?: boolean;
  /** Herkese açık GitHub deposu; detay panelinde "Kaynak kodu" butonu olur. */
  sourceUrl?: string;
  /** Henüz yayımlanmamış mağaza sürümleri; detay panelinde "Çok yakında" olarak görünür. */
  upcomingStores?: ("App Store" | "Google Play")[];
  /** İlk görsel kart kapağıdır. */
  images: ProjectImage[];
  /** Kartta üzerine gelince oynayan sessiz önizleme videosu. */
  video?: string;
  /** Detay panelinde sesli oynatılan tam video. */
  fullVideo?: string;
  /** Kart kapağının yerleşimi: tam kadraj, ortalanmış ya da yan yana ekranlar. */
  cardLayout?: "cover" | "contain" | "stack";
  coverPosition?: string;
  tone: ProjectTone;
};

/** Merbut'un itch.io sayfası: 3.33 $ ve üzeri tam sürüm, oyunun içinden güncellenir. */
export const MERBUT_ITCH_URL = "https://memode.itch.io/merbut";

/** Trophe As Cat'in itch.io sayfası: 3.33 $ ve üzeri tam sürüm, oyunun içinden güncellenir. */
export const TROPHE_AS_CAT_ITCH_URL = "https://memode.itch.io/trophe-as-cat";

/** parKING'in itch.io sayfası: ücretsiz tam Windows PC sürümü itch.io'dan indirilir. */
export const PARKING_ITCH_URL = "https://memode.itch.io/parking";

/** Pixcast'in itch.io sayfası: ücretsiz web sürümü sayfada tarayıcıda oynar, tam sürüm (3.33 $ ve üzeri) aynı sayfadan indirilir. */
export const PIXCAST_ITCH_URL = "https://memode.itch.io/pixcast";

/** Pichsel'in itch.io sayfası: sayfada tarayıcıda oynanan ücretsiz web sürümü ve 3.33 $ ve üzeri tam sürüm (Windows ve macOS). */
export const PICHSEL_ITCH_URL = "https://memode.itch.io/pichsel";

/** What's in the box?'ın itch.io sayfası: 3.33 $ ve üzeri tam sürüm, oyunun içinden güncellenir. */
export const WHATS_IN_THE_BOX_ITCH_URL = "https://memode.itch.io/whats-in-the-box";

/** MORT'un itch.io sayfası: tam Windows PC sürümü, 3.33 $ ve üzeri. */
export const MORT_ITCH_URL = "https://memode.itch.io/mort";

/** RADDY'nin itch.io sayfası: tam Windows x64 PC sürümü, 3.33 $ ve üzeri. */
export const RADDY_ITCH_URL = "https://memode.itch.io/raddy";

/** Speak To Me'nin itch.io sayfası: tam Windows PC sürümü, 3.33 $ ve üzeri. */
export const SPEAK_TO_ME_ITCH_URL = "https://memode.itch.io/speak-to-me";

/** FUTBOX'un itch.io sayfası: tam Windows PC sürümü, 3.33 $ ve üzeri. */
export const FUTBOX_ITCH_URL = "https://memode.itch.io/futbox";

/** Wheatever'ın itch.io sayfası: tam Windows PC sürümü, 3.33 $ ve üzeri. */
export const WHEATEVER_ITCH_URL = "https://memode.itch.io/wheatever";

/** AudioRoom'un itch.io sayfası: 3.33 $ ve üzeri tam sürüm, kendini günceller. */
export const AUDIOROOM_ITCH_URL = "https://memode.itch.io/audioroom";

/** STACK DRIFT'in itch.io sayfası: Windows ve Android için ücretsiz indirilir, isteyen bağış yapar. */
export const STACK_DRIFT_ITCH_URL = "https://memode.itch.io/stack-drift";

export const projects: Project[] = [
  {
    id: "pichsel",
    featured: true,
    category: "web",
    tags: ["Masaüstü Uygulaması", "32-Bit Piksel", "Electron + OTA", "Etkileşimli Pet"],
    title: "Pichsel",
    hook: "Kendi kedini veya köpeğini fotoğrafından gerçekçi 32-bit piksel sanatına dönüştürüp Windows & macOS masaüstünde canlı olarak yaşatan etkileşimli masaüstü arkadaşı.",
    description:
      "Pencerelerinin üstünde ya da yalnızca masaüstünde yaşayan 32-bit piksel kedi veya köpek. Hazır Kedi (Mırmır) ya da Köpek (Pati) ile başla, tek tıkla masaüstüne bırak: 32 akıcı hareketle gezer, uyur, oynar, acıkır, yaramazlık yapar ve sana hediye kutuları getirir. Üzerine gelince ihtiyaçlarını görürsün, tıklayınca mama, su, top, lazer, yumak ya da yatak bırakırsın; tutup fırlatabilirsin. Tam sürümde kendi hayvanını oluşturursun: Kurulum sekmesinden promptu kopyala, fotoğrafınla Gemini ya da ChatGPT'ye ver, çıkan çizimi bırak. Pichsel zemini temizler, kareleri keser ve bütün hareketleri kaydetmeden önce oynatır. Kayıt yok, API ücreti yok. itch.io'da tarayıcıda oynanan ücretsiz web sürümü ve Windows ile macOS için 3.33 $ ve üzeri tam sürüm var; tam sürüm uygulamanın içinden imzalı güncellemeler alır.",
    platform: "Windows · macOS (itch.io) · Electron, React 19, TypeScript",
    status: "Canlı · v1.7.0 · Ücretsiz web sürümü · Tam sürüm 3.33 $+",
    role: "Konsept · Electron şeffaf overlay & OTA · 2D sprite slicer · Fizik/davranış motoru · UI/UX",
    tools: ["Electron", "React 19", "TypeScript", "Canvas 2D", "Vite", "İmzalı OTA"],
    highlights: [
      "Kendi hayvanın: çizimi sürükle, yapıştır ya da seç; hareketleri kaydetmeden önce canlı izle. Bir şey ters giderse nedeni ve yapay zekâya yapıştıracağın düzeltme promptu hazır",
      "6 pakette 24 hareket ve Market'te 8 numara; her biri kedi ve köpek için poz poz tarif edildi. Bulanıklaşmayan net pikseller, her hareketin kendi ritmi",
      "Kendi huyu var: sevgi arsızı, uykucu, oyuncu, obur, meraklı ya da yaramaz. Sevdiği köşede uyur, rüya görür, imlecini izler, fırlattığın topu havada kapar",
      "Hediyeler ve 20 parçalık Albüm, 30 saniyelik Ödül Yağmuru mini oyunu, birlikte odaklanma sayacı",
      "Pencerenin kendisi onun odası: ahşap dolap, mantar pano, tenteli mağaza; ışığı saate göre değişir. Tuttuğun oyuncak elinde sallanır, okşayınca başını eline yaslar",
      "Canlı oynanış: serbest gezinme, birbirine bağlı ihtiyaçlar, konuşma ve yaramazlıklar, Ctrl+Shift+P Hayalet Modu ve Tatil Modu",
      "Paylaşım: hareketli GIF, arka plansız çıkartma ve 9:16 hikâye kartı",
    ],
    href: PICHSEL_ITCH_URL,
    ctaLabel: "itch.io'da indir",
    downloadStatus:
      "Ücretsiz web sürümü · itch.io sayfasında, tarayıcıda: hazır kedi Mırmır ve köpek Pati (bakım, oyuncaklar, hediyeler, mini oyun, Market, aksesuarlar, temalar). Tam sürüm · 3.33 $ ve üzeri · Windows ve macOS: gerçek masaüstünde yaşam, Hayalet Modu, güncellemeler ve ek olarak kendi hayvanının fotoğrafından 24 hareketli piksel dost, 12 karaktere kadar kayıt, .pichsel.json içe / dışa aktarma ve Market'te özel AI animasyonları.",
    images: [
      {
        src: "/project-previews/pichsel.png",
        caption:
          "Pichsel Oyna ekranı: dostun kendi odasında, ihtiyaç çubukları, oyuncak dolabı ve görevlerin iğneli olduğu mantar pano",
      },
      {
        src: "/project-previews/pichsel-setup.png",
        caption:
          "Pichsel Kurulum ekranı: bırakılan çizimin hareketleri kaydetmeden önce canlı oynuyor",
      },
    ],
    tone: "coral",
  },
  {
    id: "pixcast",
    category: "web",
    tags: ["Masaüstü Oyunu", "Canlı Hava Durumu", "Godot + Blender", "Otonom Piksel Oyun"],
    title: "Pixcast",
    hook: "Masaüstünün köşesinde cam bir küre: içinde küçük bir ada, bulunduğun yerin şu anki gerçek havası ve kendi kendine yaşayan bir kaşif.",
    description:
      "Bulunduğun yerin gerçek, anlık havasını (Open-Meteo) küçük bir cam dünyada yaşatan bir masaüstü oyunu: dışarıda yağmur varsa burada da yağar ve toprak ıslanır, kar adayı örter, fırtına ağaçları eğer, akşam sende olunca burada da olur. Yerini kendisi bulur; şehir ve derece hep kürenin üstündedir, tek tıkla bütün hafta, saat saat açılır. Bir gün ya da saat seçince ada o saatin havasını yaşar. Senin bir şey yapman gerekmez: adanın sakini yağmurda şemsiyesini açar, hava kuruyken balık tutar, rüzgârda uçurtma uçurur, bankta kitap okur, geç olunca yatar. Windows sürümü Godot ve Blender ile yapıldı: gerçek ışık, gölge ve yansıma, ama piksel piksel. Daha fazlasını isteyen ayarlardan Macera'yı açar: kaşif dağa geçip yedi diyarı kazar, tünelleri masaüstüne yayılır, sen de altı mucizeyle yardım edersin. itch.io sayfasında klasik 1.5 sürümü tarayıcıda ücretsiz oynanır; Windows için 2.2, Mac için klasik 1.5.1 tam sürümü 3.33 $ ve üzeridir.",
    platform: "Windows · macOS ve web: klasik sürüm (itch.io) · Godot 4.7, Blender",
    status: "Canlı · v2.2.1 (Windows) · Ücretsiz web sürümü · Tam sürüm 3.33 $+",
    role: "Konsept · Oyun tasarımı · Godot ile ışık ve piksel görüntü · Blender modelleri · Otonom karakter ve prosedürel dünya · UI/UX",
    tools: ["Godot 4.7", "Blender", "GDScript", "Open-Meteo", "Python", "İmzalı OTA"],
    highlights: [
      "Gerçek hava: bulunduğun yerin yağmuru, karı, sisi, rüzgârı, gün doğumu ve batımı adanın kendi gökyüzünde yaşar",
      "Bütün hafta, saat saat: yedi günün sıcaklığı, yağışı ve rüzgârı; seçtiğin saati ada da yaşar, istersen bütün günü oynatır",
      "Kendi kendine yaşayan bir kaşif: hava neye uygunsa onu yapar; şemsiyesini açar, balık tutar, uçurtma uçurur, kardan adam yapar",
      "Seninle çalışır: ekranın köşesinde küçük bir küre olarak durur, istediğin yere sürüklenir; odak süresinde o da işine bakar, adan kartpostal olarak kaydedilir",
      "İsteyene macera: tek düğmeyle maden, altı mucize, 7 diyar, 27 şapka ve 26 başarım açılır; kapatınca ada yine sakinleşir",
    ],
    href: PIXCAST_ITCH_URL,
    ctaLabel: "itch.io'da aç",
    downloadStatus:
      "Ücretsiz web sürümü · itch.io'da tarayıcıda: klasik 1.5 sürümü, eski düz piksel görünümüyle. Tam sürüm · 3.33 $ ve üzeri · Windows: 2.2, bulunduğun yerin gerçek havasıyla masaüstünün köşesinde yaşayan küre ve isteğe bağlı macera. macOS: klasik 1.5.1.",
    images: [
      {
        src: "/project-previews/pixcast.png",
        caption:
          "Masaüstünün köşesindeki küre ve yanında açılan hava tahmini",
      },
      {
        src: "/project-previews/pixcast-week.png",
        caption: "Bir gün seç, ada o günü yaşasın: aynı şehrin perşembesi, cuması ve pazartesisi",
      },
      {
        src: "/project-previews/pixcast-desktop.png",
        caption:
          "Dışarıda yağmur varsa burada da var: kaşif şemsiyesiyle evinin önünde",
      },
    ],
    tone: "blue",
  },
  {
    id: "asi-hatay",
    category: "web",
    tags: ["E-ticaret", "Hatay Mutfağı", "Sipariş & Panel", "Next.js"],
    title: "Asi — Hatay'ın Asi Lezzetleri",
    hook: "Annemin evde yaptığı içli köfte, kısır ve sarma; Hatay'dan gelen zeytinyağı, nar ekşisi ve salça. İstanbul için küçük bir sipariş sitesi, şu an denemeye açık.",
    description:
      "Asi, bir aile mutfağının sipariş sitesi. Evde yapılanlar akşam 20.00'ye kadar sipariş edilir ve ertesi gün gelir; Hatay'dan gelenler haftada bir toplanır ve cumartesi dağıtılır. Müşteri üye olmadan sipariş verir, siparişini izler, teslimden sonra yıldız verip yorum yazar. Aile ise aynı siparişleri telefondan yönetir: ne pişecek, hangi pakete ne konacak, kim yola çıktı. Görünümü Antakya mozaiklerinden gelir. Site şu an deneme sürecinde: herkes sipariş verebilir, ama ödeme göstermeliktir, kart istenmez ve ürün gönderilmez.",
    platform: "Responsive web · Telefon, tablet ve bilgisayar",
    status: "Canlı · Deneme sürümü",
    role: "Marka ve arayüz tasarımı · Ürün kurgusu · Tam yığın geliştirme",
    tools: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    highlights: [
      "Teslim gününü kendisi hesaplayan sepet: evde yapılanlar ertesi gün, Hatay'dan gelenler cumartesi; karışık sepet tek seferde gelir",
      "Bağlantı koparsa ya da düğmeye iki kez basılırsa bile tek sipariş; yazılanlar kaybolmaz",
      "Büyük yazılı, az düğmeli yönetim paneli: sıradaki iş kırmızı görünür, her adım geri alınabilir",
      "Yıldız ve yorumlar yalnızca teslim edilmiş siparişten yazılır; kötü yorum da yayınlanır, dükkân altına cevap yazar",
      "Adını taşla yaz: tarayıcıda kendi mozaiğini yapıp paylaşma",
    ],
    href: "https://asihatay.vercel.app/",
    ctaLabel: "Siteyi dene",
    websiteUrl: "https://asihatay.vercel.app/",
    images: [
      {
        src: "/project-previews/asi-hatay.jpg",
        caption: "Ana sayfa: Antakya'nın \"Neşeli ol, hayatını yaşa\" mozaiğinden esinle çizilen kapak",
      },
      {
        src: "/project-previews/asi-hatay-urunler.jpg",
        caption: "Evde yapılanlar: birim fiyat, en yakın teslim günü ve son sipariş saati",
      },
      {
        src: "/project-previews/asi-hatay-mozaik.jpg",
        caption: "Adını taşla yaz: yazdığın kelime taş taş mozaiğe dönüşür",
      },
      {
        src: "/project-previews/asi-hatay-panel.jpg",
        caption: "Yönetim paneli, örnek siparişlerle: bugün yapılacaklar sırayla görünür",
      },
    ],
    tone: "red",
  },
  {
    id: "ay-sonu",
    category: "web",
    tags: ["Canlı Market Verisi", "Yaşam Maliyeti", "Otomatik Cron", "React"],
    title: "Ay Sonu — Asgariye Sığdır",
    hook: "Asgari maaşla çalışan 1 kişi ay sonunu getirebilir mi? 2026 net asgari ücretini günlük otomatik güncellenen gerçek Türk market fiyatları, kira ve faturalarla dene.",
    description:
      "2026 net asgari ücretini (₺28.075,50) BİM, A101, ŞOK, Migros, CarrefourSA, Tarım Kredi, Hakmar ve İstanbul Halk Ekmek'ten günlük otomatik güncellenen (marketfiyati.org.tr + GitHub Actions) gerçek fiyatlarla harcamaya çalıştığın etkileşimli yaşam maliyeti simülatörü. Kira, elektrik-su-doğalgaz-telefon-internet faturaları, ulaşım, sağlık, hijyen ve temel mutfaktan oluşan 232 gerçek fotoğraflı ürün içerir. Her ürünün fiyatına tıklayıp kendi kiranı veya yerel market fiyatını girebilir, tek tıkla ortalama fiyata dönebilir, her kartta canlı birim fiyat + fiyat×adet satır toplamını görebilir, bakiye sıfırlandığında kredi kartıyla eksiye düşme takibi yapabilir ve ay sonu gider fişini PNG (Story) olarak indirebilirsin.",
    platform: "Web (React 18, TypeScript, Vite & GitHub Actions)",
    status: "Canlı Web Sürümü · v1.0",
    role: "Konsept · Canlı market veri boru hattı · Fiyat otomasyonu · UI/UX tasarım",
    tools: ["React", "TypeScript", "Vite", "marketfiyati.org.tr API", "GitHub Actions", "Canvas PNG"],
    highlights: [
      "Günlük otomatik fiyat güncellemesi: marketfiyati.org.tr resmi verisi ve İstanbul Halk Ekmek 2026 fiyatlarıyla 7 zincir marketi karşılaştıran GitHub Actions veri akışı",
      "1 kişilik gerçek yaşam odağı: 232 gerçek fotoğraflı kalem — kira, elektrik/su/doğalgaz/telefon/internet faturaları, ulaşım, sağlık, kişisel bakım ve temel mutfak ürünleri",
      "Kişiselleştirilebilir bütçe & canlı hesap: her ürünün fiyatını inline düzenleme + tek tıkla ortalama fiyata dönüş, kart üzerinde canlı birim fiyat + fiyat×adet satır toplamı",
      "Eksiye düşme (Kredi Kartı Borcu) modu, tek tıkla 1 Aylık Temel Sepet ön ayarı ve paylaşılabilir termal gider fişi PNG (Story) dışa aktarımı",
    ],
    href: "https://ay-sonu.vercel.app/",
    ctaLabel: "Bütçeyi Dene",
    websiteUrl: "https://ay-sonu.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/ay-sonu",
    images: [
      {
        src: "/project-previews/ay-sonu.png",
        caption:
          "Ay Sonu ana ekranı: temel geçim kalemleri önde sıralama, inline düzenlenebilir özel fiyatlar ve kart üzerinde canlı fiyat × adet satır toplamları",
      },
      {
        src: "/project-previews/ay-sonu-debt.png",
        caption:
          "1 Aylık Temel Sepet & Kredi Kartı Borcu modu: kira, faturalar ve 30 günlük temel mutfak eklendiğinde canlı eksi bakiye takibi",
      },
    ],
    tone: "green",
  },
  {
    id: "mizan",
    featured: true,
    category: "web",
    tags: ["Ölçü & Kalibrasyon", "Geometri", "CIE ΔE", "Web Audio"],
    title: "MİZAN",
    hook: "Cetvel, pergel, renk ölçer ve kronometre olmadan insan gözünün, kulağının ve zaman algısının gerçek hata payını ölçen 10 aşamalı kalibrasyon laboratuvarı.",
    description:
      "Her turda hedefi rastgele yenilenen 10 farklı algı ve hassasiyet aletini İsviçre kumpası estetiğinde bir araya getiren etkileşimli web laboratuvarı. Serbest çizimde daire, eşkenar/ikizkenar/dik üçgen, kare ve dikdörtgenleri yön veya boyut dayatmadan gerçek iç açıları ve kenar oranlarıyla değerlendirir; açı kumpası, merkez/altın oran (φ), paralel/dik eksen, ızgarasız alan eşitleme, CIE L*a*b* ΔE renk spektrometresi, 5×5 ton matrisi, 1. saniyede kararan kör kronometre, Web Audio ritim metronomu ve optik kerning testleriyle her hamlede doğrunun üstüne hata vektörünü çizer. 10 ölçüm sonunda 10 eksenli SVG radar grafiği ve döküm tablosuyla yazdırılabilir kalibrasyon raporu üretir.",
    platform: "Web (React 19, TypeScript, Canvas 2D & Web Audio)",
    status: "Canlı Web Sürümü · v1.0",
    role: "Konsept · Geometri & renk bilimi algoritmaları · Web Audio · UI/UX tasarım",
    tools: ["React 19", "TypeScript", "Canvas 2D", "CIE L*a*b*", "Web Audio API", "Vite"],
    highlights: [
      "Yön, çevirme ve boyut bağımsız serbest çizim çözücüsü: konveks zarf ve iç açı/kenar oranı analiziyle daire, eşkenar/ikizkenar/dik üçgen, kare ve dikdörtgen ölçümü",
      "Geometri ve optik aletleri: rastgele açılı kumpas, çift yönlü altın oran (0,618 / 0,382) ve ağırlık merkezi, paralel/90° dik eksen, alan tartısı, CIE ΔE renk spektrometresi ve 5×5 ton matrisi",
      "Zaman ve tipografi aletleri: 1. saniyede kararan kör kronometre, 4 vuruş Web Audio metronom ritim testi ve asimetrik kaydırıcılı optik kerning testi",
      "Her ölçüm sonunda gerçek hedef overlay'i + yüzdelik hata payı; 10 test sonunda 10 eksenli SVG radar grafiği, unvan ve kopyalanabilir/yazdırılabilir kalibrasyon raporu (TR / EN)",
    ],
    href: "https://mizan-lab-inky.vercel.app/",
    ctaLabel: "Laboratuvarı Aç",
    websiteUrl: "https://mizan-lab-inky.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/mizan",
    images: [
      {
        src: "/project-previews/mizan.png",
        caption:
          "MİZAN ana ekranı: İsviçre hassas ölçüm aleti estetiğinde Vernier cetvel bandı ve 10 rastgele kalibrasyon aleti",
      },
      {
        src: "/project-previews/mizan-report.png",
        caption:
          "MİZAN Kalibrasyon Raporu: 10 eksenli SVG radar grafiği, en keskin duyu / gelişime açık alan özeti ve 10 testlik doğruluk tablosu",
      },
    ],
    tone: "blue",
  },
  {
    id: "how-to-spend-128b",
    featured: true,
    category: "web",
    tags: ["Etkileşimli Veri", "1:1 Ölçek", "Canlı Kur", "React"],
    title: "128 Mr $",
    hook: "128 milyar doları gerçek fiziksel boyutlarıyla (1:1 metre ölçeğinde) harcamaya çalıştığın, canlı kur ve 200 ₺ / $100 / 500 € banknot balya kuleli etkileşimli deneyim.",
    description:
      "128 milyar dolarlık devasa bir bütçeyi yalnızca soyut rakamlarla değil, doğrudan fiziksel ölçekle kavratan etkileşimli web uygulaması. 1,75 m insan silüetinin solunda seçili para biriminin en büyük kâğıt banknotuyla (200 ₺, $100 veya 500 €) kalan nakdin gerçek hacmi, tonajı ve her balyanın içerdiği net tutar (100 Mn ₺ → 10 Mr ₺) canlı olarak yükselir ve harcadıkça eş zamanlı erir. İnce belli çaydan Togg T10X'e, B-2 Spirit bombardıman uçağından 1915 Çanakkale Köprüsü'ne, Üç Boğaz Barajı'ndan tüm NBA ligine uzanan 270 kalemlik katalog ucuzdan pahalıya sıralanır; her ürün gerçek metre boyutlarıyla kategori bölgelerine dizilir ve doğrulanmış fiyat kaynak linkiyle gelir.",
    platform: "Web (React 19, TypeScript & Vite)",
    status: "Canlı Web Sürümü · v1.0",
    role: "Konsept · Veri kürasyonu & fiyat kaynakları · Ölçekli alan motoru · UI/UX tasarım",
    tools: ["React 19", "TypeScript", "Vite", "Canlı Döviz API", "SVG"],
    highlights: [
      "1,75 m insan referansının yanında gerçek hacimli 200 ₺ / $100 / 500 € banknot balya anıtı: kalan banknot adedi, tonaj, balya başı değer etiketi ve harcadıkça canlı erime",
      "10 kategoride ucuzdan pahalıya sıralı 270 ürün: Türkiye'ye özgü ikonlar, askeri mega makineler, mimari yapılar, uzay projeleri ve doğrulanmış HTTP 200 fiyat kaynak linkleri",
      "1:1 doğal ekran pikselli sonsuz gezinme & zoom alanı (10 cm'den kilometre ölçeğine): tüm ürünler insanın ayak tabanı hizasında (y = 0) ve düzenli kategori kümelerinde yerleşir",
      "Canlı USD / TRY / EUR döviz kuru, çift dilli (TR/EN) arayüz, kart üzerinde canlı adet × birim fiyat toplamı ve kopyalanabilir/yazdırılabilir harcama dökümü (Fiş)",
    ],
    href: "https://how-to-spend-128b.vercel.app/",
    ctaLabel: "Harcamaya Başla",
    websiteUrl: "https://how-to-spend-128b.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/how-to-spend-128b",
    images: [
      {
        src: "/project-previews/how-to-spend-128b.png",
        caption:
          "1:1 ölçekli alan: 1,75 m insanın solunda harcandıkça eriyen 200 ₺ banknot balya kulesi (her balya 10 Mr ₺), sağda Togg T10X ve M1A2 Abrams gerçek boyutlarıyla",
      },
      {
        src: "/project-previews/how-to-spend-128b-scale.png",
        caption:
          "Ucuzdan pahalıya 270 ürünlük katalog: canlı adet × birim fiyat toplamları, tıklanabilir kaynak linkleri ve mimari ölçek çubuğu",
      },
    ],
    tone: "amber",
  },
    {
    id: "simulab",
    featured: true,
    category: "science",
    tags: ["Hesaplamalı Fizik", "Kaos Teorisi", "Sayısal Analiz", "Doğrulama"],
    title: "SimuLab",
    hook: "Her sonucu ölçülüp kuramla karşılaştırılan, doğrulanmış sayısal çözücülü 3B salınım ve kaos laboratuvarı.",
    description:
      "Sönümlü ve sürülen yay–kütle osilatörünü ve 1–6 bağlantılı kaotik sarkaç zincirini tarayıcıda sabit adımlı Runge–Kutta (varsayılan RK4, 1 kHz) ve uyarlamalı Dormand–Prince yöntemleriyle çözen laboratuvar. Enerji defteri sayısal hatayı canlı gösterir; sanal ölçüm cihazları periyodu, genliği, sönümü, rezonans eğrisini, spektrumu, Lyapunov üstelini ve Poincaré kesitini kuramla yan yana verir. 14 doğrulama deneyi (67 ölçüt) tarayıcıda yeniden koşturulabilir; kuram, yöntem ve doğrulama, 147 kaynaklı iki dilli bir teknik rapor olarak uygulamanın içindedir.",
    platform: "Web (Next.js 15, React 19, Three.js & KaTeX)",
    status: "Canlı Web Sürümü · v2.1",
    role: "Hesaplamalı Fizik · Sayısal Yöntemler · Doğrulama · Ürün & UI/UX Tasarımı",
    tools: ["Next.js", "TypeScript", "Three.js", "Tailwind CSS", "KaTeX", "Vitest"],
    highlights: [
      "Beş integratör (açık Euler'den Dormand–Prince 5(4)'e) ve 60–2000 Hz sabit adım; enerji defteri kalıntısıyla sayısal hatanın canlı ölçümü",
      "1–6 bağlantılı sarkaç: ikiz yörünge, Benettin yöntemiyle Lyapunov üsteli, Poincaré kesiti ve normal modlar",
      "Sürülen osilatör: kapalı biçimli çözümle karşılaştırma, frekans yanıtı, genlik spektrumu ve Newton geri sıçramalı durdurucular",
      "14 doğrulama deneyi, 67 ölçüt ve 154 otomatik sınama; tahmin–gözlem–açıklama düzeninde 9 deney föyü",
      "WCAG 2.2 AA hedefli arayüz: klavyeyle kamera ve kütle seçimi, MathML formüller, Türkçe ve İngilizce",
    ],
    href: "https://simulab-drab.vercel.app",
    ctaLabel: "Laboratuvarı Aç",
    websiteUrl: "https://simulab-drab.vercel.app",
    sourceUrl: "https://github.com/cayankuzu/SimuLab",
    images: [
      {
        src: "/project-previews/simulab.png",
        caption: "Kaotik çift sarkaç: ikiz yörüngenin ayrılması, Lyapunov üsteli kestirimi, Poincaré kesiti ve normal modlar",
      },
      {
        src: "/project-previews/simulab-oscillator.png",
        caption: "Rezonansta sürülen osilatör: kuramsal ve ölçülen frekans yanıtı, genlik spektrumu ve parametre paneli",
      },
    ],
    tone: "amber",
  },
  {
    id: "life-of-a-photon",
    featured: true,
    category: "science",
    tags: ["Özel Görelilik", "Optik", "WebGL", "Three.js"],
    title: "Life of a Photon",
    hook: "Işık hızının %99,999'una kadar hızlanan bir yolcunun gördüğünü gerçek zamanlı gösteren birinci şahıs özel görelilik simülasyonu: öne toplanan cadde, Doppler renkleri ve görünür hâle gelen ısı ışığı.",
    description:
      "Einstein'ın 16 yaşında sorduğu 'Bir ışık ışınını kovalasaydım ne görürdüm?' sorusunu fiziğin izin verdiği ölçüde yanıtlar. Gece caddesinde durgun hâlden 0,99999 c'ye kadar hızlanan bir gözlemcinin gördüğü görüntü; kesin relativistik ışık sapıncı, Doppler kayması, ışınım parlaklığının Lorentz dönüşümü, CIE 1931 renk eşleme fonksiyonları ve Planck yasasıyla piksel piksel hesaplanır. 'Görülen' ve 'ölçülen' görünümlerin yanında, tez düzeyinde iki dilli bir bilimsel analiz ve ekrandaki her şeyi çocuk diliyle anlatan canlı bir açıklama paneli vardır: anlattığı şeyi görüntüde işaretler ve dokuz duraklı rehberli bir turla hız aralığını baştan sona gezdirir.",
    platform: "Web (Next.js, React Three Fiber, WebGL 2)",
    status: "Canlı Web Sürümü · v1.0",
    role: "Görelilik ve renk bilimi modellemesi · GLSL gölgelendiricileri · UI/UX tasarım",
    tools: [
      "Three.js",
      "WebGL 2 / GLSL",
      "React Three Fiber",
      "Next.js",
      "TypeScript",
      "KaTeX",
      "Vitest",
    ],
    highlights: [
      "Kesin relativistik ışık sapıncı: 0,99999 c'de bütün ön yarıküre 0,26°'lik bir koniye sığar",
      "Her ışık kaynağının tayfı Doppler kaymasından sonra CIE 1931 gözlemcisiyle tümlenir: LED'lerin Doppler gökkuşağı halkası, 0,2 c'de yeşile dönen kırmızı trafik ışığı",
      "15 °C'lik caddenin görünmez ısı ışığı hız arttıkça önde kızıl, sonra beyaz parlar; 0,995 c'nin üstünde Güneş yüzeyinden parlaktır",
      "77 kaynaklı, tez düzeyinde iki dilli bilimsel analiz",
      "'Neden böyle görünüyor?' paneli: o an görüleni ilkokul diliyle anlatır, ekrandaki her nesneyi ve göstergeyi açıklar, anlattığını görüntüde işaretler; rehberli tur ve iki küçük çizim",
    ],
    href: "https://life-of-photon.vercel.app/",
    ctaLabel: "Simülasyonu Başlat",
    websiteUrl: "https://life-of-photon.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/LifeOfPhoton",
    images: [
      {
        src: "/project-previews/life-of-photon-tour-ring.png",
        caption: "Rehberli turun 5. durağı, 0,99 c: bütün ön yarıküre 8,1°'lik bir koniye sığar; işaretli Doppler gökkuşağı halkası, ortada ortamın ısıl ışıması",
      },
      {
        src: "/project-previews/life-of-photon-tour-signal.png",
        caption: "Turun 2. durağı, 0,2 c: dalgalara doğru gidildiği için kırmızı trafik ışığı yeşil görünür; işaret ışığın kendisini gösterir",
      },
      {
        src: "/project-previews/life-of-photon-inventory.png",
        caption: "'Ekranda neler var?': sahnedeki her nesne ve her gösterge sade dille açıklanır; seçilen Ay görüntüde işaretlenir",
      },
      {
        src: "/project-previews/life-of-photon-analysis.png",
        caption: "Bilimsel analiz: Lorentz itmesi, öz zaman ve hızlılık; numaralı denklemler, şekiller ve kaynakçalı iki dilli metin",
      },
    ],
    tone: "blue",
  },
  {
    id: "event-horizon",
    featured: true,
    category: "science",
    tags: ["Genel Görelilik", "Kara Delik", "WebGL 2 / GLSL", "Astrofizik"],
    title: "Event Horizon",
    hook: "Gerçek Kerr uzay-zaman bükülmesini, Stephen Hawking'in olay ufku fiziğini ve 3B NASA Uzay Mekiği'nin kara deliğe düşerken canlı spagettileşmesini gösteren genel görelilik simülatörü.",
    description:
      "Tarayıcıda piksel piksel 3B null jeodezik ışın izleme yapan gerçek zamanlı Genel Görelilik ve Kerr/Schwarzschild kara delik simülatörü. Hacimsel GRMHD birikim diski, karanlık soğurucu toz şeritleri, HDR optik bloom + AgX ton eşleme, göreli Doppler ışıması (I ∝ g⁴), Bardeen'in D-şekilli Kerr gölgesi, Blandford–Znajek kutup jetleri ve 3B Flamm Paraboloidi uzay-zaman hunisini canlı hesaplar. Aşağı kaydırdıkça gerçek 3B NASA Uzay Mekiği'nin (Space Shuttle Orbiter) burnu 1/r³ Weyl eğrilik tensörüyle GPU'da doğrusal olmayan biçimde spagettiye uzar, kanatları sıkışır ve kopan kızgın parçacıklar kara deliğe dökülür. Cygnus X-1, Sagittarius A*, M87* ve TON 618 arasında anlık kıyaslama, Hawking Dış Gözlemci / Öz Zaman (τ) / Kokpit modları, 5 kademeli görüntü kalitesi ve herkesin anlayacağı basit anlatımlı 10 bölümlü + 14 hakemli kaynaklı iki dilli rehber içerir.",
    platform: "Web (React 19, Three.js, WebGL 2 / GLSL & KaTeX)",
    status: "Canlı Web Sürümü · v1.0",
    role: "Genel görelilik & astrofizik modellemesi · GLSL ışın izleyici · 3B deformasyon · UI/UX",
    tools: [
      "TypeScript",
      "Three.js",
      "WebGL 2 / GLSL",
      "React 19",
      "Vite",
      "KaTeX",
      "Vitest",
    ],
    highlights: [
      "Gerçek zamanlı 3B Schwarzschild/Kerr jeodezik ışın izleme: HDR hacimsel GRMHD birikim diski, Beer–Lambert toz şeritleri, n=1/n=2 foton halkası, AgX ton eşleme ve Blandford–Znajek kutup jetleri",
      "3B NASA Uzay Mekiği üzerinde doğrusal olmayan GPU Weyl spagettileşmesi (onBeforeCompile), 460 parçacıklı gelgit parçalanma enkaz akışı, kızıla kayma ve zaman genişlemesiyle yavaşlayıp donan kanat flaşörleri",
      "4 gerçek kara delik (Cygnus X-1, Sagittarius A*, M87*, TON 618), 3 gözlem çerçevesi (Hawking Dış Gözlemci, Öz Zaman τ ile r→0 iç düşüş, Kokpit), 3B Flamm uzay-zaman hunisi ve 5 kademeli görüntü kalitesi",
      "İlkokul düzeyinde anlaşılır 'Basitçe Anlatırsak' kutuları + KaTeX formülleri + kanıtlanmış veriler ile açık hipotezleri ayıran 10 bölümlü ve 14 tıklanabilir akademik kaynaklı iki dilli (TR/EN) rehber; 12 analitik birim testi",
    ],
    href: "https://event-horizon-rouge.vercel.app/",
    ctaLabel: "Simülasyonu Başlat",
    websiteUrl: "https://event-horizon-rouge.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/event-horizon",
    images: [
      {
        src: "/project-previews/event-horizon-hero.png",
        caption: "Cygnus X-1 (a* = 0,998): D-şekilli Kerr gölgesi, sol mavi-beyaz / sağ kızıl Doppler birikim diski, Blandford–Znajek kutup jeti ve 3B NASA Uzay Mekiği",
      },
      {
        src: "/project-previews/event-horizon-spaghetti.png",
        caption: "Canlı doğrusal olmayan GPU Weyl spagettileşmesi: mekiğin burnu 1/r³ çekim farkıyla ince parlayan bir filamente uzarken kanatlar içe sıkışıyor ve kızgın parçalar kopuyor",
      },
      {
        src: "/project-previews/event-horizon-guide.png",
        caption: "3B Flamm Paraboloidi uzay-zaman bükülme hunisi ve herkes için sade anlatımlı, KaTeX formüllü, 14 hakemli kaynaklı iki dilli Bilimsel Rehber",
      },
    ],
    tone: "blue",
  },
  {
    id: "pulse-plus",
    featured: true,
    category: "science",
    tags: ["Akustik Fizik", "Kirchhoff–Love PDE", "Chladni Plakası", "Web Audio"],
    title: "PULSE+",
    hook: "Dümdüz, kesiksiz bir metal plaka üzerinde gerçek Kirchhoff–Love eğilme dalgalarının girişimiyle 45.000+ serbest kum taneciğini rakamlara, kelimelere ve çizimlere dönüştüren akustik fizik laboratuvarı ve şifre oyunu.",
    description:
      "25×25 cm × 1,5 mm serbest kenarlı düz elastik plaka üzerinde 4. mertebe Kirchhoff–Love plaka denklemini (ρh ∂²w/∂t² + D∇⁴w + c ∂w/∂t = F) 266+ Euler–Bernoulli özmoduyla çözen gerçek zamanlı dijital ikiz. Plaka üzerinde hiçbir oluk, 7-segment çubuk veya referans çizgi yoktur: 16 doğal özmod bandından hedefe göre uyarlanan en iyi 8 (veya 10) frekans seçilir ve Minimax-Barrier Adam ters dalga optimizasyonuyla kenar piezolarının karmaşık genlik/faz matrisi hesaplanır. Rakamın içinde yıkıcı girişimle sessiz düğüm vadileri (I ≈ 0) kurulurken, dış alanda I ≥ 0,48 engeli korunarak başıboş kum lekeleri yok edilir. 45.000–85.000 3B balistik kum taneciği yalnızca yerel plaka ivmesini (Γ = a/g > 1) ve şiddet gradyanını (−∇I) hissederek şekli kendiliğinden oluşturur. Arka planı kapatmadan yan yana genişleyen Fizik Laboratuvarı'nda her frekans kanalının şiddeti (%0–%200) ve gerçek Hz değeri ayrı ayrı değiştirilip sıfırlanabilir; 8 seviyeli Akustik Şifre Kırıcı oyunu, 35 adet (?) bilgi balonu, ilkokul düzeyinden 8 hakemli makaleye uzanan iki dilli (TR/EN) rehber ve gerçek 6/8/16 kanallı USB ses kartı + amfi prototipi için Kanal CSV çıktısı içerir.",
    platform: "Web (ES Modülleri, Web Worker, Web Audio API & Canvas 2D)",
    status: "v1.0 · Kaynak kodu açık",
    role: "Akustik plaka fiziği & ters dalga çözücüsü · 3B granüler kum simülasyonu · Web Audio · UI/UX",
    tools: [
      "JavaScript (ES Modules)",
      "Web Workers",
      "Web Audio API",
      "Canvas 2D",
      "Kirchhoff–Love PDE",
      "Adam Optimizer",
    ],
    highlights: [
      "NASA SP-160 (Leissa, 1969) ile doğrulanmış serbest kenarlı Kirchhoff–Love çözücüsü (λ₁,₁ = 13,89 vs. referans 13,49) ve 4 gerçek malzeme (Alüminyum 6061-T6, Pirinç C260, Çelik 304, Akrilik PMMA)",
      "2 aşamalı hedefe uyarlanan frekans seçimi + Minimax-Barrier Adam ters dalga sentezi: 8 Piezo ev prototipinde ~%89 IoU (14,3× kontrast), 16 Piezo'da ~%95 IoU (19,0× kontrast), 40 Piezo'da ~%98 IoU ve 1 Hoparlör simetri sınırı kanıtı (~%16 IoU)",
      "Arka planı karartmadan yan yana genişleyen Fizik Lab: her kanal için bağımsız şiddet (%0–%200) ve Web Worker'da gerçek Kirchhoff–Love Green alanını anında yeniden hesaplayan Hz ince ayarı, tekil (↺) ve toplu sıfırlama",
      "45.000–85.000 3B balistik kum taneciği, canlı çok kanallı Web Audio ses sentezleyici, 8 seviyeli Lorentzian rezonans şifre oyunu, 35 adet (?) açıklama balonu, 8 hakemli kaynaklı iki dilli (TR/EN) basit + bilimsel rehber ve gerçek donanım Kanal CSV/JSON çıktısı",
    ],
    sourceUrl: "https://github.com/cayankuzu/pulse-plus",
    images: [
      {
        src: "/project-previews/pulse-plus-hero.png",
        caption: "Stüdyo görünümü: çizgisiz düz metal plaka üzerinde 16 kenar piezonun 8 eşzamanlı frekans girişimiyle (baskın 1940 Hz · Mod 2,6 · %93,1 IoU · 15,4× kontrast) serbest kumda oluşan '3' rakamı",
      },
      {
        src: "/project-previews/pulse-plus-lab.png",
        caption: "Arka planı kapatmadan yan yana genişleyen Fizik Laboratuvarı: her frekans kanalı (F1–F8) için bağımsız şiddet (%0–%200), gerçek zamanlı Kirchhoff–Love Hz ayarı ve tekil (↺) sıfırlama masası",
      },
      {
        src: "/project-previews/pulse-plus-guide.png",
        caption: "'Nasıl Çalışır?' iki dilli (TR/EN) rehber: ilkokul düzeyinde trambolin ve gürültü engelleyici kulaklık benzetmeleri, duran dalga SVG şeması, formülsüz/tam bilimsel okuma modu ve 8 hakemli makale",
      },
    ],
    tone: "amber",
  },
  {
    id: "stack-drift",
    featured: true,
    category: "game",
    tags: ["Drift", "Açık Şehir", "Yıkım"],
    title: "STACK DRIFT",
    hook: "Açık şehirde drift at, makas at, polisi atlat. Direksiyondaki piksel yüz her çarpmada biraz daha dağılıyor.",
    description:
      "Windows ve Android için ücretsiz indirilen açık şehir drift, yıkım ve polis kaçışı oyunu; korku tonunda ve bol kanlı. Islak, neon ışıklı gece şehrinde her arabanın kendi ağırlığı, sesi ve yol tutuşu var; çarptıkça kaportası göçer, kokpitte sürücünün ellerini görürsün. Gerçek lastik modeline dayanan sürüşte araba kendi kendine kaymaz: drift Space ile başlar, gazla sürer, açısı direksiyonla ayarlanır. Altı sürücünün gerçek zamanlı hesaplanan üç boyutlu piksel yüzleri kanlanır, acı çeker ve her ana göre konuşur. Makas, drift ve yıkım kombo çarpanını büyütür; gösterge dolunca öfke modu açılır. Polis duran arabayı kuşatıp yakalar, beş yıldızda helikopter gelir. Görevler, rütbeler ve araç yükseltmeleri var; Günün Avı herkese aynı aracı, aynı kuralı ve 90 saniyeyi verir. Her turun en iyi 12 saniyesi paylaşılabilir dikey klibe, skor da arkadaşa gönderilen bir meydan okuma bağlantısına dönüşür. Dört atmosfer; takip, kokpit ve kuşbakışı kamera; Türkçe ve İngilizce. Kan seviyesi ayarlardan kapatılabilir.",
    platform: "Windows PC · Android · Tek oyunculu · 18+",
    status: "Yayında · v1.2.0 · Ücretsiz",
    role: "Bağımsız oyun tasarımı · Araç fiziği, şehir simülasyonu ve gerçek zamanlı yüz çizimi",
    tools: ["Three.js", "WebGL2", "React 19", "TypeScript", "Blender", "Electron", "Capacitor"],
    highlights: [
      "Gerçek lastik modeline dayanan sürüş: Space ile başlayan, gazla sürdürülen, ters direksiyonla tutulan drift; makas, kombo ve öfke modu",
      "Işın yürütme (ray marching) gölgelendiricisiyle çizilen altı piksel sürücü yüzü: yaralanan, konuşan, ölürken yakın plana giren portreler",
      "Her turdan otomatik 12 saniyelik dikey klip, skor kartı ve meydan okuma bağlantısı; 18 araç, görevler ve her gün değişen Günün Avı",
    ],
    href: STACK_DRIFT_ITCH_URL,
    ctaLabel: "itch.io'da indir",
    sourceUrl: "https://github.com/cayankuzu/stack-drift",
    images: [
      {
        src: "/project-previews/stack-drift-gece-drift.jpg",
        caption: "Islak asfaltta gece drifti: neon tabelalar yola yansıyor",
      },
      {
        src: "/project-previews/stack-drift-kokpit.jpg",
        caption: "Kokpit: sürücünün elleri, çalışan göstergeler ve dikiz aynası",
      },
      {
        src: "/project-previews/stack-drift-yikim.jpg",
        caption: "Yağmurda polis helikopterinin ışığı altında, yıkılan binanın parçaları arasında",
      },
      {
        src: "/project-previews/stack-drift-garaj.jpg",
        caption: "Garaj: sürücü, araç, yükseltmeler, görevler ve Günün Avı",
      },
    ],
    tone: "violet",
  },
  {
    id: "beatter",
    featured: true,
    category: "game",
    tags: ["Yapay zekâ", "Bilgisayarlı Görü", "Oyun Teorisi"],
    title: "beaTTer",
    hook: "Kamera karşısında oynanan taş kağıt makas: parmakların daha havada açılırken hamleni okuyor ve cevabını elin inmeden kilitliyor.",
    description:
      "Kameraya karşı gerçek elinle oynanan taş kağıt makas. Oyun elini MediaPipe ile izler; küçük bir sinir ağı parmakların havadaki gidişinden hamleni tahmin eder, yapay zekâ da cevabını elin inmeden SHA-256 ile kilitler. Tur bitince kilit açılır ve kararın sonradan değişmediği gösterilir. Hakem yapay zekânın hamlesine bakmaz: Turnuva kuralında yapay zekâ geçerli bir turu kural gereği kaybetmez; el indikten sonra açılan hamle faul sayılır ve tur yinelenir. Turlar düğmeye basmadan sürer. Kamera yoksa oyun sentetik bir elle izlenebilir. Sayıların tamamı simülasyondur; gerçek oyuncu verisi, tek kişinin ilk kamera denemeleriyle sınırlıdır. Kamera görüntüsü cihazdan çıkmaz.",
    platform: "Web (bilgisayar · tablet · telefon) · Kamerayla ya da kamerasız demo",
    status: "Canlı Web Sürümü · v5.0.0",
    role: "Algoritma ve oyun teorisi · Bilgisayarlı görü · Kriptografik taahhüt · UI/UX · Tez",
    tools: [
      "MediaPipe Tasks Vision",
      "JavaScript (ES modülleri)",
      "Web Crypto · SHA-256",
      "WebGL2",
      "Web Audio API",
      "Node.js test koşucusu",
    ],
    highlights: [
      "Erken karar: hamle, el inmeden SHA-256 ile kilitlenir; tur sonunda kilit açılır ve doğrulanır",
      "Parmakları kare kare okuyan öngörü ağı: doğru tahmin inişten ortanca 151 ms önce oturuyor, önceki sürümde 131 ms (simülasyon, 14 koşul)",
      "Turnuva kuralında geçerli turda kayıp yok: 16 000 oturumluk saldırı sınamasında 18 640 geçerli turda sıfır (simülasyon)",
      "Baştan yazılan arayüz: solda sen, sağda üç boyutlu robot el; telefondan 4K ekrana 20 boyutta denetlendi",
      "135 otomatik test, tur ayrıntısı, laboratuvar ve Türkçe tez; istatistik paylaşımı isteğe bağlı ve varsayılan olarak kapalı",
    ],
    href: "https://beatter.vercel.app/",
    ctaLabel: "Arenada Oyna",
    sourceUrl: "https://github.com/cayankuzu/beaTTer",
    images: [
      {
        src: "/project-previews/beatter-v5-result.png",
        caption: "Kamerasız demo (sentetik el): yapay zekâ kağıdı inişten 130 ms önce, hamlenin %34'ü oluşmuşken okudu ve makası kilitledi",
      },
      {
        src: "/project-previews/beatter-v5-lock.png",
        caption: "Vuruş sürerken: el daha havada, yapay zekânın kararı kilitli, inişe yaklaşık 217 ms var",
      },
      {
        src: "/project-previews/beatter-v5-report.png",
        caption: "Tur ayrıntısı: ilk tahmin, karar anı ve kilidin doğrulanması",
      },
      {
        src: "/project-previews/beatter-v5-lab.png",
        caption: "Laboratuvar: 13 sentetik turun skoru, karar zamanı ve tahmin kalitesi; güven aralıkları ve simülasyon etiketiyle",
      },
    ],
    tone: "amber",
  },
  {
    id: "battle-ground",
    featured: true,
    category: "game",
    desktopOnly: true,
    tags: ["3B Simülasyon", "Three.js", "Taktik Sandbox", "WebGL"],
    title: "Battle Ground",
    hook: "117 gerçek 3B birimi sahneye boya, 6 görsel mod arasında canlı dönüştür ve gerçek fizik verileriyle hesaplanan orduları çarpıştır.",
    description:
      "Tarayıcıda çalışan gerçek zamanlı 3B taktik savaş simülatörü. Her birimin varsayılan can, hasar, hız, zırh ve itme değerleri gerçek kütle (kg), hız (km/sa) ve kinetik/ısırık enerjisi (J/N) verilerinden hesaplanır. Ultra Realistik, Stilize, Feodal Manga, Voksel 3B ve Mimari CAD modlarının her biri kendi 3B model kütüphanesini kullanır ve mod değiştiğinde sahnedeki ordular canlı dönüşür; Karma mod ise tüm evrenleri tek arenada birleştirir. 14 özerk özel güç (canlı 3B kurbağaya dönüştürme, ilahi yıldırım, ejderha nefesi, ölü diriltme vb.), 4 cephe, 4 yapay zekâ protokolü, canlı birim denetçisi ve 13 hazır senaryo içerir.",
    platform: "Web · Masaüstü (Three.js, WebGL 2, TypeScript)",
    status: "Canlı Web Sürümü · v1.0",
    role: "Oyun tasarımı · 3B motor ve gölgelendiriciler · Bilimsel dengeleme · UI/UX",
    tools: ["TypeScript", "Three.js", "WebGL / GLSL", "Vite", "Web Audio API"],
    highlights: [
      "117 birim ve yapı (101 doğrulanmış CC0 GLB modeli + 16 prosedürel 3B yapı), en güçlüden en zayıfa otomatik sıralı ve gerçek zamanlı 3B stüdyo portreli",
      "6 oyun ve render modu (Karma, Ultra Realistik PBR, Stilize, Seinen Manga mürekkep/halftone, %100 Voksel 3B Bayer ve Mimari CAD) + sahnedeki orduların canlı mod dönüşümü",
      "14 stokastik özel güç: düşmanı 5,5 saniyeliğine canlı 3B kurbağaya çevirme (Polymorph), Gök Yargısı, Ejderha Nefesi, EMP, Sismik Sıçrama, Koçbaşı ezmesi ve manuel tetikleme",
      "Gerçek fizik verileriyle (65 ton / 12 MJ M1A2 Tank, 8,8 ton / 57 kN T-Rex, 18 mitolojik tanrı ve ejderha) karakter bazlı telemetri, 5 biyom, 13 senaryo ve iki dilli (TR/EN) arayüz",
    ],
    href: "https://battle-ground-xi.vercel.app",
    ctaLabel: "Arenada Oyna",
    websiteUrl: "https://battle-ground-xi.vercel.app",
    sourceUrl: "https://github.com/cayankuzu/battle-ground",
    images: [
      {
        src: "/project-previews/battle-ground-karma.png",
        caption: "Karma / Tüm Evrenler modu: Başmelek Seraph, Voksel Zeus, Shogun, M1A2 Tank, T-Rex ve Ejderhalar aynı 3B arenada çarpışıyor",
      },
      {
        src: "/project-previews/battle-ground-inspector.png",
        caption: "Ultra Realistik mod ve canlı birim denetçisi: özel güç tetikleme, kurbağaya dönüşmüş düşmanlar ve 18 mitolojik varlık kataloğu",
      },
      {
        src: "/project-previews/battle-ground-roster.png",
        caption: "Komuta paneli, kapanabilir hızlı başlat çubuğu ve 117 birimin güç sırasına göre dizildiği 3B portreli alt envanter barı",
      },
    ],
    tone: "red",
  },
  {
    id: "trai",
    featured: true,
    category: "web",
    tags: ["Yapay zekâ"],
    title: "trAI",
    hook: "Bir ürünü satın almadan önce kendi fotoğrafında ve farklı bedenlerde gör.",
    description:
      "Kontrollü katalogdan seçilen kıyafeti kullanıcının ön/arka fotoğraflarında yapay zekâyla görselleştiren mobile-first sanal prova MVP'si. Beden önerisi karar desteği sunar; sonuçlar isimli ve gruplu kombinlere kaydedilebilir.",
    platform: "Mobil öncelikli responsive web",
    status: "Kontrollü MVP · Canlı demo",
    role: "Ürün kurgusu ve UI/UX · Teknik geliştirme · AI entegrasyonu",
    tools: ["Next.js", "React", "TypeScript", "Supabase", "fal.ai"],
    highlights: [
      "Katalogdan seçilen kıyafetin kullanıcının ön ve arka fotoğrafında görselleştirilmesi",
      "Beden önerisiyle karar desteği; sonuçları isimli kombinlere kaydetme",
    ],
    href: "https://trai-theta.vercel.app/",
    ctaLabel: "Demoyu dene",
    sourceUrl: "https://github.com/cayankuzu/trAI",
    images: [
      {
        src: "/project-previews/trai.png",
        caption: "Açılış ekranı: ürünü kendi fotoğrafında dene",
      },
    ],
    tone: "red",
  },
  {
    id: "mrap",
    featured: true,
    category: "web",
    tags: ["Harita"],
    title: "MRAP",
    hook: "Şehrin sokaklarında rota çiz; kapattığın alanlar haritada sana ait olsun.",
    description:
      "Gerçek dünya haritasında rota kapatma, benzersiz alan sahipliği ve sosyal harita akışını birleştiren responsive web MVP'si. Demo modunda sanal konumla alan boyama, keşif akışı, sıralama ve profil deneyimleri denenebilir.",
    platform: "Responsive web · Harita tabanlı sosyal oyun",
    status: "MVP · Canlı demo",
    role: "Ürün ve oyun tasarımı · Harita deneyimi · Teknik geliştirme",
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "MapLibre GL",
      "Turf.js",
    ],
    highlights: [
      "Rota segmentleriyle alan kapatma, tekil sahiplik skoru ve tekrar boyamayı ayıran oyun kuralı",
      "Sanal konumla denenebilen demo modu; alan kartlarından oluşan keşif akışı ve sıralamalar",
    ],
    href: "https://mrap-eta.vercel.app/",
    ctaLabel: "Demoyu dene",
    sourceUrl: "https://github.com/cayankuzu/mrap",
    images: [
      {
        src: "/project-previews/mrap.png",
        caption: "Keşfet akışı: toplulukta boyanan alan kartları",
      },
    ],
    coverPosition: "center top",
    tone: "green",
  },
  {
    id: "bibish",
    featured: true,
    category: "game",
    desktopOnly: true,
    title: "Bibish",
    hook: "İki ordudan birine katıl; kaleleri ele geçir, araziyi boya ve açık alan savaşına yön ver.",
    description:
      "Kırmızı ve mavi takımların Bibish Adası'ndaki 10 karakol için savaştığı çevrimiçi WebGL FPS. Oyuncular ateşli ve yakın dövüş silahlarıyla çatışırken araziyi doğrudan takım renklerine boyar.",
    platform: "Web · Masaüstü",
    status: "Canlı",
    role: "Bağımsız oyun tasarımı · 3B istemci · Gerçek zamanlı backend",
    tools: ["JavaScript", "Three.js/WebGL", "WebSocket", "Cloudflare Workers"],
    highlights: [
      "Tek global odada 10 ele geçirilebilir karakol ve takım rengine boyanan arazi",
      "Savaş ve boyama modları: kale ele geçirmek yeni doğuş noktası açar, harita dolunca savaş biter",
    ],
    href: "https://bibish-iota.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/bibish",
    images: [
      {
        src: "/project-previews/bibish.png",
        caption: "Karakol çatışması ve canlı liderlik tablosu",
      },
    ],
    video: "/project-previews/videos/bibish-gameplay.mp4",
    tone: "lime",
  },
  {
    id: "speak-to-me",
    category: "game",
    desktopOnly: true,
    title: "Speak To Me",
    hook: "Ziyaretçi bir cümle söyler, sen aynısını onun aksanıyla söylersin. Tutturamazsan oda kırmızıya döner.",
    description:
      "Tek başına ya da çevrimiçi üç kişiye kadar oynanan sesli komedi oyunu. Ziyaretçi 4 numaralı odaya girer, oturur ve İngilizce bir cümle söyler; aynı cümleyi mikrofona onun aksanıyla söylersin. Oyun hem kelimeleri hem aksanı dinler: doğruysa yeşil ışık yanar, yanlışsa oda kıpkırmızı olur, ziyaretçi sana bir laf eder ve yeniden denersin. Üçüncü yanlışta eşyalar uçmaya başlar: terlik, domates, kırk sayfalık form, geri dönen bumerang. Masadaki arkadaşların eğilir ve güler. Hangi aksana benzediğini de söyler. 20 aksandan 40 ziyaretçi var; her biri İngilizceyi kendi ülkesinin şivesiyle, kendi esprileriyle ve bol abartıyla konuşur. Bazıları kılık değiştirir: şapkaya değil sese güven. Oda kodu göndererek arkadaşlarını çağırırsın, sesli sohbet oyunun içindedir. Vardiyanın sonunda en iyi ve en kötü denemen herkese dinletilir. Konuşma kontrolü oyuncunun kendi bilgisayarında, internetsiz çalışır. Oyun kendini günceller. Arayüz Türkçe ve İngilizce. itch.io'da 3.33 $ ve üzeri.",
    platform: "Windows PC · Çevrimiçi 1–3 oyuncu · Mikrofon gerekir",
    status: "Yayında · v1.3.0 · 3.33 $+",
    role: "Bağımsız oyun tasarımı · Konuşma ve aksan tanıma, 3B karakterler ve çevrimiçi ağ",
    tools: ["Godot 4.7.2", "GDScript", "Python", "Whisper", "wav2vec2", "ONNX Runtime", "Cloudflare Workers"],
    highlights: [
      "Kelimeleri ve aksanı ayrı ayrı dinleyen, internetsiz çalışan konuşma motoru: 20 aksan, birkaç saniyede karar",
      "Konuşurken ağzı oynayan, sevinen, laf atan ve kızınca eşya fırlatan 40 ziyaretçi; bazıları kılık değiştirir",
      "Oda koduyla üç kişiye kadar çevrimiçi oyun, oyun içi sesli sohbet ve vardiya sonunda dinletilen en iyi ve en kötü deneme",
    ],
    href: SPEAK_TO_ME_ITCH_URL,
    ctaLabel: "itch.io'da aç",
    purchase: { href: SPEAK_TO_ME_ITCH_URL, label: "Satın al (3.33 $+)", store: "itch.io" },
    images: [
      { src: "/project-previews/speak-to-me-tomato-v12.jpg", caption: "Olmadı: oda kırmızıya döner, Marco'nun domatesi yolda" },
      { src: "/project-previews/speak-to-me-slipper-v12.jpg", caption: "Kerem'in anneannesi de duydu, terlik geliyor" },
      { src: "/project-previews/speak-to-me-friends-v12.jpg", caption: "Çevrimiçi üç kişi aynı masada: arkadaşların yanında oturur" },
      { src: "/project-previews/speak-to-me-approved-v12.jpg", caption: "Oldu: yeşil ışık ve Anya'dan bir beğeni" },
    ],
    tone: "red",
  },
  {
    id: "raddy",
    featured: true,
    category: "game",
    desktopOnly: true,
    title: "RADDY",
    hook: "Biri sürer, biri haritayı okur. Dar ralli yollarında rakip ekipler, iki yönlü gerçek trafik ve her gün yeni bir yol.",
    description:
      "Altı oyuncuya kadar (üç iki kişilik ekip) çevrimiçi oynanan co-op ralli oyunu. Sürücü çamurlanan ön camın ardından yalnızca yola bakar; navigatör dizlerindeki gerçek kâğıt haritayı ve yol kitabını okur, kısayolu seçer, her tümseği, kavşağı ve keskin virajı kendi sesiyle söyler (oyun hiç konuşmaz); tam zamanında tek tuşa basınca not sürücünün ekranına düşer. Boş kalan arabalara rakip ekipler biner. v0.11 ile bütün oyun baştan yapıldı: içi dışı yeni araba, yeni orman, kanyon ve köyler, gerçek gökyüzü ve yıldızlar, gerçek motor kaydı; araba virajda yatar, frende dalar, rakipler 120 km/sa'i geçer. v0.12 ile geceyi yalnız kendi farların aydınlatır, harita kendi küçük lambasıyla okunur, eller direksiyonu gerçekten kavrar. 72 yeni yol var: Günlük Etap her gün başka bir yol, dünyadaki herkes için aynı. Üç ana etap, her biri bir yol ağı: ormanda Çam Yolu (4,5 km), çölde Kanyon Yolu (4,6 km) ve dağda Kartal Yuvası (4 km); dar ralli yolları, bedeli olan kısayollar, üç yol ağızları, yol gibi görünen çıkmazlar, etrafından dolaşılan kasabalar ve üç kemerli bir taş köprü. İki yönde gerçek trafik akar: her araba, dolmuş ve kamyon ağırlığı, yayları ve lastikleriyle gerçek bir araç; şeridini tutar, virajda yavaşlar, sollar, korna çalınca kenara çekilir, sert çarpınca enkaz olur. 120 Hz Jolt fiziği, dört sürüş hissi, göçük, çatlayan cam ve far, gevşeyen kaput; yağmurda çamura dönen ve tekerlek izi tutan yollar, sis, kar, kum fırtınası ve gündüzden geceye dört saat. Modem ayarı gerektirmeyen oda kodu, dünya sıralaması, kıl payı geçişler, hayalet araba, yarışın en iyi anını GIF olarak kaydetme, Ralli Hafta Sonu, bot yardımcı pilotlu tek kişilik mod, RADDY FM ve oyun içinden imzalı güncelleme. itch.io'da 3.33 $ ve üzeri tam sürüm.",
    platform: "Windows PC · Çevrimiçi 1–6 oyuncu · Tek kişilik",
    status: "Yayında · v0.12.0 · Tam sürüm 3.33 $+",
    role: "Bağımsız oyun tasarımı · Araç fiziği, trafik yapay zekâsı, prosedürel etaplar ve çevrimiçi ağ",
    tools: ["Godot 4.7.2", "GDScript", "Jolt Physics", "Cloudflare Workers", "WebRTC"],
    highlights: [
      "Sürücü + navigatör iş birliği: gerçek kâğıt harita, yol kitabı, trip metre, el işaretleri ve ekip içi sesli sohbet; ekranda mini harita ya da ok yok",
      "Üç yol ağı etabı, 72 yeni yol, rakip ekipler ve iki yönlü fizikli trafik: sollayan, kenara çekilen, enkaza dönen arabalar, dolmuşlar ve kamyonlar",
      "Oda koduyla 3 ekip, dünya sıralaması, hayalet araba ve tek kişilik mod; itch.io'da 3.33 $+ tam sürüm ve oyun içinden güncelleme",
    ],
    href: RADDY_ITCH_URL,
    ctaLabel: "itch.io'da aç",
    purchase: { href: RADDY_ITCH_URL, label: "Tam sürümü al (3.33 $+)", store: "itch.io" },
    images: [
      {
        src: "/project-previews/raddy-forest-dust.jpg",
        caption: "Altın saatte Çam Yolu: öndeki rakibin tozu ve ormanın içinden geçen toprak yol",
      },
      {
        src: "/project-previews/raddy-navigator.jpg",
        caption: "Navigatör koltuğu: kâğıt harita, yol kitabı ve tempo notları",
      },
      {
        src: "/project-previews/raddy-canyon-start.jpg",
        caption: "Kanyon Yolu: üç ekip start takının önünde",
      },
      {
        src: "/project-previews/raddy-snow.jpg",
        caption: "Karda Kartal Yuvası: tekerlek izleri ve korkuluklu dağ virajı",
      },
    ],
    tone: "red",
  },
  {
    id: "mort",
    featured: true,
    category: "game",
    tags: ["Korku", "Sürreal", "Birinci Şahıs"],
    desktopOnly: true,
    title: "MORT",
    hook: "Gece 03:13'te bir faks gelir. Bir zamanlar insan olan birinin adı yazar. Aklında tek bir çocuk oyunu kalmış: o oyunda yen, eve götür, yüzünü geri dik.",
    description:
      "Bir bedenin ihtiyaç duyduğu son iş üzerine sürreal bir birinci şahıs korku oyunu. Faksla gelen fotoğraftaki kişi artık insan değildir: onu avlar, torbalar, tam da yol sayılmayan bir yoldan kamyonla eve getirir, sonra morgda ailesi açık tabutta tanıyana kadar keser, diker ve boyarsın. On üçünün de aklında tek bir çocuk oyunu kalmış: kilisede heykel, sinemada saklambaç, sınıfta sandalye kapmaca, metroda yerden yüksek. Her gece tek kural, üç tur; kaybedersen üstüne koşar. Morgda işler sırayla gelir: fazlalıkları kes, açtığın yaraları dik, kafatasını düzelt, alnındaki gözü kapat, eski fotoğrafını yüzüne bastır; beden tam olarak senin verdiğin hasarı taşır. 13 gece, 13 tanık, her gece kendi kuralı olan başka bir yer ve 1971'de kimsenin konuşmak istemediği bir gece. Gerçek kabinli bir kamyon, camda kan ve 142 şarkılık absürt bir radyo. Türkçe ve İngilizce. 18 yaş ve üzeri içindir: kan, cesetler, vücut korkusu, yanıp sönen ışıklar ve ani sesler. itch.io'da Windows için tam sürüm 3.33 $ ve üzeri.",
    platform: "Windows PC · Tek oyunculu · 18+",
    status: "Yayında · v0.19.0 · Tam sürüm 3.33 $+",
    role: "Bağımsız oyun tasarımı · Birinci şahıs korku, araç sürüşü, morg sistemi ve shader'lar",
    tools: ["Godot 4.7.2", "GDScript", "GLSL Shaders", "Blender"],
    highlights: [
      "Av, yol, morg, açık tabut: her gece aynı bedenin peşinden dört ayrı iş; aile tabutta ne gördüğünü söyler",
      "13 gece, 13 yer, 13 çocuk oyunu: kuralı zaten biliyorsun, zor olan oynadığın kişi",
      "Verdiğin her hasar bedende kalır: açtığın yaraları kendin diker, yüzü eski fotoğrafına benzetirsin",
    ],
    href: MORT_ITCH_URL,
    ctaLabel: "itch.io'da aç",
    purchase: { href: MORT_ITCH_URL, label: "Tam sürümü al (3.33 $+)", store: "itch.io" },
    images: [
      {
        src: "/project-previews/mort-road-home.jpg",
        caption: "Eve dönüş yolu: kamyonun kabini ve yolun üstünde kararan güneş",
      },
      {
        src: "/project-previews/mort-lamp.jpg",
        caption: "İlk gece: tek lambanın altında, sırtı dönük bekleyen kasap",
      },
      {
        src: "/project-previews/mort-table.jpg",
        caption: "Morg masası: iş listesi, eski fotoğraf ve alnındaki göz",
      },
      {
        src: "/project-previews/mort-church.jpg",
        caption: "Üçüncü gece: çatısız kilise. Koro susunca kıpırdama",
      },
    ],
    tone: "red",
  },
  {
    id: "futbox",
    featured: true,
    category: "game",
    tags: ["Futbol", "Boks", "Çok Oyunculu"],
    desktopOnly: true,
    title: "FUTBOX",
    hook: "Yumruk atılabilen futbol: alev barını doldur, rakibi kaleye uçur. Adam gol sayılır.",
    description:
      "Birinci şahıs futbol, ama herkesin elinde boks eldiveni var. 3v3, 90 saniye, faul yok. İsabet eden her yumruk alev barını doldurur; bar dolunca topa vurursan alevli şut çıkar, adama vurursan uçar ve kaleye girerse gol sayılır. Yumruğun rakibi kaleye uçuracaksa direkler yanar: o an vur. Üst üste üç yumruk rakibi uçurur; alevli topa zamanında yumruk atan onu geri yollar. Son 15 saniyede herkesin alev barı hızla dolar. Beraberlikte kaleciler çıkar ve ilk gol maçı bitirir; her galibiyette rakipler güçlenir. OYNA'ya basınca doğrudan sahadasın: açılacak kilit, ezberlenecek kural yok. Arkadaşlarla oynamak için oda kurup 6 harfli kodu göndermek yeter; 8 kişiye kadar, boş yerleri botlar doldurur, sesli sohbet içindedir. Maçlar dolu tribünlü bir gece arenasında geçer: yumruk nereye değerse orası savrulur, alevli şut çimde yanık izi bırakır, formalar kumaş gibi sallanır ve kirlenir. Saha kenarında, yumruklayınca şarkı değiştiren, 290'dan fazla absürt Türkçe şarkılı bir radyo durur. Grafik ayarı Çok Düşük'ten Ultra'ya gider. Klavye ve fare ya da oyun kolu, Türkçe ve İngilizce. itch.io'da Windows için tam sürüm 3.33 $ ve üzeri.",
    platform: "Windows PC · Tek oyunculu ve çevrimiçi (8 kişiye kadar)",
    status: "Yayında · v0.24.1 · Tam sürüm 3.33 $+",
    role: "Bağımsız oyun tasarımı · Birinci şahıs futbol ve boks, bot yapay zekâsı, çevrimiçi odalar",
    tools: ["Godot 4.7.2", "GDScript", "WebRTC", "Cloudflare Workers", "Blender"],
    highlights: [
      "Adam gol: direkler yanınca vur, alevli yumrukla uçan rakip kaleye girerse gol; bir maç 90 saniye",
      "Darbe hissi: yumruk değdiği yeri savurur, nakavt olan yere yığılır, alevli şut çimi yakar",
      "6 harfli kodla çevrimiçi oda: 8 kişiye kadar, boş yerler botlarla dolar, odayı kuran çıkarsa maç sürer",
      "Galibiyet serisi: her galibiyette rakipler güçlenir",
    ],
    href: FUTBOX_ITCH_URL,
    ctaLabel: "itch.io'da aç",
    purchase: { href: FUTBOX_ITCH_URL, label: "Tam sürümü al (3.33 $+)", store: "itch.io" },
    images: [
      {
        src: "/project-previews/futbox-fire-punch.jpg",
        caption: "Alevli yumruk: rakip uçmak üzere",
      },
      {
        src: "/project-previews/futbox-flaming-goal.jpg",
        caption: "Alevli gol: topun geçtiği çim yandı",
      },
      {
        src: "/project-previews/futbox-man-flying.jpg",
        caption: "Gol tekrarı: yumruklanan rakip kaleye uçuyor",
      },
      {
        src: "/project-previews/futbox-full-time.jpg",
        caption: "Maç sonu: skor, nakavtlar ve galibiyet serisi",
      },
    ],
    tone: "red",
  },
  {
    id: "floor-13",
    featured: true,
    category: "game",
    tags: ["Korku", "3D", "Kısa Oyun"],
    desktopOnly: true,
    title: "FLOOR 13 (13. Kat)",
    hook: "Her katta kapıya bir komşun geliyor. Gerçekten o mu? Cevap onun evinde.",
    description:
      "Elektrik gitmiş bir apartmanda kapıcı Rıza'sın; bir tek asansör çalışıyor ve her katta tanıdığın biri yukarı çıkmak için bekliyor. Asansörden iner, elinde fenerle evini gezer, yüzü duran tek fotoğrafı bulursun. Sonra döner, kapıdakiyle karşılaştırır ve iki tuştan birine basarsın: içeri al ya da gönder. Her zaman iki taneler; öteki seninle birlikte evin içinde. Güvenli tek yer asansör: dışarıda yakalanırsan bedelini sana güvenen biri öder. Her evin kendi korkusu var (su, örümcek ağı, delikler, iğneler, böcekler, dar yerler, bebekler) ve çıkınca senin elinde kalır. Kurtardıkların komşularını tanır, fısıldarlarsa dinle. 13. katın düğmesi yok, asansör yine de oraya gider. İki ayrı son. Türkçe ve İngilizce; fare, klavye ve oyun koluyla oynanır. Windows için itch.io'da 3.33 $ ve üzeri.",
    platform: "Windows PC · Tek oyunculu",
    status: "Yayında · v5.0.0 · Tam sürüm 3.33 $+",
    role: "Bağımsız oyun tasarımı · Birinci şahıs korku, yüz ve hareket sistemleri, shader'lar",
    tools: ["Godot 4.7.2", "GDScript", "GLSL Shaders", "Blender"],
    highlights: [
      "Tek soru, iki tuş: kapıdaki gerçekten o mu? Bir gece on beş dakika kadar, sonrakinde başka evler ve başka insanlar",
      "1970'lerden kalma tek bir apartmanda on iki ev, her birinde başka bir fobi; hepsi Blender'da tek elden kuruldu",
      "Korku kendi eline bulaşıyor: ağ, kurtçuk, delikler, dikiş; evden çıkınca da orada kalıyor",
      "Komşular Türkçe ve İngilizce konuşur, dudakları oynar; konuşmalar yapay zekâ sesidir",
      "İlk açılışta bilgisayarı ölçer; zayıf bilgisayarda kendiliğinden hafif görüntüye geçer",
    ],
    href: "https://memode.itch.io/floor-13",
    ctaLabel: "itch.io'da aç",
    images: [
      {
        src: "/project-previews/floor-13-question.jpg",
        caption: "Kapıdaki soru: leke fotoğraftakiyle aynı tarafta mı? Sol tık alır, sağ tık gönderir",
      },
      {
        src: "/project-previews/floor-13-home.jpg",
        caption: "Deniz'in evi: cevap için bu ağların içinden geçmen gerek",
      },
      {
        src: "/project-previews/floor-13-spiders.jpg",
        caption: "Evdeki Deniz değilmiş: yüzünde gözler açılıyor, örümcekler onunla geliyor",
      },
      {
        src: "/project-previews/floor-13-corridor.jpg",
        caption: "Ferit hiçbir şeyi atamamış: koridor her adımda biraz daha daralıyor",
      },
      {
        src: "/project-previews/floor-13-caught.jpg",
        caption: "Nermin'in mutfağında yakalandın",
      },
      {
        src: "/project-previews/floor-13-thirteen.jpg",
        caption: "13. kat: fotoğraftaki sensin. Onlarla mı çıkarsın, burada mı kalırsın?",
      },
    ],
    tone: "red",
  },
  {
    id: "whats-in-the-box",
    featured: true,
    category: "game",
    desktopOnly: true,
    title: "What's in the box?",
    hook: "333.333 kapalı ayakkabı kutusu. Birinde 128 milyar dolar var; ötekilerde ne olduğunu açmadan bilemezsin.",
    description:
      "Tek tuşlu, kısa bir birinci şahıs korku komedisi. Loş bir depoda 333.333 kapalı ayakkabı kutusundan bir yığın var ve yapacağın tek şey vurmak. Yumrukla başlarsın; kutu açtıkça elindeki güç kendiliğinden büyür: çekiç, balta, altın terlik, bomba, kutulardan bir tornado, kara delik ve en sonunda tavandan inen, kamyon kadar anne terliği. Kutular biner biner uçar, yığın açtığın her deliğe kum gibi akar. İçlerinden tek terlikten file kadar saçma sapan 3D nesneler, hayvanlar ve devler çıkar; bazı kutular ayakkabılarını giyip kaçar. Dakikada iki kez de radyo susar ve korku kendi koluna gelir: örümcekler, kırkayak, kurtçuklar, iğne, dolanan bir piton, deride açılan delikler. Aynı tuşla silkeleyip atarsan beş saniye coşarsın; 12 korku türünün her biri kapatılabilir. Kutulardan birinde, her turda başka birinde, 128 milyar dolar oyun parası var; bulunca süre durur ve en iyi süren saklanır. Masadaki radyo stüdyonun Suno ile yapılmış 142 şarkısını çalar. Fobisi olanı gerçekten rahatsız etmek için yapıldı; 18 yaş ve üzeri. Windows için itch.io'da tam sürüm 3.33 $ ve üzeri.",
    platform: "Windows (itch.io) · Tek oyunculu",
    status: "Yayında · v0.7.0 · Tam sürüm 3.33 $+",
    role: "Bağımsız oyun tasarımı · Fizik, yıkım ve korku sistemleri",
    tools: ["Godot 4.7.2", "GDScript", "Jolt Physics"],
    highlights: [
      "Tek tuş, tek hedef: yumruktan anne terliğine kendiliğinden büyüyen sekiz güç; öğretmeye gerek yok",
      "Aynı anda yüzlerce uçan kutu ve kum gibi akan 333.333 kutuluk yığın; 142 özgün şarkılı 3D sesli radyo",
      "Low'dan Ultra'ya grafik ayarları, eski bilgisayarlar için OpenGL; oyunun içinden imzalı otomatik güncelleme",
    ],
    href: WHATS_IN_THE_BOX_ITCH_URL,
    ctaLabel: "itch.io'da aç",
    purchase: { href: WHATS_IN_THE_BOX_ITCH_URL, label: "Tam sürümü al (3.33 $+)", store: "itch.io" },
    downloadStatus:
      "Tam sürüm · Windows · 3.33 $ ve üzeri: 333.333 kutu, sekiz güç, bütün eşyalar ve korkular, 128 milyar dolarlık kutu ve 142 şarkı.",
    images: [
      {
        src: "/project-previews/whats-in-the-box-slipper.jpg",
        caption: "Son güç: kutu dağının karşısında sen ve anne terliği",
      },
      {
        src: "/project-previews/whats-in-the-box-arm.jpg",
        caption: "Radyo sustu, korku kolunda: sol tıkla silkele",
      },
      {
        src: "/project-previews/whats-in-the-box-money.jpg",
        caption: "128 milyar dolar bulundu: para denizi kutuların üstüne çıkıyor",
      },
    ],
    tone: "ink",
  },
  {
    id: "wheatever",
    featured: true,
    category: "game",
    tags: ["Co-op", "Soygun", "Komedi"],
    desktopOnly: true,
    title: "Wheatever",
    hook: "Kâğıt üzerinde dolu bir buğday ambarı. Siz kazarsınız, çukuru strafor kapatır, bekçi \"Hayırdır hemşerim?\" der.",
    description:
      "Bir ile üç kişi arasında oynanan, kısa ve sade bir co-op soygun komedisi. Tek iş var: ambardaki buğdayı kendi deponuza taşımak. Boş çuvalları ve straforu kamyona yükler, şehirden, gölün ve ayçiçeklerinin yanından geçen iki kilometrelik yoldan ambara gider, kürekle kazar, bekçi görmesin diye çukuru straforla kapatırsınız. Dolu çuvalları kamyona taşır, yolda kasadan düşeni geri koyar, döner, tek tek indirir ve yeniden gidersiniz. Para, dükkân ya da gece sayacı yok; gündüz ve gece kendi akar, soygun her saatte yapılır. Bekçi gelirse başına bir çuval geçirip kıpırdamazsın: bakar, şaşırır, gider. Yaklaşan bekçi elektroşokla çarpıp ellerini bağlar: yana kaç, zıpla ya da kay; bağlandıysan arkadaşın çözer. Kamyonun kasasına zıplayarak binilir, yükün gerçek ağırlığı vardır ve hızlı alınan virajda dökülür; kasadaki arkadaşın da virajı, tahtaları ve rüzgârı hisseder. Dönüşte mopedli bekçi dolu kamyonun peşine düşer; çuval kılığındaki arkadaşını da çuval gibi taşır, fırlatır, kamyona yüklersin. Kolay, Orta ve Zor modlarında bekçilerin sayısı ve dikkati değişir. Ambar boşalınca skandal gazeteye düşer: kim kaç çuval taşımış, kim kaç kez yakalanmış. Oda koduyla çevrimiçi ve sesli sohbetle ya da tek başına oynanır; bir iş yaklaşık bir saat sürer. Türkçe ve İngilizce. Oyundaki kişi, kurum ve olaylar hayal ürünüdür. itch.io'da Windows için tam sürüm 3.33 $ ve üzeri.",
    platform: "Windows PC · Çevrimiçi 1–3 oyuncu · Tek kişilik",
    status: "Yayında · v0.10.0 · Tam sürüm 3.33 $+",
    role: "Bağımsız oyun tasarımı · Fizikli taşıma, bekçi yapay zekâsı ve çevrimiçi ağ",
    tools: ["Godot 4.7.2", "GDScript", "Jolt Physics", "Blender", "Cloudflare Workers", "WebRTC"],
    highlights: [
      "Tek döngü, öğretmeye gerek yok: yükle, git, kaz, straforla kapat, dön, indir",
      "Fizikli şaka: çuvalı ya da arkadaşını fırlat, küreği savur, frene bas da mopedli bekçi kasaya yapışsın",
      "Açık çukuru arayan, gece fenerle gezen, elektroşokla çarpan bekçiler; kelepçeyi arkadaşın çözer, gazete en komik anlarının fotoğrafını basar",
    ],
    href: WHEATEVER_ITCH_URL,
    ctaLabel: "itch.io'da aç",
    purchase: { href: WHEATEVER_ITCH_URL, label: "Tam sürümü al (3.33 $+)", store: "itch.io" },
    images: [
      {
        src: "/project-previews/wheatever-zap-v10.jpg",
        caption: "Bekçinin elektroşoku: hırsız çarpıldı, kürek havada",
      },
      {
        src: "/project-previews/wheatever-moped-v10.jpg",
        caption: "Mopedli bekçi dolu kamyonun kasasından kancayla çuval çekiyor",
      },
      {
        src: "/project-previews/wheatever-road-v10.jpg",
        caption: "Ayçiçeklerinin arasından dönüş: kasada on dört çuval, yirmilik yer",
      },
      {
        src: "/project-previews/wheatever-news-v8.jpg",
        caption: "Ambar boşalınca: Bereket Postası, gerçek bir fotoğraf ve ekibin karnesi",
      },
    ],
    tone: "amber",
  },
  {
    id: "parking",
    featured: true,
    category: "game",
    desktopOnly: true,
    title: "parKING",
    hook: "Hareket eden römorka park et, mancınıkla uç, yine park et. Gerisi kaos.",
    description:
      "Amerikan short-track gösterilerindeki gerçek \"King of the Hill Trailer Race\"tan doğan çevrimiçi bir park derbisi. Her raundu bir oyuncu çekicinin direksiyonunda geçirir, geri kalanlar rampadan çıkıp hareket eden römorkun güvertesinde kilit dolana kadar durmaya çalışır. Park eden puanını alır, güvertenin altındaki mancınık arabasını havaya fırlatır ve yeniden dener; iki dakikada en çok park eden raundu kazanır, son 20 saniyede parklar iki kat sayılır. Çekici mancınığın kolunu kendisi de çekebilir; kayınca, uçunca ve çarpınca dolan turbo römorka yetişmeye ya da birinin kapısına dalmaya yarar; tek başına oynarken ya da odada boş yer varken bilgisayar rakipler kovalar, çarpar ve park eder. Gerçek 3B araç modelleri, her tekerin ayrı döndüğü lastik fiziği (patinaj, kilitlenme, drift; kapatılabilen ABS, çekiş ve denge kontrolü), hızı ve sürüşü doğrudan etkileyen gerçekçi hasar sistemi (ezilen kaporta, güç kaybeden motor, aksayan süspansiyon, kopan tekerler), canlı iç ve yan dikiz aynalı kokpit, yakınlığa duyarlı sesli sohbet ve garajda ve her pistte duran bir teypten çalan, yaklaştıkça sesi açılan 142 şarkılık KORNA FM; her gün herkes aynı etkinliği aynı arabayla oynar ve o günün ayrı bir dünya sıralaması vardır (Günün Meydan Okuması). Altı haneli oda koduyla 2–16 oyuncu çevrimiçi buluşur; Windows için itch.io'da 3.33 $ ve üzeri tam sürüm, oyunun içinden imzalı (RSA) güncellemeler alır.",
    platform: "Windows (itch.io) · Çevrimiçi 2–16 oyuncu",
    status: "Canlı · v0.27 · Tam sürüm 3.33 $+",
    role: "Bağımsız oyun tasarımı · Araç fiziği, hasar ve çevrimiçi ağ",
    tools: ["Godot 4.7", "GDScript", "Jolt Physics", "Cloudflare Workers"],
    highlights: [
      "Her tekerin ayrı döndüğü lastik fiziği, sürüşü etkileyen gerçekçi hasar sistemi, canlı aynalı kokpit ve fotoğraf gökyüzü, Blender'da modellenen tribünler ve ışık kuleleriyle 7 mekân (OVALanche, Figure H8, RUST IN PEACE, DOCK AND ROLL limanı, karlı SNOW WAY OUT, ROCK BOTTOM ocağı, BOWLDOZER)",
      "Modem ayarı gerektirmeyen 2–16 oyunculu çevrimiçi odalar, konuşanın arabasından gelen ve 16 kişide bile hafif kalan sesli sohbet, imzalı otomatik yamalar",
      "Vurulduğu yerden ezilen kaporta ve kopan parçalar, PERT PARTİSİ derbi modu, HURDALIK ve ÇARPIŞMA TESTİ etkinlikleri, bilgisayar rakipler, her birinde patronu olan 6 kupalı kariyer, dünya sıralamaları ve her gün yenilenen Günün Meydan Okuması; bütün arabalar baştan açık",
    ],
    href: PARKING_ITCH_URL,
    ctaLabel: "itch.io'da aç",
    purchase: { href: PARKING_ITCH_URL, label: "Tam sürümü al (3.33 $+)", store: "itch.io" },
    downloadStatus:
      "Tam sürüm · Windows · 3.33 $ ve üzeri: yedi mekânın hepsi, üç mod, bilgisayar rakipler, 2–16 kişilik odalar, 6 kupalı kariyer, Günün Meydan Okuması, bütün arabalar ve KORNA FM'in 142 şarkısı.",
    images: [
      {
        src: "/project-previews/parking-race.png",
        caption: "OVALanche Speedway: hareket eden rampalı römork ve derbi pisti",
      },
      {
        src: "/project-previews/parking-chaos.png",
        caption: "Figure H8 Fairgrounds: gün batımı toprak pisti ve çapraz kaos",
      },
      {
        src: "/project-previews/parking-crash.png",
        caption: "Canlı iç ve yan dikiz aynalı sürücü kokpiti",
      },
      {
        src: "/project-previews/parking-radio.png",
        caption: "3B Garaj, 11 araç ve 142 şarkılık KORNA FM",
      },
    ],
    tone: "orange",
  },
  {
    id: "trophe-as-cat",
    featured: true,
    category: "game",
    desktopOnly: true,
    title: "Trophe As Cat",
    hook: "Bir kedi. Bir şehir. Tam kaos. Her şeyin kırıldığı koca bir şehirde ölmeyen kedi sensin.",
    description:
      "Ölümsüz kedi Trophe olarak koca bir şehirde kaos çıkardığın 3D sandbox oyunu. Yaklaşık 4 x 5 km'lik kurgusal Mırmara'da, eski liman semti Kediköy'de başlarsın. Binalar gerçekçi fizikle parça parça çöker, cam tuzla buz olur, moloz düştüğü yerde kalır; insanlar bağırır, kaçar, karşılık verir, polisi arar. Dükkân soyarsın, araba çalarsın, gerçek çukurlar kazıp bir şeyleri gömersin. İsteğe bağlı 8 iş ve 3 soygun var; Kaos Ölçeri dolunca 90 saniyelik Son Direniş başlar. Kediköy Radyo'da 142 özgün Türkçe şarkı çalar. Windows için itch.io'da 3.33 $ ve üzeri; geliştirmesi Aralık 2026'da sona erdi.",
    platform: "Windows (itch.io) · Tek oyunculu",
    status: "Geliştirme sona erdi · v0.16.0 · Tam sürüm 3.33 $+",
    role: "Bağımsız oyun tasarımı · Yıkım, fizik ve kaos sistemleri",
    tools: ["Godot 4.7", "GDScript", "Jolt Physics", "Voxel Tools"],
    highlights: [
      "Gerçekçi fizikle çöken binalar, ragdoll ve parçalanma; tanka kadar tırmanan polis takibi",
      "İsteğe bağlı işler ve soygunlar, notlu Son Direniş finali, açılan kediler ve taşınabilen radyolar",
    ],
    href: TROPHE_AS_CAT_ITCH_URL,
    ctaLabel: "itch.io'da aç",
    purchase: { href: TROPHE_AS_CAT_ITCH_URL, label: "Tam sürümü al (3.33 $+)", store: "itch.io" },
    downloadStatus:
      "Tam sürüm · Windows · 3.33 $ ve üzeri: bütün şehir, beş yıldız ve tank, işler ve soygunlar, Son Direniş, bütün kediler ve radyonun tamamı.",
    images: [
      {
        src: "/project-previews/trophe-as-cat-chaos.jpg",
        caption: "Kediköy'de kaos: kırılan her şey düştüğü yerde kalır",
      },
      {
        src: "/project-previews/trophe-as-cat-schrodinger.jpg",
        caption: "Önceki sürümden bir sahne: Deney 47",
      },
      {
        src: "/project-previews/trophe-as-cat-destruction.jpg",
        caption: "Parça parça çöken bir bina",
      },
    ],
    tone: "amber",
  },
  {
    id: "merbut",
    featured: true,
    category: "game",
    desktopOnly: true,
    title: "Merbut",
    hook: "İki kahraman, on diyar ve Aku’ya uzanan tek bir kader.",
    description:
      "Hz. Ali ve Samuray Jack'in aynı klavyede ya da iki gamepad ile yönetildiği yerel iki oyunculu 2.5D aksiyon oyunu. Her biri kendi mekaniğine sahip on diyar, Aku'nun Gölgesi ve üç evreli Aku; albüm kapağı estetiğinde özgün tablolar ve dövüşe göre değişen özgün müzikle. Windows için itch.io'da 3.33 $ ve üzeri tam sürüm; oyunun içinden imzalı güncellemeler alır. Resmi olmayan, bağımsız bir hayran oyunudur.",
    platform: "Windows (itch.io) · Yerel iki oyunculu",
    status: "Yayında · v3.3.0 · Tam sürüm 3.33 $+",
    role: "Bağımsız oyun tasarımı · Savaş, ilerleme ve boss sistemleri",
    tools: ["React", "TypeScript", "React Three Fiber", "Three.js"],
    highlights: [
      "On diyar, on mekanik; dört zorluk, 19 başarım ve kayıttan devam",
      "Üçlü saldırı zinciri, Çifte Hamle ve mermi savuşturma; zaman portalıyla biten final",
    ],
    href: MERBUT_ITCH_URL,
    ctaLabel: "itch.io'da aç",
    purchase: { href: MERBUT_ITCH_URL, label: "Tam sürümü al (3.33 $+)", store: "itch.io" },
    downloadStatus:
      "Tam sürüm · Windows · 3.33 $ ve üzeri: on diyarın tamamı, Aku'nun Gölgesi ve Aku boss dövüşleri, dört zorluk, 19 başarım ve bölüm seçimi.",
    images: [
      {
        src: "/project-previews/merbut-menu.png",
        caption: "Ana menü: kahraman ve Aku lejyonu karşı karşıya",
      },
      {
        src: "/project-previews/merbut-titlecard.png",
        caption: "Her diyar bir albüm parçası gibi açılır",
      },
      {
        src: "/project-previews/merbut-combat.png",
        caption: "Aku Metropolü'nde dövüş ve Jack'in kalkanı",
      },
    ],
    video: "/project-previews/videos/merbut-gameplay.mp4",
    tone: "red",
  },
  {
    id: "stresst",
    featured: true,
    category: "game",
    tags: ["Yıkım", "Birinci Şahıs", "Fizik"],
    desktopOnly: true,
    title: "sTressT",
    hook: "3 dakikan var: ofisi, marketi ve oteli gerçek fizikle dağıt, rekorunu kır.",
    description:
      "Birinci şahıs stres atma ve yıkım oyunu. Üç dakikan, bir sopan ve eşya dolu bir yerin var (ofis, süpermarket, otel): kır, fırlat, patlat. Eşyalar gerçekten parçalanır: kırılma fiziği, ezikler, toz, cam ve kıymıklar. İçerideki yetişkinler panikler, kaçar, saklanır; ileriki odalarda güvenlik karşılık verir. Art arda kırdıkça kombo büyür; puanların yeni odaları açar, her oda yeni bir alet verir. Kızdığın şeyi yaz, eşyaların üstüne asılsın, kır; istersen saati kapat, Süresiz oyna. Yetişkinlere yöneliktir; kan ayarı Tam / Az / Kapalı. NVIDIA ya da AMD ekran kartı gerekir; Intel ekran kartında denenmedi. Windows için itch.io'da 3.33 $ ve üzeri.",
    platform: "Windows (itch.io) · Klavye ve fare",
    status: "Yayında · v3.2.0 · Tam sürüm 3.33 $+",
    role: "Bağımsız oyun tasarımı · Jolt fizik & kırılma sistemleri · Godot 4.7.2 Forward+ programlama",
    tools: ["Godot 4.7.2", "GDScript", "Jolt Physics", "Forward+"],
    highlights: [
      "Üç yer (Ofis, Süpermarket, Otel), on sekiz oda; odalar kırarak kazandığın puanla açılır",
      "Üç dakikalık vardiya, tek skor, tek rekor; ×5 komboda öfke patlaması, kırmızı takımlı müdür, günün mesaisi ve saatsiz Süresiz",
      "Gerçek kırılma: buzdolabından kanepeye, saatten tabloya her şey kırılır; önceden hesaplanmış parçalanma, ezikler, toz, cam ve kıymık; Jolt fiziğiyle",
    ],
    href: "https://memode.itch.io/haluk",
    ctaLabel: "itch.io'da aç",
    purchase: { href: "https://memode.itch.io/haluk", label: "Tam sürümü al (3.33 $+)", store: "itch.io" },
    images: [
      { src: "/project-previews/stresst-1.jpg", caption: "Ofiste beyzbol sopası: masa, lamba ve monitör havada" },
      { src: "/project-previews/stresst-2.jpg", caption: "İnsanlar panikleyip kaçar; ekran kırmızıya döner" },
      { src: "/project-previews/stresst-3.jpg", caption: "Kırılan monitör ve dağılan masa: kırdığın her şey puan" },
      { src: "/project-previews/stresst-4.jpg", caption: "Cam bölme tuzla buz" },
    ],
    tone: "amber",
  },
  {
    id: "strolly",
    featured: true,
    category: "game",
    title: "STROLLY",
    hook: "Kaydırdıkça zaman akar, baktıkça anlam değişir: içinde 360° dönebildiğin dokuz kısa hikâye.",
    description:
      "Kaydırma hareketiyle ilerleyen, sinematik ve etkileşimli dokuz kısa hikâye: YAŞAMAK, ÖTE, TEK AYAK, ÖFKESEL DENEYİM SİMÜLASYONU, TAKINTI, PARALEL-LEŞ, TEKERRÜR, BEYİN-KÖKÜ ve DURUM; hepsi yazarın kendi metinlerinden. Kaydırmak zamandır; sürükleyerek sahnenin içinde 360° dönersin ve bazı ayrıntılar yalnızca arkanda durur. Okur yer yer bir makineye soru sorar ya da karar verir; cevaplar sonraki satırları, sahneyi ve sesi değiştirir. Karakterler, ekranlar ve bütün sesler kodla üretilir; modeller, dokular ve ışık CC0 taramalardır (Poly Haven). Türkçe ve İngilizce.",
    platform: "Web · Masaüstü ve mobil",
    status: "Canlı",
    role: "Bağımsız anlatı oyunu · Yazım ve sahneleme · 3B istemci ve ses",
    tools: ["Next.js", "TypeScript", "Three.js/WebGL", "Web Audio", "GSAP · Lenis"],
    highlights: [
      "Dokuz hikâye, her biri satır satır sahneye bağlı bir senaryoyla; seçimler, günlük, keşifler ve bölüm kayıtları",
      "Gerçek CC0 modeller ve taranmış yüzeyler, kodla üretilen karakterler ve uzamsal ses; kare kare doğrulanmış senkron",
      "Türkçe ve İngilizce; erişilebilirlik ayarları ve WebGL'siz metin yolu",
    ],
    href: "https://strolly-seven.vercel.app/",
    ctaLabel: "Hikâyeleri oku",
    sourceUrl: "https://github.com/cayankuzu/strolly",
    images: [
      {
        src: "/project-previews/strolly-tekerrur.jpg",
        caption: "TEKERRÜR: duvarları ormana açılan oda; ekran duvarlarında gerçek bir 360° fotoğraf",
      },
      {
        src: "/project-previews/strolly-ote.jpg",
        caption: "ÖTE: galaksinin merkezine giden gemi, arkasında küçülen Dünya",
      },
      {
        src: "/project-previews/strolly-paralel.jpg",
        caption: "PARALEL-LEŞ: uçurumun kenarına kurulmuş bir salıncak",
      },
      {
        src: "/project-previews/strolly-durum.jpg",
        caption: "DURUM: her şeyin durumunu bilen makineye tek bir elektron soruluyor",
      },
      {
        src: "/project-previews/strolly-yasamak.jpg",
        caption: "YAŞAMAK: internet kafede süresi dolmak üzere olan bir çocuk",
      },
      {
        src: "/project-previews/strolly-tekayak.jpg",
        caption: "TEK AYAK: çöp köşesindeki ceza; bütün sınıf Eren'e bakıyor",
      },
      {
        src: "/project-previews/strolly-takinti.jpg",
        caption: "TAKINTI: yarı açık kapıdan duvara vuran gölge",
      },
      {
        src: "/project-previews/strolly-stories.jpg",
        caption: "Dokuz hikâyenin seçim ekranı",
      },
    ],
    tone: "navy",
  },
  {
    id: "dream-of-the-photo",
    featured: true,
    category: "game",
    title: "The Dream of the Photo",
    hook: "Bir fotoğrafın rüyası saç beyazlatır, bir fotoğrafın rüyası her akşam yarım.",
    description:
      "Bir akşam altı buçukta sofradan kalkarsın, sokağa çıkar ve evin fotoğrafını çekersin. Anlatıcı o fotoğrafın kendisidir: görüntüsü elinde belirirken senin hiç geri dönmediğin otuz üç yılı rüyasında görür; yedi akşam, her yıl için bir dakika. Her akşam, yaygın bir korkunun üzerine kurulmuş kısa sahnelerden oluşur ve mottonun ortasında, her seferinde biraz daha ileride kesilir: sokağa dönersin, saçın biraz daha beyazdır, evin penceresi biraz daha boştur. Türkçe ve İngilizce seslendirilmiş, altyazılı, 33 dakikalık sinematik bir kâbus; kendiliğinden ilerler, kaydırınca hızlanır.",
    platform: "Web · Masaüstü ve mobil",
    status: "Canlı",
    role: "Bağımsız kısa film deneyimi · Senaryo, kurgu ve sahneleme · 3B istemci, ses ve müzik",
    tools: ["TypeScript", "Three.js/WebGL", "Vite", "Web Audio", "Python"],
    highlights: [
      "Fotoğrafın anlattığı bir hikâye: 160'ı aşkın replik ve üç ses (anlatıcı, evdeki anne, rüyadakiler); yerelde üretilen, her kaydı konuşma tanımayla denetlenen sentetik seslerle iki dilde, altyazılar sesle eşzamanlı",
      "Kısa film gibi kurgu: 39 sahne çekim gibi kesiliyor (geç girilip erken çıkılıyor); her akşam mottonun ortasında yarıda kalıyor, ninni her akşam bir ölçü ilerleyip yalnızca son sofrada tamamlanıyor",
      "Gerçek zamanlı three.js: sahneler önceden derlenip karartmanın altında kuruluyor; tüm uzayı büken çarpıtma, lisansı tek tek doğrulanmış 3B varlıklar ve 600'ü aşkın gerçek kayıtla oda oda seviyelenmiş ses",
    ],
    href: "https://the-dream-of-the-photo.vercel.app/",
    ctaLabel: "Kâbusa gir",
    sourceUrl: "https://github.com/cayankuzu/the-dream-of-the-photo",
    images: [
      {
        src: "/project-previews/dream-title.jpg",
        caption: "Başlık ve her akşam yarıda kalan motto",
      },
      {
        src: "/project-previews/dream-unseen.jpg",
        caption: "Görünmeden dönüş: filmin ilk sıcak ışığı, sofra senin yerin silinmeden önce",
      },
      {
        src: "/project-previews/dream-barber.jpg",
        caption: "Berber: aynada saçını beyaza kesen başsız adam",
      },
      {
        src: "/project-previews/dream-cellar.jpg",
        caption: "Bodrum: yüzüklü bir el, her akşam tabağını ayırıyor",
      },
      {
        src: "/project-previews/dream-studio.jpg",
        caption: "Aile fotoğrafı: her flaşta yıllar geçiyor, senin yerin hep boş",
      },
      {
        src: "/project-previews/dream-plane.jpg",
        caption: "Uçak: evinizin mutfak penceresi kanadın yanında uçuyor",
      },
      {
        src: "/project-previews/dream-elevator.jpg",
        caption: "Asansör: kapı açılınca duvarda, içinde durduğun kalabalığın fotoğrafı",
      },
      {
        src: "/project-previews/dream-dentist.jpg",
        caption: "Dişçi, kendi ağzının içinden",
      },
      {
        src: "/project-previews/dream-flood.jpg",
        caption: "Sel: su çizgisinin altında akşam yemeği",
      },
      {
        src: "/project-previews/dream-holes.jpg",
        caption: "Delikler: yüzü deliklere açılan adam",
      },
      {
        src: "/project-previews/dream-sun.jpg",
        caption: "Petrol denizi, yarım güneş ve ev büyüklüğünde bir ördek",
      },
      {
        src: "/project-previews/dream-glimpse.jpg",
        caption: "Otuz üç yıl sonra: sokakta hâlâ bekleyen beyaz saçlı adam",
      },
    ],
    tone: "violet",
  },
  {
    id: "remember",
    category: "web",
    desktopOnly: true,
    title: "Remember You Must Die",
    hook: "Ölümü hatırlatan bir dünyanın içinde yürümeye cesaret et.",
    description:
      "SUICIDE SILENCE – You Must Die parçasını memento mori temalı tek bir etkileşimli 3B sahneye dönüştüren deneysel web çalışması. Ouroboros, kurukafa, DNA, kum saati ve galaksi müzik ve ışıkla keşfedilir.",
    platform: "Web · Masaüstü öncelikli",
    status: "Canlı · Deneysel",
    role: "Bağımsız konsept · 3B deneyim/UI tasarımı · Frontend",
    tools: ["JavaScript", "Three.js", "GSAP"],
    highlights: [
      "Sinematik kamera, OrbitControls ve nesne/genel ışık ayarları",
      "TR/EN içerik, müzik ve şarkı sözü arayüzü; sürüklenebilir pencereler",
    ],
    href: "https://remember-you-must-die-web.vercel.app/",
    ctaLabel: "Deneyime gir",
    sourceUrl: "https://github.com/cayankuzu/remember_you_must_die_web",
    images: [
      {
        src: "/project-previews/remember-ouroboros.png",
        caption: "Ouroboros ve kurukafa sahnesi, ışık kontrolleri",
      },
    ],
    video: "/project-previews/videos/remember-gameplay.mp4",
    tone: "amber",
  },
  {
    id: "desain",
    featured: true,
    category: "web",
    desktopOnly: true,
    title: "desAIn",
    hook: "Odanın ölçülerini gir; birkaç dokunuşla üç boyutlu bir tasarıma dönüştür.",
    description:
      "Kullanıcının oda biçimini ve gerçek ölçülerini tanımlayıp parametrik mobilyaları sürükleyerek yerleştirdiği masaüstü odaklı low-poly 3B iç mekân editörü.",
    platform: "Web · Masaüstü",
    status: "Canlı MVP",
    role: "Ürün kurgusu ve UI/UX · 3B editör deneyimi · Teknik geliştirme",
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "React Three Fiber/Drei",
      "Three.js",
    ],
    highlights: [
      "Dikdörtgen, kare, L ve özel oda biçimleri; parametrik mobilya envanteri",
      "Çakışma/geçiş doğrulaması, rastgele düzenler ve hesap bazlı proje kaydı",
    ],
    href: "https://des-ai-n.vercel.app/",
    ctaLabel: "Editörü aç",
    images: [
      {
        src: "/project-previews/desain.png",
        caption: "3B editör ve oda ayarları paneli",
      },
      { src: "/project-previews/desain-salon.jpg", caption: "Salon düzeni" },
      {
        src: "/project-previews/desain-yatak-odasi.jpg",
        caption: "Yatak odası düzeni",
      },
      { src: "/project-previews/desain-l-tipi.jpg", caption: "L tipi oda biçimi" },
    ],
    coverPosition: "35% center",
    tone: "blue",
  },
  {
    id: "audioroom",
    featured: true,
    category: "web",
    title: "AudioRoom",
    hook: "Bir albümü yalnızca dinleme; onun dünyasının içinde dolaş.",
    description:
      "Albüm ve single'ları gezilebilir, oynanabilir 3B dünyalara dönüştüren müzik deneyimleri kütüphanesi. Windows için itch.io'da: bütün evrenleri ve her şarkının klibini içeren tam sürüm 3.33 $ ve üzeri. Sanatçılarla resmi bir bağı olmayan bağımsız bir hayran çalışmasıdır.",
    platform: "Windows (itch.io) · 3B albüm evrenleri",
    status: "Tamamlandı · Tam sürüm 3.33 $+",
    role: "Konsept ve deneyim tasarımı · Ürün/UI-UX · Yaratıcı frontend geliştirme",
    tools: ["TypeScript", "Three.js/WebGL", "Electron"],
    highlights: [
      "Hayko Cepkin, Henry the Lee ve Redd için dört oynanabilir müzik dünyası",
      "Tam sürüm itch.io'da; imzalı otomatik güncelleme",
    ],
    href: AUDIOROOM_ITCH_URL,
    ctaLabel: "itch.io'da aç",
    images: [
      {
        src: "/project-previews/audioroom-mukemmel-bosluk.png",
        caption: "Redd — Mükemmel Boşluk dünyası",
      },
      {
        src: "/project-previews/audioroom-hayko-cepkin.png",
        caption: "Hayko Cepkin — Beni Büyüten Şarkılar dünyası",
      },
      {
        src: "/project-previews/audioroom-klostrofobik-kaplumbaga.png",
        caption: "Klostrofobik Kaplumbağa dünyası",
      },
      {
        src: "/project-previews/audioroom-kuantum-dolaniklik.png",
        caption: "Kuantum Dolanıklık dünyası",
      },
    ],
    tone: "red",
  },
  {
    id: "cayan-kuzu-cv",
    featured: true,
    category: "web",
    tags: ["Kişisel sistem"],
    title: "Çayan Kuzu CV",
    hook: "Ekranda ve kâğıtta aynı içeriği gösteren, iki dilli özgeçmiş sitesi.",
    description:
      "Web sayfası ve indirilen PDF aynı içerikten üretilir. İlk sayfada profil, deneyim, eğitim, akademik çalışmalar ve yetkinlikler; ikinci sayfada kategorilere ayrılmış projeler yer alır. Her proje buradaki sayfasına bağlanır, kâğıtta bunun yerini karekod tutar.",
    platform: "Responsive web · Print/PDF",
    status: "Canlı · Güncel tutuluyor",
    role: "Bilgi mimarisi · İçerik · UI/UX · Frontend geliştirme",
    tools: ["Next.js", "React", "TypeScript"],
    highlights: [
      "Türkçe ve İngilizce, ikişer sayfalık A4 PDF",
      "İçerik değiştiğinde PDF de yenilenmeden yeni sürüm yayına çıkmaz",
      "Telefonda tek sütuna, geniş ekranda iki sütuna yerleşen düzen",
    ],
    href: "https://cayankuzucv.vercel.app/",
    ctaLabel: "CV'yi görüntüle",
    sourceUrl: "https://github.com/cayankuzu/cayankuzucv",
    images: [
      { src: "/project-previews/cayankuzu-cv-v5.png", caption: "Masaüstünde ilk ekran" },
      { src: "/project-previews/cayankuzu-cv-pdf-v5.png", caption: "İki sayfalık A4 PDF" },
      { src: "/project-previews/cayankuzu-cv-mobile-v5.png", caption: "Telefonda profil ve seçili projeler" },
    ],
    coverPosition: "center top",
    tone: "ink",
  },
  {
    id: "etkinlink",
    featured: true,
    category: "mobile",
    upcomingStores: ["App Store", "Google Play"],
    title: "EtkinLink",
    hook: "Bir etkinlik keşfet; aynı heyecanı paylaşacağın insanlarla tanış.",
    description:
      "Gerçek etkinlikleri keşfetme, filtreleme ve kaydetme akışlarını; etkinliğe özel sohbet odaları ve yalnız aynı etkinliğe katılan kullanıcılar arasındaki eşleşme deneyimiyle birleştiren sosyal etkinlik uygulaması.",
    platform: "iOS · Android",
    status: "Geliştiriliyor · Mağaza öncesi",
    role: "Ürün ve UI/UX tasarımı · Mobil ve backend geliştirme",
    tools: ["Figma", "React Native", "Expo", "TypeScript", "Supabase"],
    highlights: [
      "etkinlik.io verisiyle şehir, arama ve filtre odaklı etkinlik keşfi",
      "Etkinlik odaları, katılım temelli eşleşme ve karşılıklı beğeni sonrası sohbet",
    ],
    href: "https://www.figma.com/proto/RLPPToWydcFxLtnlvTr0mi/EtkinLink?node-id=32-1772&viewport=-607%2C-758%2C0.69&t=BmlrdaiaacIsarlK-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=97%3A386&show-proto-sidebar=1&page-id=12%3A8",
    websiteUrl: "https://cayankuzu.github.io/EtkinLink_web/",
    images: [
      {
        src: "/project-previews/etkinlink-1.png",
        caption: "Keşfet: yaklaşan etkinlikler",
      },
      { src: "/project-previews/etkinlink-2.png", caption: "Etkinlik odaları" },
      {
        src: "/project-previews/etkinlink-3.png",
        caption: "Aynı etkinliğe katılanlarla eşleşme",
      },
      {
        src: "/project-previews/etkinlink-4.png",
        caption: "Eşleşme sonrası sohbet",
      },
    ],
    tone: "blue",
  },
  {
    id: "universe",
    featured: true,
    category: "mobile",
    title: "UniVerse",
    hook: "Üniversite kulüplerini ve öğrencileri aynı sosyal kampüs akışında buluşturan çift taraflı mobil ekosistem.",
    description:
      "Öğrenci kulüplerinin etkinlik duyurma ve biletleme, öğrencilerin ise kampüs kültürünü yakalama problemine odaklanan uçtan uca mobil platform. Figma tasarım sisteminden Supabase mimarisine, Expo/React Native geliştirmesinden App Store ve Google Play yayın döngüsüne kadar tüm ürün süreci sıfırdan hayata geçirildi.",
    platform: "iOS · Android",
    status: "iOS ve Android'de yayında",
    role: "Ürün ve UI/UX tasarımı · Mobil ve Supabase geliştirme",
    tools: ["Figma Make", "React Native", "Expo", "TypeScript", "Supabase"],
    highlights: [
      "Öğrenci ve kulüpler için özelleştirilmiş hesap, etkinlik keşfi ve sosyal takip mimarisi",
      "Kulüp etkinlikleri için fotoğraf/video albümleri, etkileşim akışı ve anlık bildirimler",
      "App Store ve Google Play üzerinde onaylı, aktif olarak indirilebilir canlı mağaza sürümleri",
    ],
    href: "https://www.figma.com/make/PifHMriFM6plYxEBFp0ziW/%C3%96%C4%9Frenci-Sosyal-A%C4%9F%C4%B1?fullscreen=1&t=z4tqXaqRw3iPsSzE-1&code-node-id=0-9",
    websiteUrl: "https://cayankuzu.github.io/uniVerse_web/",
    storeLinks: [
      {
        label: "App Store",
        href: "https://apps.apple.com/tr/app/universe-app/id6761912452",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.ogrencisosyalagi.app",
      },
    ],
    images: [
      {
        src: "/project-previews/universe-1.png",
        caption: "Ana akış: kulüp etkinlikleri",
      },
      {
        src: "/project-previews/universe-2.png",
        caption: "Arama: etkinlikler ve kulüpler",
      },
      {
        src: "/project-previews/universe-3.png",
        caption: "Öğrenci profili ve albümler",
      },
    ],
    tone: "green",
  },
  {
    id: "sorita",
    featured: true,
    category: "mobile",
    title: "SoRita",
    hook: "Şehri sıradan bir harita olmaktan çıkarıp, arkadaşlarınla birlikte yazdığın sosyal bir keşif hikâyesine dönüştür.",
    description:
      "Kullanıcıların harita üzerinde kişisel fotoğraflar, videolar ve deneyim notlarıyla mekân kartları oluşturduğu; bu kartları tematik listelerde toplayıp sosyal akışta paylaştığı mobil ürün. Harita tabanlı keşif deneyimi ile sosyal ağ dinamiklerini tek arayüzde birleştirir.",
    platform: "iOS · Android",
    status: "iOS ve Android'de yayında",
    role: "Ürün ve UI/UX tasarımı · Mobil ve backend geliştirme",
    tools: [
      "Figma Make",
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "React Native Maps",
    ],
    highlights: [
      "Mekân kartlarında fotoğraf, video, başlık ve kişisel deneyim notu",
      "Herkese açık/özel listeler; takip, beğeni, yorum, engelleme ve raporlama",
    ],
    href: "https://www.figma.com/make/xFI0Mxo8e6GdMVNfWu0eSm/SoRita?fullscreen=1&t=a9Aa6ncfv0vyOC9N-1&code-node-id=0-9",
    websiteUrl: "https://cayankuzu.github.io/SoRita_web/",
    storeLinks: [
      {
        label: "App Store",
        href: "https://apps.apple.com/tr/app/sorita-app/id6762198781",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.cayan.sorita.socialmap",
      },
    ],
    images: [
      {
        src: "/project-previews/sorita-1.png",
        caption: "Akış: haritada paylaşılan mekân listeleri",
      },
      {
        src: "/project-previews/sorita-2.png",
        caption: "Keşfet: listeler ve mekânlar",
      },
      { src: "/project-previews/sorita-3.png", caption: "Profil ve listeler" },
    ],
    tone: "violet",
  },
  {
    id: "wmatch",
    featured: true,
    category: "mobile",
    upcomingStores: ["Google Play"],
    title: "WMatch",
    hook: "Ne izlediğin, kiminle eşleşeceğini söylesin.",
    description:
      "Film ve dizi zevkini sosyal eşleşmeye dönüştüren 18+ mobil ürün. Kullanıcılar TMDB kataloğunda içerik keşfeder, favori ve izleme geçmişi oluşturur, uyum puanıyla profilleri inceler, eşleşir ve sohbet eder.",
    platform: "iOS · Android",
    status: "iOS'ta yayında · Android hazırlanıyor",
    role: "Ürün ve UI/UX tasarımı · Mobil ve backend geliştirme",
    tools: [
      "Figma Make",
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "TMDB API",
    ],
    highlights: [
      "Ortak favoriler ve izlenenlerden hesaplanan uyum puanı; karşılıklı beğeni sonrası eşleşme",
      "Gerçek zamanlı sohbet, çevrim içi/yazıyor durumu, okundu bilgisi ve push bildirimleri",
    ],
    href: "https://www.figma.com/make/NCkE1gjOXWA78mtbYdgz7z/WMatch?fullscreen=1&t=O3uk8ynWSDA7YVm7-1&code-node-id=0-9",
    websiteUrl: "https://cayankuzu.github.io/WMatch_web/",
    storeLinks: [
      {
        label: "App Store",
        href: "https://apps.apple.com/tr/app/wmatch/id6779453259",
      },
    ],
    images: [
      {
        src: "/project-previews/wmatch-1.png",
        caption: "Keşfet: şu anda izlenenler ve popüler filmler",
      },
      { src: "/project-previews/wmatch-2.png", caption: "Uyum puanı ekranı" },
      { src: "/project-previews/wmatch-3.png", caption: "Mesajlar" },
      {
        src: "/project-previews/wmatch-4.png",
        caption: "Profil ve izleme zevki",
      },
    ],
    tone: "ink",
  },
  {
    id: "zlip",
    featured: true,
    category: "mobile",
    tags: ["Android"],
    upcomingStores: ["Google Play"],
    title: "Zlip",
    hook: "Galaxy Z Flip'in kapak ekranını canlı bir vitrine, ekran koruyucuya ve mini etkileşim merkezine dönüştür.",
    description:
      "Katlanabilir akıllı telefonların donanım kısıtlarını yaratıcı bir UI/UX fırsatına dönüştüren Android uygulaması. Jetpack WindowManager ve Compose ile telefon açıkken de katlıyken de çalışan akıllı kartlar, arka planda kesintisiz medya/bildirim kontrolleri, ekran yansıtma ve dinamik kapak deneyimi sunar.",
    platform: "Android · Galaxy Z Flip",
    status: "Canlı · v1.2.7 APK · Google Play'de yakında",
    role: "Ürün ve UI/UX tasarımı · Android geliştirme",
    tools: [
      "Kotlin",
      "Jetpack Compose",
      "Jetpack WindowManager",
      "Media3",
      "MediaProjection",
    ],
    highlights: [
      "Arka planda kesintisiz kapak deneyimi: uygulama kapatılsa veya arka plana alınsa bile arka kapak ekranı ve oynatma sürer; Spotify / YouTube Music tarzı bildirim panelinden oynat/duraklat, ses, geçiş ve kaydırarak kapatma kontrolleri",
      "Açık ve katlı kapak ekranında birleşik UI/UX, kilit ekranı önünde ekran koruyucu, tarih-saat göstergesi, LED matris görünümü, Odak Sayacı (Pomodoro), Kronometre, Çark, 3D Zar, Yazı Tura ve Sayaç",
      "Fotoğraf/GIF/video desteği, ekran yansıtmada kaydırma ve yakınlaştırma, gruplarda canlı video önizleme, dâhili galeri, medya oynatıcı (dk:sn ilerleme çubuğu) ve uygulama içi tek tıkla OTA güncelleme",
    ],
    apkUrl: "https://github.com/cayankuzu/Zlip/releases/latest/download/Zlip.apk",
    websiteUrl: "https://zlip-web.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/Zlip",
    images: [
      {
        src: "/project-previews/zlip-1.png",
        caption: "Ana ekran: kapakta gösterilen içerik ve kontroller",
      },
      {
        src: "/project-previews/zlip-2.png",
        caption: "Kapağa ekle: galeriden, çizim, yazı, kolaj, grup ve akıllı kartlar",
      },
      {
        src: "/project-previews/zlip-3.png",
        caption: "Ayarlar: kapak, katlıyken ve kontroller",
      },
    ],
    tone: "blue",
  },
  {
    id: "makro-kopru",
    category: "mobile",
    tags: ["Android"],
    title: "Makro Köprü",
    hook: "YouTube Music'te ne çalarsa makromusic'te de arka planda o çalar; sen dinlerken eşleşme araması sürer.",
    description:
      "İki müzik uygulamasını birbirine bağlayan Android köprüsü. YouTube Music'teki şarkı değişimini, durdurmayı ve devam ettirmeyi okur; makromusic'i görünmez bir ekranda çalıştırıp aynısını orada yapar. Telefonun kullanımını bölmez, pil azalınca ya da telefon ısınınca makromusic'i dinlendirir, küçük güncellemelerini kendisi kurar.",
    platform: "Android 13 ve üstü · Samsung",
    status: "Canlı · v2.2.1 APK",
    role: "Ürün tasarımı · Android geliştirme · Web",
    tools: ["Java", "Android SDK", "ADB", "MediaSession", "Erişilebilirlik API'si"],
    highlights: [
      "Şarkı bitince iki uygulama birlikte geçer, atlayınca 2-4 saniyede yetişir: sıradaki şarkı YouTube Music kuyruğundan okunup makromusic'te önceden aranır",
      "Görünmez ekranda çalışma: açık uygulamayı bölmez, telefonun ekranı kapalıyken de sürer, makromusic'in sesi ayrı ayarlanır",
      "Uygulama içi güncelleme: küçük sürümler müzik durunca kendiliğinden kurulur (OTA), büyükler tek düğmeyle; bozuk bir sürümde önceki motora döner",
    ],
    apkUrl: "https://github.com/cayankuzu/makro-kopru/releases/latest/download/MakroKopru.apk",
    websiteUrl: "https://makro-kopru.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/makro-kopru",
    images: [
      {
        src: "/project-previews/makro-kopru-site-v22.png",
        caption: "Sitedeki denenebilir köprü: YouTube Music kartı değişince makromusic kartı onu izler",
      },
      {
        src: "/project-previews/makro-kopru-ekran-v22.png",
        caption: "Ana ekran: makromusic'te çalan şarkı, Yeniden eşitle düğmesi, köprü anahtarı ve ses (örnek şarkılarla)",
      },
      {
        src: "/project-previews/makro-kopru-guncelleme-v22.png",
        caption: "Yeni sürüm çıkınca en üstte beliren kart: ne değiştiği ve İndir ve kur düğmesi",
      },
    ],
    tone: "ink",
  },
  {
    id: "card-race",
    category: "game",
    title: "Card Race Game",
    hook: "Dört as, dört şerit ve her kart çekiminde değişen bir yarış.",
    description:
      "Dört asın sekiz adımlı sembol şeritlerinde yarıştığı iskambil oyunu. Çekilen kart ilgili ası ilerletir; tüm aslar eşiği geçtiğinde açılan ceza kartı kendi sembolünü geri iter.",
    platform: "Responsive web · Masaüstü ve mobil tarayıcı",
    status: "Canlı",
    role: "Oyun mekaniği · Python prototipi · Tarayıcı uyarlaması",
    tools: ["Python", "Jupyter/Colab", "JavaScript"],
    highlights: [
      "Dört bağımsız şerit ve sekiz ceza kartına dayalı olasılık döngüsü",
      "Deste bittiğinde en öndeki asın kazandığı responsive ve dokunmatik oyun",
    ],
    href: "https://card-race-game.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/Card-Race-Game",
    images: [
      {
        src: "/project-previews/card-race.png",
        caption: "Asların Yarışı: şeritler ve kart destesi",
      },
    ],
    tone: "lime",
  },
  {
    id: "battleship",
    category: "game",
    title: "Battleship",
    hook: "Klasik deniz savaşını müzik, ses ve sürükle-bırak kontrolüyle yeniden oyna.",
    description:
      "Yedi gemili 10×10 Deniz Savaşı oyunu. Oyuncu gemilerini sürükleyip döndürür veya rastgele yerleştirir; ardından bilgisayar rakibiyle dönüşümlü atış yapar.",
    platform: "Responsive web · Masaüstü ve mobil tarayıcı",
    status: "Canlı",
    role: "Oyun geliştirme · UI ve etkileşim tasarımı · Web uyarlaması",
    tools: ["Python", "Pygame", "HTML5 Canvas", "JavaScript"],
    highlights: [
      "Dokunmada basılı tutma ve çift dokunmayla gemi döndürme",
      "İsabet istatistikleri ile birbirinden bağımsız müzik ve SFX kontrolleri",
    ],
    href: "https://battleship-pygame.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/Battleship-Pygame",
    images: [
      {
        src: "/project-previews/battleship.png",
        caption: "Gemi yerleşimi ve radar tahtası",
      },
    ],
    video: "/project-previews/videos/battleship-gameplay.mp4",
    tone: "navy",
  },
  {
    id: "old-maid",
    category: "game",
    title: "Papaz Kaçtı",
    hook: "Sağındaki elden kapalı bir kart seç; eşsiz papaz sende kalmasın.",
    description:
      "Bir insan ve üç bilgisayar oyuncusuyla oynanan dört kişilik kart oyunu. Aynı değerdeki çiftler elenir; elinde eşsiz papazla kalan son oyuncu kaybeder.",
    platform: "Responsive web · Masaüstü ve mobil tarayıcı",
    status: "Canlı",
    role: "Oyun mantığı · Nesne yönelimli Python · Web uyarlaması",
    tools: ["Python", "JavaScript"],
    highlights: [
      "Her elde yeniden karıştırılan deste ve masa üzerinde izlenen açılmış çiftler",
      "Seçilen kartı iki saniye gösteren, mobilde de oynanabilen etkileşim",
    ],
    href: "https://old-maid-card-game.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/Old-Maid-Card-Game",
    images: [
      {
        src: "/project-previews/old-maid.png",
        caption: "Dört oyunculu kart masası",
      },
    ],
    video: "/project-previews/videos/old-maid-gameplay.mp4",
    tone: "cream",
  },
  {
    id: "tictactoe",
    category: "game",
    title: "Tic Tac Toe",
    hook: "Tahtanı seç; üçlüden beşli çizgiye uzanan rekabeti kazan.",
    description:
      "Aynı cihazdaki iki oyuncunun 3×3, 4×4, 5×5 veya 6×6 tahtalarda yarıştığı genişletilmiş Tic Tac Toe oyunu.",
    platform: "Responsive web · Masaüstü ve mobil tarayıcı",
    status: "Canlı",
    role: "Oyun mantığı · Python/NumPy prototipi · Web arayüzü",
    tools: ["Python", "NumPy", "Jupyter/Colab", "JavaScript"],
    highlights: [
      "Tahta boyutuna göre üçlü, dörtlü veya beşli kazanma koşulu",
      "Kazanan hücre vurgusu ve oturumluk X/O/beraberlik skoru",
    ],
    href: "https://tic-tac-toe-game-delta-jade.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/TicTacToe-Game",
    images: [
      {
        src: "/project-previews/tictactoe.png",
        caption: "Tahta seçimi ve oyun alanı",
      },
    ],
    video: "/project-previews/videos/tictactoe-gameplay.mp4",
    tone: "coral",
  },
  {
    id: "son-40-saniye",
    category: "game",
    title: "Son 40 Saniye",
    hook: "Öleceğin kesin; 33 kaydı ayıklayıp itibarını korumak için 40 saniyen var.",
    description:
      "Trafik kazasının ardından 40 saniyede 33 arama kaydını yönetmeye dayanan kara mizah ve itibar oyunu. Masum kayıtları koruma, riskli olanları silme kararları 0–1000 arası sonucu belirler.",
    platform: "Responsive web · Masaüstü ve mobil tarayıcı",
    status: "Canlı",
    role: "Konsept ve oyun tasarımı · Ürün/UI-UX · Frontend ve API geliştirme",
    tools: ["React", "TypeScript", "Framer Motion", "Vercel Functions"],
    highlights: [
      "Kullanıcı katkılı ortak arama havuzu, liderlik tablosu ve 20 itibar unvanı",
      "İçerik/skor yönetimi, IP-cihaz engelleme ve audit kayıtları",
    ],
    href: "https://google-history-clear-game.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/Google-History-Clear-Game",
    images: [
      {
        src: "/project-previews/son-40-saniye.png",
        caption: "Açılış ekranı ve arama kayıtları",
      },
    ],
    video: "/project-previews/videos/son-40-saniye-gameplay.mp4",
    tone: "red",
  },
  {
    id: "asmaca",
    category: "game",
    title: "Asmaca",
    hook: "Bilgi kaderi belirler; verdiğin her cevap sahnedeki hükmü değiştirir.",
    description:
      "Kaynaklı bilgi sorularını sinematik bir 3B adam asmaca sahnesiyle birleştiren, Türkçe ve İngilizce oynanabilen web oyunu.",
    platform: "Responsive web · Masaüstü ve mobil",
    status: "Canlı",
    role: "Oyun ve deneyim tasarımı · 3B frontend · UI/UX ve içerik sistemi",
    tools: [
      "React",
      "TypeScript",
      "Three.js",
      "React Three Fiber/Drei",
      "Framer Motion",
      "Web Audio API",
    ],
    highlights: [
      "Klasik, AS ve KURTAR modları ile üç zorluk düzeyi",
      "Altı karakter; her zorluk düzeyinde 99'ar soru ve tıklanabilir kaynaklar",
    ],
    href: "https://hangman.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/hangman",
    images: [
      {
        src: "/project-previews/asmaca-idle.png",
        caption: "Sinematik 3B darağacı sahnesi",
      },
    ],
    video: "/project-previews/videos/asmaca-gameplay.mp4",
    tone: "amber",
  },
  {
    id: "monster-wrangler",
    category: "game",
    title: "Monster Wrangler",
    hook: "Hedefteki rengi yakala; yanlış canavar bir canına mal olsun.",
    description:
      "Ekrandaki hedef renkle eşleşen hareketli canavarları yakaladığın arcade oyunu. Doğru hedef skor kazandırır, yanlış hedef bir can götürür.",
    platform: "Responsive web · Masaüstü ve mobil tarayıcı",
    status: "Canlı",
    role: "Pygame geliştirme · Web uyarlaması · Responsive kontrol tasarımı",
    tools: ["Python", "Pygame", "HTML5 Canvas", "JavaScript"],
    highlights: [
      "Beş can, başlangıçta iki ışınlanma ve her turda bir ek hak",
      "Tur ilerledikçe büyüyen canavar kalabalığı ve dokunmatik kontrol",
    ],
    href: "https://monster-wrangler.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/Monster-Wrangler",
    images: [
      {
        src: "/project-previews/monster-wrangler.png",
        caption: "Hedef renk ve hareketli canavarlar",
      },
    ],
    video: "/project-previews/videos/monster-wrangler-gameplay.mp4",
    tone: "violet",
  },
  {
    id: "catch-the-clown",
    category: "game",
    title: "Catch the Clown",
    hook: "Palyaçoyu yakaladıkça hız artar; her ıskada bir can gider.",
    description:
      "Hareket eden palyaçoya her isabette skorun ve hızın arttığı refleks oyunu. Her ıska beş candan birini götürür.",
    platform: "Responsive web · Masaüstü ve mobil tarayıcı",
    status: "Canlı",
    role: "Pygame geliştirme · Tarayıcı uyarlaması · Dokunmatik etkileşim",
    tools: ["Python", "Pygame", "HTML5 Canvas", "JavaScript"],
    highlights: [
      "Her isabette değişen yön ve yükselen hareket hızı",
      "Pointer/touch kontrolü ile özgün ses ve müzik",
    ],
    href: "https://catch-the-clown.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/Catch-the-Clown",
    images: [
      {
        src: "/project-previews/catch-the-clown-gameplay.png",
        caption: "Oyun ekranı: skor ve kalan canlar",
      },
    ],
    video: "/project-previews/videos/catch-the-clown-gameplay.mp4",
    tone: "blue",
  },
  {
    id: "snake",
    category: "game",
    title: "Snake",
    hook: "Her elma seni büyütür; kendi gövden bir sonraki dönüşünü zorlaştırır.",
    description:
      "Elmalarla uzayan yılanı duvarlara ve kendi gövdesine çarpmadan yönettiğin klasik arcade oyununun web uyarlaması.",
    platform: "Responsive web · Masaüstü ve mobil tarayıcı",
    status: "Canlı",
    role: "Pygame geliştirme · Web uyarlaması · Mobil kontrol tasarımı",
    tools: ["Python", "Pygame", "HTML5 Canvas", "JavaScript"],
    highlights: [
      "Klavye, ekran yön tuşları ve kaydırma hareketleriyle kontrol",
      "Boş hücreye güvenli elma üretimi ve bağımsız ses kontrolü",
    ],
    href: "https://snake-game-seven-gray.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/Snake-Game",
    images: [
      {
        src: "/project-previews/snake-gameplay.png",
        caption: "Oyun ekranı ve skor",
      },
    ],
    video: "/project-previews/videos/snake-gameplay.mp4",
    cardLayout: "contain",
    tone: "green",
  },
  {
    id: "burger-dog",
    category: "game",
    title: "Burger Dog",
    hook: "Burger hızlanıyor, köpek acıkıyor; kaçırdığın her lokma bir can götürüyor.",
    description:
      "Köpeği yönlendirerek düşen burgerleri yakaladığın refleks oyunu. Her yakalama burgerin düşüş hızını ve skoru artırır; kaçan burger bir can götürür.",
    platform: "Responsive web · Masaüstü ve mobil tarayıcı",
    status: "Canlı",
    role: "Pygame geliştirme · Responsive web uyarlaması · Kontrol tasarımı",
    tools: ["Python", "Pygame", "HTML5 Canvas", "JavaScript"],
    highlights: [
      "Üç can ve harcandıkça yeniden dolan hız desteği",
      "Hız ile yakalama mesafesine göre hesaplanan dinamik puan",
    ],
    href: "https://burger-dog.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/Burger-Dog",
    images: [
      {
        src: "/project-previews/burger-dog-gameplay.png",
        caption: "Oyun ekranı: skor, can ve hız desteği",
      },
    ],
    video: "/project-previews/videos/burger-dog-gameplay.mp4",
    tone: "orange",
  },
  {
    id: "feed-the-dragon",
    category: "game",
    title: "Feed the Dragon",
    hook: "Her altın ejderhayı besler, oyunu hızlandırır ve bir sonraki hamleyi zorlaştırır.",
    description:
      "Ejderhayı dikey eksende yönlendirip sağdan gelen altınları yakaladığın arcade oyunu. Her altın skoru ve akış hızını artırır; kaçırılan altın bir can götürür.",
    platform: "Responsive web · Masaüstü ve mobil tarayıcı",
    status: "Canlı",
    role: "Pygame geliştirme · Web uyarlaması · Mobil etkileşim tasarımı",
    tools: ["Python", "Pygame", "HTML5 Canvas", "JavaScript"],
    highlights: [
      "Beş can ve giderek hızlanan kesintisiz oyun döngüsü",
      "Klavye, ekran tuşları ve sürükleme kontrolü",
    ],
    href: "https://feed-the-dragon.vercel.app/",
    sourceUrl: "https://github.com/cayankuzu/Feed-the-Dragon",
    images: [
      {
        src: "/project-previews/feed-the-dragon-gameplay.png",
        caption: "Oyun ekranı: ejderha ve altın",
      },
    ],
    video: "/project-previews/videos/feed-the-dragon-gameplay.mp4",
    coverPosition: "left center",
    tone: "green",
  },
  {
    id: "atkafasi",
    category: "design",
    title: "AtKafası Fanzin",
    hook: "Bağımsız fikirlerin, illüstrasyonların ve sokak kültürünün çarpıştığı basılı ve dijital kültür fanzini.",
    description:
      "Yazılarından görsel kimliğine, 18 parçalık sticker serisinden sayfa mizanpajına kadar bağımsız olarak hazırladığım iki sayılık yayın serisi. Shopier ve Gumroad üzerinden basılı ve dijital olarak incelenebilir.",
    platform: "Bağımsız yayın · Dijital dağıtım/satış",
    status: "2 sayı yayımlandı · Satışta",
    role: "İçerik ve yazılar · Editoryal ve görsel kimlik · Sayfa tasarımı · Yayın",
    tools: ["Shopier", "Gumroad"],
    highlights: [
      "Shopier mağazası ile Gumroad'da dijital ürün ve destek akışı",
    ],
    href: "https://www.shopier.com/atkafasifanzin",
    ctaLabel: "Shopier'den satın al",
    secondaryHref: "https://atkafasifanzin.gumroad.com/",
    secondaryLabel: "Gumroad'da incele",
    images: [
      { src: "/atkafasi-sayi-1.webp", caption: "1. sayı kapağı" },
      { src: "/atkafasi-sayi-2.png", caption: "2. sayı kapağı" },
      {
        src: "/project-previews/atkafasi.png",
        caption: "Gumroad dijital mağazası",
      },
    ],
    cardLayout: "stack",
    tone: "orange",
  },
  {
    id: "atkafasi-stickers",
    category: "design",
    tags: ["Canva", "AtKafası"],
    title: "AtKafası Sticker Serisi",
    hook: "AtKafası Fanzin'in 1. sayısı için 18 sticker: fanzinin atı, karakterler ve sloganlar.",
    description:
      "Canva'da hazırladığım bu seride her sticker @atkafasifanzin imzalı aynı yuvarlak çerçeveyi paylaşıyor; at figüründen karakterlere ve kısa sloganlara uzanan farklı görsel ve yazı stilleri bir arada. Seriden bir stickerdaki illüstrasyon Derin Su'ya (@theoryofapen) ait.",
    platform: "Yuvarlak sticker seti",
    status: "Tamamlandı",
    role: "Sticker tasarımı · Görsel dil · Tipografi",
    tools: ["Canva"],
    highlights: [
      "QR kodu fanzinin Linktree sayfasına açılan “1. sayı çıktı.” duyuru stickerı",
      "Sisifos, Kül Üzerine, Homunculus, Kur-Tadam, Bet-Men, Gerçeğe Çağrı ve Ampulistan 4891 başlıklı stickerlar",
    ],
    href: "https://canva.link/8zsur9bik0dcatd",
    ctaLabel: "Stickerları Canva'da incele",
    images: [
      {
        src: "/project-previews/atkafasi-stickers.webp",
        caption: "Seriden altı sticker",
      },
      {
        src: "/project-previews/atkafasi-stickers-all.webp",
        caption: "18 stickerın tamamı",
      },
      {
        src: "/project-previews/atkafasi-sticker-launch.webp",
        caption: "“1. sayı çıktı.”",
      },
      {
        src: "/project-previews/atkafasi-sticker-horsing-around.webp",
        caption: "“Just horsing around…”",
      },
      {
        src: "/project-previews/atkafasi-sticker-sisifos.webp",
        caption: "Sisifos",
      },
      {
        src: "/project-previews/atkafasi-sticker-ampulistan.webp",
        caption: "Ampulistan 4891",
      },
      {
        src: "/project-previews/atkafasi-sticker-dusunmeyin.webp",
        caption: "“Düşünmeyin. Hissetmeyin. Sadece kullanın.”",
      },
    ],
    cardLayout: "contain",
    tone: "orange",
  },
  {
    id: "quantum-entanglement",
    category: "science",
    tags: ["Fizik"],
    title: "Kuantum Dolanıklık",
    hook: "Einstein'ın “ürkütücü” dediği etki: dolanık parçacıklar birbirini gerçekten anında mı etkiler?",
    description:
      "2022 Nobel Fizik Ödülü'nü kazanan deneylerden yola çıkarak kuantum dolanıklığı, Bell eşitsizliği ve yerel gizli değişkenler tartışmasını ele alan bir fizik araştırma yazısı. EPR paradoksundan Alain Aspect'in deneylerine uzanan çizgiyi özetler.",
    platform: "PDF · Kişisel araştırma yazısı",
    status: "Tamamlandı",
    role: "Araştırma · Yazım",
    tools: ["Fizik araştırması", "Akademik yazım"],
    highlights: [
      "Bell eşitsizliği testleri ve yerel gizli değişkenli açıklamaların deneysel sınırları",
      "EPR paradoksundan 2022 Nobel Fizik Ödülü deneylerine kronolojik anlatım",
    ],
    href: "/dokuman/kuantum-dolaniklik",
    images: [
      {
        src: "/project-previews/quantum-nobel-2022.jpg",
        caption: "2022 Nobel Fizik Ödülü: Aspect, Clauser ve Zeilinger",
      },
      {
        src: "/project-previews/quantum-schrodingers-cat.jpg",
        caption: "Schrödinger'in kedisi düşünce deneyi",
      },
      {
        src: "/project-previews/quantum-einstein-bohr.jpg",
        caption: "Einstein ile Bohr arasındaki tartışma",
      },
    ],
    cardLayout: "contain",
    tone: "violet",
  },
  {
    id: "general-relativity",
    category: "science",
    tags: ["Fizik"],
    title: "Genel Görelilik",
    hook: "Kütleçekimi ışığı nasıl büker? Merkür'ün yörüngesinden ikiz kuasara uzanan kanıtlar.",
    description:
      "Genel görelilik teorisinin temel fikrini, kütleçekimi ile ivmenin denkliğini ve ışığın büküldüğünü gösteren gerçek gözlemleri (Merkür'ün yörünge sapması, ikiz kuasar) bir araya getiren fizik sunumu.",
    platform: "PowerPoint sunumu",
    status: "Tamamlandı",
    role: "Araştırma · Sunum tasarımı",
    tools: ["PowerPoint", "Fizik araştırması"],
    highlights: [
      "Kütleçekimi-ivme denkliğinden ışığın bükülmesine uzanan mantık kurgusu",
      "Merkür yörünge sapması ve ikiz kuasar gibi gözlemsel kanıtlar",
    ],
    href: "/dokuman/genel-gorelilik",
    images: [
      {
        src: "/project-previews/general-relativity-light-bending.jpg",
        caption: "Güneş'in yakınından geçerken bükülen yıldız ışığı",
      },
      {
        src: "/project-previews/general-relativity-spacetime-grid.jpg",
        caption: "Kütlenin büktüğü uzay-zaman",
      },
      {
        src: "/project-previews/general-relativity-gravitational-lensing.jpg",
        caption: "Kütleçekimsel merceklenme ve ikiz kuasar",
      },
    ],
    cardLayout: "contain",
    tone: "navy",
  },
  {
    id: "dyson-ring",
    category: "science",
    tags: ["Astrofizik"],
    title: "Dyson Ring",
    hook: "Bir yıldızın çevresine dev bir enerji halkası kurmak mümkün mü? TÜBİTAK 2209-A için hazırlanan araştırma önerisi.",
    description:
      "TÜBİTAK 2209-A Üniversite Öğrencileri Araştırma Projeleri Destek Programı kapsamında Marmara Üniversitesi'nde hazırlanan, Dyson halkası kavramının teknik ve ekonomik fizibilitesini literatür taraması, simülasyon ve prototip çalışmasıyla değerlendiren resmi araştırma önerisi.",
    platform: "Word belgesi · Resmi araştırma önerisi",
    status: "TÜBİTAK 2209-A başvurusu",
    role: "Araştırmacı · Öneri yazarı",
    tools: ["Bilimsel yazım", "Proje yönetimi", "Fizibilite analizi"],
    highlights: [
      "Literatür taraması, simülasyon modeli ve prototip üretimini kapsayan dört iş paketi",
      "Danışman: Caner Değer · Marmara Üniversitesi",
    ],
    href: "/dokuman/dyson-ring",
    images: [
      {
        src: "/project-previews/dyson-ring-cover.jpg",
        caption: "TÜBİTAK 2209-A başvuru formu kapağı",
      },
      {
        src: "/project-previews/dyson-ring-aims.jpg",
        caption: "Amaç ve hedefler",
      },
      {
        src: "/project-previews/dyson-ring-risk-table.jpg",
        caption: "Risk yönetimi ve araştırma olanakları tabloları",
      },
    ],
    cardLayout: "contain",
    tone: "amber",
  },
  {
    id: "jump-analysis",
    category: "science",
    tags: ["Makine öğrenmesi"],
    title: "Sıçrama Yüksekliği Analizi",
    hook: "Bir veri setinden sıçrama yüksekliğini tahmin eden uçtan uca makine öğrenmesi çalışması.",
    description:
      "Veri setinin oluşturulmasından korelasyon ısı haritasına, öznitelik mühendisliğinden Gradient Boosting/Random Forest/KNN modellerinin karşılaştırılmasına uzanan uçtan uca bir veri analizi ve makine öğrenmesi sunumu.",
    platform: "Canva sunumu",
    status: "Tamamlandı",
    role: "Veri analizi · Sunum tasarımı",
    tools: ["Canva", "Makine öğrenmesi", "Veri analizi"],
    highlights: [
      "Korelasyon ısı haritası ve öznitelik mühendisliğiyle veri keşfi",
      "Gradient Boosting, Random Forest ve KNN modellerinin karşılaştırmalı değerlendirmesi",
    ],
    href: "https://canva.link/9uou0pjp4wumn1g",
    ctaLabel: "Sunumu Canva'da aç",
    images: [
      {
        src: "/project-previews/jump-height-ml-presentation.jpg",
        caption: "Sunum akışı",
      },
      {
        src: "/project-previews/jump-height-correlation-heatmap.jpg",
        caption: "Korelasyon ısı haritası",
      },
      {
        src: "/project-previews/jump-height-feature-engineering.jpg",
        caption: "Öznitelik mühendisliği",
      },
    ],
    tone: "lime",
  },
  {
    id: "damped-oscillator",
    category: "science",
    tags: ["Python", "Sayısal yöntemler"],
    title: "Sönümlü Harmonik Osilatör",
    hook: "Bir yayın salınımı nasıl söner? Python'da sayısal çözüm, enerji grafikleri ve etkileşimli simülasyon.",
    description:
      "Zorlanmış sönümlü harmonik osilatörün hareket denklemini Euler yöntemiyle Python'da sayısal olarak çözen; kütle, sönüm katsayısı, yay sabiti, zorlayıcı kuvvet ve başlangıç koşullarının konum, hız, faz uzayı ve enerji üzerindeki etkisini karşılaştıran çalışma. Marmara Üniversitesi COMP2083 Bilimsel Programlama dersi için dört kişilik ekiple hazırlandı; sonuçlar bir bilimsel posterde özetlendi.",
    platform: "Python · Google Colab · Bilimsel poster",
    status: "Tamamlandı · Ders projesi",
    role: "Dört kişilik ekip · Sayısal modelleme, simülasyon ve analiz",
    tools: ["Python", "Matplotlib", "Euler yöntemi", "Google Colab"],
    highlights: [
      "Hareket denkleminin Euler yöntemiyle adım adım (dt = 0,01 s) sayısal çözümü",
      "Yedi parametrenin konum, hız ve enerji üzerindeki etkisini özetleyen karşılaştırma tablosu",
    ],
    href: "https://colab.research.google.com/drive/1a92EXyocbfkpLH3iyxbnAxZeQoYBid02?usp=sharing",
    ctaLabel: "Kodu Colab'da aç",
    secondaryHref: "/dokuman/sonumlu-harmonik-osilator",
    secondaryLabel: "Posteri incele",
    images: [
      {
        src: "/project-previews/damped-oscillator-animation.jpg",
        caption: "Animasyondan kare: konum, hız, faz diyagramı ve enerji",
      },
      {
        src: "/project-previews/damped-oscillator-poster.jpg",
        caption: "COMP2083 bilimsel posteri",
      },
      {
        src: "/project-previews/damped-oscillator-energy.jpg",
        caption: "Farklı yay sabitleri ve kütleler için toplam enerji",
      },
      {
        src: "/project-previews/damped-oscillator-simulation.jpg",
        caption: "Farklı başlangıç konumlarında zorlanmış yay simülasyonu",
      },
      {
        src: "/project-previews/damped-oscillator-effects.jpg",
        caption: "Değişkenlerin birbirine etkisi tablosu",
      },
    ],
    cardLayout: "contain",
    tone: "cream",
  },
  {
    id: "kepce-operatoru",
    category: "science",
    tags: ["Elektronik"],
    title: "Kepçe Operatörü Maketi",
    hook: "Dondurma çubuklarından bir kepçe kolu: dört servo, dört potansiyometre, dört bağımsız eksen.",
    description:
      "Lise son sınıf fizik projesi kapsamında Arduino Uno ile geliştirilen, gerçek bir kepçenin (ekskavatör) hareket eksenlerini küçük ölçekte simüle eden bir maket. Kol ve şasi dondurma çubuklarından inşa edildi; her biri bir potansiyometreye bağlı 4 servo motor kolun dönüş, kol, kepçe kolu ve kova eksenlerini ayrı ayrı sürüyor, Nokia 5110 LCD ekran ise anlık durumu gösteriyor.",
    platform: "Arduino Uno · Fiziksel maket",
    status: "Tamamlandı",
    role: "Elektronik tasarım · Arduino programlama · Maket yapımı",
    tools: [
      "Arduino Uno",
      "Servo motor (SG90)",
      "Potansiyometre",
      "Nokia 5110 LCD",
      "Dondurma çubuğu",
    ],
    highlights: [
      "4 servo motor ve 4 potansiyometreyle bağımsız kontrol edilen 4 eksenli kepçe kolu",
      "Dondurma çubuklarından inşa edilen şasi ve Nokia 5110 ekranla anlık geri bildirim",
    ],
    images: [
      {
        src: "/project-previews/kepce-operatoru.jpg",
        caption: "Maket, LCD ekran ve potansiyometre kontrol paneli",
      },
    ],
    video: "/project-previews/videos/kepce-operatoru-demo.mp4",
    fullVideo: "/project-previews/videos/kepce-operatoru-full.mp4",
    tone: "coral",
  },
  {
    id: "uniforumhub-flyer",
    category: "design",
    tags: ["Canva"],
    title: "UniForumHub Broşürü",
    hook: "Ders notundan ikinci el eşyaya, üniversitelilerin her şeyi paylaştığı bir forumun broşürü.",
    description:
      "UniForumHub adlı üniversite forumu konseptini tanıtan bir Canva broşür tasarımı. Forum; ders notu paylaşımı, etkinlik fikirleri, kitap/film/müzik sohbetleri, ev/iş arkadaşı bulma ve ikinci el eşya ilanı gibi başlıkları bir araya getiriyor; öne çıkan içerikler AtKafası Fanzin'de de yer alabiliyor.",
    platform: "Canva broşür tasarımı",
    status: "Tasarım tamamlandı",
    role: "Görsel tasarım · Konsept",
    tools: ["Canva"],
    highlights: [
      "Ders notu, etkinlik, ikinci el eşya ve sohbet başlıklarını bir araya getiren forum konsepti",
      "AtKafası Fanzin ile çapraz içerik tanıtımı",
    ],
    href: "https://canva.link/qx0tf07ri8ul5t1",
    images: [
      {
        src: "/project-previews/uniforumhub-flyer.jpg",
        caption: "Kapak görseli",
      },
      {
        src: "/project-previews/uniforumhub-flyer-page2.jpg",
        caption: "QR kodlar ve forum açıklaması",
      },
      {
        src: "/project-previews/uniforumhub-flyer-page3.jpg",
        caption: "AtKafası Fanzin çapraz tanıtımı",
      },
    ],
    tone: "orange",
  },
  {
    id: "sorita-promo",
    category: "design",
    tags: ["Canva", "SoRita"],
    title: "SoRita Tanıtım Videosu",
    hook: "SoRita'nın “arkadaşlarını takip et, kaydettikleri mekânları gör” vaadini anlatan tanıtım tasarımı.",
    description:
      "SoRita mobil uygulamasının sosyal harita deneyimini duyurmak için Canva'da hazırlanmış kısa tanıtım videosu tasarımı.",
    platform: "Canva video şablonu",
    status: "Tamamlandı",
    role: "Görsel tasarım",
    tools: ["Canva"],
    highlights: [
      "SoRita'nın mekân kaydetme ve arkadaş takibi özelliklerini öne çıkaran tanıtım kurgusu",
      "Gerçek SoRita uygulama ekranlarıyla desteklenen tanıtım görselleri",
    ],
    href: "https://canva.link/57hgko0vw2x3g0r",
    images: [
      {
        src: "/project-previews/sorita-promo.jpg",
        caption: "Tanıtım videosunun ana karesi",
      },
    ],
    cardLayout: "contain",
    tone: "blue",
  },
  {
    id: "universe-poster",
    category: "design",
    tags: ["Canva", "UniVerse"],
    title: "UniVerse Yatırımcı Sunumu",
    hook: "UniVerse için 28 sayfalık girişim sunumu: problem, çözüm, rakip analizi ve iş modeli.",
    description:
      "“Mobile Apps by MeMoDe” markasıyla hazırlanan, UniVerse'ün öğrenci/kulüp problemini, çözümünü, gerçek uygulama ekranlarını, rakip analizini (UniClubs, Kampüslü) ve iş modelini kapsayan 28 sayfalık bir Canva girişim sunumu; SoRita ve WMatch ile birlikte sunulan bir mobil uygulama portföyünün parçası.",
    platform: "Canva sunumu · 28 sayfa",
    status: "Tamamlandı",
    role: "Görsel tasarım · Sunum içeriği",
    tools: ["Canva"],
    highlights: [
      "Kulüpler, etkinlikler ve takip akışını gösteren gerçek uygulama ekran görüntüleri",
      "Rakip analizi (UniClubs, Kampüslü) ve iş modeli sayfalarını içeren tam kapsamlı deste",
    ],
    href: "https://canva.link/2v5p2m45n4c8nda",
    ctaLabel: "Sunumu Canva'da aç",
    images: [
      {
        src: "/project-previews/universe-app-promo.jpg",
        caption: "Kapak: Mobile Apps by MeMoDe",
      },
      {
        src: "/project-previews/universe-app-promo-problems.jpg",
        caption: "Öğrenci ve kulüp problemleri",
      },
      {
        src: "/project-previews/universe-app-promo-competitors.jpg",
        caption: "Rakip analizi",
      },
    ],
    tone: "ink",
  },
  {
    id: "audio-room-poster",
    category: "design",
    tags: ["Canva", "AudioRoom"],
    title: "AudioRoom Tanıtım Görseli",
    hook: "AudioRoom'un “Mükemmel Boşluk” dünyasını kontrol şeması ve QR kodlarla anlatan poster.",
    description:
      "AudioRoom'un Redd'in “Mükemmel Boşluk” albüm dünyasını kontrol tuşları, harita ve oynatıcı arayüzüyle tanıtan; yayındaki ve yakında gelecek dünyaları (Hayko Cepkin, Pink Floyd, Kuantum Dolanıklık) listeleyen Canva tasarımı.",
    platform: "Canva tanıtım posteri",
    status: "Tamamlandı",
    role: "Görsel tasarım",
    tools: ["Canva"],
    highlights: [
      "Klavye kontrolleri, harita ve oynatıcı arayüzünü tek karede özetleyen düzen",
      "Yayındaki ve yakında gelecek AudioRoom dünyalarının tanıtımı",
    ],
    href: "https://canva.link/vvz204q9oy7b53y",
    images: [
      {
        src: "/project-previews/audioroom-info-poster.jpg",
        caption: "Kontroller ve QR kodlu poster",
      },
      {
        src: "/project-previews/audioroom-info-poster-page2.jpg",
        caption: "Yayındaki ve yakında gelecek dünyalar",
      },
    ],
    tone: "green",
  },
];
