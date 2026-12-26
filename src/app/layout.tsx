import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { projects } from "./projects";
import "./globals.css";

const sans = Bricolage_Grotesque({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  // Optik boyut ekseni: küçük metin sakin ve okunaklı, büyük başlık karakterli çizilir.
  axes: ["opsz"],
  display: "swap",
});

const description = `Çayan Kuzu'nun ${projects.length} işi: oyunlar, uygulamalar, bilim simülasyonları ve tasarımlar.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://fikkis.vercel.app"),
  title: {
    default: "fikkis — bir şeyler deniyorum",
    template: "%s · fikkis",
  },
  description,
  authors: [{ name: "Çayan Kuzu" }],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "fikkis",
    title: "fikkis — bir şeyler deniyorum",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "fikkis — bir şeyler deniyorum",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={sans.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
