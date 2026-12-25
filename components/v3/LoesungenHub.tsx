import Link from "../Link";
import type { LoesungKey, LoesungSprache } from "../../lib/loesungen-typen";
import { loesungen, katalog } from "../../lib/loesungen";
import { LOESUNGEN_BASIS, RU_PFAD, loesungPfad } from "../../lib/loesungen-pfade";
import { SITE_URL } from "../../lib/seo";
import PageHero from "./PageHero";
import Sterne from "./Sterne";
import ClosingCta from "./ClosingCta";

export const HUB_TEXT = {
  de: {
    metaTitle: "KI, Apps und Automatisierung für kleine Betriebe",
    metaDescription:
      "KI-Telefonassistent, Chatbot, Recruiting, Web-Apps, Büro-Automatisierung und mehr: alle Angebote für kleine Betriebe mit Preisen, von BrandWerkX aus Geretsried.",
    meta: "Lösungen · KI, Apps, Automatisierung",
    metaRight: "Festpreise · §\u00a019\u00a0UStG",
    h1a: "KI, Apps und Automatisierung",
    h1b: "für kleine Betriebe",
    lead: "Ich baue nicht nur Websites. Für Betriebe ohne eigene IT löse ich drei Probleme: verpasste Anrufe und Anfragen, fehlendes Personal und Zettelwirtschaft im Büro. Hier findest du die wichtigsten Lösungen mit Preisen.",
    cta: "Kostenloses Erstgespräch",
    seitenTitel: "Die wichtigsten Lösungen",
    katalogTitel: "Alle Angebote im Überblick",
    katalogLead: "Das meiste davon baue ich auf Anfrage, einzeln oder kombiniert. Feste Pakete haben ihren Preis auf der jeweiligen Seite, Projekte bekommen nach einem kostenlosen Erstgespräch einen schriftlichen Festpreis.",
    anzahl: (n: number) => (n === 1 ? "1 Angebot" : `${n} Angebote`),
    anderes: "Etwas anderes im Kopf? Schreib mir, ich sage dir gleich, ob ich das kann.",
    mehr: "Mehr",
    foerderTitel: "Digitalbonus Bayern",
    foerderText:
      "Für Web-Apps, Portale, Automatisierung und KI in deinen Abläufen kann der Digitalbonus Bayern die Hälfte der Kosten übernehmen, bis 7.500\u00a0€ bei Projekten ab 4.000\u00a0€ (Stand Oktober 2026). Beantragen können ihn gewerbliche Firmen mit Betriebsstätte in Bayern, weniger als 50 Beschäftigten und höchstens 10\u00a0Mio.\u00a0€ Jahresumsatz oder Bilanzsumme. Den Antrag stellt dein Betrieb selbst über das ELSTER-Unternehmenskonto, und zwar bevor etwas beauftragt wird. Normale Websites fördert das Programm nicht.",
    foerderLink: "Web-App mit Förderung",
    ru: "Русская версия: сайты, ИИ-ассистенты и автоматизация на русском",
    ask: "Welche Lösung passt zu deinem Betrieb?",
  },
  en: {
    metaTitle: "AI, web apps and automation for small businesses",
    metaDescription:
      "AI phone assistants, chatbots, custom web apps, automation and multilingual websites at fixed prices. GDPR-minded, from Germany, in English, German or Russian.",
    meta: "Solutions · AI, apps, automation",
    metaRight: "Fixed prices · no German VAT",
    h1a: "AI assistants, web apps",
    h1b: "and automation for small businesses",
    lead: "I build more than websites: AI assistants that answer calls and chats, web apps that replace spreadsheets and paper, and automations that take work off your desk. Fixed prices, GDPR in mind, in English, German or Russian.",
    cta: "Book a free call",
    seitenTitel: "Main solutions",
    katalogTitel: "All offers at a glance",
    katalogLead: "I build most of these on request, on their own or combined. Fixed packages show their price on their own page; projects get a written fixed price after a free call.",
    anzahl: (n: number) => (n === 1 ? "1 offer" : `${n} offers`),
    anderes: "Something else in mind? Write to me and I’ll tell you honestly whether I can do it.",
    mehr: "More",
    foerderTitel: "",
    foerderText: "",
    foerderLink: "",
    ru: "Русская версия: сайты, ИИ-ассистенты и автоматизация на русском",
    ask: "Which solution fits your business?",
  },
} as const;

