"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { cvUrl } from "../_lib/cv";
import { useI18n } from "../_lib/i18n";
import { IconSearch } from "./icons";
import { LanguageToggle } from "./LanguageToggle";

/** Sayfanın içindeki bir yere kaydırır; açık olan hiçbir şey kapanmaz. */
function scrollToLink(event: MouseEvent<HTMLAnchorElement>) {
  const target = document.querySelector(event.currentTarget.hash);
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ block: "start" });
}

/** Her zaman ekranda kalan çubuk; CV ilk sıradadır. */
export function SiteHeader({ onSearch }: { onSearch: () => void }) {
  const { locale, t } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  // Üstteyken çubuk kara deliğin üzerinde saydam durur, kaydırınca zemin alır.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`siteHeader${scrolled ? " is-scrolled" : ""}`}>
      <div className="container siteHeaderInner">
        <a className="brand" href="#top" aria-label={t.nav.home} onClick={scrollToLink}>
          fikkis
          <span className="dot" aria-hidden="true" />
        </a>

        <nav className="siteNav" aria-label={t.nav.main}>
          <a href={cvUrl(locale)} target="_blank" rel="noreferrer">
            {t.nav.cv}
          </a>
          <a href="#projeler" onClick={scrollToLink}>
            {t.nav.works}
          </a>
          <a href="#iletisim" onClick={scrollToLink}>
            {t.nav.contact}
          </a>
        </nav>

        <div className="headerTools">
          <LanguageToggle />
          <button
            type="button"
            className="iconButton"
            onClick={onSearch}
            aria-label={t.nav.search}
            title={t.nav.search}
          >
            <IconSearch size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
