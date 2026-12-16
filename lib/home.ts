/**
 * Inhalte der Startseite (Design V3 "Dark Studio + Werkstatt").
 * Nur belegbare Fakten verwenden – Preise/Fristen wie auf /leistungen.
 */
import type { Locale } from './i18n';

export const PHONE_DISPLAY = '0172 8471641';
export const PHONE_TEL = '+491728471641';
export const WHATSAPP = 'https://wa.me/491728471641';
export const EMAIL = 'brandwerkx@gmail.com';

export interface HomeProject {
  slug: string;
  title: string;
  desc: string;
  tag: string;
  live?: boolean;
  image: string;
  /** Stumme Hero-Schleife der Live-Seite für die Kachel (läuft über dem Standbild) */
  video?: string;
  alt: string;
  bar: string;
  href: string;
  external?: boolean;
}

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

  // Reihenfolge = Showreel; die fünf Kacheln (t1–t5) zeigen nur Kundenprojekte aus `featuredSlugs`.
  const projects: HomeProject[] = [
    {
      slug: 'zaira',
      title: 'Zaira Beauty Face',
      desc: de ? 'Kosmetikstudio: neuer Markenauftritt und Website' : 'Beauty studio: new brand identity and website',
      tag: de ? 'Rebranding + Website' : 'Rebrand + website',
      live: true,
      image: '/images/beauty-praxis-mockup.webp',
      video: '/videos/zaira-hero.mp4',
      alt: de ? 'Startseite Zaira Beauty Face' : 'Zaira Beauty Face homepage',
      bar: 'zaira-beauty-face',
      href: `${p}/projekte/zaira-beauty`,
    },
    {
      slug: 'mrg',
      title: 'MRG Trans & Logistik',
      desc: de ? 'Website für B2B-Logistik' : 'B2B logistics website',
      tag: 'B2B',
      image: '/images/mrg-tlogistik-preview.webp',
      video: '/videos/mrg-hero.mp4',
      alt: de ? 'Startseite MRG Trans & Logistik GmbH' : 'MRG Trans & Logistik GmbH homepage',
      bar: 'mrg-logistik.de',
      href: 'https://mrg-logistik.de',
      external: true,
    },
    {
      slug: 'ip-logistik',
      title: 'IP Logistik',
      desc: de ? 'B2B-Website für Inhouse-Logistik im Werkvertrag' : 'B2B website for in-house logistics',
      tag: de ? 'Logistik · OWL' : 'Logistics · OWL',
      live: true,
      image: '/images/ip-logistik-preview.webp',
      video: '/videos/ip-logistik-hero.mp4',
      alt: de ? 'Startseite IP Logistik GmbH' : 'IP Logistik GmbH homepage',
      bar: 'ip-logistikgmbh.de',
      href: 'https://ip-logistikgmbh.de',
      external: true,
    },
    {
      slug: 'mh-logistik',
      title: 'MH Logistik',
      desc: de ? 'Personaldienstleister für Lager & Logistik' : 'Staffing for warehousing & logistics',
      tag: de ? 'Relaunch' : 'Relaunch',
      live: true,
      image: '/images/mh-logistik-preview.webp',
      alt: de ? 'Startseite MH Logistik GmbH' : 'MH Logistik GmbH homepage',
      bar: 'mh-logistikgmbh.de',
      href: 'https://mh-logistikgmbh.de',
      external: true,
    },
    {
      slug: 'dpfkat',
      title: 'SM Team · DPF & Kat',
      desc: de ? 'DPF-Reinigung mit Festpreis und echten Werkstatt-Videos' : 'DPF cleaning with fixed price and real workshop videos',
      tag: de ? 'Werkstatt · Geretsried' : 'Workshop · Geretsried',
      live: true,
      image: '/images/dpfkat-preview.webp',
      video: '/videos/dpfkat-hero.mp4',
      alt: de ? 'Startseite DPF & Kat Service von SM Team' : 'SM Team DPF & catalytic converter service homepage',
      bar: 'dpfkat.de',
      href: 'https://www.dpfkat.de',
      external: true,
    },
    {
      slug: 'sm-umzug',
      title: 'SM Team · Umzug',
      desc: de ? 'Umzug & Transport: echte Fotos, Anruf mit einem Tipp' : 'Moving & transport: real photos, one-tap calling',
      tag: de ? 'Umzug · Geretsried' : 'Moving · Geretsried',
      live: true,
      image: '/images/sm-umzug-preview.webp',
      video: '/videos/sm-umzug-hero.mp4',
      alt: de ? 'Startseite SM Team Umzug & Transport' : 'SM Team moving & transport homepage',
      bar: 'smdienstleistung.de',
      href: 'https://smdienstleistung.de',
      external: true,
    },
    {
      slug: 'serlo',
      title: 'Serlo',
      desc: de ? 'Eigene Social-App: Live, Shop, Community' : 'Own social app: live, shop, community',
      tag: de ? 'Im App Store' : 'On the App Store',
      live: true,
      image: '/images/serlo-preview-2026.webp',
      alt: de ? 'Startseite der Social-App Serlo' : 'Serlo social app homepage',
      bar: 'serlo.ch',
      href: 'https://serlo.ch',
      external: true,
    },
    {
      slug: 'mogashal',
      title: 'Mogashal',
      desc: de ? 'Eigenes Fachnetzwerk für geprüfte Ärztinnen und Ärzte' : 'Own professional network for verified doctors',
      tag: de ? 'Online' : 'Online',
      live: true,
      image: '/images/mogashal-preview.webp',
      alt: de ? 'Website des Ärzte-Netzwerks Mogashal' : "Website of the doctors' network Mogashal",
      bar: 'mogashal.com',
      href: 'https://mogashal.com',
      external: true,
    },
    {
      slug: 'berkat',
      title: 'Berkat',
      desc: de ? 'Eigene App: Live-Auktionen, im geschlossenen Test' : 'Own app: live auctions, in closed beta',
      tag: 'Beta',
      image: '/images/berkat-preview.webp',
      alt: de ? 'Die Live-Auktions-App Berkat auf dem iPhone' : 'The live auction app Berkat on an iPhone',
      bar: 'berkat-live.pages.dev',
      href: 'https://berkat-live.pages.dev',
      external: true,
    },
    {
      slug: 'klempner',
      title: de ? 'Design-Studie Klempner' : 'Design study: plumber',
      desc: de ? 'Sechs Stilrichtungen für Handwerksbetriebe im Vergleich' : 'Six design directions for trade businesses compared',
      tag: de ? '6 Stilrichtungen' : '6 design styles',
      image: '/images/klempner-preview.webp',
      alt: de ? 'Design-Studie für einen Klempnerbetrieb' : 'Design study for a plumbing business',
      bar: 'muster/klempner',
      href: '/muster/klempner',
    },
  ];
  const featuredSlugs = ['zaira', 'mrg', 'ip-logistik', 'dpfkat', 'sm-umzug'];
  const featured = projects.filter((x) => featuredSlugs.includes(x.slug));
  const projectCount = String(projects.length).padStart(2, '0');

  const plans: HomePlan[] = [
    {
      code: de ? 'A: Standard' : 'A: Standard',
      name: de ? 'Unternehmens-Website' : 'Company website',
      desc: de ? 'Individuelles Studio-Design ohne Baukasten (5 bis 10 Seiten), gebaut für Google, Maps und ChatGPT.' : 'Bespoke studio design without builders (5 to 10 pages), built for Google, Maps and ChatGPT.',
      amount: '1.500',
      unit: de ? 'pauschal · Endpreis § 19 UStG' : 'fixed · final price § 19 UStG',
      items: de
        ? ['5 bis 10 Seiten (Start, Leistungen, Regionen, Projekte, Kontakt)', 'Multi-Page-SEO & KI-Architektur (Schema + llms.txt)', '1 Monat Änderungen + 30-Tage-Search-Console-Update', 'Domain & Hosting direkt in deinem Konto']
        : ['5 to 10 pages (home, services, regional, projects, contact)', 'Multi-page SEO & AI structure (Schema + llms.txt)', '30 days adjustments + Search Console update', 'Domain & hosting in your own account'],
      cta: de ? 'Projekt starten' : 'Start a project',
      href: `${p}/kontakt?package=standard`,
      hot: true,
    },
    {
      code: de ? 'B: Mehrsprachig & B2B' : 'B: Multilingual & B2B',
      name: de ? 'Wachstums-Plattform' : 'Growth platform',
      desc: de ? 'Für mehrsprachige Betriebe (DE/RU/EN) oder große B2B-Strukturen mit 20 bis 60+ Seiten.' : 'For multilingual companies (DE/RU/EN) or large B2B sites with 20 to 60+ pages.',
      amount: '2.500',
      unit: de ? 'typischerweise 2.500 bis 5.000 € · Festpreis' : 'typically €2,500 to €5,000 · fixed quote',
      items: de
        ? ['Deutsch, Russisch, Englisch & weitere Sprachen', 'Gezielte Leistungs-, Branchen- und Ortsseiten', 'Eigene Videos, Rechner oder Bewerber-Flows', 'Vollständige Google- & Bing-Einrichtung']
        : ['German, Russian, English & more', 'Dedicated service, niche & regional pages', 'Custom videos, calculators or recruiting flows', 'Complete Google & Bing setup'],
      cta: de ? 'Erstgespräch anfragen' : 'Request intro call',
      href: `${p}/kontakt?package=multi`,
    },
    {
      code: de ? 'C: Optional' : 'C: Optional',
      name: de ? 'Betreuung & Statistik' : 'Care & SEO growth',
      desc: de ? 'Damit deine Seite dauerhaft gepflegt bleibt, wächst und echte Zahlen ausgewertet werden.' : 'Ongoing updates, technical security and continuous search analytics.',
      amount: '69',
      unit: de ? 'pro Monat · jederzeit kündbar' : 'per month · flexible',
      items: de
        ? ['Laufende Text- und Bildanpassungen', 'Search-Console- & Ranking-Kontrolle', 'Ein fester Ansprechpartner (DE & RU)']
        : ['Ongoing copy & image updates', 'Search Console & ranking monitoring', 'Direct point of contact (DE & RU)'],
      cta: de ? 'Anfragen' : 'Enquire',
      href: `${p}/kontakt?package=betreuung`,
    },
  ];

  return {
    hero: {
      metaLeft: de ? 'Webdesign · Geretsried bei München' : 'Web design · Geretsried near Munich',
      metaRight: de ? 'Antwort meist in 24 h' : 'Reply usually within 24 h',
      l1: de ? 'Websites, die' : 'Websites that',
      accent: de ? 'Anfragen' : 'win',
      outline: de ? 'bringen' : 'clients',
      subPrice: de ? 'Festpreis ab 1.500 €' : 'Fixed price from €1,500',
      subPlace: de ? 'aus Geretsried für München, Oberland & bundesweit' : 'from Geretsried for Munich, Oberland & remote',
      lead: de
        ? 'Für Handwerker, Bau-, Logistik- und lokale Betriebe, die online endlich passende Anfragen gewinnen wollen.'
        : 'For tradespeople, construction, logistics and local businesses that want steady online enquiries.',
      leadStrong: de ? 'In 1 bis 2 Wochen online' : 'Online in 1 to 2 weeks',
      leadTail: de ? ', mit einem Ansprechpartner von Anfang bis Ende.' : ', with one point of contact from start to finish.',
      ctaPrimary: de ? 'Kostenloses Erstgespräch' : 'Free initial call',
      stageAlt: de ? 'Laptop und Handy mit Websites, die BrandWerkX für Kunden gebaut hat' : 'Laptop and phone showing websites BrandWerkX built for clients',
      stageLive: de ? 'Live:' : 'Live:',
      trustLabel: de ? 'Websites gebaut für' : 'Websites built for',
      trust: ['SM Team Dienstleistungen', 'MRG Trans & Logistik', 'IP Logistik', 'MH Logistik', 'Flott Umzug & Transport', 'Zaira Beauty'],
    },
    ticket: {
      title: de ? 'Arbeitsauftrag' : 'Work order',
      rows: [
        [de ? 'Leistung' : 'Service', de ? 'Individuelle Unternehmens-Website ohne Baukasten' : 'Bespoke company website without builders'],
        [de ? 'Lieferzeit' : 'Delivery', de ? '1 bis 2 Wochen ab Freigabe' : '1 to 2 weeks from approval'],
        [de ? 'Ort' : 'Area', de ? 'Geretsried · München & bundesweit digital' : 'Geretsried · Munich & remote nationwide'],
        [de ? 'Inklusive' : 'Included', de ? '1 Monat Änderungen + 30-Tage-SEO-Check' : '30 days adjustments + SEO check'],
        [de ? 'Antwort' : 'Reply', de ? 'meist innerhalb 24 h' : 'usually within 24 h'],
      ] as [string, string][],
      contactLabel: de ? 'Kontakt' : 'Contact',
      stampTop: de ? 'Festpreis' : 'Fixed price',
      stampFrom: de ? 'ab' : 'from',
      stampFoot: de ? 'Endpreis · § 19 UStG' : 'Final price · § 19 UStG',
    },
    reel: {
      label: de ? `Showreel · ${projectCount} Projekte` : `Showreel · ${projectCount} projects`,
      fields: de ? 'Logistik · Umzug · Werkstatt · Kosmetik · Apps' : 'Logistics · Moving · Workshop · Beauty · Apps',
    },
    projects: {
      num: de ? '01 / Projekte' : '01 / Projects',
      h1: de ? 'Echte Betriebe.' : 'Real businesses.',
      h2o: de ? 'Echte' : 'Real',
      h2: de ? 'Websites' : 'websites',
      text: de
        ? 'Vom Kosmetikstudio bis zur Spedition: Jede Seite ist auf den Betrieb und seine Kunden zugeschnitten.'
        : 'From beauty studio to haulier: every site is built around the business and its customers.',
      all: de ? 'Alle Projekte' : 'All projects',
      items: featured,
      reel: projects,
    },
    pricing: {
      num: de ? '02 / Leistungen' : '02 / Services',
      h1: de ? 'Ein Festpreis.' : 'One fixed price.',
      hc: de ? 'Keine' : 'No',
      h2: de ? 'Überraschungen' : 'surprises',
      text: de
        ? 'Endpreise nach § 19 UStG (Kleinunternehmerregelung). Domain und Hosting laufen direkt in deinem eigenen Konto, ohne monatliches Baukasten-Abo.'
        : 'Final prices under § 19 UStG (German small business rule, no VAT). Domain and hosting stay in your own account, with zero builder lock-in.',
      boardTitle: de ? 'Preistafel' : 'Price board',
      boardMeta: de ? 'Stand 2026 · Endpreise' : 'Valid 2026 · final prices',
      from: de ? 'ab' : 'from',
      popular: de ? 'Beliebt' : 'Popular',
      plans,
      extrasLabel: de ? 'Extras' : 'Extras',
      extras: (de
        ? [['Betreuung & SEO-Check', 'ab 69 € / Monat'], ['Zusätzliche Seite', 'ab 99 €'], ['Speed-Optimierung', '199 € einmalig'], ['Google-Unternehmensprofil einrichten', '149 € einmalig']]
        : [['Care & SEO check', 'from €69 / month'], ['Additional page', 'from €99'], ['Speed optimisation', '€199 one-off'], ['Google Business Profile setup', '€149 one-off']]) as [string, string][],
      foot: de
        ? ['Festpreis vorab', 'Endpreis (§ 19 UStG)', 'Domain & Hosting im Kundenkonto', '1 Monat Änderungen + 30-Tage-SEO']
        : ['Fixed price upfront', 'Final price (§ 19 UStG)', 'Domain & hosting client-owned', '30 days updates + SEO check'],
      details: de ? 'Alle Leistungen & Details' : 'All services & details',
    },
    ki: {
      num: de ? '03 / KI für Betriebe' : '03 / AI for businesses',
      h1: de ? 'KI, die' : 'AI that',
      hc: de ? 'Arbeit abnimmt' : 'takes work off your plate',
      text: de
        ? 'Neben Websites baue ich Automatisierungen, die im Alltag Zeit sparen. Klein anfangen, schnell nutzen, ohne dass du programmieren musst. Drei Beispiele, die schon laufen:'
        : 'Alongside websites I build automations that save time every day. Start small, use it fast, no coding on your side. Three examples already running:',
      items: [
        {
          tag: de ? 'Im Einsatz' : 'In use',
          title: de ? 'Rechnungs-Erinnerungen' : 'Invoice reminders',
          text: de
            ? 'Liest neue Rechnungen aus dem Postfach und schickt jeden Morgen eine Liste mit allem, was bald fällig ist. Keine Rechnung geht an eine KI.'
            : 'Reads new invoices from the mailbox and sends a list of everything due soon every morning. No invoice is sent to an AI.',
          href: `/${lang}/projekte#vorfrist`,
          cta: de ? 'Projekt ansehen' : 'View project',
        },
        {
          tag: de ? 'Täglich im Einsatz' : 'In daily use',
          title: de ? 'KI-Assistent auf Telegram' : 'AI assistant on Telegram',
          text: de
            ? 'Sprachnachricht, Foto oder Text an den Bot: Er ordnet ein, erkennt Fristen aus Briefen und schickt morgens ein Briefing.'
            : 'Send a voice message, photo or text to the bot: it files it, spots deadlines in letters and sends a morning briefing.',
          href: `/${lang}/projekte#ki-assistent`,
          cta: de ? 'Projekt ansehen' : 'View project',
        },
        {
          tag: de ? 'Jeden Sonntag neu' : 'New every Sunday',
          title: de ? 'Geprüfte KI-Chancen' : 'Vetted AI opportunities',
          text: de
            ? 'Jede Woche geprüfte Ideen, mit denen Betriebe Geld verdienen oder sparen, auf Wunsch mit fertigem Paket zum Umsetzen.'
            : 'Vetted ideas every week for businesses to earn or save money, with a ready-to-build package on request.',
          href: '/de/loesungen',
          cta: de ? 'Alle Lösungen ansehen' : 'View all solutions',
        },
      ],
      cta: de ? 'KI-Erstgespräch anfragen' : 'Request an AI intro call',
      ctaHref: `/${lang}/kontakt?thema=${encodeURIComponent(de ? 'KI-Automatisierung' : 'AI automation')}`,
    },
    process: {
      num: de ? '04 / Ablauf' : '04 / Process',
      h1: de ? 'Vier Schritte' : 'Four steps',
      h2: de ? 'bis' : 'to',
      h2o: de ? 'online' : 'online',
      text: de
        ? 'Du lieferst die Kerninfos zu deinem Betrieb, ich übernehme Struktur, Design, Texte und Technik. Wir sprechen per Telefon, Video oder WhatsApp.'
        : 'You share the core facts about your business; I handle structure, design, copy and code. We coordinate via phone, video or WhatsApp.',
      steps: (de
        ? [
            ['Erstgespräch & Struktur', 'Wir klären Ziel, Leistungen und Suchbegriffe. Daraus entsteht dein Seitenkonzept mit klarem Festpreis.'],
            ['Kerninfos & Entwurf', 'Du schickst Logo, Stichpunkte und vorhandene Fotos per WhatsApp oder Mail. Daraus schreibe ich die Seitentexte.'],
            ['Bau & Vorschau', 'Ich gestalte und programmiere die Website individuell. Nach deiner Freigabe geht sie meist in 1 bis 2 Wochen live.'],
            ['Übergabe & 30-Tage-Check', 'Domain, Hosting und Code liegen in deinem Konto, plus 1 Monat Änderungen und ein Search-Console-Update nach 30 Tagen.'],
          ]
        : [
            ['Intro call & structure', 'We clarify goals, services and search intent, then agree on a clear sitemap and fixed price.'],
            ['Core info & draft', 'You send your logo, key facts and existing photos via WhatsApp or email. I draft the full page copy.'],
            ['Build & preview', 'I design and code your site from scratch. Usually live within 1 to 2 weeks once approved.'],
            ['Handover & 30-day review', 'Domain, hosting and code stay in your account, plus 30 days of adjustments and a Search Console update.'],
          ]) as [string, string][],
    },
    about: {
      num: de ? '05 / Über mich' : '05 / About',
      caption: ['Zaur Hatuev', 'BrandWerkX'],
      big1: de ? 'Kein Agentur-Pingpong.' : 'No agency ping-pong.',
      bigEm: de ? 'Ein Ansprechpartner' : 'One point of contact',
      big2: de ? ', vom ersten Anruf bis zur fertigen Seite' : ', from the first call to the finished site',
      text: de
        ? 'Ich bin Zaur Hatuev, Webdesigner und Entwickler aus Geretsried. Ich baue individuelle Websites für Bau-, Logistik-, Umzugs- und lokale Betriebe, die online verlässlich Anfragen gewinnen wollen.'
        : "I'm Zaur Hatuev, a web designer and developer from Geretsried. I build custom websites for construction, logistics, moving and local businesses focused on winning reliable inquiries.",
      kv: (de
        ? [['Servicegebiet', 'München & Oberland'], ['Zusammenarbeit', 'Vor Ort & digital']]
        : [['Service area', 'Munich & Oberland'], ['Working', 'On-site & remote']]) as [string, string][],
      more: de ? 'Mehr über mich' : 'More about me',
    },
    quotes: {
      num: de ? '06 / Kundenstimmen' : '06 / Testimonials',
      h1: de ? 'Was Kunden' : 'What clients',
      h2o: de ? 'sagen' : 'say',
      items: [
        {
          src: de ? '01 · Kosmetik' : '01 · Beauty',
          before: 'Zaur hat in ',
          mark: '5 Tagen',
          after: ' genau das geliefert, was ich wollte, und noch mehr. Die Website sieht professionell aus und kommt bei meinen Kunden super an.',
          who: 'Zaira K.',
          role: 'Inhaberin Zaira Beauty Face',
        },
        {
          src: de ? '02 · Logistik' : '02 · Logistics',
          before: 'Wir sind mit unserer neuen Website rundum zufrieden. BrandWerkX hat von der ersten Idee bis zum fertigen Ergebnis mitgedacht, war schnell erreichbar und alles zuverlässig umgesetzt. ',
          mark: 'Absolute Empfehlung.',
          after: '',
          who: 'MRG Trans & Logistik GmbH',
          role: '',
        },
      ],
    },
    faq: {
      num: '07 / FAQ',
      h1: de ? 'Kurz' : 'Quick',
      h2o: de ? 'gefragt' : 'answers',
      label: de ? 'Häufige Fragen' : 'Common questions',
      items: (de
        ? [
            ['Was kostet meine Website?', 'Eine individuelle Unternehmens-Website startet bei 1.500 € pauschal. Größere B2B- oder mehrsprachige Websites kalkuliere ich vor dem Start zum Festpreis. Als Kleinunternehmer nach § 19 UStG weise ich keine Umsatzsteuer aus.'],
            ['Wie schnell ist meine Seite online?', 'Je nach Umfang dauert eine individuelle Website in der Regel 1 bis 2 Wochen, gerechnet ab der Entwurfsfreigabe und deinen Kerninfos.'],
            ['Gehören Domain und Hosting mir?', 'Ja, zu 100 %. Domain und Hosting laufen direkt auf deinem eigenen Konto ohne monatliche Baukasten-Abos. Für eine .de-Domain fallen direkt beim Anbieter meist rund 10 bis 15 € pro Jahr an.'],
            ['Was passiert nach der Übergabe?', 'Im Preis enthalten sind 1 Monat Änderungen an Texten und Bildern sowie ein Keyword-Update nach 30 Tagen anhand der Google Search Console. Danach kannst du optional Betreuung ab 69 € pro Monat buchen.'],
          ]
        : [
            ['What does my website cost?', 'A bespoke company website starts at €1,500 fixed. Larger B2B or multilingual sites get a written fixed quote before we start. Under German § 19 UStG no VAT is charged.'],
            ['How fast will my site be online?', 'Depending on scope, a custom website usually goes live in 1 to 2 weeks once your key info and design draft are approved.'],
            ['Do I own my domain and hosting?', 'Yes, 100%. Domain and hosting are set up directly in your own account with no builder subscriptions.'],
            ['What happens after handover?', 'One month of text/image adjustments plus a 30-day Google Search Console keyword review are included. Optional ongoing care starts at €69 per month.'],
          ]) as [string, string][],
    },
    final: {
      num: de ? '08 / Kontakt' : '08 / Contact',
      meta: de ? 'Antwort meist innerhalb 24 h' : 'Reply usually within 24 h',
      ask: de ? 'Lass uns über deine Website reden' : "Let's talk about your website",
      cta: de ? 'Erstgespräch anfragen' : 'Request a call',
      place: de ? 'Geretsried · München & Oberland' : 'Geretsried · Munich & Oberland',
    },
  };
}

export type HomeContent = ReturnType<typeof getHomeContent>;
