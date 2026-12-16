import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata, SITE_URL } from "../../../../lib/seo";
import { getLanding, landingPages, PHONE_DISPLAY, PHONE_TEL } from "../../../../lib/landing";
import PageHero from "../../../../components/v3/PageHero";
import Faq from "../../../../components/v3/Faq";
import ClosingCta from "../../../../components/v3/ClosingCta";
import TileVideo from "../../../../components/v3/TileVideo";
import TileVideoToggle from "../../../../components/v3/TileVideoToggle";

export const dynamicParams = false;

export function generateStaticParams() {
  return landingPages.map((p) => ({ lang: "de", slug: p.slug }));
}

/** Streng 1:1 reziproke hreflang-Gegenstücke auf Russisch. */
const RU_HREFLANG_COUNTERPART: Record<string, string> = {
  handwerker: "/ru/sajt-dlya-stroitelnoj-firmy",
  "logistik-und-transport": "/ru/sajt-dlya-logistiki-i-perevozok",
  kosmetikstudio: "/ru/sajt-dlya-salona-krasoty",
  "website-kosten": "/ru/ceny-i-pravila-v-germanii",
};

/** Redaktionelle Querverweise auf passende RU-Seiten im Seiteninhalt. */
const RU_CONTENT_LINK: Record<string, string> = {
  ...RU_HREFLANG_COUNTERPART,
  umzugsunternehmen: "/ru/sajt-dlya-logistiki-i-perevozok",
};

type ShowcaseCard = { title: string; meta: string; desc: string; poster: string; video?: string; href?: string; isPreview?: boolean };

const SHOWCASE_BY_SLUG: Record<string, ShowcaseCard[]> = {
  handwerker: [
    {
      title: "TanKarDar UG",
      meta: "Bau & Innenausbau · 4 Sprachen · Bonn / Köln",
      desc: "Eigene Leistungsseiten für Trockenbau, Türen und Böden, Tabelle zu Spachtelstufen Q2 bis Q4, Firmenkunden-Seite und direkter WhatsApp-Kontakt.",
      poster: "/images/tankardar-preview.webp",
      video: "/videos/tankardar-hero.mp4",
      href: "https://tkd-renovieren.de",
    },
    {
      title: "SM Team DPF & Kat Service",
      meta: "Kfz-Werkstatt · Geretsried",
      desc: "Echte Werkstatt-Videos der eigenen Reinigungsanlage, Festpreis auf den ersten Blick und Lighthouse mobil 4 × 100.",
      poster: "/images/dpfkat-preview.webp",
      video: "/videos/dpfkat-hero.mp4",
      href: "https://www.dpfkat.de",
    },
  ],
  "logistik-und-transport": [
    {
      title: "MRG Trans & Logistik",
      meta: "B2B-Lagerlogistik · 50+ Seiten · Hamburg",
      desc: "Werkvertrag-Plattform mit über 50 Leistungs- und Nischenseiten, strukturierter Faktenquelle und sauberer KI-Lesbarkeit.",
      poster: "/images/mrg-tlogistik-preview.webp",
      video: "/videos/mrg-hero.mp4",
      href: "https://mrg-logistik.de",
    },
    {
      title: "IP Logistik GmbH",
      meta: "Inhouse-Logistik · Container-Rechner · Gütersloh",
      desc: "Sieben Leistungsseiten im Werkvertrag, interaktiver Container-Rechner, Einsatzkarte und TÜV-Nachweis direkt auf der Startseite.",
      poster: "/images/ip-logistik-preview.webp",
      video: "/videos/ip-logistik-hero.mp4",
      href: "https://ip-logistikgmbh.de",
    },
    {
      title: "MH Logistik GmbH",
      meta: "Lager & Personal · Herford",
      desc: "Eigene Seiten für Staplerfahrer und Saisonpersonal, § 1 AÜG Nachweis und Bewerberseite für gewerbliches Personal.",
      poster: "/images/mh-logistik-preview.webp",
      video: "/videos/mh-logistik-hero.mp4",
      href: "https://mh-logistikgmbh.de",
    },
  ],
  umzugsunternehmen: [
    {
      title: "Flott Umzug & Transport",
      meta: "Umzug · 5-Schritte-Anfrage · Bielefeld",
      desc: "Neues Logo, mobile Umzugsanfrage in fünf Schritten und eigene Leistungsseiten von Fernumzug bis Halteverbotszone.",
      poster: "/images/flott-umzug-preview.webp",
      video: "/videos/flott-umzug-hero.mp4",
      href: "https://umzug-flott.de",
    },
    {
      title: "SM Team Umzug & Transport",
      meta: "Umzug & Transport · Geretsried",
      desc: "Echte Einsatzfotos, sichtbare Google-Bewertungen und Anruf mit einem Fingertipp für Kunden im Raum München und Oberland.",
      poster: "/images/sm-umzug-preview.webp",
      video: "/videos/sm-umzug-hero.mp4",
      href: "https://smdienstleistung.de",
    },
  ],
  kosmetikstudio: [
    {
      title: "Zaira Beauty Face",
      meta: "Kosmetikstudio · Rebranding + Video · Geretsried",
      desc: "Eigenes Studio-Design mit bewegten Szenen, klaren Behandlungsseiten und direkter Terminanfrage vom Smartphone.",
      poster: "/images/beauty-praxis-mockup.webp",
      video: "/videos/zaira-hero.mp4",
      href: "https://zairabeauty.de",
    },
    {
      title: "Jira's Thaimassage",
      meta: "Thaimassage · 7 SEO-Seiten · Vorschau",
      desc: "Eigene Bildwelt im Abendlicht, kurze Videoschleifen und sieben gezielte Unterseiten für lokale Suchbegriffe (aktuell als Vorschau online).",
      poster: "/images/jiras-preview.webp",
      video: "/videos/jiras-hero.mp4",
      href: "https://jiras-vorschau-k7m3x.zaurhatu.workers.dev",
      isPreview: true,
    },
  ],
  geretsried: [
    {
      title: "SM Team DPF & Kat Service",
      meta: "Geretsried · Kfz-Werkstatt",
      desc: "Gebaut direkt für den Standort Geretsried mit echten Videos aus der Anlage, klarem Festpreis und 1-Tipp-WhatsApp.",
      poster: "/images/dpfkat-preview.webp",
      video: "/videos/dpfkat-hero.mp4",
      href: "https://www.dpfkat.de",
    },
    {
      title: "Zaira Beauty Face",
      meta: "Geretsried · Kosmetikstudio",
      desc: "Rebranding und lebendige Website für Behandlungen wie Aquafacial, Microneedling und Lashlifting in Geretsried.",
      poster: "/images/beauty-praxis-mockup.webp",
      video: "/videos/zaira-hero.mp4",
      href: "https://zairabeauty.de",
    },
    {
      title: "Jira's Thaimassage",
      meta: "Geretsried · Johannisplatz · Vorschau",
      desc: "Moderne Marken-Website mit sieben gezielten Seiten für lokale Suchen in Geretsried, Wolfratshausen und dem Oberland (aktuell als Vorschau online).",
      poster: "/images/jiras-preview.webp",
      video: "/videos/jiras-hero.mp4",
      href: "https://jiras-vorschau-k7m3x.zaurhatu.workers.dev",
      isPreview: true,
    },
  ],
};

