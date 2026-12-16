import type { Metadata } from "next";

export const SITE_URL = "https://brandwerkx.de";
export const SITE_NAME = "BrandWerkX";
/** Fester Stand für die Sitemap – bei inhaltlichen Änderungen anpassen. */
export const SITEMAP_LAST_MODIFIED = "2026-12-16";

type Lang = "de" | "en" | "ru";

const OG_LOCALE: Record<Lang, string> = {
  de: "de_DE",
  en: "en_US",
  ru: "ru_RU",
};

interface PageMetaInput {
  lang: string;
  /** Pfad ohne Sprachpräfix, z. B. "/leistungen" oder "" für die Startseite */
  path: string;
  title: string;
  description: string;
  /** true = Titel ohne Marken-Suffix aus dem Root-Template ausliefern */
  absoluteTitle?: boolean;
  noindex?: boolean;
  /** Seite existiert nur auf Deutsch: keine en-Alternative */
  onlyDe?: boolean;
  /**
   * Eigene hreflang-Ziele, wenn sich die Pfade je Sprache unterscheiden
   * (z. B. /de ↔ /en ↔ /ru oder /de/webdesign/handwerker ↔ /ru/sajt-dlya-stroitelnoj-firmy).
   */
  languages?: Record<string, string>;
}

/**
 * Einheitliche Metadaten pro Seite: selbstreferenzierende Canonical,
 * hreflang (de/en/ru/x-default), OpenGraph und Twitter inkl. Vorschaubild.
 */
export function pageMetadata({
  lang,
  path,
  title,
  description,
  absoluteTitle = false,
  noindex = false,
  onlyDe = false,
  languages,
}: PageMetaInput): Metadata {
  const locale: Lang = lang === "en" ? "en" : lang === "ru" ? "ru" : "de";
  const url = `/${locale}${path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const image = {
    url: "/images/bx-hero-3d.jpg",
    width: 1200,
    height: 675,
    alt:
      locale === "ru"
        ? `${SITE_NAME}: разработка сайтов в Германии на русском и немецком`
        : locale === "en"
        ? `${SITE_NAME}: web design studio from Geretsried near Munich`
        : `${SITE_NAME}: Webdesign-Studio aus Geretsried bei München`,
  };

  const resolvedLanguages =
    languages ??
    (onlyDe
      ? { de: `/de${path}`, "x-default": `/de${path}` }
      : { de: `/de${path}`, en: `/en${path}`, "x-default": `/de${path}` });

  const altLocales = (["de", "en", "ru"] as const)
    .filter((l) => l !== locale && Boolean(resolvedLanguages[l]))
    .map((l) => OG_LOCALE[l]);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: resolvedLanguages,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      ...(altLocales.length > 0 ? { alternateLocale: altLocales } : {}),
      url,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
