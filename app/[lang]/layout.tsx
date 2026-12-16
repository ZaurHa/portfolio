import "../globals.css";
import "../design-v3.css";
import "../refokus.css";
import type { Metadata } from "next";
import type { Locale } from "../../lib/i18n";
import RefokusShell from "../../components/refokus/RefokusShell";
import RefokusMotionEngine from "../../components/refokus/RefokusMotionEngine";
import RevealOnScroll from "../../components/v3/RevealOnScroll";
import PointerFx from "../../components/v3/PointerFx";
import { baseMetadata, fontClassName, jsonLd } from "../../lib/root";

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
      "Web design studio from Geretsried near Munich: bespoke websites for construction, logistics, moving and local businesses in Germany. Fixed price from €1,500.",
  };
}

/** Root-Layout der Sprachseiten (/de, /en): Refokus-Studio-System + lokale Schriften. */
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
    <html lang={locale} suppressHydrationWarning className={fontClassName}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="rf-body min-h-screen">
        <RefokusShell lang={locale}>{children}</RefokusShell>
        <RefokusMotionEngine />
        <RevealOnScroll />
        <PointerFx />
      </body>
    </html>
  );
}
