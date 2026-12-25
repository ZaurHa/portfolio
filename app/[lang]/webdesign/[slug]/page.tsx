import Link from "../../../../components/Link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata, SITE_URL } from "../../../../lib/seo";
import { getLanding, landingPages, PHONE_DISPLAY, PHONE_TEL } from "../../../../lib/landing";
import { stimmen } from "../../../../lib/stimmen";
import PageHero from "../../../../components/v3/PageHero";
import Sterne from "../../../../components/v3/Sterne";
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

type ShowcaseCard = { title: string; meta: string; desc: string; poster: string; video?: string; href?: string };

const SHOWCASE_BY_SLUG: Record<string, ShowcaseCard[]> = {
  handwerker: [
    {
      title: "TanKarDar UG",
      meta: "Bau & Innenausbau · 4 Sprachen · Bonn / Köln",
      desc: "Eigene Leistungsseiten für Trockenbau, Türen und Böden, Tabelle zu Spachtelstufen Q2 bis Q4, Firmenkunden-Seite und direkter WhatsApp-Kontakt.",
      poster: "/images/tankardar-preview-2026-12.webp",
      video: "/videos/tankardar-hero.mp4",
      href: "https://tkd-renovieren.de",
    },
    {
      title: "SM Team DPF & Kat Service",
      meta: "DPF- und Katalysator-Reinigung · Geretsried",
      desc: "Echte Werkstatt-Videos der eigenen Reinigungsanlage, Festpreis auf den ersten Blick und Anfrage per WhatsApp.",
      poster: "/images/dpfkat-preview-2026-12.webp",
      video: "/videos/dpfkat-hero.mp4",
      href: "https://www.dpfkat.de",
    },
  ],
  "logistik-und-transport": [
    {
      title: "MRG Trans & Logistik",
      meta: "B2B-Lagerlogistik · über 50 Seiten · Hamburg",
      desc: "Website zum Werkvertrag im Lager mit über 50 Seiten zu Leistungen und Fragen von Einkäufern, klar aufgebaut für Google und KI-Suche.",
      poster: "/images/mrg-tlogistik-preview-2026-12.webp",
      video: "/videos/mrg-hero.mp4",
      href: "https://mrg-logistik.de",
    },
    {
      title: "IP Logistik GmbH",
      meta: "Inhouse-Logistik · Werkvertrag · Gütersloh",
      desc: "Acht Leistungsseiten im Werkvertrag, Karte mit dem Einsatzgebiet und TÜV-Nachweis direkt auf der Startseite.",
      poster: "/images/ip-logistik-preview-2026-12.webp",
      video: "/videos/ip-logistik-hero.mp4",
      href: "https://ip-logistikgmbh.de",
    },
    {
      title: "MH Logistik GmbH",
      meta: "Lager & Personal · Herford",
      desc: "Eigene Seiten für Staplerfahrer und Saisonpersonal, ein Rechner für Pick-Kosten, Nachweis nach §\u00a01\u00a0AÜG und eine Seite für Bewerber.",
      poster: "/images/mh-logistik-preview-2026-12.webp",
      video: "/videos/mh-logistik-hero.mp4",
      href: "https://mh-logistikgmbh.de",
    },
    {
      title: "Olymp Dienstleistung",
      meta: "Lager & Dienstleistung · 45 Seiten · Hamburg",
      desc: "45 Seiten zur Lagerarbeit im Werkvertrag, eine Seite pro Leistung, Branche und Ratgeberthema, dazu Jobseiten mit Bewerbungsformular.",
      poster: "/images/olymp-live.webp",
      video: "/videos/olymp-live.mp4",
      href: "https://olymp-dienstleistung.de",
    },
  ],
  umzugsunternehmen: [
    {
      title: "Flott Umzug & Transport",
      meta: "Umzug · Anfrage in vier Schritten · Bielefeld",
      desc: "Neues Logo, mobile Umzugsanfrage in vier Schritten und eigene Leistungsseiten von Fernumzug bis Halteverbotszone.",
      poster: "/images/flott-umzug-preview-2026-12.webp",
      video: "/videos/flott-umzug-hero.mp4",
      href: "https://umzug-flott.de",
    },
    {
      title: "SM Team Umzug & Transport",
      meta: "Umzug & Transport · Geretsried",
      desc: "Echte Einsatzfotos, sichtbare Google-Bewertungen und Anruf mit einem Fingertipp für Kunden im Raum München und im Oberland.",
      poster: "/images/sm-umzug-preview-2026-12.webp",
      video: "/videos/sm-umzug-hero.mp4",
      href: "https://www.smdienstleistung.de",
    },
  ],
  kosmetikstudio: [
    {
      title: "Zaira Beauty Face",
      meta: "Kosmetikstudio · Rebranding + Video · Geretsried",
      desc: "Eigenes Studio-Design mit bewegten Szenen, klaren Behandlungsseiten und direkter Terminanfrage vom Smartphone.",
      poster: "/images/beauty-praxis-mockup-2026-12.webp",
      video: "/videos/zaira-hero.mp4",
      href: "https://zairabeauty.de",
    },
  ],
  geretsried: [
    {
      title: "SM Team DPF & Kat Service",
      meta: "Geretsried · DPF- und Katalysator-Reinigung",
      desc: "Für die DPF-Reinigung in Geretsried gebaut, mit echten Videos aus der Anlage, klarem Festpreis und WhatsApp mit einem Fingertipp.",
      poster: "/images/dpfkat-preview-2026-12.webp",
      video: "/videos/dpfkat-hero.mp4",
      href: "https://www.dpfkat.de",
    },
    {
      title: "Zaira Beauty Face",
      meta: "Geretsried · Kosmetikstudio",
      desc: "Rebranding und lebendige Website für Behandlungen wie Aquafacial, Microneedling und Lashlifting in Geretsried.",
      poster: "/images/beauty-praxis-mockup-2026-12.webp",
      video: "/videos/zaira-hero.mp4",
      href: "https://zairabeauty.de",
    },
    {
      title: "SM Team Umzug & Transport",
      meta: "Geretsried · Umzug & Transport",
      desc: "Echte Einsatzfotos, sichtbare Google-Bewertungen und Anruf mit einem Fingertipp für Kunden aus Geretsried und dem Oberland.",
      poster: "/images/sm-umzug-preview-2026-12.webp",
      video: "/videos/sm-umzug-hero.mp4",
      href: "https://www.smdienstleistung.de",
    },
  ],
};

