import "../globals.css";
import "../design-v3.css";
import "../refokus.css";
import type { Metadata } from "next";
import { baseMetadata, BUILD_YEAR, jsonLd } from "../../lib/root";
import { buehnenDatei, SCHRIFTEN_CSS, schriftenVorab } from "../../lib/buehne";
import RefokusShell from "../../components/refokus/RefokusShell";
import RevealOnScroll from "../../components/v3/RevealOnScroll";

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
    <html lang="ru">
      <head>
        <link rel="icon" href="/favicon.ico" />
        {schriftenVorab("ru").map((s) => <link key={s} rel="preload" href={s} as="font" type="font/woff2" crossOrigin="anonymous" />)}
        <style dangerouslySetInnerHTML={{ __html: SCHRIFTEN_CSS }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="rf-body">
        <RefokusShell lang="ru" jahr={BUILD_YEAR} logo={buehnenDatei("licht/logo.webp")}>{children}</RefokusShell>
        <RevealOnScroll />
      </body>
    </html>
  );
}
