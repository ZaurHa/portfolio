import "../globals.css";
import "../design-v3.css";
import "../refokus.css";
import type { Metadata } from "next";
import { baseMetadata, jsonLd } from "../../lib/root";
import { SCHRIFTEN_CSS, schriftenVorab } from "../../lib/buehne";

export { viewport } from "../../lib/root";

const TITEL = "Website-Designs für Handwerker & Studios";
const BESCHREIBUNG =
  "Website-Designbeispiele von BrandWerkX für Handwerk und Studios: Klempner, Elektriker und Kosmetik in mehreren Stilrichtungen zum Vergleichen.";
const BILD = { url: "/images/teilen.jpg", width: 1200, height: 630, alt: "BrandWerkX: Webdesign-Studio aus Geretsried bei München" };

export const metadata: Metadata = {
  ...baseMetadata,
  title: TITEL,
  description: BESCHREIBUNG,
  openGraph: { type: "website", siteName: "BrandWerkX", locale: "de_DE", url: "/muster", title: `${TITEL} | BrandWerkX`, description: BESCHREIBUNG, images: [BILD] },
  twitter: { card: "summary_large_image", title: `${TITEL} | BrandWerkX`, description: BESCHREIBUNG, images: [BILD.url] },
  alternates: {
    canonical: "https://brandwerkx.de/muster",
  },
};

/** Eigenes Root-Layout für die Design-Muster (ohne Sprache in der Adresse). Kopf und Fuß setzt die Übersicht selbst, der Betrachter braucht den ganzen Schirm. */
export default function MusterLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <link rel="icon" href="/favicon.ico" />
        {schriftenVorab("de").map((s) => <link key={s} rel="preload" href={s} as="font" type="font/woff2" crossOrigin="anonymous" />)}
        <style dangerouslySetInnerHTML={{ __html: SCHRIFTEN_CSS }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="rf-body">{children}</body>
    </html>
  );
}