/** Oberland: dieselben drei Betriebe wie bei Geretsried, dazu TanKarDar als Handwerksbetrieb */
SHOWCASE_BY_SLUG.oberland = [
  ...SHOWCASE_BY_SLUG.geretsried,
  { ...SHOWCASE_BY_SLUG.handwerker[0], meta: "Bornheim bei Bonn · Innenausbau" },
];

const DEFAULT_SHOWCASE: ShowcaseCard[] = [
  {
    title: "TanKarDar UG",
    meta: "Bau & Renovierung · 4 Sprachen · über 50 Seiten",
    desc: "Website in vier Sprachen, mit eigenen Seiten für Leistungen und Orte und direktem Draht per WhatsApp.",
    poster: "/images/tankardar-preview-2026-12.webp",
    video: "/videos/tankardar-hero.mp4",
    href: "https://tkd-renovieren.de",
  },
  {
    title: "MRG Trans & Logistik",
    meta: "B2B-Logistik · über 50 Seiten",
    desc: "Eigene Website ohne Baukasten mit klarer Struktur für Google und KI-Suche.",
    poster: "/images/mrg-tlogistik-preview-2026-12.webp",
    video: "/videos/mrg-hero.mp4",
    href: "https://mrg-logistik.de",
  },
  {
    title: "Flott Umzug & Transport",
    meta: "Umzug · lokales SEO",
    desc: "Schnelle mobile Website mit klaren Leistungsseiten, Google-Profil und Bewertungs-Kurzlink.",
    poster: "/images/flott-umzug-preview-2026-12.webp",
    video: "/videos/flott-umzug-hero.mp4",
    href: "https://umzug-flott.de",
  },
];

