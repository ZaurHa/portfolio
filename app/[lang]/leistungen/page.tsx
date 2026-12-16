import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "../../../lib/seo";
import type { Locale } from "../../../lib/i18n";
import { getHomeContent } from "../../../lib/home";
import PageHero from "../../../components/v3/PageHero";
import PriceBoard from "../../../components/v3/PriceBoard";
import Steps from "../../../components/v3/Steps";
import Faq from "../../../components/v3/Faq";
import ClosingCta from "../../../components/v3/ClosingCta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const languages = {
    de: "/de/leistungen",
    en: "/en/leistungen",
    "x-default": "/de/leistungen",
  };
  return lang === "en"
    ? pageMetadata({ lang, path: "/leistungen", title: "Web Design Prices | Websites from €1,500", description: "BrandWerkX web design pricing: bespoke company website from €1,500 fixed, multilingual B2B builds on quote, optional care from €69/month.", languages })
    : pageMetadata({ lang, path: "/leistungen", title: "Webdesign Preise & Leistungen | ab 1.500 € pauschal", description: "Preise für Webdesign bei BrandWerkX: Unternehmens-Website ab 1.500 € pauschal (§ 19 UStG), mehrsprachige B2B-Seiten, Betreuung optional ab 69 €/Monat.", languages });
}

type Cell = string | boolean;

