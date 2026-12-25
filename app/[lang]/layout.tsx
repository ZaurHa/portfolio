import "../globals.css";
import "../design-v3.css";
import "../refokus.css";
import type { Metadata } from "next";
import type { Locale } from "../../lib/i18n";
import RefokusShell from "../../components/refokus/RefokusShell";
import RevealOnScroll from "../../components/v3/RevealOnScroll";
import { baseMetadata, BUILD_YEAR, jsonLd } from "../../lib/root";
import { buehnenDatei, SCHRIFTEN_CSS, schriftenVorab } from "../../lib/buehne";

export { viewport } from "../../lib/root";

export const dynamicParams = false;

export async function generateStaticParams() {
  return [{ lang: "de" }, { lang: "en" }];
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return baseMetadata;
  return {
    ...baseMetadata,
    title: {
      default: "BrandWerkX | Websites for Businesses That Win Clients on Google and ChatGPT",
      template: "%s | BrandWerkX",
    },
    description:
      "Web design studio from Geretsried near Munich: bespoke websites for construction, logistics, moving and local businesses in Germany. Fixed price: €1,500.",
  };
}

/** Root-Layout der Sprachseiten (/de, /en): Kopf, Fuß und Schriften wie auf der Startseite. */
export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = (lang === "en" ? "en" : "de") as Locale;

  return (
    <html lang={locale}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        {schriftenVorab(locale).map((s) => <link key={s} rel="preload" href={s} as="font" type="font/woff2" crossOrigin="anonymous" />)}
        <style dangerouslySetInnerHTML={{ __html: SCHRIFTEN_CSS }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {/* Ohne JavaScript bleibt sonst alles unsichtbar, was beim Scrollen eingeblendet wird */}
        <noscript><style>{"[data-rf-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>
      </head>
      <body className="rf-body">
        <RefokusShell lang={locale} jahr={BUILD_YEAR} logo={buehnenDatei("licht/logo.webp")}>{children}</RefokusShell>
        <RevealOnScroll />
      </body>
    </html>
  );
}
