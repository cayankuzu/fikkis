import type { ProjectAction } from "../_lib/project-meta";
import { IconApple, IconGooglePlay, IconItch } from "./icons";

export type StoreName = "App Store" | "Google Play";

/** Mağaza bağlantıları ve doğrudan kurulan APK detay panelinde her zaman önce gelir. */
export function isStoreAction(action: ProjectAction) {
  return action.icon === "apple" || action.icon === "play" || action.href.endsWith(".apk");
}

/** Henüz yayımlanmamış mağaza sürümü için tıklanamaz "Çok yakında" rozeti. */
export function ComingSoonStore({ store }: { store: StoreName }) {
  return (
    <span className="button button-secondary buttonSoon">
      {store === "App Store" ? <IconApple size={16} /> : <IconGooglePlay size={16} />}
      {store}
      <em>Çok yakında</em>
    </span>
  );
}

/** itch.io sayfası henüz açılmamış masaüstü projeleri için tıklanamaz rozet. */
export function ComingSoonItch({ locale }: { locale: "tr" | "en" }) {
  return (
    <span className="button button-secondary buttonSoon">
      <IconItch size={16} />
      {locale === "en" ? "Coming soon to itch.io" : "itch'te yakında"}
    </span>
  );
}