export default async function Leistungen({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale: Locale = lang === "en" ? "en" : "de";
  const de = locale === "de";
  const c = getHomeContent(locale);

  const cols = de ? ["Standard-Website", "B2B / Mehrsprachig", "Betreuung & SEO"] : ["Company website", "B2B / Multilingual", "Care & SEO"];
  const rows: [string, Cell, Cell, Cell][] = de
    ? [
        ["Preis", "ab 1.500 € pauschal", "ab 2.500 € (2.500 bis 5.000 €)", "ab 69 € / Monat"],
        ["Design", "individuell (ohne Baukasten)", "individuell + Markenwelt", "bestehende Website"],
        ["Seitenstruktur", "5 bis 10 Seiten (Leistungen, Ort, Kontakt)", "20 bis 60+ Seiten / Sprachen", "Erweiterung nach Bedarf"],
        ["Kontakt & WhatsApp", true, true, "Laufende Prüfung"],
        ["Mobil optimiert (95+)", true, true, true],
        ["SEO & KI-Struktur", true, true, true],
        ["Laufende Search-Console-Updates", "nach 30 Tagen inkl.", "nach 30 Tagen inkl.", true],
        ["Änderungen & Pflege", "1 Monat inkl.", "1 Monat inkl.", true],
        ["Domain & Hosting im Kundenkonto", true, true, "bleibt in deinem Konto"],
      ]
    : [
        ["Price", "from €1,500 fixed", "from €2,500 (€2,500 to €5,000)", "from €69 / month"],
        ["Design", "custom (no builder)", "custom + brand system", "existing website"],
        ["Page structure", "5 to 10 pages (services, local, contact)", "20 to 60+ pages / languages", "expanded as needed"],
        ["Contact & WhatsApp", true, true, "ongoing checks"],
        ["Mobile speed (95+)", true, true, true],
        ["SEO & AI architecture", true, true, true],
        ["Search Console tuning", "30-day review incl.", "30-day review incl.", true],
        ["Copy & image updates", "1 month incl.", "1 month incl.", true],
        ["Client-owned domain & hosting", true, true, "stays in your account"],
      ];

  const extras: [string, string, string][] = de
    ? [
        ["Google-Unternehmensprofil einrichten", "149 € einmalig", "Profil anlegen, optimieren, Kategorien schärfen und bei der Verifizierung helfen."],
        ["Speed-Optimierung", "199 € einmalig", "Ladezeit einer bestehenden Website verbessern, Core Web Vitals in den grünen Bereich."],
        ["Zusätzliche Leistungs- oder Ortsseite", "ab 99 €", "Weitere gezielte SEO-Unterseite für eine neue Dienstleistung oder Nachbarstadt."],
        ["Laufende Betreuung & SEO-Check", "ab 69 € / Monat", "Texte und Bilder ändern, technische Wartung und Auswertung der Google Search Console."],
      ]
    : [
        ["Google Business Profile setup", "€149 one-off", "Create, optimise categories and support verification for local search."],
        ["Speed optimisation", "€199 one-off", "Improve load time of an existing website and Core Web Vitals."],
        ["Additional landing page", "from €99", "Targeted subpage for a new service or nearby city."],
        ["Ongoing care & SEO check", "from €69 / month", "Copy and image updates, maintenance and Search Console monitoring."],
      ];

  const faq: [string, string][] = de
    ? [
        ["Was kostet meine Website?", "Eine vollständige Unternehmens-Website startet bei 1.500 € pauschal (Endpreis ohne Umsatzsteuer nach § 19 UStG). Größere B2B- oder mehrsprachige Websites kalkuliere ich fair vor dem Start."],
        ["Was passiert im ersten Monat nach dem Livegang?", "1 Monat nachträgliche Änderungen an Texten und Bildern sowie ein echtes Keyword-Update anhand der Google Search Console nach 30 Tagen sind bereits im Preis enthalten."],
        ["Gehören Domain und Hosting mir?", "Ja. Domain und Hosting laufen direkt auf deinem eigenen Konto ohne versteckte Baukasten-Abos."],
        ["Muss ich Texte und Bilder selbst liefern?", "Du lieferst Logo, Kerninfos und vorhandene Fotos. Daraus entstehen die Seitentexte auf Deutsch, Russisch oder Englisch. Wenn etwas fehlt, helfe ich dir."],
      ]
    : [
        ["What does a company website cost?", "A bespoke business website starts at €1,500 fixed (final price, no VAT under German § 19 UStG). Larger B2B or multilingual sites get a clear fixed quote upfront."],
        ["What happens during the first 30 days?", "One month of text/image adjustments plus a real Google Search Console keyword review after 30 days are included."],
        ["Do I own my domain and hosting?", "Yes. Everything runs in your own account with zero builder subscription lock-in."],
        ["Do I have to supply copy and images?", "You provide your logo, key info and existing photos. I write the copy and help if anything is missing."],
      ];

  const renderCell = (v: Cell) =>
    v === true ? <span className="yes" aria-label={de ? "enthalten" : "included"}>✓</span>
    : v === false ? <span className="no" aria-label={de ? "nicht enthalten" : "not included"}>✕</span>
    : v;

  return (
    <div className="v3">
      <PageHero
        meta={de ? "Leistungen & Preise" : "Services & pricing"}
        metaRight={<b>{de ? "Endpreise · § 19 UStG" : "Final prices · § 19 UStG"}</b>}
        title={de
          ? <><span className="l">Klarer Rahmen</span>{" "}<span className="l"><span className="c">ohne Abo-Falle</span></span></>
          : <><span className="l">Clear scope</span>{" "}<span className="l"><span className="c">zero lock-in</span></span></>}
        lead={de
          ? "Individuelle Unternehmens-Website ab 1.500 € pauschal, größere B2B- oder mehrsprachige Seiten zum Festpreis nach Gespräch und optionale Betreuung ab 69 € im Monat."
          : "Bespoke company website from €1,500 fixed, multilingual and B2B platforms on clear upfront quote, and optional ongoing care from €69 a month."}
        actions={
          <>
            <Link href={`/${lang}/projekte`} className="v3-btn v3-btn-ghost">{de ? "Projekte ansehen" : "View projects"}</Link>
            <Link href={`/${lang}/kontakt`} className="v3-btn v3-btn-accent">{de ? "Kostenloses Erstgespräch" : "Free initial call"} <span className="arr" aria-hidden="true">→</span></Link>
          </>
        }
        facts={[
          { label: de ? "Standard-Website" : "Standard site", value: de ? "ab 1.500 € pauschal" : "from €1,500 fixed" },
          { label: de ? "Sprachen" : "Languages", value: de ? "Deutsch · Russisch · Englisch" : "German · Russian · English" },
          { label: de ? "Eigentum" : "Ownership", value: de ? "100 % im Kundenkonto" : "100% client-owned" },
          { label: de ? "Inklusive" : "Included", value: de ? "1 Monat Änderungen + 30-Tage-SEO" : "30 days updates + SEO review" },
        ]}
      />

      <section className="v3-sec" aria-labelledby="h-pakete">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <span className="num">01 / {de ? "Pakete" : "Packages"}</span>
            <h2 id="h-pakete">{c.pricing.h1}<br /><span className="c">{c.pricing.hc}</span>{` ${c.pricing.h2}`}</h2>
            <p>{c.pricing.text}</p>
          </div>
          <PriceBoard pricing={c.pricing} />
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-vergleich">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <span className="num">02 / {de ? "Vergleich" : "Compare"}</span>
            <h2 id="h-vergleich">{de ? <>Was genau<br /><span className="o">drin ist</span></> : <>What exactly<br /><span className="o">is included</span></>}</h2>
            <p>{de ? "Alle Leistungen auf einen Blick, damit du weißt, was du bekommst." : "Everything at a glance, so you know what you get."}</p>
          </div>
          <div className="v3-compare-wrap">
            <table className="v3-compare">
              <thead>
                <tr><th scope="col"><span className="v3-sr">{de ? "Leistung" : "Feature"}</span></th>{cols.map((col, i) => <th scope="col" key={col} className={i === 0 ? "hot" : undefined}>{col}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map(([label, ...cells]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {cells.map((v, i) => <td key={i} className={i === 0 ? "hot" : undefined}>{renderCell(v)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-extras">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <span className="num">03 / Extras</span>
            <h2 id="h-extras">{de ? <>Mehr<br /><span className="c">herausholen</span></> : <>Get<br /><span className="c">more out</span></>}</h2>
            <p>{de ? "Einzeln buchbar: zu jeder Website, auch zu bestehenden." : "Bookable separately: for any website, including existing ones."}</p>
          </div>
          <div className="v3-extra-list">
            {extras.map(([name, price, desc]) => (
              <div key={name}>
                <h3>{name}</h3>
                <p>{desc}</p>
                <span className="price">{price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-loesungen">
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <span className="num">{de ? "Mehr als Websites" : "More than websites"}</span>
            <h2 id="h-loesungen">{de ? "KI, Apps und Automatisierung" : "AI, apps and automation"}</h2>
            <p>{de ? "KI-Telefonassistent, Chatbot, Recruiting, Web-Apps, Büro-Automatisierung und mehr, mit Preisen." : "AI phone assistant, chatbot, custom web apps, automation and multilingual websites, with prices."}</p>
          </div>
          <div className="v3-cta-row">
            <Link href={de ? "/de/loesungen" : "/en/solutions"} className="v3-btn v3-btn-accent">{de ? "Alle Lösungen ansehen" : "See all solutions"} <span className="arr" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-ablauf">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <span className="num">04 / {de ? "Ablauf" : "Process"}</span>
            <h2 id="h-ablauf">{c.process.h1}<br />{`${c.process.h2} `}<span className="o">{c.process.h2o}</span></h2>
            <p>{c.process.text}</p>
          </div>
          <Steps steps={c.process.steps} />
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-faq">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <span className="num">05 / FAQ</span>
            <h2 id="h-faq">{de ? "Häufige Fragen" : "Common questions"}</h2>
          </div>
          <Faq label={c.faq.label} items={faq} jsonLd />
          {de && (
            <p className="v3-faq-more">
              Mehr dazu: <Link href="/de/webdesign/website-kosten">Was kostet eine Website?</Link> · <Link href="/de/webdesign/seo-optimierung">SEO für kleine Betriebe</Link> · <Link href="/de/webdesign/landingpage-erstellen">Landingpage erstellen</Link>
            </p>
          )}
        </div>
      </section>

      <ClosingCta lang={lang} linkToProjects />
    </div>
  );
}
