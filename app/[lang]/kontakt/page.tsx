import { getDictionary, type Locale } from "../../../lib/i18n";
import KontaktClient from "./KontaktClient";
import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "../../../lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const languages = {
    de: "/de/kontakt",
    en: "/en/kontakt",
    ru: "/ru/kontakt",
    "x-default": "/de/kontakt",
  };
  return lang === "en"
    ? pageMetadata({ lang, path: "/kontakt", title: "Contact | Request a Website", description: "Request your website project: free initial call, and I usually reply within 24 hours. Web design from Geretsried for Munich and the surrounding region.", languages })
    : pageMetadata({ lang, path: "/kontakt", title: "Website anfragen | kostenloses Erstgespräch", description: "Projekt anfragen: kostenloses Erstgespräch, Antwort meist innerhalb von 24 Stunden. Webdesign aus Geretsried für München und das Oberland.", languages });
}

export default async function Kontakt({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = (lang === "en" ? "en" : "de") as Locale;
  const dict = await getDictionary(locale);
  const url = `${SITE_URL}/${locale}/kontakt`;
  const name = locale === "en" ? "Contact" : "Kontakt";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${url}#page`,
        url,
        name,
        inLanguage: locale,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "BrandWerkX", item: `${SITE_URL}/${locale}` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <KontaktClient lang={locale} dict={dict} />
    </>
  );
}
