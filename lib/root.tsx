/**
 * Gemeinsame Bausteine der Root-Layouts (app/[lang]/layout.tsx, app/ru/layout.tsx, app/muster/layout.tsx):
 * Basis-Metadaten, Viewport und verknüpfter Entity-Graph (JSON-LD).
 * Schriften werden 100 % lokal über /fonts/inter-*.woff2 (Latein + Kyrillisch) ausgeliefert.
 */
import type { Metadata, Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F1215",
};

export const fontClassName = "rf-fonts";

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
        "Webdesign-Studio für Bau, Logistik, Umzug und lokale Betriebe in Deutschland: individuelle Websites ab 1.500 € pauschal, SEO und KI-Sichtbarkeit (Google, Maps, ChatGPT), auf Deutsch, Russisch und Englisch.",
      knowsLanguage: ["de", "ru", "en"],
      url: SITE,
      logo: `${SITE}/images/brandwerkxweiss.webp`,
      image: `${SITE}/images/bx-hero-3d.jpg`,
      email: "brandwerkx@gmail.com",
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
      ],
      priceRange: "ab 1.500 €",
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
            name: "Unternehmens-Website (Standard)",
            description:
              "Individuell gestaltete, schnelle Website ohne Baukasten mit SEO- und KI-Grundlage, Impressum/Datenschutz-Einbau und 1 Monat Änderungen inklusive.",
            priceSpecification: { "@type": "PriceSpecification", minPrice: 1500, priceCurrency: "EUR" },
          },
          {
            "@type": "Offer",
            name: "Laufende Betreuung & SEO-Nachschärfung",
            description:
              "Optionale monatliche Pflege, kleine Änderungen und laufende Auswertung der Google Search Console.",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              minPrice: 69,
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

export const jsonLdRu = {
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
        "Студия разработки сайтов в Германии на русском, немецком и английском для стройки, логистики, переездов и локального бизнеса. Индивидуальные сайты от 1.500 € (§ 19 UStG), Impressum, DSGVO, SEO и видимость в Google и ChatGPT.",
      knowsLanguage: ["de", "ru", "en"],
      url: `${SITE}/ru`,
      logo: `${SITE}/images/brandwerkxweiss.webp`,
      image: `${SITE}/images/bx-hero-3d.jpg`,
      email: "brandwerkx@gmail.com",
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
        { "@type": "Country", name: "Германия" },
        { "@type": "City", name: "Мюнхен" },
        { "@type": "City", name: "Герецрид" },
        { "@type": "Place", name: "Европейский союз" },
        { "@type": "Country", name: "Израиль" },
      ],
      priceRange: "от 1.500 €",
      serviceType: [
        "Разработка сайтов в Германии",
        "Создание мультиязычных сайтов (немецкий, русский, английский)",
        "Сайты для строительных фирм в Германии",
        "Сайты для логистики и переездов в Германии",
        "SEO-оптимизация и видимость в ChatGPT",
        "Настройка профиля компании в Google",
        "ИИ-ассистенты и Telegram-боты для бизнеса",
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
        name: "Услуги BrandWerkX",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Сайт компании под ключ в Германии",
            description:
              "Индивидуальный сайт без конструкторов, локальные шрифты, техническая интеграция Impressum/DSGVO, SEO-база и 1 месяц правок.",
            priceSpecification: { "@type": "PriceSpecification", minPrice: 1500, priceCurrency: "EUR" },
          },
          {
            "@type": "Offer",
            name: "Сопровождение сайта и SEO-контроль",
            description: "Опциональная поддержка, правки и анализ Google Search Console.",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              minPrice: 69,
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
      name: "Заур Хатуев",
      alternateName: "Zaur Hatuev",
      jobTitle: "Веб-дизайнер и разработчик",
      worksFor: { "@id": `${SITE}/#business` },
      url: `${SITE}/ru`,
      sameAs: [
        "https://github.com/ZaurHa",
        "https://www.linkedin.com/in/zaur-hatuev-8559b91a1/",
      ],
      knowsLanguage: ["de", "ru", "en"],
    },
  ],
};
