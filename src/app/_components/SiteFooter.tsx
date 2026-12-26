"use client";

import packageJson from "../../../package.json";
import { useI18n } from "../_lib/i18n";
import { ContactLinks, contactEmail } from "./ContactLinks";
import { CopyButton } from "./CopyButton";
import { IconArrowUp, IconMail } from "./icons";

export function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer id="iletisim" className="footer" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title" className="footerTitle">
          {t.footer.title}
        </h2>
        <p className="footerLead">{t.footer.lead}</p>
        <div className="footerEmail">
          <a href={`mailto:${contactEmail}`}>
            <IconMail size={24} />
            <span>{contactEmail}</span>
          </a>
          <CopyButton text={contactEmail} label={t.footer.copyBtn} copiedLabel={t.footer.copied} />
        </div>

        <ContactLinks />

        <p className="footerMark" aria-hidden="true">
          fikkis
          <span className="dot" />
        </p>

        <div className="footerBottom">
          <p>{t.footer.rights}</p>
          <p>
            {t.footer.version} {packageJson.version}
          </p>
          <button type="button" onClick={() => window.scrollTo({ top: 0 })}>
            {t.footer.backToTop}
            <IconArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
