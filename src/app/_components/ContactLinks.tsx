import type { ReactNode } from "react";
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
} from "./icons";

export const contactEmail = "cayankuzu.0@gmail.com";
export const linkedInUrl = "https://www.linkedin.com/in/%C3%A7ayan-kuzu-b774532a9/";

export const contactLinks: {
  label: string;
  handle: string;
  href: string;
  icon: ReactNode;
}[] = [
  {
    label: "LinkedIn",
    handle: "Çayan Kuzu",
    href: linkedInUrl,
    icon: <IconLinkedIn size={18} />,
  },
  {
    label: "GitHub",
    handle: "@cayankuzu",
    href: "https://github.com/cayankuzu",
    icon: <IconGithub size={18} />,
  },
  {
    label: "itch.io",
    handle: "@memode",
    href: "https://memode.itch.io/",
    icon: <IconItch size={18} />,
  },
  {
    label: "Game Jolt",
    handle: "@MeMoDe",
    href: "https://gamejolt.com/@MeMoDe",
    icon: <IconGameJolt size={18} />,
  },
  {
    label: "Newgrounds",
    handle: "memode",
    href: "https://memode.newgrounds.com/",
    icon: <IconNewgrounds size={18} />,
  },
  {
    label: "DraftLab",
    handle: "@memode",
    href: "https://getdraftlab.com/u/memode",
    icon: <IconDraftLab size={18} />,
  },
  {
    label: "Instagram",
    handle: "@memode333",
    href: "https://www.instagram.com/memode333?igsh=aWZkZDM3dXR1azBk",
    icon: <IconInstagram size={18} />,
  },
  {
    label: "Kaggle",
    handle: "@ayankuzu",
    href: "https://www.kaggle.com/ayankuzu",
    icon: <IconKaggle size={18} />,
  },
];

export function ContactLinks({ className }: { className?: string }) {
  return (
    <ul className={className}>
      {contactLinks.map((link) => {
        return (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noreferrer">
              <span className="contactIcon">{link.icon}</span>
              <span className="contactLabel">{link.label}</span>
              <span className="contactHandle">{link.handle}</span>
              <IconArrowUpRight size={16} className="contactArrow" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