/** Rechts oben im Kopf steht der Preis der Unternehmens-Website. Seiten über eine andere Leistung nennen deren Preis. */
const KOPF_RECHTS: Record<string, string> = {
  "logistik-und-transport": "5 bis 10 Seiten: 1.500\u00a0€",
  "landingpage-erstellen": "Festpreis nach dem Gespräch · bundesweit",
  "seo-optimierung": "Grundlage in jeder Website drin · Betreuung 69\u00a0€ im Monat",
};

/** Stimme eines Kunden aus derselben Branche. Wortlaut wie auf der Startseite und unter „Projekte“ */
const STIMMEN: Record<string, { von: string; zitat: string; name: string }> = {
  "logistik-und-transport": {
    von: "MRG · Logistik",
    zitat: "Wir sind mit unserer neuen Website rundum zufrieden. BrandWerkX hat von der ersten Idee bis zum fertigen Ergebnis mitgedacht, war schnell erreichbar und hat alles zuverlässig umgesetzt. Absolute Empfehlung.",
    name: "MRG Trans & Logistik GmbH, Hamburg",
  },
  kosmetikstudio: {
    von: "Zaira Beauty · Kosmetik",
    ...stimmen("de").zaira,
  },
};

/** Ortsseiten geben ihren Ort an das Namensfeld im Schluss weiter. Das Oberland hat viele Orte und gibt keinen mit */
const ORT: Record<string, string> = { muenchen: "München", geretsried: "Geretsried" };

