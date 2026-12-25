/**
 * Preise und Ablauf für /leistungen sowie die Kontaktdaten der Seite.
 * Nur belegbare Fakten verwenden. Preise: 1.500 € pauschal (5 bis 10 Seiten), größer oder mehrsprachig
 * Festpreis nach dem Gespräch, Betreuung 69 € im Monat. Die Startseiten liegen in buehnen/, nicht hier.
 */
import type { Locale } from './i18n';

export const PHONE_DISPLAY = '0172 8471641';
export const PHONE_TEL = '+491728471641';
export const WHATSAPP = 'https://wa.me/491728471641';
export const EMAIL = 'zaur@brandwerkx.de';

export interface HomePlan {
  code: string;
  name: string;
  desc: string;
  amount: string;
  unit: string;
  items: string[];
  cta: string;
  href: string;
  hot?: boolean;
}

export function getHomeContent(lang: Locale) {
  const de = lang === 'de';
  const p = `/${lang}`;

  const plans: HomePlan[] = [
    {
      code: 'A: Standard',
      name: de ? 'Unternehmens-Website' : 'Company website',
      desc: de ? 'Individuelles Studio-Design ohne Baukasten (5 bis 10 Seiten), gebaut für Google, Maps und ChatGPT.' : 'Custom design without a website builder (5 to 10 pages), built for Google, Maps and ChatGPT.',
      amount: de ? '1.500\u00a0€' : '€1,500',
      unit: de ? 'einmalig, pauschal' : 'one-time fixed price',
      items: de
        ? ['5 bis 10 Seiten in einer Sprache, die Texte zu deinen Leistungen sind drin', 'Impressum und Datenschutzerklärung baue ich ein. Den Wortlaut lieferst du, vom Anwalt oder aus einem Generator für Rechtstexte.', 'Anfrageformular, Google-Profil und Einrichtung der Internetadresse', 'Aufbau für Google und KI-Suche, Anmeldung bei Google und Bing', '1 Monat Änderungen, Texte angepasst nach 30 Tagen', 'Domain und Hosting auf deinen Namen']
        : ['5 to 10 pages in one language, with the text for your services included', 'I build in the legal notice and privacy policy. You supply the wording, from a lawyer or a legal text generator.', 'Contact form, Google Business Profile and setup of your web address', 'Built for Google and AI search, submitted to Google and Bing', '1 month of changes, text adjusted after 30 days', 'Domain and hosting in your own account'],
      cta: de ? 'Projekt starten' : 'Start a project',
      href: `${p}/kontakt?package=standard#h-formular`,
      hot: true,
    },
    {
      code: de ? 'B: Mehrsprachig & B2B' : 'B: Multilingual & B2B',
      name: de ? 'Große oder mehrsprachige Website' : 'Large or multilingual website',
      desc: de ? 'Für mehr als 10 Seiten oder mehrere Sprachen. Du bekommst den Preis schriftlich, bevor es losgeht.' : 'For more than 10 pages or several languages. You get the price in writing before we start.',
      amount: de ? 'Festpreis' : 'Fixed price',
      unit: de ? 'nach dem Gespräch' : 'after our call',
      items: de
        ? ['Deutsch, Russisch, Englisch, weitere Sprachen auf Anfrage', 'Eigene Seiten für Leistungen, Branchen und Orte', 'Eigene Videos, Preisrechner oder Bewerbungsformular', 'Alles aus der Unternehmens-Website']
        : ['German, Russian, English, more languages on request', 'Dedicated pages for services, industries and places', 'Custom videos, price calculators or application forms', 'Everything in the company website'],
      cta: de ? 'Erstgespräch anfragen' : 'Request intro call',
      href: `${p}/kontakt?package=multi#h-formular`,
    },
    {
      code: 'C: Optional',
      name: de ? 'Betreuung' : 'Ongoing care',
      desc: de ? 'Damit deine Seite gepflegt bleibt und du siehst, was sie bringt.' : 'Keeps your site up to date and shows you what it brings in.',
      amount: de ? '69\u00a0€' : '€69',
      unit: de ? 'im Monat\u00a0· jederzeit kündbar' : 'per month\u00a0· cancel anytime',
      items: de
        ? ['Kleine Änderungen an Texten und Bildern', 'Updates und Sicherungskopien', 'Jeden Monat ein Blick in die Google-Zahlen', 'Ein fester Ansprechpartner (Deutsch, Russisch, Englisch)']
        : ['Small changes to text and pictures', 'Updates and backups', 'A monthly check of your Google numbers', 'One point of contact (German, Russian, English)'],
      cta: de ? 'Anfragen' : 'Send an inquiry',
      href: `${p}/kontakt?package=betreuung#h-formular`,
    },
  ];

  return {
    pricing: {
      h1: de ? 'Das kostet' : 'What your',
      hc: de ? 'deine' : 'website',
      h2: de ? 'Website' : 'costs',
      text: de
        ? 'Die Internetadresse (Domain) richte ich mit ein, du bezahlst sie direkt beim Anbieter, meist 10 bis 15\u00a0€ im Jahr. Der Speicherplatz im Internet (Hosting) kostet bei Websites dieser Größe normalerweise nichts, sonst sage ich es dir vorher. Domain und Hosting laufen auf deinen Namen, die Zugänge hast du. Ein Baukasten-Abo brauchst du nicht.'
        : 'I set up your web address, and you pay the provider directly, usually €10 to €15 a year. Hosting normally costs nothing for websites of this size. If yours is different, I will tell you first. Domain and hosting stay in your own account, with no website builder subscription.',
      boardTitle: de ? 'Preistafel' : 'Price board',
      boardMeta: de ? 'Festpreis vor dem Start' : 'Fixed price before we start',
      badge: de ? '5 bis 10 Seiten' : '5 to 10 pages',
      plans,
      foot: de
        ? ['Festpreis vorab', 'Umsatzsteuer kommt nicht dazu (Kleinunternehmer, §\u00a019\u00a0UStG)', 'Domain und Hosting auf deinen Namen', '1 Monat Änderungen inklusive']
        : ['Fixed price upfront', 'No VAT added (German small business rule, §\u00a019\u00a0UStG)', 'Domain & hosting in your account', '1 month of changes included'],
    },
    process: {
      h1: de ? 'Vier Schritte' : 'Four steps',
      h2: de ? 'bis' : 'to',
      h2o: de ? 'online' : 'going live',
      text: de
        ? 'Du lieferst die Kerninfos zu deinem Betrieb, ich übernehme Struktur, Design, Texte und Technik. Wir sprechen per Telefon, Video oder WhatsApp.'
        : 'You share the core facts about your business; I handle structure, design, text and code. We talk by phone, video or WhatsApp.',
      steps: (de
        ? [
            ['Erstgespräch & Struktur', 'Wir klären Ziel, Leistungen und Suchbegriffe. Daraus entsteht dein Seitenkonzept mit klarem Festpreis.'],
            ['Kerninfos & drei Richtungen', 'Du schickst Logo, Stichpunkte und vorhandene Fotos. Du siehst drei Richtungen als Bilder, für Handy und Rechner, und suchst dir eine aus.'],
            ['Bau & Vorschau', 'Sobald du eine Richtung ausgesucht hast, gestalte und programmiere ich die Website, meist in 1 bis 2 Wochen. Du siehst sie als Vorschau und sagst, was anders werden soll. Online geht sie erst mit deinem Ja. Große Websites brauchen länger, den Termin schreibe ich ins Angebot.'],
            ['Übergabe & 30-Tage-Check', 'Domain, Hosting und Code laufen auf deinen Namen, die Zugänge hast du. Dazu kommt ein Monat Änderungen. Nach 30 Tagen sehe ich nach, was die Leute bei Google suchen, und passe deine Texte an.'],
          ]
        : [
            ['Intro call & structure', 'We clarify goals, services and search terms, then agree on a page plan and a fixed price.'],
            ['Key info & three directions', 'You send your logo, key facts and any photos you have. You see three directions as pictures, for phone and computer, and pick one.'],
            ['Build & preview', 'I take care of the text and build your site, usually within 1 to 2 weeks after you pick a direction. For large websites, I give you a date in the quote. You see a preview and tell me what to change. It goes live only once you say yes.'],
            ['Handover & 30-day review', 'Domain, hosting and code sit in your account. One month of changes is included. After 30 days I check what people search for on Google and adjust your text.'],
          ]) as [string, string][],
    },
    faq: { label: de ? 'Häufige Fragen' : 'Common questions' },
  };
}

export type HomeContent = ReturnType<typeof getHomeContent>;
