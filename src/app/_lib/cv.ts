import type { Locale } from "./i18n";

/*
 * CV ayrı bir sitedir; burada yalnızca kartı durur ve bütün CV düğmeleri oraya gider.
 * Yerelde ikisi birlikte denenirken adres .env.development.local ile değiştirilebilir.
 */
const site = process.env.NEXT_PUBLIC_CV_URL ?? "https://cayankuzucv.vercel.app";

export function cvUrl(locale: Locale) {
  return `${site}/${locale}`;
}
