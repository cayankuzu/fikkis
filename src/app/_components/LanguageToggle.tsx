"use client";

import { useI18n } from "../_lib/i18n";

/** Tek düğme: sitenin öteki dilini gösterir. */
export function LanguageToggle() {
  const { locale, setLocale } = useI18n();
  const other = locale === "tr" ? "en" : "tr";

  return (
    <button
      type="button"
      className="langToggle"
      lang={other}
      aria-label={other === "en" ? "Switch to English" : "Türkçeye geç"}
      onClick={() => setLocale(other)}
    >
      {other.toUpperCase()}
    </button>
  );
}
