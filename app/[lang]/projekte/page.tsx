import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata } from "../../../lib/seo";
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
    ? pageMetadata({ lang, path: "/projekte", title: "Web Design Projects & References", description: "BrandWerkX client websites for construction (TanKarDar), logistics (MRG, IP, MH), moving (Flott, SM Team), workshop and studios.", languages })
    : pageMetadata({ lang, path: "/projekte", title: "Webdesign Referenzen & Projekte", description: "Referenzen von BrandWerkX: Websites für Bau (TanKarDar), Logistik (MRG, IP, MH), Umzug (Flott, SM Team), Werkstatt und Studios.", languages });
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
        : "Complete rebrand and new website for a beauty studio in Geretsried. Strategy, design and development from one source, with a clear overview of treatments such as Aquafacial, microneedling and lash lifting.",
      done: de ? ["Logo, Farben, Typografie", "Website mit Leistungen & Preisen", "Lokale SEO-Grundlagen"] : ["Logo, colours, typography", "Website with services & prices", "Local SEO basics"],
      stack: ["Next.js", "TailwindCSS", "Figma"],
      image: "/images/beauty-praxis-mockup.webp",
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
        ? "Professionelle B2B-Website für einen Logistik-Dienstleister: Lager, Kommissionierung und Werkvertrag klar strukturiert, dunkles Design mit 3D-Illustration."
        : "Professional B2B website for a logistics provider: warehousing, picking and contract logistics clearly structured, dark design with 3D illustration.",
      done: de ? ["B2B-Branding", "3D-Illustration", "Leistungsstruktur & Kontakt"] : ["B2B branding", "3D illustration", "Service structure & contact"],
      stack: ["Cloudflare Workers", "TypeScript", "TailwindCSS"],
      image: "/images/mrg-tlogistik-preview.webp",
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
        ? "B2B-Website für einen Inhouse-Logistik-Dienstleister, der ausschließlich im Werkvertrag arbeitet: sieben Leistungsseiten, ein Container-Rechner zum Ausprobieren, eine Einsatzkarte und der TÜV-Nachweis direkt auf der Startseite."
        : "B2B website for an in-house logistics provider that works exclusively under service contracts: seven service pages, a container calculator to try out, a deployment map and the TÜV certificate right on the homepage.",
      done: de ? ["Sieben Leistungsseiten + Werkvertrag erklärt", "Container-Rechner & Einsatzkarte", "TÜV-Nachweis auf der Startseite"] : ["Seven service pages + service contract explained", "Container calculator & deployment map", "TÜV certificate on the homepage"],
      stack: ["Astro", "TailwindCSS", "SEO"],
      image: "/images/ip-logistik-preview.webp",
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
        ? "Relaunch für einen Personaldienstleister in der Arbeitnehmerüberlassung für Lager und Logistik: eigene Seiten für Staplerfahrer und Saisonpersonal, Nachweise wie die Erlaubnis nach § 1 AÜG und eine Jobseite für Bewerber."
        : "Relaunch for a staffing agency supplying temporary staff for warehousing and logistics: dedicated pages for forklift drivers and seasonal staff, proof such as the § 1 AÜG licence, and a jobs page for applicants.",
      done: de ? ["Seiten für Staplerfahrer & Saisonpersonal", "Nachweise: AÜ-Erlaubnis, GVP-Mitglied", "Jobseite für Bewerber"] : ["Pages for forklift drivers & seasonal staff", "Proof: AÜ licence, GVP member", "Jobs page for applicants"],
      stack: ["Astro", "TailwindCSS", "Cloudflare"],
      image: "/images/mh-logistik-preview.webp",
      video: "/videos/mh-logistik-hero.mp4",
      alt: de ? "Website MH Logistik GmbH" : "MH Logistik GmbH website",
      bar: "mh-logistikgmbh.de",
      href: "https://mh-logistikgmbh.de",
      cta: de ? "Website ansehen" : "View website",
      external: true,
      live: true,
    },
    {
      slug: "dpfkat",
      title: "SM Team · DPF & Kat Service",
      kind: de ? "Kfz-Werkstatt · Website" : "Car workshop · Website",
      year: "2026",
      place: "Geretsried",
      desc: de
        ? "Website für die DPF- und Katalysator-Reinigung von SM Team in Geretsried: Festpreis auf den ersten Blick, echte Aufnahmen aus der eigenen Anlage und ein klarer Ablauf von der Prüfung bis zum Messprotokoll."
        : "Website for SM Team's DPF and catalytic converter cleaning in Geretsried: fixed price at first glance, real footage from their own cleaning unit and a clear process from inspection to measurement report.",
      done: de ? ["Festpreis & Ablauf auf einen Blick", "Echte Werkstatt-Videos statt Stockfotos", "Lighthouse mobil 4 × 100 zum Start"] : ["Fixed price & process at a glance", "Real workshop videos instead of stock photos", "Lighthouse mobile 4 × 100 at launch"],
      stack: ["Astro", "TailwindCSS", "Cloudflare"],
      image: "/images/dpfkat-preview.webp",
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
        : "Website for SM Team's moving and transport business in Geretsried: real photos from real jobs, Google reviews in plain sight and a call just one tap away.",
      done: de ? ["Echte Einsatzfotos statt Stockbilder", "Google-Bewertungen sichtbar", "Anrufen mit einem Fingertipp"] : ["Real job photos instead of stock images", "Google reviews visible", "Call with a single tap"],
      stack: ["Astro", "TailwindCSS", "Cloudflare"],
      image: "/images/sm-umzug-preview.webp",
      video: "/videos/sm-umzug-hero.mp4",
      alt: de ? "Website SM Team Umzug & Transport" : "SM Team moving & transport website",
      bar: "smdienstleistung.de",
      href: "https://smdienstleistung.de",
      cta: de ? "Website ansehen" : "View website",
      external: true,
      live: true,
    },
    {
      slug: "flott-umzug",
      title: "Flott Umzug & Transport",
      kind: de ? "Umzug · Website" : "Moving · Website",
      year: "2026",
      place: "Bielefeld",
      desc: de
        ? "Neue Website für ein Umzugs- und Entrümpelungsunternehmen in Bielefeld: neues Logo, Anfrage in fünf Schritten und eine eigene Seite für jede Leistung, vom Fernumzug bis zur Halteverbotszone."
        : "New website for a moving and house-clearance company in Bielefeld: a new logo, a five-step enquiry and a dedicated page for every service, from long-distance moves to parking-ban zones.",
      done: de ? ["Neues Logo", "Anfrageformular in fünf Schritten", "Eigene Seite pro Leistung"] : ["New logo", "Five-step enquiry form", "A page for every service"],
      stack: ["Astro", "TailwindCSS", "Cloudflare"],
      image: "/images/flott-umzug-preview.webp",
      video: "/videos/flott-umzug-hero.mp4",
      alt: de ? "Website Flott Umzug & Transport" : "Flott Umzug & Transport website",
      bar: "umzug-flott.de",
      href: "https://umzug-flott.de",
      cta: de ? "Website ansehen" : "View website",
      external: true,
      live: true,
    },
    {
      slug: "olymp",
      title: "Olymp Dienstleistung",
      kind: de ? "Logistik · Website in Arbeit" : "Logistics · Website in progress",
      year: "2026",
      place: "Hamburg",
      desc: de
        ? "Neue Website für einen Logistikdienstleister aus Hamburg, der Arbeit im Lager ausschließlich im Werkvertrag übernimmt. Geplant sind 58 Seiten mit einer eigenen Seite je Leistung, Branche und Ratgeberthema. Der Kunde hat seinen Stil aus sechs Entwürfen selbst gewählt. Film und Fotos sind mit einer Bild-KI erstellt, weil es keine eigenen Aufnahmen gab. Die Website ist als Vorschau online."
        : "New website for a Hamburg logistics provider that takes on warehouse work exclusively under service contracts. 58 pages are planned, with a dedicated page for every service, industry and guide topic. The client picked the style himself from six drafts. Film and photos were made with an image AI, as there was no footage of their own. The website is online as a preview.",
      done: de ? ["Sechs Entwürfe, der Kunde wählt", "Film im Kopfbereich, eigene Zeichen", "Jobseiten mit Bewerbungsformular"] : ["Six drafts, the client chooses", "Film in the header, custom icons", "Job pages with application form"],
      stack: ["Astro", "SEO"],
      image: "/images/olymp-preview.webp",
      video: "/videos/olymp-hero.mp4",
      alt: de ? "Vorschau der neuen Website von Olymp Dienstleistung" : "Preview of the new Olymp Dienstleistung website",
      bar: de ? "Olymp · Vorschau" : "Olymp · preview",
      href: "https://olymp-vorschau.zaurhatu.workers.dev",
      cta: de ? "Vorschau ansehen" : "View preview",
      external: true,
    },
    {
      slug: "jiras",
      title: "Jira's Thaimassage",
      kind: de ? "Massage · Website in Arbeit" : "Massage · Website in progress",
      year: "2026",
      place: "Geretsried",
      desc: de
        ? "Neue Website für ein Thaimassage-Studio am Johannisplatz in Geretsried: eine eigene Bildwelt im Abendlicht, Filme in Schleife, ruhige Musik und sieben Unterseiten, jede für einen eigenen Suchbegriff. Ein Termin geht mit einem Fingertipp über WhatsApp. Bilder, Filme und Musik der Vorschau sind mit KI erstellt. Die Website ist als Vorschau online."
        : "New website for a Thai massage studio on Johannisplatz in Geretsried: its own evening-light imagery, looping films, calm music and seven subpages, each for its own search term. Booking takes one tap via WhatsApp. The preview's images, films and music are made with AI. The website is online as a preview.",
      done: de ? ["Eigene Bildwelt mit Filmen", "Sieben Unterseiten, je ein Suchbegriff", "Termin per WhatsApp mit einem Fingertipp"] : ["Own imagery with films", "Seven subpages, one search term each", "Booking via WhatsApp with one tap"],
      stack: ["Astro", "Cloudflare", "SEO"],
      image: "/images/jiras-preview.webp",
      video: "/videos/jiras-hero.mp4",
      alt: de ? "Vorschau der neuen Website von Jira's Thaimassage in Geretsried" : "Preview of the new Jira's Thaimassage website in Geretsried",
      bar: de ? "Jira's Thaimassage · Vorschau" : "Jira's Thaimassage · preview",
      href: "https://jiras-vorschau-k7m3x.zaurhatu.workers.dev",
      cta: de ? "Vorschau ansehen" : "View preview",
      external: true,
    },
    {
      slug: "tankardar",
      title: "TanKarDar UG",
      kind: de ? "Innenausbau · 4 Sprachen · Live" : "Interior finishing · 4 languages · Live",
      year: "2026",
      place: "Bornheim",
      desc: de
        ? "Viersprachige Website (60 Seiten auf Deutsch, Russisch, Ukrainisch und Ungarisch) für einen Betrieb für Trockenbau, Türen und Innenausbau im Raum Bonn und Köln: eigene Leistungs- und Ortsseiten, Spachtelstufen-Tabelle Q2 bis Q4, Bereich für Hausverwaltungen, direkter WhatsApp-Kontakt und eingerichtetes Google-Profil."
        : "Four-language website (60 pages in German, Russian, Ukrainian and Hungarian) for a drywall, doors and interior finishing company around Bonn and Cologne: dedicated service and city pages, Q2 to Q4 plaster levels table, B2B property manager section, direct WhatsApp and Google Business Profile.",
      done: de ? ["60 Seiten in 4 Sprachen (DE/RU/UK/HU)", "Spachtelstufen Q2 bis Q4 & Ortsseiten", "Google-Profil & Search Console live"] : ["60 pages in 4 languages (DE/RU/UK/HU)", "Plaster levels Q2 to Q4 & city pages", "Google Profile & Search Console live"],
      stack: ["Astro", "Cloudflare", "SEO"],
      image: "/images/tankardar-preview.webp",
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
      done: de ? ["Neue Rechnungen täglich aus dem Postfach", "Morgenmail mit allem, was bald fällig ist", "Eigener Server in Deutschland, überwacht"] : ["New invoices from the mailbox every day", "Morning email with everything due soon", "Own server in Germany, monitored"],
      stack: ["Node.js", "Hetzner", "Healthchecks", "Grafana"],
      image: "/images/vorfrist-preview.webp",
      alt: de ? "Beispiel einer Vorfrist-Morgenmail mit bald fälligen Rechnungen (Beispieldaten)" : "Example of a Vorfrist morning email with invoices due soon (sample data)",
      bar: de ? "Vorfrist · Morgenmail" : "Vorfrist · morning email",
      live: true,
    },
    {
      slug: "serlo",
      title: "Serlo",
      kind: de ? "Eigene Social-App · iOS + Web" : "Own social app · iOS + web",
      year: "2026",
      place: "App Store",
      desc: de
        ? "Eigene Social-Media-Plattform mit Video-Feed, Live-Streaming, Geschenken und integriertem Shop, als iOS-App im App Store und als Web-App. Design, Entwicklung und Betrieb komplett aus einer Hand."
        : "Own social platform with video feed, live streaming, gifts and an integrated shop, as an iOS app on the App Store and as a web app. Design, development and operation in one hand.",
      done: de ? ["Live im App Store", "Live-Streaming, Geschenke & Shop", "Web-App auf serlo.ch"] : ["Live on the App Store", "Live streaming, gifts & shop", "Web app on serlo.ch"],
      stack: ["React Native", "Next.js", "Supabase", "LiveKit"],
      image: "/images/serlo-preview-2026.webp",
      video: "/videos/serlo-hero-2026.mp4",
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
      kind: de ? "Eigene Plattform · Medizin" : "Own platform · Medicine",
      year: "2026",
      place: de ? "Online" : "Online",
      desc: de
        ? "Eigenes Fachnetzwerk nur für geprüfte Ärztinnen und Ärzte: Fachgruppen und anonyme Fallbesprechungen, eine Wissensbibliothek mit Fachprüfern, Hilfe bei Medikamenten-Engpässen und Videoanrufe unter Kollegen. Auf Deutsch, Russisch und Englisch, kostenlos und ohne Werbung."
        : "Own professional network for verified doctors only: specialty groups and anonymous case discussions, a knowledge library reviewed by specialists, help with drug shortages and video calls between colleagues. In German, Russian and English, free and without ads.",
      done: de ? ["Nur geprüfte Ärztinnen und Ärzte", "Deutsch, Russisch und Englisch", "Web-App, Daten in Frankfurt"] : ["Verified doctors only", "German, Russian and English", "Web app, data hosted in Frankfurt"],
      stack: ["React Native", "Expo", "Supabase", "Cloudflare"],
      image: "/images/mogashal-preview.webp",
      video: "/videos/mogashal-hero.mp4",
      alt: de ? "Website des Ärzte-Netzwerks Mogashal" : "Website of the doctors' network Mogashal",
      bar: "mogashal.com",
      href: "https://mogashal.com",
      cta: de ? "mogashal.com ansehen" : "View mogashal.com",
      external: true,
      live: true,
    },
    {
      slug: "berkat",
      title: "Berkat",
      kind: de ? "Eigene App · Live-Auktionen" : "Own app · Live auctions",
      year: "2026",
      place: "Beta",
      desc: de
        ? "Eigene App für Live-Auktionen: Verkäufer gehen live, das Publikum bietet in Echtzeit. Der Preis entsteht vor Publikum. Mit Bezahlung über Stripe und eigenen Räumen nur für Frauen. Aktuell im geschlossenen Test."
        : "Own app for live auctions: sellers go live and the audience bids in real time. The price is set in front of an audience. With payment via Stripe and rooms just for women. Currently in closed beta.",
      done: de ? ["Live-Video mit Bieten in Echtzeit", "Bezahlung über Stripe Connect", "Im geschlossenen Test (TestFlight)"] : ["Live video with real-time bidding", "Payment via Stripe Connect", "In closed beta (TestFlight)"],
      stack: ["React Native", "Expo", "Supabase", "Stripe"],
      image: "/images/berkat-preview.webp",
      video: "/videos/berkat-hero.mp4",
      alt: de ? "Die Live-Auktions-App Berkat auf dem iPhone" : "The live auction app Berkat on an iPhone",
      bar: "berkat-live.pages.dev",
      href: "https://berkat-live.pages.dev",
      cta: de ? "Website ansehen" : "View website",
      external: true,
    },
    {
      slug: "ki-chancen",
      title: "KI-Chancen",
      kind: de ? "Eigenes KI-System · Recherche mit Freigabe" : "Own AI system · Research with approval",
      year: "2026",
      place: "Live",
      desc: de
        ? "Mein eigenes KI-System liest jeden Tag rund 60 bis 160 KI-Neuheiten aus Blogs, Reddit, YouTube und neuen Modellen und sucht, womit kleine Betriebe Geld verdienen oder sparen. Zwei KI-Prüfer suchen nach Hype und Risiken. Erst nach meiner Freigabe erscheint eine Chance im Telegram-Kanal, auf Deutsch und Russisch. Sonntags wird daraus automatisch eine Wochenausgabe hier auf der Website."
        : "My own AI system reads around 60 to 160 AI news items a day from blogs, Reddit, YouTube and new models and looks for ways small businesses can earn or save money. Two AI reviewers look for hype and risks. A chance only appears in the Telegram channel, in German and Russian, after my approval. Every Sunday it automatically becomes a weekly issue here on the website.",
      done: de ? ["Tägliche Recherche, zwei KI-Prüfer", "Freigabe per Knopf in Telegram", "Wochenausgabe automatisch auf der Website"] : ["Daily research, two AI reviewers", "Approval with one tap in Telegram", "Weekly issue published automatically"],
      stack: ["Python", "Claude", "Telegram-Bot", "Next.js"],
      image: "/images/ki-chancen-preview.webp",
      video: "/videos/ki-chancen-hero.mp4",
      alt: de ? "Die Seite KI-Chancen der Woche auf brandwerkx.de" : "The weekly AI opportunities page on brandwerkx.de",
      bar: "brandwerkx.de/de/loesungen",
      href: "/de/loesungen",
      cta: de ? "KI-Lösungen ansehen" : "View AI solutions",
      live: true,
    },
    {
      slug: "ki-assistent",
      title: de ? "Mein KI-Assistent" : "My AI assistant",
      kind: de ? "Eigenes KI-System · Telegram-Bot" : "Own AI system · Telegram bot",
      year: "2026",
      place: de ? "Täglich im Einsatz" : "In daily use",
      desc: de
        ? "Mein eigener Assistent für alles, was reinkommt. Sprachnachrichten, Fotos und Notizen schicke ich an einen Telegram-Bot, er schreibt sie ab und legt sie geordnet ab. Fotografiere ich einen Brief, erkennt er die Frist und trägt sie in meine offenen Punkte ein. Jeden Morgen um 7:30 kommt ein kurzes Briefing aufs Handy. Läuft auf meinem Mac, die Suche komplett lokal."
        : "My own assistant for everything that comes in. I send voice messages, photos and notes to a Telegram bot, which transcribes and files them. When I photograph a letter, it detects the deadline and adds it to my open tasks. Every morning at 7:30 a short briefing arrives on my phone. Runs on my Mac, with search fully local.",
      done: de ? ["Telegram-Bot für Sprache, Fotos und Text", "Fristen aus Briefen automatisch erkannt", "Morgen-Briefing jeden Tag um 7:30"] : ["Telegram bot for voice, photos and text", "Deadlines detected from letters", "Morning briefing every day at 7:30"],
      stack: ["Claude", "Whisper", "Ollama", "Telegram"],
      image: "/images/ki-assistent-preview.webp",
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
        ? "Sechs eigenständige Design-Richtungen für Sanitär- und Handwerksbetriebe im direkten Vergleich, als visuelle Orientierung vor dem individuellen Bau."
        : "Six distinct design directions for plumbing and trade businesses side by side as a visual reference before custom development.",
      done: de ? ["6 Stilrichtungen im Vergleich", "Mobil zuerst gedacht", "Individuell umgesetzt ab 1.500 €"] : ["6 design styles compared", "Built mobile-first", "Custom build from €1,500"],
      stack: ["HTML", "CSS", "SEO"],
      image: "/images/klempner-preview.webp",
      video: "/videos/klempner-varianten.mp4",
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
  const clientSlugs = new Set(["zaira", "mrg", "ip-logistik", "mh-logistik", "dpfkat", "sm-umzug", "flott-umzug", "tankardar", "olymp", "jiras"]);
  const clientProjects = projects.filter((p) => clientSlugs.has(p.slug));
  const labProjects = projects.filter((p) => !clientSlugs.has(p.slug));
  const liveClientCount = clientProjects.filter((p) => p.live).length;

  const renderProjectCard = (p: Project, i: number, priority = false) => {
    const frame = (
      <div className="v3-frame v3-frame-static" data-tilt>
        <div className="bar"><i /><i /><i /><span>{p.bar}</span></div>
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
          <div className="v3-case-top">
            <span className="v3-case-n">{String(i + 1).padStart(2, "0")}</span>
            <span className="v3-mono">{p.year} · {p.place}</span>
          </div>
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
          <div className="v3-case-stack v3-mono">{p.stack.join(" · ")}</div>
          {p.href && (
            <Link
              href={p.href}
              className="v3-link"
              {...(p.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {p.cta} <span className="arr" aria-hidden="true">{p.external ? "↗" : "→"}</span>
            </Link>
          )}
        </div>
      </article>
    );
  };

  return (
    <div className="v3">
      <PageHero
        meta={de ? "Projekte · Referenzen" : "Projects · References"}
        metaRight={<b>{de ? `${liveClientCount} Kunden-Websites live · 2 Vorschauen` : `${liveClientCount} client websites live · 2 previews`}</b>}
        title={de
          ? <><span className="l">Echte Kunden.</span>{" "}<span className="l"><span className="c">Klare</span>{" "}<span className="o">Referenzen</span></span></>
          : <><span className="l">Real clients.</span>{" "}<span className="l"><span className="c">Proven</span>{" "}<span className="o">references</span></span></>}
        lead={de
          ? "Zuerst die echten Kunden-Websites (Bau, Logistik, Umzug, Werkstatt und Studios), darunter getrennt meine eigenen Software- und KI-Systeme aus dem täglichen Praxis-Labor."
          : "First, real client websites (construction, logistics, moving, workshop and studios), followed separately by my own in-house software and AI tools."}
        actions={<Link href={`/${lang}/kontakt`} className="v3-btn v3-btn-accent">{de ? "Eigenes Projekt starten" : "Start your project"} <span className="arr" aria-hidden="true">→</span></Link>}
        facts={[
          { label: de ? "Kundenprojekte" : "Client projects", value: de ? `${liveClientCount} live · 2 in Vorschau` : `${liveClientCount} live · 2 previews` },
          { label: de ? "Branchen" : "Industries", value: de ? "Bau · Logistik · Umzug · Werkstatt · Kosmetik · Massage" : "Construction · Logistics · Moving · Workshop · Beauty · Massage" },
          { label: de ? "Dabei seit" : "Since", value: "2024" },
          { label: de ? "Ansprechpartner" : "Contact", value: de ? "Direkt Zaur Hatuev" : "Direct with Zaur Hatuev" },
        ]}
      />

      <section className="v3-sec v3-sec-tight" id="projektliste" aria-labelledby="h-kundenprojekte" data-tile-videos>
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <span className="num">01 / {de ? "Kunden-Websites" : "Client websites"}</span>
            <h2 id="h-kundenprojekte">{de ? "Gebaut für Betriebe in ganz Deutschland" : "Built for businesses across Germany"}</h2>
            <p>
              {de
                ? "Acht live geschaltete Kunden-Websites sowie zwei aktuelle Online-Vorschauen vor dem Livegang."
                : "Eight live client websites plus two current pre-launch previews."}
            </p>
          </div>
          <div className="v3-list-tools">
            <TileVideoToggle target="projektliste" pauseLabel={de ? "Videos pausieren" : "Pause videos"} playLabel={de ? "Videos abspielen" : "Play videos"} />
          </div>
          {clientProjects.map((p, i) => renderProjectCard(p, i, i === 0))}
        </div>
      </section>

      <section className="v3-sec" id="eigenprojekte" aria-labelledby="h-eigenprojekte">
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <span className="num">02 / {de ? "Technische Kompetenzproben" : "Technical engineering showcase"}</span>
            <h2 id="h-eigenprojekte">{de ? "Eigene Software & Automatisierung" : "In-house software & automation"}</h2>
            <p>
              {de
                ? "Diese abgeschlossenen und laufenden Eigenentwicklungen zeigen die technische Tiefe hinter BrandWerkX (Apps, KI-Workflows, Rechnungs-Automatisierung). Im Tagesgeschäft haben Kunden-Websites und laufende Betreuung klaren Vorrang."
                : "These in-house builds demonstrate the engineering depth behind BrandWerkX (apps, AI workflows, invoice automation), while client websites and ongoing care always come first."}
            </p>
          </div>
          {labProjects.map((p, i) => renderProjectCard(p, i, false))}
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-proj-quote">
        <div className="v3-wrap">
          <h2 id="h-proj-quote" className="v3-sr">{de ? "Kundenstimme" : "Testimonial"}</h2>
          <figure className="v3-quote">
            <div><span className="qm" aria-hidden="true">“</span><span className="v3-mono src">MRG · {de ? "Logistik" : "Logistics"}</span></div>
            <div>
              <blockquote lang="de">Wir sind mit unserer neuen Website rundum zufrieden. BrandWerkX hat von der ersten Idee bis zum fertigen Ergebnis mitgedacht, war schnell erreichbar und hat alles zuverlässig umgesetzt. <mark>Absolute Empfehlung.</mark></blockquote>
              <figcaption className="v3-mono"><span><b>MRG Trans &amp; Logistik GmbH</b></span></figcaption>
            </div>
          </figure>
        </div>
      </section>

      <ClosingCta lang={lang} ask={de ? "Dein Betrieb als nächstes Projekt?" : "Your business as the next project?"} />
    </div>
  );
}
