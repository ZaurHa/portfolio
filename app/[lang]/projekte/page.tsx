import Link from "../../../components/Link";
import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "../../../lib/seo";
import PageHero from "../../../components/v3/PageHero";
import ClosingCta from "../../../components/v3/ClosingCta";
import TileVideo from "../../../components/v3/TileVideo";
import TileVideoToggle from "../../../components/v3/TileVideoToggle";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const languages = {
    de: "/de/projekte",
    en: "/en/projekte",
    ru: "/ru/proekty",
    "x-default": "/de/projekte",
  };
  return lang === "en"
    ? pageMetadata({ lang, path: "/projekte", title: "Web Design Projects & References", description: "BrandWerkX client websites for construction (TanKarDar), logistics (MRG, IP, MH, Olymp), moving (Flott, SM Team), DPF cleaning and beauty studios.", languages })
    : pageMetadata({ lang, path: "/projekte", title: "Webdesign-Referenzen & Projekte", description: "Referenzen von BrandWerkX: Websites für Bau (TanKarDar), Logistik (MRG, IP, MH, Olymp), Umzug (Flott, SM Team), DPF-Reinigung und Kosmetikstudios.", languages });
}

type Project = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  place: string;
  desc: string;
  done: string[];
  stack: string[];
  image: string;
  /** Stumme Schleife der Live-Seite (Hero oder Varianten), läuft über dem Bild */
  video?: string;
  alt: string;
  bar: string;
  /** Ohne href (z. B. Projekt noch nicht live): Bild ohne Link, kein Button */
  href?: string;
  cta?: string;
  external?: boolean;
  live?: boolean;
  /** Belegte Kennzahlen (Quelle in resultsSource) */
  results?: { value: string; label: string; delta?: string }[];
  resultsSource?: string;
};

