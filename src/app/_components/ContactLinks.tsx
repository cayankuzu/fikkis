"use client";

import type { ReactNode } from "react";
import { useI18n } from "../_lib/i18n";
import {
  IconArrowUpRight,
  IconDraftLab,
  IconGameJolt,
  IconGithub,
  IconInstagram,
  IconItch,
  IconKaggle,
  IconLinkedIn,
  IconNewgrounds,
  IconTikTok,
  IconYouTube,
} from "./icons";

export const contactEmail = "cayankuzu.0@gmail.com";
export const linkedInUrl = "https://www.linkedin.com/in/%C3%A7ayan-kuzu-b774532a9/";

type ContactLink = {
  label: string;
  handle: string;
  href: string;
  icon: ReactNode;
};

type ContactGroup = {
  id: "work" | "games" | "social";
  links: ContactLink[];
};

/** İletişim bağlantıları ziyaretçinin aradığı şeye göre üç grupta durur. */
export const contactGroups: ContactGroup[] = [
  {
    id: "work",
    links: [
      { label: "LinkedIn", handle: "Çayan Kuzu", href: linkedInUrl, icon: <IconLinkedIn size={18} /> },
      { label: "GitHub", handle: "@cayankuzu", href: "https://github.com/cayankuzu", icon: <IconGithub size={18} /> },
      { label: "Kaggle", handle: "@ayankuzu", href: "https://www.kaggle.com/ayankuzu", icon: <IconKaggle size={18} /> },
    ],
  },
  {
    id: "games",
    links: [
      { label: "itch.io", handle: "@memode", href: "https://memode.itch.io/", icon: <IconItch size={18} /> },
      { label: "Game Jolt", handle: "@MeMoDe", href: "https://gamejolt.com/@MeMoDe", icon: <IconGameJolt size={18} /> },
      { label: "Newgrounds", handle: "memode", href: "https://memode.newgrounds.com/", icon: <IconNewgrounds size={18} /> },
    ],
  },
  {
    id: "social",
    links: [
      { label: "YouTube", handle: "@MeMoDe-y3w6y", href: "https://www.youtube.com/@MeMoDe-y3w6y", icon: <IconYouTube size={18} /> },
      { label: "TikTok", handle: "@memode333", href: "https://www.tiktok.com/@memode333", icon: <IconTikTok size={18} /> },
      {
        label: "Instagram",
        handle: "@memode333",
        href: "https://www.instagram.com/memode333?igsh=aWZkZDM3dXR1azBk",
        icon: <IconInstagram size={18} />,
      },
      { label: "DraftLab", handle: "@memode", href: "https://getdraftlab.com/u/memode", icon: <IconDraftLab size={18} /> },
    ],
  },
];

export function ContactLinks({ className }: { className?: string }) {
  const { t } = useI18n();

  return (
    <div className={className}>
      {contactGroups.map((group) => (
        <section key={group.id} className="contactGroup" aria-labelledby={`contact-group-${group.id}`}>
          <h3 className="contactGroupTitle" id={`contact-group-${group.id}`}>
            {t.footerSection.groups[group.id]}
          </h3>
          <ul className="contactList">
            {group.links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  <span className="contactIcon">{link.icon}</span>
                  <span className="contactLabel">{link.label}</span>
                  <span className="contactHandle">{link.handle}</span>
                  <IconArrowUpRight size={16} className="contactArrow" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
