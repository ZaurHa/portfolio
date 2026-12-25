/**
 * Gemeinsame Bausteine der Root-Layouts (app/[lang]/layout.tsx, app/ru/layout.tsx, app/muster/layout.tsx):
 * Basis-Metadaten, Viewport und verknüpfter Entity-Graph (JSON-LD).
 * Schriften: lib/buehne.ts (Sofia Sans aus public/buehne/schriften, dieselben Dateien wie auf der Startseite).
 */
import type { Metadata, Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10182f",
};

/** Jahr im Fuß: einmal beim Bauen festgelegt, sonst passt der Browser ab Neujahr nicht mehr zum fertigen HTML. */
export const BUILD_YEAR = new Date().getFullYear();

export const baseMetadata: Metadata = {
  metadataBase: new URL("https://brandwerkx.de"),
  title: {
    default: "BrandWerkX | Websites für Betriebe, die bei Google und ChatGPT Kunden bringen",
    template: "%s | BrandWerkX",
  },
  description:
    "Webdesign-Studio aus Geretsried bei München: Websites für Bau, Logistik, Umzug und lokale Betriebe. Gebaut ohne Baukasten für Google, Maps und ChatGPT. Auf Deutsch, Russisch und Englisch.",
  authors: [{ name: "Zaur Hatuev", url: "https://brandwerkx.de/de/ueber-mich" }],
  creator: "Zaur Hatuev",
  publisher: "BrandWerkX",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const SITE = "https://brandwerkx.de";

/** Ein Datensatz für alle Sprachen: dieselben Kennungen dürfen nirgends andere Angaben tragen. */
export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "BrandWerkX",
      url: SITE,
      inLanguage: ["de", "ru", "en"],
      publisher: { "@id": `${SITE}/#business` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#business`,
      name: "BrandWerkX",
      alternateName: "BrandWerkX Webdesign",
      description:
        "Webdesign-Studio für Bau, Logistik, Umzug und lokale Betriebe in Deutschland: individuelle Websites für 1.500 € pauschal (5 bis 10 Seiten), größere oder mehrsprachige zum Festpreis nach dem Gespräch, mit SEO- und KI-Grundlage (Google, Maps, ChatGPT), auf Deutsch, Russisch und Englisch.",
      knowsLanguage: ["de", "ru", "en"],
      url: SITE,
      logo: `${SITE}/icon.png`,
      image: `${SITE}/images/teilen.jpg`,
      email: "zaur@brandwerkx.de",
      telephone: "+491728471641",
      founder: { "@id": `${SITE}/#zaur` },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Steiner Ring 64",
        postalCode: "82538",
        addressLocality: "Geretsried",
        addressRegion: "Bayern",
        addressCountry: "DE",
      },
      areaServed: [
        { "@type": "City", name: "Geretsried" },
        { "@type": "City", name: "München" },
        { "@type": "AdministrativeArea", name: "Landkreis Bad Tölz-Wolfratshausen" },
        { "@type": "Country", name: "Deutschland" },
        { "@type": "Place", name: "Europäische Union" },
        { "@type": "Country", name: "Israel" },
      ],
      priceRange: "1.500 € pauschal",
      serviceType: [
        "Webdesign",
        "Webentwicklung",
        "Mehrsprachige Websites (Deutsch, Russisch, Englisch)",
        "SEO-Optimierung",
        "GEO / KI-Sichtbarkeit für ChatGPT",
        "Website-Wartung",
        "KI-Telefonassistent",
        "KI-Chatbot",
        "Web-App-Entwicklung",
        "Büro-Automatisierung",
        "Recruiting-Seiten",
        "Google-Unternehmensprofil",
        "Разработка сайтов в Германии",
        "Сайты для строительных фирм в Германии",
        "Сайты для логистики и переездов в Германии",
      ],
      hasMap: "https://maps.google.com/?cid=4512427930786508724",
      sameAs: [
        "https://maps.google.com/?cid=4512427930786508724",
        "https://github.com/ZaurHa",
        "https://www.linkedin.com/in/zaur-hatuev-8559b91a1/",
        "https://t.me/brandwerkxy",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "BrandWerkX Website-Leistungen",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Unternehmens-Website (5 bis 10 Seiten)",
            description:
              "Individuell gestaltete, schnelle Website ohne Baukasten mit Texten, Anfrageformular, Google-Unternehmensprofil, Einrichtung der Internetadresse, SEO- und KI-Grundlage und 1 Monat Änderungen.",
            priceSpecification: { "@type": "PriceSpecification", price: 1500, priceCurrency: "EUR" },
          },
          {
            "@type": "Offer",
            name: "Betreuung",
            description:
              "Freiwillige monatliche Pflege, kleine Änderungen und Auswertung der Google Search Console, jederzeit kündbar.",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: 69,
              priceCurrency: "EUR",
              unitText: "MON",
            },
          },
        ],
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE}/#zaur`,
      name: "Zaur Hatuev",
      alternateName: "Заур Хатуев",
      jobTitle: "Webdesigner & Webentwickler",
      worksFor: { "@id": `${SITE}/#business` },
      url: `${SITE}/de/ueber-mich`,
      sameAs: [
        "https://github.com/ZaurHa",
        "https://www.linkedin.com/in/zaur-hatuev-8559b91a1/",
      ],
      knowsAbout: [
        "Webdesign",
        "Webentwicklung",
        "Next.js",
        "Astro",
        "React",
        "TypeScript",
        "SEO",
        "GEO",
        "Google Unternehmensprofil",
      ],
      knowsLanguage: ["de", "ru", "en"],
    },
  ],
};
