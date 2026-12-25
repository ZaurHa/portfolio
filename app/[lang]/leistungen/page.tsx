import Link from "../../../components/Link";
import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "../../../lib/seo";
import type { Locale } from "../../../lib/i18n";
import { getHomeContent } from "../../../lib/home";
import PageHero from "../../../components/v3/PageHero";
import Sterne from "../../../components/v3/Sterne";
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
    ? pageMetadata({ lang, path: "/leistungen", title: "Web Design Prices | Websites for €1,500", description: "BrandWerkX web design pricing: custom company website for €1,500 fixed, multilingual B2B websites at a fixed price, optional care for €69 a month.", languages })
    : pageMetadata({ lang, path: "/leistungen", title: "Webdesign-Preise & Leistungen | 1.500 € pauschal", description: "Preise für Webdesign: Unternehmens-Website 1.500 € pauschal (§ 19 UStG), mehrsprachige B2B-Seiten zum Festpreis, freiwillige Betreuung 69 € im Monat.", languages });
}

type Cell = string | boolean;

export default async function Leistungen({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale: Locale = lang === "en" ? "en" : "de";
  const de = locale === "de";
  const c = getHomeContent(locale);

  const cols = de ? ["Unternehmens-Website", "Groß oder mehrsprachig", "Betreuung"] : ["Company website", "Large or multilingual", "Ongoing care"];
  const rows: [string, Cell, Cell, Cell][] = de
    ? [
        ["Preis", "1.500\u00a0€ pauschal", "Festpreis nach dem Gespräch", "69\u00a0€ / Monat"],
        ["Design", "individuell (ohne Baukasten)", "individuell", "bestehende Website"],
        ["Seitenstruktur", "5 bis 10 Seiten (Leistungen, Ort, Kontakt)", "mehr als 10 Seiten oder mehrere Sprachen", "neue Seite ab 99\u00a0€"],
        ["Kontakt & WhatsApp", true, true, "laufende Prüfung"],
        ["Texte, Google-Profil, Einrichtung der Internetadresse", true, true, "kleine Änderungen"],
        ["Für Handys gebaut", true, true, true],
        ["Aufbau für Google und KI-Suche", true, true, true],
        ["Blick in die Google-Zahlen", "einmal nach 30 Tagen", "einmal nach 30 Tagen", "jeden Monat"],
        ["Texte angepasst nach den Google-Zahlen", "einmal nach 30 Tagen", "einmal nach 30 Tagen", "nur im SEO-Ausbau, ab 99\u00a0€ im Monat"],
        ["Änderungen & Pflege", "1 Monat inkl.", "1 Monat inkl.", true],
        ["Domain und Hosting auf deinen Namen", true, true, "läuft weiter auf deinen Namen"],
      ]
    : [
        ["Price", "€1,500 fixed", "fixed price after our call", "€69 / month"],
        ["Design", "custom (no website builder)", "custom", "existing website"],
        ["Page structure", "5 to 10 pages (services, location, contact)", "more than 10 pages or several languages", "new page from €99"],
        ["Contact & WhatsApp", true, true, "ongoing checks"],
        ["Text, Google profile, setup of your web address", true, true, "small changes"],
        ["Built for phones", true, true, true],
        ["Built for Google and AI search", true, true, true],
        ["Google Search Console review", "once after 30 days", "once after 30 days", "every month"],
        ["Text adjusted to your Google numbers", "once after 30 days", "once after 30 days", "only with SEO, from €99 a month"],
        ["Changes to text and images", "1 month incl.", "1 month incl.", true],
        ["Domain & hosting in your account", true, true, "stays in your account"],
      ];

  const extras: [string, string, string][] = de
    ? [
        ["Google-Unternehmensprofil einrichten", "149\u00a0€ einmalig", "Ich lege das Profil an, wähle die passenden Kategorien und helfe bei der Bestätigung durch Google. Bei einer neuen Website von mir ist das schon im Preis drin."],
        ["Schnellere Ladezeit", "199\u00a0€ einmalig", "Deine bestehende Website lädt schneller, gemessen vorher und nachher."],
        ["Zusätzliche Leistungs- oder Ortsseite", "ab 99\u00a0€", "Eine weitere Seite für eine neue Leistung oder eine Nachbarstadt."],
        ["Betreuung", "69\u00a0€ / Monat", "Jederzeit kündbar. Kleine Änderungen an Texten und Bildern, Updates und Sicherungskopien (Backups), dazu jeden Monat ein Blick in die Google-Zahlen. Ich bekomme eine Meldung, wenn deine Website nicht erreichbar ist. Antwort meist innerhalb eines Werktags, kein Notdienst rund um die Uhr."],
        ["SEO-Ausbau", "ab 99\u00a0€ / Monat", "Suchmaschinenoptimierung nach dem Start: alles aus der Betreuung, dazu laufend neue Texte und Abschnitte für Google."],
      ]
    : [
        ["Google Business Profile setup", "€149 one-time", "I set up the profile, pick the right categories and help with verification. Already included when I build your website."],
        ["Speed optimization", "€199 one-time", "Improve the load time of an existing website, measured before and after."],
        ["Additional service or location page", "from €99", "Another page for a new service or a nearby town."],
        ["Ongoing care", "€69 / month", "Small changes to text and pictures, updates and backups, and a monthly check of your Google numbers. Cancel anytime."],
        ["SEO", "from €99 / month", "Everything in ongoing care, plus new text and sections for Google on a regular basis. I can’t promise a specific ranking."],
      ];

  const faq: [string, string][] = de
    ? [
        ["Was kostet meine Website?", "Eine vollständige Unternehmens-Website mit 5 bis 10 Seiten kostet 1.500\u00a0€ pauschal, Umsatzsteuer kommt nicht dazu. Für mehr als 10 Seiten oder mehrere Sprachen bekommst du nach dem Gespräch einen Festpreis, schriftlich, bevor es losgeht. Dieser Festpreis richtet sich nach der Zahl der Seiten und Sprachen."],
        ["Für wen baust du Websites?", "Für Selbstständige, Kleinunternehmen und GmbHs, zum Beispiel aus Handwerk, Bau, Logistik, Umzug und Kosmetik. Manche brauchen ihre erste Firmenwebsite, andere wollen eine alte Homepage ersetzen. Beides geht."],
        ["Was passiert im ersten Monat nach dem Livegang?", "Einen Monat lang ändere ich Texte und Bilder ohne Aufpreis. Nach 30 Tagen sehe ich in den Zahlen von Google (Search Console) nach, was die Leute suchen, und passe deine Texte an. Beides ist im Preis drin."],
        ["Gehören Domain und Hosting mir?", "Ja. Domain und Hosting laufen auf deinen Namen, ohne Baukasten-Abo. Das Hosting liegt in der Regel bei Cloudflare, in deinem eigenen Konto. Alle Zugänge hast du."],
        ["Was ist, wenn ich die Betreuung nicht nehme?", "Deine Website bleibt online und gehört dir. So wie ich baue, fällt wenig Technik an. Willst du später etwas ändern, schreibst du mir, und ich sage dir vorher, was es kostet."],
        ["Muss ich Texte und Bilder selbst liefern?", "Du lieferst dein Logo, ein paar Stichpunkte und vorhandene Fotos. Daraus entstehen die Seitentexte auf Deutsch, Russisch oder Englisch. Für den ersten Entwurf nutze ich KI, danach überarbeite und lese ich jede Seite selbst. Wenn etwas fehlt, helfe ich dir."],
        ["Was ist, wenn du ausfällst?", "BrandWerkX bin ich allein. Deshalb laufen Domain, Hosting und Code auf deinen Namen. Deine Website bleibt online, auch wenn ich krank oder im Urlaub bin, und jeder andere Entwickler kann sie übernehmen."],
        ["Wie zahle ich?", "Auf Rechnung per Überweisung. Wann du zahlst, steht im Angebot, bevor es losgeht."],
        ["Schließen wir einen Vertrag zur Auftragsverarbeitung (AVV)?", "Ja, sobald ich mit Daten deiner Kunden oder Bewerber zu tun habe, zum Beispiel in der Betreuung."],
        ["Darf ich alles frei nutzen?", "Ja. Sobald alles bezahlt ist, gehören Texte, Gestaltung und Code dir, auch wenn du später mit jemand anderem weiterarbeitest."],
      ]
    : [
        ["What does a company website cost?", "A company website with 5 to 10 pages costs €1,500 fixed, and no VAT is added. Larger or multilingual sites get a fixed price after our call, in writing, before we start."],
        ["What happens during the first 30 days?", "One month of changes to text and images is included. After 30 days I check in Google Search Console what people search for and adjust your text. Both are part of the price."],
        ["Do I own my domain and hosting?", "Yes. Everything runs in your own account, usually at Cloudflare, with no website builder subscription."],
        ["What if I don’t want ongoing care?", "Your website stays online and belongs to you. The way I build, there is little to maintain. If you want to change something later, message me and I’ll tell you the price first."],
        ["Do I have to supply text and images?", "You provide your logo, a few key points and any photos you have. I take care of the text: I use AI for the first draft, then I edit and read every page myself. If anything is missing, I help you."],
        ["What happens if you’re not available?", "BrandWerkX is just me. That’s why the domain, hosting and code are in your name. Your website stays online even when I’m sick or on vacation, and any other developer can take it over."],
        ["How do I pay?", "You get an invoice and pay by bank transfer. The quote tells you when, before we start."],
        ["Do we sign a data processing agreement (DPA)?", "Yes, as soon as I handle data about your customers or applicants, for example as part of ongoing care."],
        ["Am I free to use everything?", "Yes. Once everything is paid, the text, design and code belong to you, even if you work with someone else later."],
      ];

  const renderCell = (v: Cell) =>
    v === true ? <span className="yes" aria-label={de ? "enthalten" : "included"}>✓</span>
    : v === false ? <span className="no" aria-label={de ? "nicht enthalten" : "not included"}>✕</span>
    : v;

  const url = `${SITE_URL}/${lang}/leistungen`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: de ? "Leistungen und Preise" : "Services and prices",
        inLanguage: locale,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "BrandWerkX", item: `${SITE_URL}/${lang}` },
          { "@type": "ListItem", position: 2, name: de ? "Leistungen und Preise" : "Services and prices", item: url },
        ],
      },
    ],
  };

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        meta={de ? "Leistungen & Preise" : "Services & pricing"}
        metaRight={<b>{de ? "Festpreis vor dem Start" : "Fixed price before we start"}</b>}
        title={de
          ? <><span className="l">Klarer Rahmen</span>{" "}<span className="l"><span className="c">ohne Abo-Falle</span></span></>
          : <><span className="l">Clear scope,</span>{" "}<span className="l"><span className="c">zero lock-in</span></span></>}
        lead={de
          ? "Individuelle Unternehmens-Website mit 5 bis 10 Seiten für 1.500\u00a0€ pauschal, größere oder mehrsprachige Websites zum Festpreis nach dem Gespräch. Betreuung ist freiwillig und kostet 69\u00a0€ im Monat."
          : "Custom company website with 5 to 10 pages for €1,500 fixed, larger or multilingual websites at a fixed price after our call. Ongoing care is optional and costs €69 a month."}
        actions={
          <>
            <Link href={`/${lang}/projekte`} className="v3-btn v3-btn-ghost">{de ? "Projekte ansehen" : "View projects"}</Link>
            <Link href={`/${lang}/kontakt`} className="v3-btn v3-btn-accent">{de ? "Kostenloses Erstgespräch" : "Free initial call"}</Link>
          </>
        }
        sterne={<Sterne lang={locale} />}
        facts={[
          { label: de ? "Unternehmens-Website" : "Company website", value: de ? "1.500\u00a0€ pauschal, eine Sprache" : "€1,500 fixed, one language" },
          { label: de ? "Sprachen" : "Languages", value: de ? "Deutsch\u00a0· Russisch\u00a0· Englisch" : "German\u00a0· Russian\u00a0· English" },
          { label: de ? "Eigentum" : "Ownership", value: de ? "Alles gehört dir" : "100% yours" },
          { label: de ? "Inklusive" : "Included", value: de ? "1 Monat Änderungen, Anpassung nach 30 Tagen" : "1 month of changes, text adjusted after 30 days" },
        ]}
      />

      <section className="v3-sec" aria-labelledby="h-pakete">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <h2 id="h-pakete">{c.pricing.h1}{" "}<span className="c">{c.pricing.hc}</span>{` ${c.pricing.h2}`}</h2>
            <p>{c.pricing.text}</p>
            {de && <p>Was im Monat und im Jahr anfällt, mit drei Beispielen zum Nachrechnen: <Link href="/de/webdesign/website-kosten">Was kostet eine Website?</Link></p>}
          </div>
          <PriceBoard pricing={c.pricing} />
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-vergleich">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <h2 id="h-vergleich">{de ? "Was genau drin ist" : "What exactly is included"}</h2>
            <p>{de ? "Alle Leistungen auf einen Blick, damit du weißt, was du bekommst." : "Everything at a glance, so you know what you get."}</p>
          </div>
          <div className="v3-compare-wrap" role="region" aria-labelledby="h-vergleich" tabIndex={0}>
            <table className="v3-compare v3-compare-preis">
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
            <h2 id="h-extras">{de ? "Mehr herausholen" : "Get more out of your website"}</h2>
            <p>{de ? "Einzeln buchbar: zu jeder Website, auch zu bestehenden." : "You can book each of these on its own, for any website, including an existing one."}</p>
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
          {de && <p className="v3-faq-more">Mehr dazu: <Link href="/de/loesungen/website-wartung">Was zur Betreuung gehört</Link></p>}
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-loesungen">
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <h2 id="h-loesungen">{de ? "KI, Apps und Automatisierung" : "AI, apps and automation"}</h2>
            <p>{de ? "KI-Telefonassistent, Chatbot, Recruiting, Web-Apps, Büro-Automatisierung und mehr, mit Preisen." : "AI phone assistant, chatbot, custom web apps, automation and multilingual websites, with prices."}</p>
          </div>
          <div className="v3-cta-row">
            <Link href={de ? "/de/loesungen" : "/en/solutions"} className="v3-btn v3-btn-accent">{de ? "Alle Lösungen ansehen" : "See all solutions"}</Link>
          </div>
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-ablauf">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <h2 id="h-ablauf">{c.process.h1}<br />{`${c.process.h2} `}<span className="o">{c.process.h2o}</span></h2>
            <p>{c.process.text}</p>
          </div>
          <Steps steps={c.process.steps} />
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-faq">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <h2 id="h-faq">{de ? "Häufige Fragen" : "Common questions"}</h2>
          </div>
          <Faq label={c.faq.label} items={faq} jsonLd />
          {de && (
            <p className="v3-faq-more">
              Mehr dazu: <Link href="/de/webdesign/website-kosten">Was kostet eine Website?</Link> <Link href="/de/webdesign/seo-optimierung">SEO für kleine Betriebe</Link> <Link href="/de/webdesign/landingpage-erstellen">Landingpage erstellen</Link> <Link href="/de/webdesign/website-erstellen-lassen">Website erstellen lassen</Link>
            </p>
          )}
        </div>
      </section>

      <ClosingCta lang={lang} linkToProjects />
    </div>
  );
}