/** Ein Satz je Lösung für die Übersicht. Die Beschreibung für Google (metaDescription) steht bei der Lösung selbst. */
const KURZ: Record<LoesungSprache, Partial<Record<LoesungKey, string>>> = {
  de: {
    "ki-telefon": "Nimmt Anrufe an, fragt das Wichtige ab und schickt dir eine Notiz.",
    "ki-chatbot": "Beantwortet Fragen auf deiner Website und leitet Anfragen an dich weiter.",
    recruiting: "Eigene Karriereseite und Kurzbewerbung in 60 Sekunden, ohne Lebenslauf.",
    "web-apps": "Aufträge, Fotos und Unterschriften am Handy statt auf Zetteln und in Excel.",
    "buero-automatisierung": "Erkennt Rechnungen im Postfach, erinnert an Fristen und macht aus Briefen Aufgaben.",
    "e-rechnung": "Programm, Vorlagen und Stammdaten fertig eingerichtet, mit Testversand und Einweisung.",
    "google-profil": "Ich richte dein Profil bei Google vollständig ein. Antworten auf Bewertungen und neue Fotos gibt es in der Pflege ab 49\u00a0€ im Monat.",
    "website-betreuung": "Kleine Änderungen, Updates und Backups, jeden Monat ein Blick in die Google-Zahlen.",
    "it-grundschutz": "Zwei-Faktor-Anmeldung, Passwortmanager und getestete Backups für kleine Teams.",
    "ki-workshop": "Dein Team lernt in 2\u00a0bis 4\u00a0Stunden, ChatGPT sicher im Betrieb zu nutzen.",
  },
  en: {
    "ki-telefon": "Answers calls, asks the questions that matter and sends you a note.",
    "ki-chatbot": "Answers questions on your website and passes inquiries on to you.",
    "web-apps": "Jobs, photos and signatures on the phone instead of paper and spreadsheets.",
    "buero-automatisierung": "Collects invoices from your inbox, tracks due dates and sends reminders.",
    "mehrsprachige-websites": "German, English and Russian, checked by one person who speaks all three.",
    "white-label": "Web apps, automations and websites built under your agency’s name.",
  },
};

/** Kurzer Preis für Karten und Links: Zahlenpreise wie „ab 490 €“, sonst nur „Festpreis“ (Projekte nach Erstgespräch). */
export function kurzPreis(betrag: string | undefined, lang: LoesungSprache): string {
  if (betrag && /\d/.test(betrag) && !/%/.test(betrag)) return betrag;
  return lang === "de" ? "Festpreis" : "Fixed price";
}

/** Übersicht aller Lösungen mit Katalog (DE: /de/loesungen, EN: /en/solutions). Preise stehen nur auf den Einzelseiten. */
export default function LoesungenHub({ lang }: { lang: LoesungSprache }) {
  const t = HUB_TEXT[lang];
  const seiten = loesungen[lang];
  const familien = katalog[lang];
  const hubUrl = `${SITE_URL}${LOESUNGEN_BASIS[lang]}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${hubUrl}#page`,
        url: hubUrl,
        name: t.metaTitle,
        description: t.metaDescription,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "ItemList",
        itemListElement: seiten.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.label,
          url: `${SITE_URL}${loesungPfad(s.key, lang)}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "BrandWerkX", item: `${SITE_URL}/${lang}` },
          { "@type": "ListItem", position: 2, name: lang === "de" ? "Lösungen" : "Solutions", item: hubUrl },
        ],
      },
    ],
  };

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        meta={t.meta}
        metaRight={<b>{t.metaRight}</b>}
        title={<><span className="l">{t.h1a}</span>{" "}<span className="l"><span className="c">{t.h1b}</span></span></>}
        lead={t.lead}
        actions={<Link href={`/${lang}/kontakt`} className="v3-btn v3-btn-accent">{t.cta}</Link>}
        sterne={<Sterne lang={lang} />}
      />

      <section className="v3-sec" aria-labelledby="h-seiten">
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <h2 id="h-seiten">{t.seitenTitel}</h2>
          </div>
          <nav className="v3-links v3-links-desc" aria-label={t.seitenTitel}>
            {seiten.map((s) => (
              <Link key={s.key} href={loesungPfad(s.key, lang) ?? LOESUNGEN_BASIS[lang]}>
                <b>{s.label}</b>
                <small>{KURZ[lang][s.key] ?? s.metaDescription}</small>
                <span>{kurzPreis(s.preise[0]?.betrag, lang)} · {t.mehr}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-katalog">
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <h2 id="h-katalog">{t.katalogTitel}</h2>
          </div>
          <p className="v3-katalog-lead">{t.katalogLead}</p>
          <div className="v3-katalog">
            {familien.map((f) => (
              <details key={f.titel}>
                <summary><h3>{f.titel}</h3><span>{t.anzahl(f.angebote.length)}</span></summary>
                <p>{f.warum}</p>
                <ul>
                  {f.angebote.map((a) => {
                    const ziel = a.seite ? loesungPfad(a.seite, lang) : null;
                    return (
                      <li key={a.name}>
                        <b>{ziel ? <Link href={ziel}>{a.name}</Link> : a.name}</b>
                        {a.hinweis && <span className="v3-katalog-tag">{a.hinweis}</span>}
                        <small>{a.was}</small>
                      </li>
                    );
                  })}
                </ul>
              </details>
            ))}
          </div>
          <p className="v3-katalog-ende"><Link href={`/${lang}/kontakt`}>{t.anderes}</Link></p>

          {lang === "de" && (
            <section className="v3-foerder" aria-labelledby="h-foerder">
              <h2 id="h-foerder">{t.foerderTitel}</h2>
              <div>
                <p>{t.foerderText}</p>
                <Link href={loesungPfad("web-apps", "de") ?? "/de/loesungen"} className="v3-btn v3-btn-ghost">{t.foerderLink}</Link>
              </div>
            </section>
          )}

          <p className="v3-ru-hinweis">
            <Link href={RU_PFAD} lang="ru" hrefLang="ru">{t.ru}</Link>
          </p>
        </div>
      </section>

      <ClosingCta lang={lang} ask={t.ask} />
    </div>
  );
}
