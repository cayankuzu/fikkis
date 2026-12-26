"use client";

import { useEffect, useState, type ReactNode } from "react";
import { I18nProvider, useI18n } from "../_lib/i18n";
import { SearchDialog } from "./SearchDialog";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

function isTypingTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

function Shell({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const [searchOpen, setSearchOpen] = useState(false);

  // Arama "/" ya da Ctrl+K (⌘K) ile açılır.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const command = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const slash =
        event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey &&
        !isTypingTarget(event.target);
      if (!command && !slash) return;
      if (!command && document.querySelector("dialog[open]")) return;

      event.preventDefault();
      setSearchOpen((open) => (command ? !open : true));
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <a className="skipLink" href="#icerik">
        {t.nav.skip}
      </a>
      <SiteHeader onSearch={() => setSearchOpen(true)} />
      <main id="icerik">{children}</main>
      <SiteFooter />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      <Shell>{children}</Shell>
    </I18nProvider>
  );
}
