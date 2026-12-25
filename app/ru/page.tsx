import type { Metadata } from "next";
import { ruSeite as r } from "../../lib/ru";
import { pageMetadata, SITE_URL } from "../../lib/seo";

/**
 * Hülle der russischen Startseite (/ru): Next liefert hier nur Titel, Beschreibung, Canonical, hreflang und JSON-LD.
 * Den sichtbaren Inhalt setzt nach dem Build buehnen/bauen.mjs ein (siehe buehnen/LIESMICH.md).
 */
export const metadata: Metadata = pageMetadata({
  lang: "ru",
  path: "",
  title: r.metaTitle,
  description: r.metaDescription,
  absoluteTitle: true,
  languages: { de: "/de", en: "/en", ru: "/ru", "x-default": "/de" },
});

export default function RuHomePage() {
  const url = `${SITE_URL}/ru`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#page`,
    url,
    name: r.metaTitle,
    description: r.metaDescription,
    inLanguage: "ru",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#business` },
  };
  return (
    <main id="main" data-huelle>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
