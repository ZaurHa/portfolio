import Link from "../../../../components/Link";
import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "../../../../lib/seo";
import PageHero from "../../../../components/v3/PageHero";
import ClosingCta from "../../../../components/v3/ClosingCta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return lang === "en"
    ? pageMetadata({ lang, path: "/projekte/zaira-beauty", title: "Zaira Beauty Face | Beauty Studio Website Case Study", description: "Case study: rebrand and new website for Zaira Beauty Face, a beauty studio in Geretsried. Strategy, design and development, all done by me." })
    : pageMetadata({ lang, path: "/projekte/zaira-beauty", title: "Zaira Beauty Face | Case Study Kosmetikstudio-Website", description: "Case Study: Rebranding und neue Website für Zaira Beauty Face, ein Kosmetikstudio in Geretsried. Strategie, Design und Entwicklung aus einer Hand." });
}

const LIVE_URL = "https://zairabeauty.de";

export default async function ZairaBeautyCaseStudy({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const de = lang !== "en";

  const goals = de
    ? ["Eine moderne, vertrauenswürdige Website", "Ein einheitliches Erscheinungsbild", "Mehr Sichtbarkeit in der Region", "Behandlungen klar und verständlich zeigen", "Einfacher Weg zur Terminanfrage"]
    : ["A modern, trustworthy website", "A consistent brand identity", "More visibility in the region", "Show treatments clearly", "An easy way to request an appointment"];
  const delivered = de
    ? ["Rebranding: Logo, Farben, Typografie", "Website, die am Handy gut aussieht", "Behandlungsübersicht mit Preisen", "Lokale SEO-Grundlagen für Geretsried", "Kontaktweg für Terminanfragen", "Eigener Code, ohne Baukasten. Code und Domain gehören der Kundin."]
    : ["Rebrand: logo, colors, typography", "Responsive website, built mobile-first", "Treatment overview with prices", "Local SEO basics for Geretsried", "A direct way to request appointments", "Custom code, no website builder. The client owns the code and the domain."];
  const treatments = de
    ? ["Aquafacial", "Anti-Aging", "Microneedling", "Lashlifting", "Dauerhafte Haarentfernung"]
    : ["Aquafacial", "Anti-aging", "Microneedling", "Lash lifting", "Permanent hair removal"];
  const steps: [string, string][] = de
    ? [
        ["Verstehen", "Studio, Zielgruppe und Wettbewerb in Geretsried kennenlernen."],
        ["Marke", "Logo, Farben und Typografie als einheitliches Erscheinungsbild."],
        ["Design", "Seitenaufbau und Gestaltung, abgestimmt im direkten Austausch."],
        ["Start", "Entwicklung, Test auf Handy und Rechner, online stellen und übergeben."],
      ]
    : [
        ["Understand", "Get to know the studio, audience and competition in Geretsried."],
        ["Brand", "Logo, colors and typography as one consistent identity."],
        ["Design", "Page structure and design, worked out together."],
        ["Launch", "Development, testing on phone and computer, go-live and handover."],
      ];

  const url = `${SITE_URL}/${lang}/projekte/zaira-beauty`;
  const caseStudy = {
    "@type": "CreativeWork",
    "@id": `${url}#case`,
    name: de ? "Case Study: Website für Zaira Beauty Face" : "Case study: website for Zaira Beauty Face",
    url,
    creator: { "@id": `${SITE_URL}/#business` },
    about: { "@type": "BeautySalon", name: "Zaira Beauty Face", url: LIVE_URL, address: { "@type": "PostalAddress", addressLocality: "Geretsried", addressCountry: "DE" } },
    inLanguage: lang,
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: caseStudy.name,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${url}#case` },
      },
      caseStudy,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "BrandWerkX", item: `${SITE_URL}/${lang}` },
          { "@type": "ListItem", position: 2, name: de ? "Projekte" : "Projects", item: `${SITE_URL}/${lang}/projekte` },
          { "@type": "ListItem", position: 3, name: "Zaira Beauty Face", item: url },
        ],
      },
    ],
  };

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="v3-wrap v3-crumbs v3-mono" aria-label={de ? "Brotkrumen" : "Breadcrumbs"}>
        <Link href={`/${lang}`}>BrandWerkX</Link> / <Link href={`/${lang}/projekte`}>{de ? "Projekte" : "Projects"}</Link> / <span>Zaira Beauty Face</span>
      </nav>

      <PageHero
        meta={de ? "Case Study · Kosmetik · Geretsried" : "Case study\u00a0· Beauty\u00a0· Geretsried"}
        metaRight={<b>2024</b>}
        title={<><span className="l">Zaira</span>{" "}<span className="l"><span className="c">Beauty</span> <span className="o">Face</span></span></>}
        lead={de
          ? "Rebranding und neue Website für ein Kosmetikstudio in Geretsried. Strategie, Design und Entwicklung aus einer Hand."
          : "Rebrand and new website for a beauty studio in Geretsried. Strategy, design and development, all done by me."}
        actions={
          <>
            <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className="v3-btn v3-btn-accent">{de ? "Website ansehen" : "View website"}</a>
            <Link href={`/${lang}/kontakt`} className="v3-btn v3-btn-ghost">{de ? "Ähnliches Projekt anfragen" : "Request a similar project"}</Link>
          </>
        }
        facts={[
          { label: de ? "Kunde" : "Client", value: "Zaira Beauty Face" },
          { label: de ? "Ort" : "Location", value: "Geretsried" },
          { label: de ? "Leistung" : "Scope", value: de ? "Rebranding + Website" : "Rebrand + website" },
          { label: "Live", value: <a href={LIVE_URL} target="_blank" rel="noopener noreferrer">zairabeauty.de</a> },
        ]}
      />

      <div className="v3-wrap v3-case-hero-img">
        <div className="v3-frame v3-frame-static">
          <div className="img img-wide">
            <Image src="/images/beauty-praxis-mockup-2026-12.webp" alt={de ? "Website Zaira Beauty Face" : "Zaira Beauty Face website"} fill sizes="100vw" priority />
          </div>
        </div>
      </div>

      <section className="v3-sec" aria-labelledby="h-z-ausgang">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <h2 id="h-z-ausgang">{de ? "Wo das Studio vorher stand" : "Where the studio started"}</h2>
            <p>{de ? "Das Studio hatte treue Stammkundinnen, aber keinen professionellen Auftritt im Netz." : "The studio had loyal regulars, but no professional presence online."}</p>
          </div>
          <div className="v3-two">
            <div>
              <span className="v3-mono">{de ? "Ziele" : "Goals"}</span>
              <ul className="v3-plus v3-plus-lg">{goals.map((g) => <li key={g}>{g}</li>)}</ul>
            </div>
            <div>
              <span className="v3-mono">{de ? "Umgesetzt" : "Delivered"}</span>
              <ul className="v3-plus v3-plus-lg">{delivered.map((g) => <li key={g}>{g}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-z-studio">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <h2 id="h-z-studio">{de ? <>Behandlungen,<br />die <span className="c">man versteht</span></> : <>Treatments<br />people <span className="c">understand</span></>}</h2>
            <p>{de ? "Die Website zeigt das Angebot so, dass Kundinnen sofort wissen, was sie erwartet." : "The website shows the treatments so clients know right away what to expect."}</p>
          </div>
          <div className="v3-treatments">
            {treatments.map((t) => <div key={t}><b>{t}</b></div>)}
          </div>
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-z-ablauf">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <h2 id="h-z-ablauf">{de ? <>Vom Gespräch<br />zum <span className="o">Start</span></> : <>From first call<br />to <span className="o">launch</span></>}</h2>
            <p />
          </div>
          <ol className="v3-steps">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-z-quote">
        <div className="v3-wrap">
          <h2 id="h-z-quote" className="v3-sr">{de ? "Kundenstimme" : "Testimonial"}</h2>
          <figure className="v3-quote">
            <div><span className="v3-mono src">{de ? "Kundin" : "Client"}</span></div>
            <div>
              {de
                ? <blockquote>Zaur hat in <mark>5 Tagen</mark> genau das geliefert, was ich wollte, und noch mehr. Die Website sieht professionell aus und kommt bei meinen Kunden super an.</blockquote>
                : <blockquote>In <mark>5 days</mark>, Zaur delivered exactly what I wanted, and more. The website looks professional and my clients love it.</blockquote>}
              <figcaption className="v3-mono"><span><b>Zaira K.</b> · {de ? "Inhaberin Zaira Beauty Face" : "owner of Zaira Beauty Face, translated from German"}</span></figcaption>
            </div>
          </figure>
        </div>
      </section>

      <ClosingCta lang={lang} ask={de ? "Dein Studio als nächstes Projekt?" : "Is your studio next?"} ohneStimme />
    </div>
  );
}
