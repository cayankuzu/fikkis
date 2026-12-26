"use client";

import Image from "next/image";
import { cvUrl } from "../_lib/cv";
import { useI18n } from "../_lib/i18n";
import { IconArrowUpRight } from "./icons";

/** Sayfanın başına tutturulmuş CV; düğmesi CV sitesine götürür. */
export function CvCard() {
  const { locale, t } = useI18n();
  const href = cvUrl(locale);

  return (
    <section id="cv" className="container" aria-labelledby="cv-title">
      <div className="cvCard">
        <div className="cvIntro">
          <h2 id="cv-title" className="sectionTitle">
            {t.nav.cv}
          </h2>
          <p className="cvRole">{t.cv.title}</p>
          <p>{t.cv.summary}</p>
          <div className="actions">
            <a
              className="button button-primary"
              href={href}
              target="_blank"
              rel="noreferrer"
            >
              {t.cv.open}
              <IconArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <a
          className="cvArt"
          href={href}
          target="_blank"
          rel="noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image src="/project-previews/cayankuzu-cv-v5.png" alt="" fill sizes="44vw" />
        </a>
      </div>
    </section>
  );
}