function getProjects(de: boolean, lang: string): Project[] {
  return [
    {
      slug: "zaira",
      title: "Zaira Beauty Face",
      kind: de ? "Kosmetikstudio · Rebranding + Website" : "Beauty studio · Rebrand + website",
      year: "2024",
      place: "Geretsried",
      desc: de
        ? "Komplettes Rebranding und neue Website für ein Kosmetikstudio in Geretsried. Strategie, Design und Entwicklung aus einer Hand, mit klarer Übersicht über Behandlungen wie Aquafacial, Microneedling und Lashlifting."
        : "Complete rebrand and new website for a beauty studio in Geretsried. Strategy, design and development, all done by me, with a clear overview of treatments such as Aquafacial, microneedling and lash lifting.",
      done: de ? ["Logo, Farben, Typografie", "Website mit Leistungen & Preisen", "Lokale SEO-Grundlagen"] : ["Logo, colors, typography", "Website with services & prices", "Local SEO basics"],
      stack: ["Next.js", "TailwindCSS", "Figma"],
      image: "/images/beauty-praxis-mockup-2026-12.webp",
      video: "/videos/zaira-hero.mp4",
      alt: de ? "Website Zaira Beauty Face" : "Zaira Beauty Face website",
      bar: "zairabeauty.de",
      href: `/${lang}/projekte/zaira-beauty`,
      cta: de ? "Fallstudie lesen" : "Read case study",
      live: true,
    },
    {
      slug: "mrg",
      title: "MRG Trans & Logistik",
      kind: de ? "Logistik · B2B-Website" : "Logistics · B2B website",
      year: "2026",
      place: "B2B",
      desc: de
        ? "Professionelle B2B-Website für einen Logistikdienstleister: Lager, Kommissionierung und Werkvertrag klar strukturiert, dunkles Design mit 3D-Illustration."
        : "Professional B2B website for a logistics provider: warehousing, picking and contract logistics clearly structured, dark design with 3D illustration.",
      done: de ? ["B2B-Branding", "3D-Illustration", "Leistungsstruktur & Kontakt"] : ["B2B branding", "3D illustration", "Service structure & contact"],
      stack: ["Cloudflare Workers", "TypeScript", "TailwindCSS"],
      image: "/images/mrg-tlogistik-preview-2026-12.webp",
      video: "/videos/mrg-hero.mp4",
      alt: de ? "Website MRG Trans & Logistik GmbH" : "MRG Trans & Logistik GmbH website",
      bar: "mrg-logistik.de",
      href: "https://mrg-logistik.de",
      cta: de ? "Website ansehen" : "View website",
      external: true,
      live: true,
    },
    {
      slug: "ip-logistik",
      title: "IP Logistik",
      kind: de ? "Logistik · B2B-Website" : "Logistics · B2B website",
      year: "2026",
      place: "Gütersloh",
      desc: de
        ? "B2B-Website für einen Dienstleister für Inhouse-Logistik, der ausschließlich im Werkvertrag arbeitet: acht Leistungsseiten, eine Karte mit dem Einsatzgebiet und der TÜV-Nachweis (Sozialaudit) direkt auf der Startseite."
        : "B2B website for an in-house logistics provider that works exclusively under service contracts: eight service pages, a map of the area covered and the TÜV social audit right on the homepage.",
      done: de ? ["Acht Leistungsseiten + Werkvertrag erklärt", "Karte mit dem Einsatzgebiet", "TÜV-Nachweis auf der Startseite"] : ["Eight service pages + service contract explained", "Map of the area covered", "TÜV social audit on the homepage"],
      stack: ["Astro", "TailwindCSS", "SEO"],
      image: "/images/ip-logistik-preview-2026-12.webp",
      video: "/videos/ip-logistik-hero.mp4",
      alt: de ? "Website IP Logistik GmbH" : "IP Logistik GmbH website",
      bar: "ip-logistikgmbh.de",
      href: "https://ip-logistikgmbh.de",
      cta: de ? "Website ansehen" : "View website",
      external: true,
      live: true,
    },
    {
      slug: "mh-logistik",
      title: "MH Logistik",
      kind: de ? "Personaldienstleister · Relaunch" : "Staffing agency · Relaunch",
      year: "2026",
      place: "Herford",
      desc: de
        ? "Relaunch für einen Personaldienstleister in der Arbeitnehmerüberlassung für Lager und Logistik: eigene Seiten für Staplerfahrer und Saisonpersonal, ein Rechner für Pick-Kosten, Nachweise wie die Erlaubnis nach §\u00a01\u00a0AÜG und eine Jobseite für Bewerber."
        : "Relaunch for a staffing agency supplying temporary staff for warehousing and logistics: dedicated pages for forklift drivers and seasonal staff, a picking cost calculator, proof such as the §\u00a01\u00a0AÜG license, and a jobs page for applicants.",
      done: de ? ["Seiten für Staplerfahrer & Saisonpersonal", "Rechner für Pick-Kosten zum Ausprobieren", "Nachweise: AÜ-Erlaubnis, GVP-Mitglied"] : ["Pages for forklift drivers & seasonal staff", "Picking cost calculator to try out", "Proof: AÜ license, GVP member"],
      stack: ["Astro", "TailwindCSS", "Cloudflare"],
      image: "/images/mh-logistik-preview-2026-12.webp",
      video: "/videos/mh-logistik-hero.mp4",
      alt: de ? "Website MH Logistik GmbH" : "MH Logistik GmbH website",
      bar: "mh-logistikgmbh.de",
      href: "https://mh-logistikgmbh.de",
      cta: de ? "Website ansehen" : "View website",
      external: true,
      live: true,
    },
    {
      slug: "olymp",
      title: "Olymp Dienstleistung",
      kind: de ? "Logistik · B2B-Website" : "Logistics · B2B website",
      year: "2026",
      place: "Hamburg",
      desc: de
        ? "Neue Website für einen Logistikdienstleister aus Hamburg, der Arbeit im Lager ausschließlich im Werkvertrag übernimmt: 45 Seiten mit einer eigenen Seite je Leistung, Branche und Ratgeberthema. Film und Fotos sind mit einer Bild-KI erstellt und zeigen Beispielszenen."
        : "New website for a Hamburg logistics provider that takes on warehouse work exclusively under service contracts: 45 pages, with a dedicated page for every service, industry and guide topic. The film and photos were made with an image AI and show sample scenes.",
      done: de ? ["Eine Seite je Leistung, Branche und Thema", "Film im Kopfbereich, eigene Zeichen", "Jobseiten mit Bewerbungsformular"] : ["A page for every service, industry and topic", "Film in the header, custom icons", "Job pages with application form"],
      stack: ["Astro", "SEO"],
      image: "/images/olymp-live.webp",
      video: "/videos/olymp-live.mp4",
      alt: de ? "Website von Olymp Dienstleistung aus Hamburg" : "Website of Olymp Dienstleistung from Hamburg",
      bar: "olymp-dienstleistung.de",
      href: "https://olymp-dienstleistung.de",
      cta: de ? "Website ansehen" : "View website",
      external: true,
      live: true,
    },
    {
      slug: "dpfkat",
      title: "SM Team · DPF & Kat Service",
      kind: de ? "DPF- und Katalysator-Reinigung · Website" : "DPF and catalytic converter cleaning · Website",
      year: "2026",
      place: "Geretsried",
      desc: de
        ? "Website für die DPF- und Katalysator-Reinigung von SM Team in Geretsried: Festpreis auf den ersten Blick, echte Aufnahmen aus der eigenen Anlage und ein klarer Ablauf von der Prüfung bis zum Messprotokoll."
        : "Website for SM Team’s DPF and catalytic converter cleaning in Geretsried: a fixed price at a glance, real footage from their own cleaning unit and a clear process from inspection to measurement report.",
      done: de ? ["Festpreis auf den ersten Blick", "Echte Werkstatt-Videos statt Stockfotos", "Ablauf von der Prüfung bis zum Messprotokoll"] : ["Fixed price at a glance", "Real workshop videos instead of stock photos", "Process from inspection to measurement report"],
      stack: ["Astro", "TailwindCSS", "Cloudflare"],
      image: "/images/dpfkat-preview-2026-12.webp",
      video: "/videos/dpfkat-hero.mp4",
      alt: de ? "Website DPF & Kat Service von SM Team" : "SM Team DPF & catalytic converter service website",
      bar: "dpfkat.de",
      href: "https://www.dpfkat.de",
      cta: de ? "Website ansehen" : "View website",
      external: true,
      live: true,
    },
    {
      slug: "sm-umzug",
      title: "SM Team · Umzug & Transport",
      kind: de ? "Umzug · Website" : "Moving · Website",
      year: "2026",
      place: "Geretsried",
      desc: de
        ? "Website für den Umzugs- und Transportbetrieb von SM Team aus Geretsried: echte Fotos von echten Einsätzen, Google-Bewertungen direkt sichtbar und der Anruf mit einem Fingertipp."
        : "Website for SM Team’s moving and transport business in Geretsried: real photos from real jobs, Google reviews in plain sight and a call just one tap away.",
      done: de ? ["Echte Einsatzfotos statt Stockbilder", "Google-Bewertungen sichtbar", "Anrufen mit einem Fingertipp"] : ["Real job photos instead of stock images", "Google reviews visible", "Call with a single tap"],
      stack: ["Astro", "TailwindCSS", "Cloudflare"],
      image: "/images/sm-umzug-preview-2026-12.webp",
      video: "/videos/sm-umzug-hero.mp4",
      alt: de ? "Website SM Team Umzug & Transport" : "SM Team moving & transport website",
      bar: "smdienstleistung.de",
      href: "https://www.smdienstleistung.de",
      cta: de ? "Website ansehen" : "View website",
      external: true,
      live: true,
    },
    {
      slug: "flott-umzug",
      title: "Flott Umzug & Transport",
      kind: de ? "Umzug · 4 Sprachen (DE/EN/RU/TR)" : "Moving · 4 languages (DE/EN/RU/TR)",
      year: "2026",
      place: "Bielefeld",
      desc: de
        ? "Neue Website für ein Umzugs- und Entrümpelungsunternehmen in Bielefeld: neues Logo, Anfrage in vier Schritten und eine eigene Seite für jede Leistung, vom Fernumzug bis zur Halteverbotszone."
        : "New website for a moving and junk removal company in Bielefeld: a new logo, a four-step inquiry form and a dedicated page for every service, from long-distance moves to no-parking zones.",
      done: de ? ["Neues Logo", "Anfrageformular in vier Schritten", "Eigene Seite pro Leistung"] : ["New logo", "Four-step inquiry form", "A page for every service"],
      stack: ["Astro", "TailwindCSS", "Cloudflare"],
      image: "/images/flott-umzug-preview-2026-12.webp",
      video: "/videos/flott-umzug-hero.mp4",
      alt: de ? "Website Flott Umzug & Transport" : "Flott Umzug & Transport website",
      bar: "umzug-flott.de",
      href: "https://umzug-flott.de",
      cta: de ? "Website ansehen" : "View website",
      external: true,
      live: true,
    },
    {
      slug: "tankardar",
      title: "TanKarDar UG",
      kind: de ? "Innenausbau · 4 Sprachen · Live" : "Interior finishing · 4 languages · Live",
      year: "2026",
      place: "Bornheim",
      desc: de
        ? "Viersprachige Website (über 50 Seiten auf Deutsch, Russisch, Ukrainisch und Ungarisch) für einen Betrieb für Trockenbau, Türen und Innenausbau im Raum Bonn und Köln: eigene Leistungs- und Ortsseiten, Spachtelstufen-Tabelle Q2 bis Q4, Bereich für Hausverwaltungen, direkter WhatsApp-Kontakt und eingerichtetes Google-Profil."
        : "Four-language website (over 50 pages in German, Russian, Ukrainian and Hungarian) for a drywall, doors and interior finishing company around Bonn and Cologne: dedicated service and city pages, a table of drywall finish levels Q2 to Q4, a section for property managers, direct contact on WhatsApp and a Google Business Profile.",
      done: de ? ["Über 50 Seiten in 4 Sprachen (DE/RU/UK/HU)", "Spachtelstufen Q2 bis Q4 & Ortsseiten", "Google-Profil & Search Console live"] : ["Over 50 pages in 4 languages (DE/RU/UK/HU)", "Finish levels Q2 to Q4 & city pages", "Google Profile & Search Console live"],
      stack: ["Astro", "Cloudflare", "SEO"],
      image: "/images/tankardar-preview-2026-12.webp",
      video: "/videos/tankardar-hero.mp4",
      alt: de ? "Website von TanKarDar UG aus Bornheim" : "Website of TanKarDar UG from Bornheim",
      bar: "tkd-renovieren.de",
      href: "https://tkd-renovieren.de",
      cta: de ? "Website ansehen" : "View website",
      external: true,
      live: true,
    },
    {
      slug: "vorfrist",
      title: "Vorfrist",
      kind: de ? "Automatisierung · Rechnungs-Erinnerungen" : "Automation · Invoice reminders",
      year: "2026",
      place: de ? "Im Einsatz" : "In use",
      desc: de
        ? "Für einen Betrieb mit vielen Eingangsrechnungen. Vorfrist holt jeden Tag die neuen Rechnungen aus dem Postfach, erkennt die Zahlungsfristen und schickt der Buchhaltung jeden Morgen eine kurze Liste mit allem, was bald fällig ist. So bleibt jede Frist im Blick. Läuft auf einem eigenen Server in Deutschland, wird rund um die Uhr überwacht, und keine Rechnung geht an eine KI."
        : "For a business with lots of incoming invoices. Vorfrist collects the new invoices from the mailbox every day, detects the payment deadlines and sends accounting a short list every morning with everything that is due soon. Every deadline stays in sight. Runs on its own server in Germany, is monitored around the clock, and no invoice is sent to an AI.",
      done: de ? ["Neue Rechnungen täglich aus dem Postfach", "Morgenmail mit allem, was bald fällig ist", "Eigener Server in Deutschland, überwacht"] : ["New invoices from the mailbox every day", "Morning email with everything due soon", "Its own server in Germany, monitored"],
      stack: ["Node.js", "Hetzner", "Healthchecks", "Grafana"],
      image: "/images/vorfrist-preview-2026-12.webp",
      alt: de ? "Beispiel einer Vorfrist-Morgenmail mit bald fälligen Rechnungen (Beispieldaten)" : "Example of a Vorfrist morning email with invoices due soon (sample data)",
      bar: de ? "Vorfrist · Morgenmail" : "Vorfrist · morning email",
      live: true,
    },
    {
      slug: "serlo",
      title: "Serlo",
      kind: de ? "Eigene Social-App · iOS + Web" : "My own social app · iOS + web",
      year: "2026",
      place: "App Store",
      desc: de
        ? "Eigene Social-Media-Plattform mit Video-Feed, Live-Streaming, Geschenken und integriertem Shop, als iOS-App im App Store und als Web-App. Design, Entwicklung und Betrieb komplett aus einer Hand."
        : "My own social platform with a video feed, live streaming, gifts and an integrated shop, as an iOS app on the App Store and as a web app. I design, build and run it myself.",
      done: de ? ["Live im App Store", "Live-Streaming, Geschenke & Shop", "Web-App auf serlo.ch"] : ["Live on the App Store", "Live streaming, gifts & shop", "Web app on serlo.ch"],
      stack: ["React Native", "Next.js", "Supabase", "LiveKit"],
      image: "/images/serlo-preview-2026.webp",
      alt: de ? "Social-App Serlo" : "Serlo social app",
      bar: "serlo.ch",
      href: "https://serlo.ch",
      cta: de ? "serlo.ch ansehen" : "View serlo.ch",
      external: true,
      live: true,
    },
    {
      slug: "mogashal",
      title: "Mogashal",
      kind: de ? "Eigene Plattform · Medizin" : "My own platform · Medicine",
      year: "2026",
      place: de ? "Online" : "Online",
      desc: de
        ? "Eigenes Fachnetzwerk nur für geprüfte Ärztinnen und Ärzte: Fachgruppen und anonyme Fallbesprechungen, eine Wissensbibliothek mit Fachprüfern, Hilfe bei Medikamentenengpässen und Videoanrufe unter Kollegen. Auf Deutsch, Russisch und Englisch, kostenlos und ohne Werbung."
        : "My own professional network for verified doctors only: specialty groups and anonymous case discussions, a knowledge library reviewed by specialists, help with drug shortages and video calls between colleagues. In German, Russian and English, free and without ads.",
      done: de ? ["Nur geprüfte Ärztinnen und Ärzte", "Deutsch, Russisch und Englisch", "Web-App, Daten in Frankfurt"] : ["Verified doctors only", "German, Russian and English", "Web app, data hosted in Frankfurt"],
      stack: ["React Native", "Expo", "Supabase", "Cloudflare"],
      image: "/images/mogashal-preview.webp",
      alt: de ? "Website des Ärzte-Netzwerks Mogashal" : "Website of the doctors’ network Mogashal",
      bar: "mogashal.com",
      href: "https://mogashal.com",
      cta: de ? "mogashal.com ansehen" : "View mogashal.com",
      external: true,
      live: true,
    },
    {
      slug: "berkat",
      title: "Berkat",
      kind: de ? "Eigene App · Live-Auktionen" : "My own app · Live auctions",
      year: "2026",
      place: "Beta",
      desc: de
        ? "Eigene App für Live-Auktionen: Verkäufer gehen live, das Publikum bietet in Echtzeit. Der Preis entsteht vor Publikum. Mit Bezahlung über Stripe und eigenen Räumen nur für Frauen. Aktuell im geschlossenen Test."
        : "My own app for live auctions: sellers go live and the audience bids in real time. The price is set in front of an audience. With payment via Stripe and rooms just for women. Currently in closed beta.",
      done: de ? ["Live-Video mit Bieten in Echtzeit", "Bezahlung über Stripe Connect", "Im geschlossenen Test (TestFlight)"] : ["Live video with real-time bidding", "Payment via Stripe Connect", "In closed beta (TestFlight)"],
      stack: ["React Native", "Expo", "Supabase", "Stripe"],
      image: "/images/berkat-preview.webp",
      alt: de ? "Die Live-Auktions-App Berkat auf dem iPhone" : "The live auction app Berkat on an iPhone",
      bar: "berkat-live.pages.dev",
      href: "https://berkat-live.pages.dev",
      cta: de ? "Website ansehen" : "View website",
      external: true,
    },
    {
      slug: "ki-chancen",
      title: de ? "KI-Chancen für kleine Betriebe" : "AI opportunities for small businesses",
      kind: de ? "Eigenes KI-System · Recherche mit Freigabe" : "My own AI system · Research with approval",
      year: "2026",
      place: "Live",
      desc: de
        ? "Mein eigenes KI-System liest jeden Tag KI-Neuheiten aus Blogs, Reddit und YouTube, prüft neue Modelle und sucht, womit kleine Betriebe Geld verdienen oder sparen können. Zwei KI-Prüfer suchen nach Hype und Risiken. Erst nach meiner Freigabe erscheint eine Chance im Telegram-Kanal, auf Deutsch und Russisch."
        : "My own AI system reads AI news from blogs, Reddit and YouTube every day, checks new models and looks for ways small businesses can earn or save money. Two AI reviewers look for hype and risks. An idea only appears in the Telegram channel, in German and Russian, once I have approved it.",
      done: de ? ["Tägliche Recherche, zwei KI-Prüfer", "Freigabe per Knopf in Telegram", "Auf Deutsch und Russisch"] : ["Daily research, two AI reviewers", "Approval with one tap in Telegram", "In German and Russian"],
      stack: ["Python", "Claude", "Telegram-Bot", "Next.js"],
      image: "/images/ki-chancen-terminbot-2026-12.webp",
      alt: de ? "Eine Idee aus den KI-Chancen: WhatsApp-Terminbot für Studios und Werkstätten" : "An idea from the AI opportunities, in German: a WhatsApp booking bot for studios and workshops",
      bar: de ? "brandwerkx.de/de/loesungen" : "brandwerkx.de/en/solutions",
      href: de ? "/de/loesungen" : "/en/solutions",
      cta: de ? "KI-Lösungen ansehen" : "View AI solutions",
      live: true,
    },
    {
      slug: "ki-assistent",
      title: de ? "Mein KI-Assistent" : "My AI assistant",
      kind: de ? "Eigenes KI-System · Telegram-Bot" : "My own AI system · Telegram bot",
      year: "2026",
      place: de ? "Täglich im Einsatz" : "In daily use",
      desc: de
        ? "Mein eigener Assistent für alles, was reinkommt. Sprachnachrichten, Fotos und Notizen schicke ich an einen Telegram-Bot, er schreibt sie ab und legt sie geordnet ab. Fotografiere ich einen Brief, erkennt er die Frist und trägt sie in meine offenen Punkte ein. Jeden Morgen um 7:30 kommt ein kurzes Briefing aufs Handy. Läuft auf meinem Mac, die Suche komplett lokal."
        : "My own assistant for everything that comes in. I send voice messages, photos and notes to a Telegram bot, which transcribes and files them. When I photograph a letter, it detects the deadline and adds it to my open tasks. Every morning at 7:30 a short briefing arrives on my phone. Runs on my Mac, with search fully local.",
      done: de ? ["Telegram-Bot für Sprache, Fotos und Text", "Fristen aus Briefen automatisch erkannt", "Morgen-Briefing jeden Tag um 7:30"] : ["Telegram bot for voice, photos and text", "Deadlines detected from letters", "Morning briefing every day at 7:30"],
      stack: ["Claude", "Whisper", "Ollama", "Telegram"],
      image: "/images/ki-assistent-preview-2026-12.webp",
      alt: de ? "Beispiel: Chat mit dem KI-Assistenten und Morgen-Briefing (Beispieldaten)" : "Example: chat with the AI assistant and morning briefing (sample data)",
      bar: de ? "Telegram · KI-Assistent" : "Telegram · AI assistant",
      live: true,
    },
    {
      slug: "klempner",
      title: de ? "Design-Studie Klempner" : "Design study: plumber",
      kind: de ? "Handwerk · 6 Stilrichtungen" : "Trades · 6 design styles",
      year: "2025",
      place: de ? "Stilprobe" : "Style study",
      desc: de
        ? "Sechs Entwürfe für denselben Klempnerbetrieb nebeneinander. So siehst du vorher, welcher Stil dir gefällt. Firma, Bewertungen und Preise in den Mustern sind erfunden."
        : "Six designs for the same plumbing business side by side, so you can see which style you like before I build. The company, reviews and prices in these samples are made up.",
      done: de ? ["6 Stilrichtungen im Vergleich", "Zuerst fürs Handy entworfen", "Als eigene Website für 1.500\u00a0€"] : ["6 design styles compared", "Built mobile-first", "Custom website for €1,500"],
      stack: ["HTML", "CSS", "SEO"],
      image: "/images/klempner-entwurf-2026-12.webp",
      alt: de ? "Design-Studie für einen Klempnerbetrieb" : "Design study for a plumbing business",
      bar: "muster/klempner",
      href: "/muster/klempner",
      cta: de ? "Stilrichtungen ansehen" : "View styles",
    },
  ];
}

