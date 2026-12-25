import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "../../lib/seo";

/**
 * Hülle der Startseite (/de, /en): Next liefert hier nur Titel, Beschreibung, Canonical, hreflang und JSON-LD.
 * Den sichtbaren Inhalt setzt nach dem Build buehnen/bauen.mjs ein (siehe buehnen/LIESMICH.md).
 */
const META = {
  de: {
    title: "Webdesign Geretsried & München | Google & ChatGPT | BrandWerkX",
    description:
      "Webdesign-Studio aus Geretsried bei München: individuelle Websites für Bau, Logistik, Umzug und lokale Betriebe. 5 bis 10 Seiten für 1.500 € pauschal.",
  },
  en: {
    title: "Web Design Geretsried & Munich | Websites Built for Google and ChatGPT",
    description:
      "BrandWerkX web design studio in Geretsried near Munich: bespoke websites for construction, logistics, moving and local businesses. Fixed price: €1,500.",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata({
    lang,
    path: "",
    ...META[lang === "en" ? "en" : "de"],
    absoluteTitle: true,
    languages: { de: "/de", en: "/en", ru: "/ru", "x-default": "/de" },
  });
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = lang === "en" ? "en" : "de";
  const url = `${SITE_URL}/${locale}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#page`,
    url,
    name: META[locale].title,
    description: META[locale].description,
    inLanguage: locale,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#business` },
  };
  return (
    <main id="main" data-huelle>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
