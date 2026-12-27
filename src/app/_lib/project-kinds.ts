import type { Project } from "../projects";
import type { Text } from "./taxonomy";

/** Kartta başlığın altında duran tek satır: "bu ne?" sorusunun en kısa cevabı. */
const kinds: Record<string, Text> = {
  // Oyunlar · PC
  raddy: { tr: "Pilot ve navigatörle ralli oyunu", en: "Rally game for a driver and a navigator" },
  mort: { tr: "Korku oyunu, 18+", en: "Horror game, 18+" },
  futbox: { tr: "Yumruk atılabilen futbol", en: "Football where you can throw punches" },
  "floor-13": { tr: "Asansörde geçen korku oyunu", en: "Horror game set in a lift" },
  "whats-in-the-box": { tr: "333.333 kutuda para arama oyunu", en: "Find the money in 333,333 boxes" },
  stresst: { tr: "3 dakikalık ortalığı dağıtma oyunu", en: "Three-minute destruction game" },
  "speak-to-me": { tr: "Aksan taklidi oyunu", en: "Accent imitation game" },
  wheatever: { tr: "1–3 kişilik buğday soygunu", en: "Wheat heist for one to three players" },
  parking: { tr: "Hareketli römorka park yarışı", en: "Race to park on a moving trailer" },
  "trophe-as-cat": { tr: "Şehri dağıtan kedi oyunu", en: "A cat wrecks a whole city" },
  merbut: { tr: "İki kişilik dövüş ve macera", en: "Two-player fighting adventure" },
  // Oyunlar · Mobil
  "stack-drift": { tr: "Açık şehirde drift oyunu", en: "Open-city drift game" },
  strolly: { tr: "Kaydırarak gezilen dokuz hikâye", en: "Nine stories you scroll through" },
  "dream-of-the-photo": { tr: "Üç boyutlu kısa hikâye", en: "Short story in 3D" },
  asmaca: { tr: "Kelime oyunu", en: "Word game" },
  "son-40-saniye": { tr: "40 saniyelik geçmiş temizleme oyunu", en: "Clear your history in 40 seconds" },
  battleship: { tr: "Amiral battı", en: "Classic naval battle" },
  "card-race": { tr: "Kart yarışı", en: "Card race" },
  "old-maid": { tr: "Kart oyunu", en: "Card game" },
  tictactoe: { tr: "Üçlü, dörtlü ve beşli XOX", en: "Three, four or five in a row" },
  "monster-wrangler": { tr: "Renk yakalama oyunu", en: "Colour-catching arcade" },
  "feed-the-dragon": { tr: "Refleks oyunu", en: "Reflex arcade" },
  "burger-dog": { tr: "Refleks oyunu", en: "Reflex arcade" },
  snake: { tr: "Klasik yılan oyunu", en: "Classic snake" },
  "catch-the-clown": { tr: "Hızlanan yakalama oyunu", en: "Catching game that speeds up" },
  // Oyunlar · Web
  beatter: { tr: "Elini okuyan taş kağıt makas rakibi", en: "Rock paper scissors rival that reads your hand" },
  "battle-ground": { tr: "3B ordu savaşı kurma alanı", en: "3D army battle sandbox" },
  bibish: { tr: "Araziyi boyayan çevrimiçi takım savaşı", en: "Online team battle that paints the land" },
  // Uygulamalar · Mobil
  universe: { tr: "Üniversite kulüpleri için sosyal uygulama", en: "Social app for university clubs" },
  sorita: { tr: "Arkadaşlarla mekân keşfi", en: "Discover places with friends" },
  zlip: { tr: "Galaxy Z Flip kapak ekranı uygulaması", en: "Galaxy Z Flip cover screen app" },
  "makro-kopru": { tr: "YouTube Music'i makromusic'e bağlayan köprü", en: "Bridge from YouTube Music to makromusic" },
  wmatch: { tr: "Film ve dizi zevkine göre eşleşme", en: "Matching by what you watch" },
  etkinlink: { tr: "Etkinlik keşfi prototipi", en: "Event discovery prototype" },
  // Uygulamalar · Masaüstü
  pichsel: { tr: "Masaüstünde yaşayan piksel evcil hayvan", en: "Pixel pet that lives on your desktop" },
  pixcast: { tr: "Piksel adada canlı hava durumu", en: "Live weather on a pixel island" },
  audioroom: { tr: "İçinde gezilen albüm dünyaları", en: "Album worlds you walk through" },
  // Uygulamalar · Web
  mizan: { tr: "Göz, kulak ve zaman algısı testi", en: "Test for your eye, ear and sense of time" },
  "how-to-spend-128b": { tr: "128 milyar doları harcama deneyi", en: "Try to spend 128 billion dollars" },
  "asi-hatay": { tr: "Hatay yemekleri sipariş sitesi", en: "Ordering site for food from Hatay" },
  "ay-sonu": { tr: "Asgari ücretle ay sonu bütçesi", en: "Living a month on minimum wage" },
  trai: { tr: "Yapay zekâ ile kıyafet deneme", en: "AI clothes try-on" },
  desain: { tr: "3B oda tasarlama aracı", en: "3D room design tool" },
  mrap: { tr: "Rota çizerek alan kapılan harita oyunu", en: "Map game where your route claims land" },
  "cayan-kuzu-cv": { tr: "İki dilli canlı özgeçmiş", en: "Live CV in two languages" },
  remember: { tr: "Bir şarkının üç boyutlu sahnesi", en: "One song as a 3D scene" },
  // Bilim
  "event-horizon": { tr: "Kara delik simülasyonu", en: "Black hole simulation" },
  "life-of-a-photon": { tr: "Işık hızına yakın yolculuk", en: "Travel close to the speed of light" },
  simulab: { tr: "Salınım ve kaos laboratuvarı", en: "Oscillation and chaos lab" },
  "pulse-plus": { tr: "Titreşen plakada kum desenleri", en: "Sand patterns on a vibrating plate" },
  "dyson-ring": { tr: "TÜBİTAK 2209-A araştırma önerisi", en: "TÜBİTAK 2209-A research proposal" },
  "damped-oscillator": { tr: "Python ile sayısal analiz ve poster", en: "Numerical analysis in Python and a poster" },
  "quantum-entanglement": { tr: "Araştırma yazısı", en: "Research essay" },
  "general-relativity": { tr: "Sunum", en: "Presentation" },
  "jump-analysis": { tr: "Makine öğrenmesi çalışması", en: "Machine learning study" },
  "kepce-operatoru": { tr: "Arduino ile kepçe maketi", en: "Arduino excavator model" },
  // Tasarım
  atkafasi: { tr: "Basılı ve dijital fanzin", en: "Printed and digital zine" },
  "atkafasi-stickers": { tr: "18 parçalık sticker serisi", en: "Set of 18 stickers" },
  "universe-poster": { tr: "28 sayfalık yatırımcı sunumu", en: "28-page investor deck" },
  "sorita-promo": { tr: "Tanıtım videosu", en: "Promo video" },
  "audio-room-poster": { tr: "Tanıtım posteri", en: "Promo poster" },
  "uniforumhub-flyer": { tr: "Broşür", en: "Flyer" },
};

export function getKind(project: Project, locale: "tr" | "en"): string {
  return kinds[project.id]?.[locale] ?? project.platform.split(" · ")[0];
}
