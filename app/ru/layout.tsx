import "../globals.css";
import "../design-v3.css";
import "../refokus.css";
import type { Metadata } from "next";
import { baseMetadata, fontClassName, jsonLdRu } from "../../lib/root";
import RefokusShell from "../../components/refokus/RefokusShell";
import RefokusMotionEngine from "../../components/refokus/RefokusMotionEngine";
import RevealOnScroll from "../../components/v3/RevealOnScroll";
import PointerFx from "../../components/v3/PointerFx";

export { viewport } from "../../lib/root";

export const metadata: Metadata = {
  ...baseMetadata,
  title: {
    default: "Разработка сайтов в Германии на русском и немецком | BrandWerkX",
    template: "%s | BrandWerkX",
  },
  description:
    "Разработка сайтов в Германии на русском, немецком и английском для стройки, логистики, переездов и локального бизнеса. Impressum, DSGVO, профиль в Google и видимость в ChatGPT.",
};

/** Eigenes Root-Layout für den gesamten russischsprachigen Hub (/ru/*): <html lang="ru">. */
export default function RuLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning className={fontClassName}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preload" href="/fonts/inter-cyrillic.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdRu) }} />
      </head>
      <body className="rf-body min-h-screen">
        <RefokusShell lang="ru">{children}</RefokusShell>
        <RefokusMotionEngine />
        <RevealOnScroll />
        <PointerFx />
      </body>
    </html>
  );
}