export default async function Projekte({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const de = lang !== "en";
  const projects = getProjects(de, lang);
  const clientSlugs = new Set(["zaira", "mrg", "ip-logistik", "mh-logistik", "dpfkat", "sm-umzug", "flott-umzug", "tankardar", "olymp"]);
  const clientProjects = projects.filter((p) => clientSlugs.has(p.slug));
  const labProjects = projects.filter((p) => !clientSlugs.has(p.slug));
  const liveClientCount = clientProjects.filter((p) => p.live).length;

  const renderProjectCard = (p: Project, i: number, priority = false) => {
    const frame = (
      <div className="v3-frame v3-frame-static" data-tilt>
        <div className="img">
          <Image src={p.image} alt={p.alt} fill sizes="(max-width: 960px) 100vw, 56vw" priority={priority} />
          {p.video && <TileVideo src={p.video} />}
        </div>
      </div>
    );
    return (
      <article key={p.slug} className={`v3-case${i % 2 === 1 ? " is-flip" : ""}`} id={p.slug}>
        {p.href ? (
          <Link
            href={p.href}
            className="v3-case-media"
            {...(p.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={`${p.title}, ${p.cta}`}
          >
            {frame}
          </Link>
        ) : (
          <div className="v3-case-media">{frame}</div>
        )}
        <div className="v3-case-body">
          <span className={`v3-chip${p.live ? " live" : ""}`}>{p.kind}</span>
          <h3 className="v3-case-title">{p.title}</h3>
          <p className="v3-case-desc">{p.desc}</p>
          {p.results && (
            <div className="v3-results">
              <div className="v3-results-row">
                {p.results.map((r) => (
                  <div key={r.label}>
                    <span className="v">{r.value}</span>
                    <span className="l">{r.label}</span>
                    {r.delta && <span className="d">{r.delta}</span>}
                  </div>
                ))}
              </div>
              {p.resultsSource && <p className="v3-results-src">{p.resultsSource}</p>}
            </div>
          )}
          <ul className="v3-plus">{p.done.map((d) => <li key={d}>{d}</li>)}</ul>
          {p.href && (
            <Link
              href={p.href}
              className="v3-link"
              {...(p.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {p.cta}
            </Link>
          )}
        </div>
      </article>
    );
  };

  const url = `${SITE_URL}/${de ? "de" : "en"}/projekte`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: de ? "Webdesign-Referenzen & Projekte | BrandWerkX" : "Web Design Projects & References | BrandWerkX",
        inLanguage: de ? "de" : "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: clientProjects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.title,
            url: p.external ? p.href : `${SITE_URL}${p.href}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "BrandWerkX", item: `${SITE_URL}/${de ? "de" : "en"}` },
          { "@type": "ListItem", position: 2, name: de ? "Projekte" : "Projects", item: url },
        ],
      },
    ],
  };

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        meta={de ? "Projekte · Referenzen" : "Projects · References"}
        metaRight={<b>{de ? `${liveClientCount} Kundenwebsites online` : `${liveClientCount} client websites live`}</b>}
        title={de
          ? <><span className="l">Echte Kunden.</span>{" "}<span className="l"><span className="c">Klare</span>{" "}<span className="o">Referenzen</span></span></>
          : <><span className="l">Real clients.</span>{" "}<span className="l"><span className="c">Proven</span>{" "}<span className="o">references</span></span></>}
        lead={de
          ? "Zuerst die Websites für Kunden aus Bau, Logistik, Umzug, DPF-Reinigung und Kosmetik. Weiter unten kommen meine eigenen Programme."
          : "First the websites for clients (construction, logistics, moving, DPF cleaning and beauty), then my own software and AI tools."}
        actions={<Link href={`/${lang}/kontakt`} className="v3-btn v3-btn-accent">{de ? "Eigenes Projekt starten" : "Start your project"}</Link>}
        facts={[
          { label: de ? "Kundenprojekte" : "Client projects", value: de ? `${liveClientCount} Websites live` : `${liveClientCount} websites live` },
          { label: de ? "Branchen" : "Industries", value: de ? "Bau\u00a0· Logistik\u00a0· Umzug\u00a0· DPF-Reinigung\u00a0· Kosmetik" : "Construction\u00a0· Logistics\u00a0· Moving\u00a0· DPF cleaning\u00a0· Beauty" },
          { label: de ? "Dabei seit" : "Since", value: "2024" },
          { label: de ? "Ansprechpartner" : "Contact", value: de ? "Direkt Zaur Hatuev" : "Zaur Hatuev directly" },
        ]}
      />

      <section className="v3-sec v3-sec-tight" id="projektliste" aria-labelledby="h-kundenprojekte" data-tile-videos>
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <h2 id="h-kundenprojekte">{de ? "Neun Websites, die du selbst ansehen kannst" : "Nine websites you can open yourself"}</h2>
            <p>
              {de
                ? <>Alle neun habe ich für Kunden gebaut, alle sind online. Vier davon gehören Logistikfirmen, mehr dazu unter <Link href="/de/webdesign/logistik-und-transport">Website für deine Logistikfirma</Link>. Acht der neun nennen BrandWerkX unten auf der Seite.</>
                : "All of them are online. Eight of the nine credit BrandWerkX at the bottom of the page."}
            </p>
          </div>
          <div className="v3-list-tools">
            <TileVideoToggle target="projektliste" pauseLabel={de ? "Videos pausieren" : "Pause videos"} playLabel={de ? "Videos abspielen" : "Play videos"} />
          </div>
          {clientProjects.map((p, i) => renderProjectCard(p, i, i === 0))}
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-proj-quote">
        <div className="v3-wrap">
          <h2 id="h-proj-quote" className="v3-sr">{de ? "Kundenstimme" : "Testimonial"}</h2>
          <figure className="v3-quote">
            <div><span className="v3-mono src">MRG · {de ? "Logistik" : "Logistics"}</span></div>
            <div>
              {de
                ? <blockquote lang="de">Wir sind mit unserer neuen Website rundum zufrieden. BrandWerkX hat von der ersten Idee bis zum fertigen Ergebnis mitgedacht, war schnell erreichbar und hat alles zuverlässig umgesetzt. <mark>Absolute Empfehlung.</mark></blockquote>
                : <blockquote>We are completely happy with our new website. From the first idea to the finished result, BrandWerkX thought things through with us, was quick to respond and got everything done reliably. <mark>Highly recommended.</mark></blockquote>}
              <figcaption className="v3-mono"><span><b>MRG Trans &amp; Logistik GmbH</b>{de ? "" : " · translated from German"}</span></figcaption>
            </div>
          </figure>
        </div>
      </section>

      <section className="v3-sec" id="eigenprojekte" aria-labelledby="h-eigenprojekte">
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <h2 id="h-eigenprojekte">{de ? "Eigene Software & Automatisierung" : "In-house software & automation"}</h2>
            <p>
              {de
                ? "Apps, KI-Systeme und Automatisierung, die ich neben den Websites gebaut habe. Websites für Kunden und ihre Betreuung gehen immer vor."
                : "Apps, AI workflows and invoice automation I have built alongside the websites. Client websites and ongoing care always come first."}
            </p>
          </div>
          {labProjects.map((p, i) => renderProjectCard(p, i, false))}
        </div>
      </section>

      <ClosingCta lang={lang} ask={de ? "Dein Betrieb als nächstes Projekt?" : "Is your business next?"} />
    </div>
  );
}
