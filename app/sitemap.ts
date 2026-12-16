import { MetadataRoute } from "next";
import { landingPages } from "../lib/landing";
import { loesungen } from "../lib/loesungen";
import { LOESUNGEN_BASIS, loesungPfad } from "../lib/loesungen-pfade";
import { SITE_URL, SITEMAP_LAST_MODIFIED } from "../lib/seo";

const locales = ["de", "en"] as const;

const routes = [
  { path: "", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/leistungen", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/projekte", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/projekte/zaira-beauty", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/ueber-mich", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/kontakt", priority: 0.7, changeFrequency: "yearly" as const },
];

const RU_ROUTES = [
  { path: "/ru", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/ru/proekty", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/ru/sajt-dlya-stroitelnoj-firmy", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/ru/sajt-dlya-logistiki-i-perevozok", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/ru/sajt-dlya-salona-krasoty", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/ru/ceny-i-pravila-v-germanii", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/ru/kontakt", priority: 0.8, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITEMAP_LAST_MODIFIED);
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      entries.push({
        url: `${SITE_URL}/${locale}${route.path}`,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
      });
    }
  }

  // Vollständiger 7-Seiten-RU-Hub
  for (const ru of RU_ROUTES) {
    entries.push({
      url: `${SITE_URL}${ru.path}`,
      lastModified,
      changeFrequency: ru.changeFrequency,
      priority: ru.priority,
    });
  }

  // Design-Vorlagen (ohne Sprachpräfix)
  entries.push({ url: `${SITE_URL}/muster`, lastModified, changeFrequency: "monthly", priority: 0.7 });

  // Deutsche Branchen-, Orts- und Ratgeber-Seiten (inkl. /de/webdesign/umzugsunternehmen)
  entries.push({ url: `${SITE_URL}/de/webdesign`, lastModified, changeFrequency: "monthly", priority: 0.8 });
  for (const p of landingPages) {
    entries.push({
      url: `${SITE_URL}/de/webdesign/${p.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: p.kind === "leistung" ? 0.8 : 0.8,
    });
  }

  // Lösungen (KI, Apps, Automatisierung)
  for (const lang of ["de", "en"] as const) {
    entries.push({ url: `${SITE_URL}${LOESUNGEN_BASIS[lang]}`, lastModified, changeFrequency: "monthly", priority: 0.8 });
    for (const l of loesungen[lang]) {
      const pfad = loesungPfad(l.key, lang);
      if (pfad) {
        entries.push({
          url: `${SITE_URL}${pfad}`,
          lastModified,
          changeFrequency: "monthly",
          priority: 0.7,
        });
      }
    }
  }

  return entries;
}