/** Überschrift über den Beispielen, je Seite passend zu den Karten darunter */
const SHOWCASE_TITEL: Record<string, string> = {
  "website-erstellen-lassen": "Websites, die ich schon gebaut habe",
  "website-kosten": "Websites, die ich für Betriebe gebaut habe",
  "seo-optimierung": "Websites, die ich für Google und ChatGPT aufgebaut habe",
  "landingpage-erstellen": "Websites, auf denen Kunden direkt anfragen",
  handwerker: "Websites, die ich für Handwerker gebaut habe",
  kosmetikstudio: "Eine Website, die ich für ein Kosmetikstudio gebaut habe",
  "logistik-und-transport": "Websites, die ich für Logistikfirmen gebaut habe",
  umzugsunternehmen: "Websites, die ich für Umzugsfirmen gebaut habe",
  geretsried: "Websites, die ich für Betriebe in Geretsried gebaut habe",
  oberland: "Websites, die ich für Betriebe im Oberland und anderswo gebaut habe",
  muenchen: "Websites, die ich für Betriebe in ganz Deutschland gebaut habe",
};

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

  /** Beginnt eine Seite mit einer Preistabelle, steht die Tabelle vor den Beispielen: Wer „Was kostet eine Website?“ sucht, will zuerst die Zahlen sehen */
  const davor = page.sections[0]?.tabelle ? 1 : 0;
  const abschnitt = (s: (typeof page.sections)[number], i: number) => (
    <section key={s.title} className="v3-sec" aria-labelledby={`h-s${i}`}>
      <div className="v3-wrap">
        <div className="v3-sec-head v3-sec-head-sm">
          <h2 id={`h-s${i}`}>{s.title}</h2>
        </div>
        <div className="v3-landing-body">
          {s.text && <p className="v3-landing-text">{s.text}</p>}
          {s.tabelle && (
            <div className="v3-compare-wrap" role="region" aria-labelledby={`h-s${i}`} tabIndex={0}>
              <table className="v3-compare v3-compare-preis v3-kosten">
                <thead>
                  <tr><th scope="col"><span className="v3-sr">Leistung</span></th>{s.tabelle.kopf.map((k) => <th scope="col" key={k}>{k}</th>)}</tr>
                </thead>
                <tbody>
                  {s.tabelle.zeilen.map(([name, ...werte]) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      {werte.map((wert, n) => <td key={n}>{wert}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.bullets && <ul className="v3-plus v3-plus-lg">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
          {s.mehr && (
            <p className="v3-faq-more">
              {s.mehr.vor}{" "}
              {s.mehr.links.map((l) => (
                <span key={l.href}><Link href={l.href}>{l.text}</Link>{" "}</span>
              ))}
            </p>
          )}
        </div>
      </div>
    </section>
  );

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="v3-wrap v3-crumbs v3-mono" aria-label="Brotkrumen">
        <Link href="/de">BrandWerkX</Link> / <Link href="/de/webdesign">Webdesign</Link> / <span>{page.label}</span>
      </nav>

      <PageHero
        meta={`${kindLabel} · ${page.eyebrow}`}
        metaRight={<b>{KOPF_RECHTS[slug] ?? (page.kind === "ort" ? "1.500\u00a0€ pauschal · Geretsried" : "1.500\u00a0€ pauschal · bundesweit")}</b>}
        title={<span className="l v3-h1-long">{page.h1}</span>}
        lead={page.intro}
        actions={
          <>
            <a href={`tel:${PHONE_TEL}`} className="v3-btn v3-btn-ghost">{PHONE_DISPLAY}</a>
            <Link href="/de/kontakt" className="v3-btn v3-btn-accent">
              Kostenloses Erstgespräch
            </Link>
          </>
        }
        sterne={<Sterne lang="de" />}
      />

      {page.sections.slice(0, davor).map(abschnitt)}

      {/* Visual Reference Proof Section (fixes 0-image flaw on DE landing pages!) */}
      <section className="v3-sec" id="ref-beweis" aria-labelledby="h-ref-beweis" data-tile-videos>
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <h2 id="h-ref-beweis">{SHOWCASE_TITEL[slug] ?? "Websites, die ich gebaut habe"}</h2>
          </div>
          <div className="v3-list-tools">
            <TileVideoToggle target="ref-beweis" pauseLabel="Videos pausieren" playLabel="Videos abspielen" />
          </div>
          <div className="rf-proof-cards">
            {showcase.map((card) => (
              <article className="rf-proof-card" key={card.title}>
                <div className="rf-proof-card-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.poster} alt={card.title} loading="lazy" decoding="async" />
                  {card.video && <TileVideo src={card.video} />}
                </div>
                <div className="rf-proof-card-body">
                  <span className="rf-proof-card-meta">{card.meta}</span>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                  {card.href && (
                    <a href={card.href} target="_blank" rel="noopener noreferrer" className="v3-link">
                      Live ansehen
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
          {slug === "handwerker" && (
            <p className="v3-katalog-ende">Noch mehr Handwerk: <Link href="/muster">Website-Entwürfe für Klempner und Elektriker</Link> zum Vergleichen. Die Firmen darin sind erfunden.</p>
          )}
        </div>
      </section>

      {STIMMEN[slug] && (
        <section className="v3-sec" aria-labelledby="h-stimme">
          <div className="v3-wrap">
            <h2 id="h-stimme" className="v3-sr">Kundenstimme</h2>
            <figure className="v3-quote">
              <div><span className="v3-mono src">{STIMMEN[slug].von}</span></div>
              <div>
                <blockquote>{STIMMEN[slug].zitat}</blockquote>
                <figcaption className="v3-mono"><span><b>{STIMMEN[slug].name}</b></span></figcaption>
              </div>
            </figure>
          </div>
        </section>
      )}

      {page.sections.slice(davor).map((s, i) => abschnitt(s, i + davor))}

      <section className="v3-sec" aria-labelledby="h-faq">
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <h2 id="h-faq">Häufige Fragen</h2>
          </div>
          <Faq label={page.label} items={page.faqs.map((f) => [f.q, f.a] as [string, string])} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="v3-sec" aria-labelledby="h-related">
          <div className="v3-wrap">
            <div className="v3-sec-head v3-sec-head-sm">
              <h2 id="h-related">Passende Themen</h2>
            </div>
            <nav className="v3-links" aria-label="Passende Themen">
              {related.map((p) => (
                <Link key={p.slug} href={`/de/webdesign/${p.slug}`}>
                  {p.label}
                  <span>{p.kind === "ort" ? "Region" : p.kind === "branche" ? "Branche" : "Ratgeber"}</span>
                </Link>
              ))}
              {RU_CONTENT_LINK[slug] && (
                <Link href={RU_CONTENT_LINK[slug]} hrefLang="ru">
                  Diese Seite auf Russisch
                  <span lang="ru">По-русски</span>
                </Link>
              )}
            </nav>
          </div>
        </section>
      )}

      <ClosingCta lang="de" ask="Lass uns über deine Website reden" ort={ORT[slug]} ohneStimme={slug === "kosmetikstudio"} />
    </div>
  );
}