const DEFAULT_SHOWCASE: ShowcaseCard[] = [
  {
    title: "TanKarDar UG",
    meta: "Bau & Renovierung · 4 Sprachen · 60 Seiten",
    desc: "Viersprachige Multi-Page-Website mit Leistungs- und Ortsseiten, Impressum/DSGVO und direktem WhatsApp-Draht.",
    poster: "/images/tankardar-preview.webp",
    video: "/videos/tankardar-hero.mp4",
    href: "https://tkd-renovieren.de",
  },
  {
    title: "MRG Trans & Logistik",
    meta: "B2B-Logistik · 50+ Seiten",
    desc: "Individuelle B2B-Plattform ohne Baukasten mit klarer Struktur für Google und KI-Suchsysteme.",
    poster: "/images/mrg-tlogistik-preview.webp",
    video: "/videos/mrg-hero.mp4",
    href: "https://mrg-logistik.de",
  },
  {
    title: "Flott Umzug & Transport",
    meta: "Umzug · Lokal-SEO",
    desc: "Schnelle mobile Website mit klaren Leistungsseiten, Google-Profil und Bewertungs-Kurzlink.",
    poster: "/images/flott-umzug-preview.webp",
    video: "/videos/flott-umzug-hero.mp4",
    href: "https://umzug-flott.de",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = getLanding(slug);
  if (!page) return {};
  const ruAlt = RU_HREFLANG_COUNTERPART[slug];
  return pageMetadata({
    lang,
    path: `/webdesign/${slug}`,
    title: page.metaTitle,
    description: page.metaDescription,
    onlyDe: !ruAlt,
    ...(ruAlt ? { languages: { de: `/de/webdesign/${slug}`, ru: ruAlt, "x-default": `/de/webdesign/${slug}` } } : {}),
  });
}

export default async function LandingPageRoute({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const page = getLanding(slug);
  if (!page || lang !== "de") notFound();

  const url = `${SITE_URL}/de/webdesign/${page.slug}`;
  const related = page.related
    .map((s) => getLanding(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const showcase = SHOWCASE_BY_SLUG[slug] ?? DEFAULT_SHOWCASE;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: "de",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "BrandWerkX", item: `${SITE_URL}/de` },
          { "@type": "ListItem", position: 2, name: "Webdesign", item: `${SITE_URL}/de/webdesign` },
          { "@type": "ListItem", position: 3, name: page.label, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const kindLabel = page.kind === "leistung" ? "Leistung" : page.kind === "branche" ? "Branche" : "Region";

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="v3-wrap v3-crumbs v3-mono" aria-label="Brotkrumen">
        <Link href="/de">BrandWerkX</Link> / <Link href="/de/webdesign">Webdesign</Link> / <span>{page.label}</span>
      </nav>

      <PageHero
        meta={`${kindLabel} · ${page.eyebrow}`}
        metaRight={<b>{page.kind === "ort" ? "ab 1.500 € pauschal · Geretsried" : "ab 1.500 € pauschal · bundesweit"}</b>}
        title={<span className="l v3-h1-long">{page.h1}</span>}
        lead={page.intro}
        actions={
          <>
            <a href={`tel:${PHONE_TEL}`} className="v3-btn v3-btn-ghost">{PHONE_DISPLAY}</a>
            <Link href="/de/kontakt" className="v3-btn v3-btn-accent">
              Kostenloses Erstgespräch <span className="arr" aria-hidden="true">→</span>
            </Link>
          </>
        }
      />

      {/* Visual Reference Proof Section (fixes 0-image flaw on DE landing pages!) */}
      <section className="v3-sec" id="ref-beweis" aria-labelledby="h-ref-beweis" data-tile-videos>
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <span className="num">Referenzen aus der Praxis</span>
            <h2 id="h-ref-beweis">Echte Websites statt leerer Versprechen</h2>
          </div>
          <div className="v3-list-tools">
            <TileVideoToggle target="ref-beweis" pauseLabel="Videos pausieren" playLabel="Videos abspielen" />
          </div>
          <div className="rf-proof-cards">
            {showcase.map((card) => (
              <article className="rf-proof-card" key={card.title}>
                <div className="rf-proof-card-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.poster} alt={card.title} />
                  {card.video && <TileVideo src={card.video} />}
                </div>
                <div className="rf-proof-card-body">
                  <span className="rf-proof-card-meta">{card.meta}</span>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                  {card.href && (
                    <a href={card.href} target="_blank" rel="noopener noreferrer" className="v3-link" style={{ marginTop: 10 }}>
                      {card.isPreview ? "Vorschau ansehen ↗" : "Live ansehen ↗"}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {page.sections.map((s, i) => (
        <section key={s.title} className="v3-sec" aria-labelledby={`h-s${i}`}>
          <div className="v3-wrap">
            <div className="v3-sec-head v3-sec-head-sm">
              <span className="num">{String(i + 1).padStart(2, "0")} / {kindLabel}</span>
              <h2 id={`h-s${i}`}>{s.title}</h2>
            </div>
            <div className="v3-landing-body">
              {s.text && <p className="v3-landing-text">{s.text}</p>}
              {s.bullets && <ul className="v3-plus v3-plus-lg">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            </div>
          </div>
        </section>
      ))}

      <section className="v3-sec" aria-labelledby="h-faq">
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <span className="num">FAQ</span>
            <h2 id="h-faq">Häufige Fragen</h2>
          </div>
          <Faq label={page.label} items={page.faqs.map((f) => [f.q, f.a] as [string, string])} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="v3-sec" aria-labelledby="h-related">
          <div className="v3-wrap">
            <div className="v3-sec-head v3-sec-head-sm">
              <span className="num">Weiterlesen</span>
              <h2 id="h-related">Passende Themen</h2>
            </div>
            <nav className="v3-links" aria-label="Passende Themen">
              {related.map((p) => (
                <Link key={p.slug} href={`/de/webdesign/${p.slug}`}>
                  {p.label}
                  <span>{p.kind === "ort" ? "Region" : p.kind === "branche" ? "Branche" : "Ratgeber"} →</span>
                </Link>
              ))}
              {RU_CONTENT_LINK[slug] && (
                <Link href={RU_CONTENT_LINK[slug]} lang="ru">
                  Эта тема на русском языке (RU)
                  <span>По-русски →</span>
                </Link>
              )}
            </nav>
          </div>
        </section>
      )}

      <ClosingCta lang="de" ask="Lass uns über deine Website reden" />
    </div>
  );
}
