import Link from "../../../components/Link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata, SITE_URL } from "../../../lib/seo";
import { KIND_LABEL, landingPages, type LandingKind } from "../../../lib/landing";
import PageHero from "../../../components/v3/PageHero";
import Sterne from "../../../components/v3/Sterne";
import ClosingCta from "../../../components/v3/ClosingCta";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "de" }];
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata({
    lang,
    path: "/webdesign",
    title: "Webdesign-Themen | Leistungen, Branchen, Regionen",
    description:
      "Webdesign von BrandWerkX im Überblick: Website erstellen lassen, Kosten, SEO, Branchen wie Handwerk und Kosmetik sowie Regionen Geretsried, Oberland und München.",
    onlyDe: true,
  });
}

const kinds: LandingKind[] = ["leistung", "branche", "ort"];

/** Ein Satz je Thema für die Übersicht. Die Beschreibung für Google (metaDescription) steht in lib/landing.ts. */
const KURZ: Record<string, string> = {
  "website-erstellen-lassen": "Individuelle Website ohne Baukasten: 1.500\u00a0€ pauschal für 5 bis 10 Seiten, ein Monat Änderungen ist inklusive.",
  "website-kosten": "1.500\u00a0€ pauschal für 5 bis 10 Seiten: was im Preis steckt und was danach laufend anfällt, im Monat und im Jahr. Mit drei Beispielen zum Nachrechnen.",
  "seo-optimierung": "SEO für Handwerker, Bau und Logistik: Technik, eigene Seiten je Leistung, Google-Profil, Bing und KI-Suche. Betreuung für 69\u00a0€ im Monat.",
  "landingpage-erstellen": "Eine Seite für ein einziges Angebot, mit klarem Weg zur Anfrage. Sie lädt schnell und ist zuerst für das Handy gebaut.",
  geretsried: "Websites für Betriebe in Geretsried und Umgebung: 1.500\u00a0€ pauschal für 5 bis 10 Seiten, mit SEO-Grundlage und Google-Profil.",
  oberland: "Webdesign für Wolfratshausen, Bad Tölz, Penzberg und das Oberland: 1.500\u00a0€ pauschal für 5 bis 10 Seiten.",
  muenchen: "Individuelle Websites ohne Baukasten für kleine Firmen, Handwerker, Bau und Logistik: 1.500\u00a0€ pauschal für 5 bis 10 Seiten.",
};

export default async function WebdesignHub({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== "de") notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/de/webdesign#page`,
        url: `${SITE_URL}/de/webdesign`,
        name: "Webdesign-Themen: Leistungen, Branchen, Regionen",
        inLanguage: "de",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "ItemList",
        itemListElement: landingPages.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.label,
          url: `${SITE_URL}/de/webdesign/${p.slug}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "BrandWerkX", item: `${SITE_URL}/de` },
          { "@type": "ListItem", position: 2, name: "Webdesign", item: `${SITE_URL}/de/webdesign` },
        ],
      },
    ],
  };

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        meta="Webdesign · Themen"
        metaRight={<b>Leistungen · Branchen · Regionen</b>}
        title={<><span className="l">Webdesign</span>{" "}<span className="l"><span className="c">von BrandWerkX</span></span></>}
        lead="Individuelle Websites aus Geretsried, ohne Baukasten, für Handwerker, Bau, Logistik, Umzug und lokale Betriebe. 5 bis 10 Seiten kosten 1.500&nbsp;€ pauschal, die Grundlage für Google und ChatGPT ist drin. Hier findest du alle Themen im Überblick."
        actions={<Link href="/de/kontakt" className="v3-btn v3-btn-accent">Kostenloses Erstgespräch</Link>}
        sterne={<Sterne lang="de" />}
      />
      {kinds.map((kind, i) => (
        <section key={kind} className="v3-sec" aria-labelledby={`h-${kind}`}>
          <div className="v3-wrap">
            <div className="v3-sec-head v3-sec-head-sm">
              <h2 id={`h-${kind}`}>{KIND_LABEL[kind]}</h2>
            </div>
            <nav className="v3-links v3-links-desc" aria-label={KIND_LABEL[kind]}>
              {landingPages.filter((p) => p.kind === kind).map((p) => (
                <Link key={p.slug} href={`/de/webdesign/${p.slug}`}>
                  <b>{p.label}</b>
                  <small>{KURZ[p.slug] ?? p.metaDescription}</small>
                  <span>Lesen</span>
                </Link>
              ))}
            </nav>
          </div>
        </section>
      ))}
      <ClosingCta lang="de" />
    </div>
  );
}
