import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import type { Locale } from "../../lib/i18n";
import HeroKinetic from "../../components/refokus/HeroKinetic";
import VideoShowreel, { type ReelItem } from "../../components/refokus/VideoShowreel";
import ProjectRows, { type ProjectRowItem } from "../../components/refokus/ProjectRows";
import VisibilityShowcase from "../../components/refokus/VisibilityShowcase";
import QuickInquiryForm from "../../components/refokus/QuickInquiryForm";
import Faq from "../../components/v3/Faq";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return lang === "en"
    ? pageMetadata({
        lang,
        path: "",
        title: "Web Design Geretsried & Munich | Websites Built for Google and ChatGPT",
        description:
          "BrandWerkX web design studio in Geretsried near Munich: bespoke websites for construction, logistics, moving and local businesses. Fixed price from €1,500.",
        absoluteTitle: true,
        languages: { de: "/de", en: "/en", ru: "/ru", "x-default": "/de" },
      })
    : pageMetadata({
        lang,
        path: "",
        title: "Webdesign Geretsried & München | Google & ChatGPT | BrandWerkX",
        description:
          "Webdesign-Studio aus Geretsried bei München: individuelle Websites für Bau, Logistik, Umzug und lokale Betriebe. Ab 1.500 € pauschal, DE & RU.",
        absoluteTitle: true,
        languages: { de: "/de", en: "/en", ru: "/ru", "x-default": "/de" },
      });
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale: Locale = lang === "en" ? "en" : "de";
  const de = locale === "de";

  const reelItems: ReelItem[] = [
    {
      title: "TanKarDar UG",
      domain: "tkd-renovieren.de",
      tag: de ? "Bau · 4 Sprachen · 60 Seiten" : "Construction · 4 languages · 60 pages",
      poster: "/images/tankardar-preview.webp",
      video: "/videos/tankardar-hero.mp4",
      href: "https://tkd-renovieren.de",
      external: true,
    },
    {
      title: "MRG Trans & Logistik",
      domain: "mrg-logistik.de",
      tag: de ? "B2B-Logistik · 50+ Seiten" : "B2B logistics · 50+ pages",
      poster: "/images/mrg-tlogistik-preview.webp",
      video: "/videos/mrg-hero.mp4",
      href: "https://mrg-logistik.de",
      external: true,
    },
    {
      title: "Zaira Beauty Mobil",
      domain: "zairabeauty.de",
      tag: de ? "Mobil zuerst" : "Mobile first",
      poster: "/images/beauty-praxis-mockup.webp",
      video: "/videos/zaira-mobil.mp4",
      href: `/${locale}/projekte/zaira-beauty`,
      isPhone: true,
    },
    {
      title: "Flott Umzug",
      domain: "umzug-flott.de",
      tag: de ? "Umzug · Lokal-SEO" : "Moving · Local SEO",
      poster: "/images/flott-umzug-preview.webp",
      video: "/videos/flott-umzug-hero.mp4",
      href: "https://umzug-flott.de",
      external: true,
    },
    {
      title: "SM Team DPF & Kat",
      domain: "dpfkat.de",
      tag: de ? "Werkstatt · Geretsried" : "Workshop · Geretsried",
      poster: "/images/dpfkat-preview.webp",
      video: "/videos/dpfkat-hero.mp4",
      href: "https://www.dpfkat.de",
      external: true,
    },
    {
      title: "Jira's Thaimassage",
      domain: "Geretsried · Vorschau",
      tag: de ? "Vorschau · Video" : "Preview · Video",
      poster: "/images/jiras-preview.webp",
      video: "/videos/jiras-hero.mp4",
      href: `/${locale}/projekte#jiras`,
    },
    {
      title: "Olymp Dienstleistung",
      domain: "Hamburg · Vorschau",
      tag: de ? "Vorschau · 58 Seiten" : "Preview · 58 pages",
      poster: "/images/olymp-preview.webp",
      video: "/videos/olymp-hero.mp4",
      href: `/${locale}/projekte#olymp`,
    },
  ];

  const projectRows: ProjectRowItem[] = [
    {
      slug: "tankardar",
      title: "TanKarDar UG",
      desc: de
        ? "Viersprachiger Auftritt für Trockenbau, Türen und Innenausbau im Raum Bonn und Köln mit Ortsseiten, WhatsApp-Direktkontakt und Google Unternehmensprofil."
        : "Four-language website for drywall, doors and interior finishing around Bonn and Cologne with city pages, direct WhatsApp and Google Business Profile.",
      rowColor: "#7D1B25",
      tags: de ? ["Bau & Renovierung", "DE / RU / UK / HU", "Bornheim, DE"] : ["Construction", "DE / RU / UK / HU", "Bornheim, DE"],
      poster: "/images/tankardar-preview.webp",
      video: "/videos/tankardar-hero.mp4",
      facts: de
        ? [
            { label: "4 Sprachen", value: "Deutsch, Russisch, Ukrainisch und Ungarisch sauber getrennt" },
            { label: "Sichtbarkeit", value: "Eigene Leistungs- und Ortsseiten plus Google-Profil" },
            { label: "Geschwindigkeit", value: "Statisch gebaut ohne Baukasten, sofort mobil bereit" },
          ]
        : [
            { label: "4 languages", value: "German, Russian, Ukrainian and Hungarian cleanly structured" },
            { label: "Visibility", value: "Dedicated service and city pages plus Google Business Profile" },
            { label: "Speed", value: "Static architecture without bloated builders" },
          ],
      domain: "tkd-renovieren.de",
      liveHref: "https://tkd-renovieren.de",
      inquiryHref: `/${locale}/kontakt?thema=${encodeURIComponent(de ? "Bau und Handwerk Website" : "Construction website")}`,
      inquiryLabel: de ? "Ähnliches Projekt anfragen" : "Request similar project",
      previewTag: de ? "Video · 4 Sprachen" : "Video · 4 languages",
    },
    {
      slug: "mrg",
      title: "MRG Trans & Logistik",
      desc: de
        ? "Umfangreiche B2B-Plattform für Lagerlogistik im Werkvertrag mit über 50 Seiten, gezielten Nischenleistungen und sauberer Maschinenlesbarkeit für Google und KI-Suchen."
        : "Comprehensive B2B platform for contract warehouse logistics in Hamburg with 50+ pages, targeted niches and clean machine readability for Google and AI search.",
      rowColor: "#B84D12",
      tags: de ? ["B2B-Lagerlogistik", "SEO & GEO Architektur", "Hamburg, DE"] : ["B2B Logistics", "SEO & GEO Architecture", "Hamburg, DE"],
      poster: "/images/mrg-tlogistik-preview.webp",
      video: "/videos/mrg-hero.mp4",
      facts: de
        ? [
            { label: "Umfang", value: "50+ strukturierte B2B-Leistungs- und Einsatzseiten" },
            { label: "Positionierung", value: "Klare Abgrenzung Werkvertrag statt Zeitarbeit" },
            { label: "KI-bereit", value: "Einheitliche Faktenquelle, Schema und llms.txt" },
          ]
        : [
            { label: "Scale", value: "50+ structured B2B service and location pages" },
            { label: "Positioning", value: "Clear service-contract positioning for enterprise buyers" },
            { label: "AI ready", value: "Unified fact structure, Schema.org and llms.txt" },
          ],
      domain: "mrg-logistik.de",
      liveHref: "https://mrg-logistik.de",
      inquiryHref: `/${locale}/kontakt?thema=${encodeURIComponent(de ? "B2B Logistik Website" : "B2B logistics website")}`,
      inquiryLabel: de ? "Ähnliches Projekt anfragen" : "Request similar project",
      previewTag: de ? "Video · B2B Logistik" : "Video · B2B Logistics",
    },
    {
      slug: "flott",
      title: "Flott Umzug & Transport",
      desc: de
        ? "Schnelle mobile Umzugs-Website mit Festpreis-Fokus, eigenen Seiten für Halteverbot, Möbelmontage und Firmenumzug sowie bereinigtem Google-Profil."
        : "Fast mobile moving website in Bielefeld with fixed-price focus, dedicated service pages for parking zones, furniture assembly and office moves.",
      rowColor: "#0E633D",
      tags: de ? ["Umzug & Transport", "Lokal-SEO & Profil", "Bielefeld, DE"] : ["Moving & Transport", "Local SEO", "Bielefeld, DE"],
      poster: "/images/flott-umzug-preview.webp",
      video: "/videos/flott-umzug-hero.mp4",
      facts: de
        ? [
            { label: "Mobil zuerst", value: "Anfrage in 5 Schritten, direkter Telefon- und WhatsApp-Draht" },
            { label: "Nischenseiten", value: "Halteverbotszone, Möbelmontage, Seniorenumzug, Fernumzug" },
            { label: "Lokal", value: "Google-Profil, Bewertungs-Kurzlink und Bing Webmaster" },
          ]
        : [
            { label: "Mobile first", value: "5-step quote flow plus direct phone and WhatsApp access" },
            { label: "Niche pages", value: "Parking zones, assembly, office moves and long-distance" },
            { label: "Local", value: "Google Business Profile, review link and Bing indexing" },
          ],
      domain: "umzug-flott.de",
      liveHref: "https://umzug-flott.de",
      inquiryHref: `/${locale}/kontakt?thema=${encodeURIComponent(de ? "Umzug Website" : "Moving website")}`,
      inquiryLabel: de ? "Ähnliches Projekt anfragen" : "Request similar project",
      previewTag: de ? "Video · Umzug" : "Video · Moving",
    },
    {
      slug: "dpfkat",
      title: "SM Team DPF & Kat",
      desc: de
        ? "Lokale Werkstatt-Präsenz direkt aus Geretsried mit echten Aufnahmen der Reinigungsanlage, klarem Festpreis und hoher lokaler Sichtbarkeit im Oberland."
        : "Local workshop website directly in Geretsried featuring real cleaning-unit footage, transparent fixed price and strong regional search signals.",
      rowColor: "#0C5A5E",
      tags: de ? ["Kfz-Werkstatt", "Regional Oberland", "Geretsried, DE"] : ["Workshop", "Oberland Region", "Geretsried, DE"],
      poster: "/images/dpfkat-preview.webp",
      video: "/videos/dpfkat-hero.mp4",
      facts: de
        ? [
            { label: "Vertrauen", value: "Echte Werkstatt-Aufnahmen und klarer Endpreis oben sichtbar" },
            { label: "Technik", value: "Statische Auslieferung auf Cloudflare, Lighthouse mobil 4 × 100" },
            { label: "Lokal", value: "Optimiert auf Geretsried, Wolfratshausen und Oberland" },
          ]
        : [
            { label: "Trust", value: "Real workshop footage and transparent pricing above the fold" },
            { label: "Tech", value: "Static Cloudflare delivery, Lighthouse mobile 4 × 100" },
            { label: "Local", value: "Optimised for Geretsried, Wolfratshausen and Oberland" },
          ],
      domain: "dpfkat.de",
      liveHref: "https://www.dpfkat.de",
      inquiryHref: `/${locale}/kontakt?thema=${encodeURIComponent(de ? "Werkstatt Website" : "Workshop website")}`,
      inquiryLabel: de ? "Ähnliches Projekt anfragen" : "Request similar project",
      previewTag: de ? "Video · Werkstatt" : "Video · Workshop",
    },
    {
      slug: "zaira",
      title: "Zaira Beauty Face",
      desc: de
        ? "Rebranding und lebendige Studio-Website mit bewegten Szenen, klaren Behandlungsseiten und direkter mobiler Terminbuchung per WhatsApp."
        : "Complete rebrand and lively studio website in Geretsried with looping video scenes, clear treatment pages and one-tap WhatsApp booking.",
      rowColor: "#7D1B49",
      tags: de ? ["Kosmetikstudio", "Video & Markenwelt", "Geretsried, DE"] : ["Beauty Studio", "Video & Brand", "Geretsried, DE"],
      poster: "/images/beauty-praxis-mockup.webp",
      video: "/videos/zaira-hero.mp4",
      facts: de
        ? [
            { label: "Atmosphäre", value: "Lebendige Videos statt statischer Stockbilder" },
            { label: "Conversion", value: "Schnelle Terminanfrage direkt vom Smartphone" },
            { label: "Lokal-SEO", value: "Eigene Behandlungsseiten für Geretsried und Umgebung" },
          ]
        : [
            { label: "Atmosphere", value: "Lively video scenes instead of generic stock photos" },
            { label: "Conversion", value: "Instant mobile appointment inquiry via WhatsApp" },
            { label: "Local SEO", value: "Dedicated treatment pages for Geretsried and surroundings" },
          ],
      domain: "zairabeauty.de",
      liveHref: "https://zairabeauty.de",
      inquiryHref: `/${locale}/projekte/zaira-beauty`,
      inquiryLabel: de ? "Fallstudie lesen" : "Read case study",
      previewTag: de ? "Video · Kosmetik" : "Video · Beauty",
    },
    {
      slug: "ip-logistik",
      title: "IP Logistik GmbH",
      desc: de
        ? "B2B-Auftritt für Inhouse-Logistik im Werkvertrag mit sieben Leistungsseiten, eigenem Container-Rechner, Einsatzkarte und TÜV-Nachweis."
        : "B2B website for in-house contract logistics in Gütersloh with seven service pages, an interactive container calculator and deployment map.",
      rowColor: "#1D3B68",
      tags: de ? ["Inhouse-Logistik", "Interaktiver Rechner", "Gütersloh, DE"] : ["In-House Logistics", "Interactive Tool", "Gütersloh, DE"],
      poster: "/images/ip-logistik-preview.webp",
      video: "/videos/ip-logistik-hero.mp4",
      facts: de
        ? [
            { label: "Interaktiv", value: "Container-Rechner zum direkten Ausprobieren für Entscheider" },
            { label: "Tiefe", value: "Eigene Seiten für Containerentladung, Kommissionierung und OWL" },
            { label: "Vertrauen", value: "TÜV-Nachweis und klare Werkvertrag-Abgrenzung direkt im Blick" },
          ]
        : [
            { label: "Interactive", value: "Built-in container calculator for B2B decision-makers" },
            { label: "Depth", value: "Dedicated pages for container unloading, picking and NRW" },
            { label: "Trust", value: "TÜV proof and clear contract structure up front" },
          ],
      domain: "ip-logistikgmbh.de",
      liveHref: "https://ip-logistikgmbh.de",
      inquiryHref: `/${locale}/kontakt?thema=${encodeURIComponent(de ? "Logistik B2B Website" : "Logistics B2B website")}`,
      inquiryLabel: de ? "Ähnliches Projekt anfragen" : "Request similar project",
      previewTag: de ? "Video · Inhouse-Logistik" : "Video · Logistics",
    },
  ];

  const faqItems: [string, string][] = de
    ? [
        [
          "Was kostet eine professionelle Website bei BrandWerkX?",
          "Eine vollständige Unternehmens-Website ohne Baukasten startet bei 1.500 € pauschal (Endpreis ohne Umsatzsteuer nach § 19 UStG). Größere B2B- oder mehrsprachige Websites kalkuliere ich nach einem kurzen Erstgespräch zum festen Angebot. Ein Monat nachträgliche Änderungen an Texten und Bildern sowie ein Keyword-Update nach 30 Tagen sind inklusive.",
        ],
        [
          "Warum baust du mehrere Unterseiten statt eines One-Pagers?",
          "Google und ChatGPT empfehlen bei konkreten Suchanfragen gezielte Leistungs- und Ortsseiten. Deshalb bekommt jeder Betrieb eine saubere Multi-Page-Struktur statt einer einzigen langen Seite.",
        ],
        [
          "Baust du Websites auch zweisprachig auf Deutsch und Russisch?",
          "Ja. Ich spreche Deutsch, Russisch und Englisch und betreue viele russischsprachige Unternehmer in ganz Deutschland. Jede Sprache bekommt saubere eigene URLs (hreflang), damit sowohl deutsche als auch russischsprachige Kunden dich finden.",
        ],
        [
          "Gehören Domain, Hosting und Code danach wirklich mir?",
          "Ja, zu 100 %. Domain und Hosting laufen direkt auf deinem eigenen Konto ohne versteckte Baukasten-Abos. Laufende Betreuung und Statistik-Updates gibt es auf Wunsch optional ab 69 € pro Monat.",
        ],
      ]
    : [
        [
          "How much does a company website cost at BrandWerkX?",
          "A bespoke business website without page builders starts at €1,500 fixed (final price, no VAT under German § 19 UStG). Larger B2B or multilingual builds receive a clear fixed quote after a short intro call. One month of adjustments plus a 30-day Search Console review are included.",
        ],
        [
          "Why build a multi-page structure instead of a one-pager?",
          "Google and ChatGPT cite focused service and regional pages rather than generic single pages. That is why every client gets a clean multi-page SEO and AI citation architecture.",
        ],
        [
          "Can you build German, Russian and English websites together?",
          "Yes. I work directly in German, Russian and English with proper hreflang URLs and German legal compliance integration (Impressum and DSGVO).",
        ],
        [
          "Do I own my domain, hosting and website code?",
          "Yes, 100%. Domain and hosting stay in your own account with zero subscription lock-in. Optional ongoing care and SEO tuning start at €69 per month.",
        ],
      ];

  const marqueeRow1 = [
    "TanKarDar UG",
    "MRG Trans & Logistik",
    "IP Logistik",
    "MH Logistik",
    "Flott Umzug",
    "DPF & Kat Service",
  ];
  const marqueeRow2 = [
    "Zaira Beauty Face",
    "Jira's Thaimassage",
    "Olymp Dienstleistung",
    "SM Team Umzug",
    "Serlo",
    "Mogashal",
    "Berkat",
  ];

  return (
    <div className="rf-home">
      {/* 1. Kinetic 3D BX Monogram Hero */}
      <HeroKinetic
        eyebrow={de ? "Webdesign Studio · Geretsried, München & bundesweit / DE & RU" : "Web Design Studio · Geretsried near Munich / DE, RU & EN"}
        displayLead={de ? "Zeit für eine Website, die" : "Time for a website that"}
        displayEm={de ? "Kunden bringt" : "wins clients"}
        h1={
          de
            ? "BrandWerkX ist das Webdesign-Studio, das Betriebe anrufen, wenn ihre Website endlich bei Google und ChatGPT Anfragen liefern soll"
            : "BrandWerkX is the web design studio businesses call when their website needs to win real inquiries on Google and ChatGPT"
        }
        priceNote={de ? "ab 1.500 € pauschal · § 19 UStG" : "from €1,500 fixed · § 19 UStG"}
        ctaLabel={de ? "Projekt starten" : "Start a project"}
        ctaHref={`/${locale}/kontakt`}
        secondaryLabel={de ? "Projekte ansehen" : "View projects"}
        secondaryHref={`/${locale}/projekte`}
        cursorPill={de ? "START" : "START"}
        imageAlt={de ? "Skulpturales 3D-Monogramm BX aus dunklem Glas und Titan" : "Sculptural 3D BX monogram in smoked glass and titanium"}
      />

      {/* 2. Asymmetric Scroll-Scrubbed Manifesto + Portrait */}
      <section className="rf-sec-dark" id="manifest">
        <div className="rf-container rf-asym-grid">
          <div data-rf-reveal>
            <div className="rf-portrait-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/zaur-portrait-2026.webp" alt={de ? "Zaur Hatuev, Gründer von BrandWerkX" : "Zaur Hatuev, founder of BrandWerkX"} />
            </div>
            <div className="rf-portrait-meta">
              <span>Zaur Hatuev</span>
              <span>{de ? "Geretsried / Online" : "Geretsried / Remote"}</span>
            </div>
          </div>

          <div>
            <div className="rf-eyebrow" data-rf-reveal>
              {de ? "Websites für Bau, Logistik & Betriebe /" : "Websites for Trades, Logistics & Local Businesses /"}
            </div>
            <div className="rf-manifesto" data-rf-manifesto>
              {de ? (
                <>
                  <p>Viele Betriebe leisten draußen erstklassige Arbeit, werden aber online übersehen oder wirken mit alten Baukästen kleiner, als sie sind.</p>
                  <p>Ich verbinde eigenständiges Studio-Design mit einer echten Multi-Page-Architektur für Google, Google Maps und ChatGPT. Ohne Umwege über Projektmanager, direkt auf Deutsch, Russisch und Englisch.</p>
                  <p>Nach dem Livegang lasse ich Daten sprechen: 1 Monat Änderungen ist inklusive, und nach 30 Tagen schärfe ich die wichtigsten Suchbegriffe anhand der echten Google Search Console nach.</p>
                </>
              ) : (
                <>
                  <p>Strong businesses often look far smaller online than they really are because of outdated builders or thin single-page sites.</p>
                  <p>I pair distinctive studio craft with a clean multi-page architecture built for Google, Google Maps and ChatGPT. Direct communication with Zaur Hatuev in German, Russian and English.</p>
                  <p>After launch I follow real data: one month of refinements is included, plus a 30-day Search Console keyword review to turn impressions into inquiries.</p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Scroll-Velocity Dynamic Dual Marquee */}
      <section className="rf-marquee-band" aria-label={de ? "Gebaute Projekte und Marken" : "Built projects and brands"}>
        <div className="rf-marquee-skew" data-rf-marquee-skew>
          <div className="rf-marquee-track" data-rf-marquee-track>
            {[...marqueeRow1, ...marqueeRow1].map((name, i) => (
              <span className="rf-marquee-item" key={`r1-${name}-${i}`}>
                {name}
              </span>
            ))}
          </div>
          <div className="rf-marquee-track" data-rf-marquee-track>
            {[...marqueeRow2, ...marqueeRow2].map((name, i) => (
              <span className="rf-marquee-item" key={`r2-${name}-${i}`}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. High-Image Video Device Showreel */}
      <VideoShowreel
        eyebrow={de ? "Live-Showreel · Desktop & Mobil /" : "Live Showreel · Desktop & Mobile /"}
        heading={de ? "Echte Websites in" : "Real websites in"}
        headingEm={de ? "Bewegung" : "motion"}
        sub={
          de
            ? "Keine gekauften Mockups: echte Live-Kundenwebsites und aktuelle Projekt-Vorschauen auf Desktop und Smartphone."
            : "No generic mockups: real live client websites and current project previews on desktop and mobile."
        }
        pauseLabel={de ? "Videos pausieren" : "Pause videos"}
        playLabel={de ? "Videos abspielen" : "Play videos"}
        prevLabel={de ? "Zurück" : "Previous"}
        nextLabel={de ? "Weiter" : "Next"}
        allLabel={de ? "Alle Projekte →" : "All projects →"}
        allHref={`/${locale}/projekte`}
        items={reelItems}
      />

      {/* 5. Portfolio Intro + Signature Expanding Brand-Color Project Rows */}
      <section className="rf-portfolio-intro" id="projekte">
        <div className="rf-container">
          <div className="rf-intro-offset" data-rf-reveal>
            <div className="rf-eyebrow">{de ? "Ausgewählte Arbeiten /" : "Selected Work /"}</div>
            <h2 className="rf-serif-h2">
              {de ? (
                <>
                  Ich sorge dafür, dass Kunden online sehen, wie stark dein Betrieb <em>wirklich</em> ist
                </>
              ) : (
                <>
                  I make sure customers see online how strong your business <em>really</em> is
                </>
              )}
            </h2>
            <p className="rf-intro-sub">
              {de
                ? "Wähle ein Projekt für das Live-Video und alle Eckdaten: Jede Website wird individuell gestaltet, schnell programmiert und gehört komplett dem Kunden."
                : "Select any project for live video and key facts: every website is custom-crafted, fast and 100% client-owned."}
            </p>
          </div>
        </div>
      </section>

      <ProjectRows
        items={projectRows}
        liveBadge={de ? "Live-Video" : "Live video"}
        visitLabel={de ? "Website ansehen" : "Visit site"}
        cursorLabel="VIDEO"
        ariaLabel={de ? "Ausgewählte Projekte" : "Selected Projects"}
      />

      {/* 6. Sharp White Contrast Band: Stats, Google/ChatGPT Showcase, Comparison, Niches, Interactive Wave */}
      <section className="rf-sec-light" id="system" data-nav-light>
        <div className="rf-container rf-light-grid">
          <div data-rf-reveal>
            <div className="rf-light-eyebrow">{de ? "System & Sichtbarkeit /" : "System & Visibility /"}</div>
          </div>

          <div>
            <h2 className="rf-serif-h2" data-rf-reveal>
              {de ? (
                <>
                  Hübsche Vorlagen baut jeder. <em>Messbare Sichtbarkeit</em> ist Handwerk
                </>
              ) : (
                <>
                  Anyone can ship a template. <em>Measurable visibility</em> takes craft
                </>
              )}
            </h2>

            <div className="rf-mega-stats" data-rf-reveal>
              <div className="rf-mega-stat">
                <strong>
                  <em style={{ fontStyle: "normal" }} data-rf-count="1500" data-rf-format="dot">
                    1.500
                  </em>
                  <span>€</span>
                </strong>
                <p>
                  {de
                    ? "Standard-Festpreis ab 1.500 € (Endpreis nach § 19 UStG), ohne Baukasten-Abo."
                    : "Fixed studio pricing from €1,500 (final price under § 19 UStG), zero builder lock-in."}
                </p>
              </div>
              <div className="rf-mega-stat">
                <strong>
                  <em style={{ fontStyle: "normal" }} data-rf-count="3">
                    3
                  </em>
                  <span>×</span>
                </strong>
                <p>
                  {de
                    ? "Sprachen direkt aus einer Hand: Deutsch, Russisch und Englisch ohne Übersetzungsbruch."
                    : "Languages directly from one studio: German, Russian and English."}
                </p>
              </div>
              <div className="rf-mega-stat">
                <strong>
                  <em style={{ fontStyle: "normal" }} data-rf-count="30">
                    30
                  </em>
                  <span>{de ? "T" : "d"}</span>
                </strong>
                <p>
                  {de
                    ? "1 Monat Änderungen inklusive plus echtes Keyword-Update anhand der Google Search Console."
                    : "30 days of adjustments included plus a real Google Search Console keyword update."}
                </p>
              </div>
            </div>

            <VisibilityShowcase lang={locale} />

            {/* 3 Deep Money Niche Links */}
            <div className="rf-light-niches">
              <Link
                href={de ? "/de/webdesign/handwerker" : "/ru/sajt-dlya-stroitelnoj-firmy"}
                className="rf-niche-link"
                data-rf-reveal
              >
                <div>
                  <span className="idx">01 / {de ? "BAU & HANDWERK (DE & RU)" : "TRADES & CONSTRUCTION"}</span>
                  <h3>{de ? "Trockenbau, Renovierung & Ausbau" : "Drywall, Renovation & Trades"}</h3>
                  <p>
                    {de
                      ? "Saubere Leistungs- und Ortsseiten, korrekte deutsche Struktur und hohe Sichtbarkeit im deutschen und russischsprachigen Markt."
                      : "Dedicated service and city pages built to win local leads across Germany."}
                  </p>
                </div>
                <span className="rf-niche-more">{de ? "Branchenseite öffnen →" : "Explore niche →"}</span>
              </Link>

              <Link
                href={de ? "/de/webdesign/logistik-und-transport" : "/de/webdesign/logistik-und-transport"}
                className="rf-niche-link"
                data-rf-reveal
              >
                <div>
                  <span className="idx">02 / {de ? "B2B-LOGISTIK & UMZUG" : "B2B LOGISTICS & MOVING"}</span>
                  <h3>{de ? "Spedition, Lager & Umzug" : "Warehousing, Transport & Moving"}</h3>
                  <p>
                    {de
                      ? "Spezialisierte Nischenseiten für Werkvertrag, Lagerlogistik und Umzug, optimiert für Google und ChatGPT-Empfehlungen."
                      : "Deep multi-page authority for contract logistics, hauling and moving companies."}
                  </p>
                </div>
                <span className="rf-niche-more">{de ? "Logistik-Referenzen →" : "Logistics page →"}</span>
              </Link>

              <Link
                href={de ? "/de/webdesign/geretsried" : "/en/leistungen"}
                className="rf-niche-link"
                data-rf-reveal
              >
                <div>
                  <span className="idx">03 / {de ? "OBERLAND & LOKALE STUDIOS" : "MUNICH, OBERLAND & REMOTE"}</span>
                  <h3>{de ? "Werkstätten, Beauty & Region" : "Workshops, Studios & Local SEO"}</h3>
                  <p>
                    {de
                      ? "Direkter Kontakt in Geretsried, Wolfratshausen, Bad Tölz, München und bundesweit online, verzahnt mit dem Google-Profil."
                      : "Direct contact from Geretsried near Munich and remote nationwide across Germany."}
                  </p>
                </div>
                <span className="rf-niche-more">{de ? "Region Geretsried →" : "Services & pricing →"}</span>
              </Link>
            </div>
          </div>
        </div>
        <canvas id="rf-wave-canvas" className="rf-wave-canvas" aria-hidden="true" />
      </section>

      {/* 7. 5.0 Google Proof, 3D Architecture Visual & Real Testimonials */}
      <section className="rf-sec-dark" aria-labelledby="h-proof">
        <div className="rf-container rf-proof-grid">
          <div data-rf-reveal>
            <div className="rf-layers-art">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/bx-layers-3d.jpg"
                alt={de ? "Drei skulpturale Ebenen aus Rauchglas und Titan für Design, SEO und KI" : "Three sculptural smoked glass and titanium layers representing Design, SEO and AI"}
              />
            </div>
            <div className="rf-portrait-meta">
              <span>{de ? "01 Design · 02 Google & Maps · 03 ChatGPT" : "01 Design · 02 Google & Maps · 03 ChatGPT"}</span>
              <span>{de ? "Eigener Code" : "Custom Code"}</span>
            </div>
          </div>

          <div data-rf-reveal>
            <a
              href="https://maps.google.com/?cid=4512427930786508724"
              target="_blank"
              rel="noopener noreferrer"
              className="rf-rating-pill"
              style={{ textDecoration: "none" }}
            >
              <span aria-hidden="true">★★★★★</span>
              <span>{de ? "5,0 Google-Bewertung · 9 echte Kundenstimmen ↗" : "5.0 Google Rating · 9 verified reviews ↗"}</span>
            </a>
            <h2 id="h-proof" className="rf-serif-h2" style={{ fontSize: "clamp(28px, 3.2vw, 44px)" }}>
              {de ? (
                <>
                  Vertrauen entsteht durch <em>echte Arbeit</em>
                </>
              ) : (
                <>
                  Trust comes from <em>proven work</em>
                </>
              )}
            </h2>

            <div className="rf-quotes-stack">
              <figure className="rf-quote-card">
                <blockquote lang="de">
                  &ldquo;Wir sind mit unserer neuen Website rundum zufrieden. BrandWerkX hat von der ersten Idee bis zum fertigen Ergebnis mitgedacht, war schnell erreichbar und hat alles zuverlässig umgesetzt. Absolute Empfehlung.&rdquo;
                </blockquote>
                <figcaption>MRG Trans &amp; Logistik GmbH · Hamburg</figcaption>
              </figure>
              <figure className="rf-quote-card">
                <blockquote lang="de">
                  &ldquo;Zaur hat genau das geliefert, was ich wollte, und noch mehr. Die Website sieht professionell aus und kommt bei meinen Kunden super an.&rdquo;
                </blockquote>
                <figcaption>Zaira K. · Inhaberin Zaira Beauty Face, Geretsried</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Multi-Page Internal Linking Grid (SEO & Crawl Power for All Money Pages) */}
      {de && (
        <section className="v3-sec" aria-labelledby="h-nischen">
          <div className="rf-container">
            <div className="v3-sec-head" data-rf-reveal>
              <span className="num">Branchen, Regionen &amp; Ratgeber</span>
              <h2 id="h-nischen">Gezielte Seiten statt allgemeiner Visitenkarte</h2>
              <p>
                Jede Branche und jede Region hat eigene Suchbegriffe. Hier geht es direkt zu den jeweiligen Detailseiten, inklusive KI-Lösungen und meinem russischsprachigen Bereich.
              </p>
            </div>
            <nav className="v3-links" aria-label="Webdesign nach Branche, Region und Thema">
              {[
                ["/de/webdesign/handwerker", "Website für Handwerker & Bau", "Branche"],
                ["/de/webdesign/logistik-und-transport", "Website für Logistik & Transport", "Branche"],
                ["/de/webdesign/umzugsunternehmen", "Website für Umzugsunternehmen", "Branche"],
                ["/de/webdesign/kosmetikstudio", "Website für Kosmetikstudios", "Branche"],
                ["/de/webdesign/geretsried", "Webdesign Geretsried", "Region"],
                ["/de/webdesign/oberland", "Wolfratshausen & Bad Tölz", "Region"],
                ["/de/webdesign/muenchen", "Webdesign München", "Region"],
                ["/de/webdesign/website-kosten", "Was kostet eine Website?", "Ratgeber"],
                ["/de/webdesign/seo-optimierung", "SEO & ChatGPT-Sichtbarkeit", "Ratgeber"],
                ["/de/webdesign/website-erstellen-lassen", "Website erstellen lassen", "Ratgeber"],
                ["/de/loesungen", "KI-Assistenten & Automatisierung", "Lösungen"],
                ["/ru", "Разработка сайтов в Германии (RU)", "По-русски"],
              ].map(([href, label, kind]) => (
                <Link key={href} href={href}>
                  {label}
                  <span>{kind} →</span>
                </Link>
              ))}
            </nav>
          </div>
        </section>
      )}

      {/* 9. Compact FAQ + FAQPage JSON-LD */}
      <section className="v3-sec" id="faq" aria-labelledby="h-home-faq">
        <div className="rf-container">
          <div className="v3-sec-head v3-sec-head-sm" data-rf-reveal>
            <span className="num">FAQ</span>
            <h2 id="h-home-faq">{de ? "Kurz gefragt" : "Quick answers"}</h2>
          </div>
          <Faq label={de ? "Häufige Fragen" : "Common questions"} items={faqItems} jsonLd={de} />
        </div>
      </section>

      {/* 10. Signature Dual Spotlight CTA Cards + Direct Inquiry Form */}
      <section className="rf-cta-section" id="preise">
        <div className="rf-container">
          <div className="rf-dual-cta">
            <Link href={`/${locale}/leistungen`} className="rf-cta-card secondary" data-rf-reveal data-cursor-pill={de ? "PREISE" : "PRICES"}>
              <div>
                <div className="rf-cta-top">
                  <span>{de ? "Leistungen & Rahmen" : "Scope & pricing"}</span>
                  <span>§ 19 UStG</span>
                </div>
                <h2>{de ? "Klarer Rahmen" : "Clear scope"}</h2>
                <ul className="rf-cta-list">
                  <li>
                    {de ? "Unternehmens-Website: " : "Company website: "}
                    <strong>{de ? "ab 1.500 € pauschal" : "from €1,500 fixed"}</strong>
                  </li>
                  <li>
                    {de ? "B2B / Mehrsprachig: " : "B2B / Multilingual: "}
                    <strong>{de ? "ab 2.500 € (Festpreis)" : "from €2,500 (fixed)"}</strong>
                  </li>
                  <li>
                    {de ? "Betreuung & Statistik: " : "Care & analytics: "}
                    <strong>{de ? "optional ab 69 € / Mon." : "optional from €69 / mo"}</strong>
                  </li>
                  <li>
                    {de ? "Domain & Hosting: " : "Domain & hosting: "}
                    <strong>{de ? "immer in deinem Konto" : "always in your account"}</strong>
                  </li>
                </ul>
              </div>
              <div className="rf-cta-foot">
                <span>{de ? "Alle Leistungen ansehen" : "See all services"}</span>
                <span>→</span>
              </div>
            </Link>

            <a
              href={`https://wa.me/491728471641?text=${encodeURIComponent(
                de
                  ? "Hallo Zaur, ich interessiere mich für eine neue Website von BrandWerkX."
                  : "Hi Zaur, I would like to discuss a new website from BrandWerkX."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rf-cta-card primary"
              data-rf-reveal
              data-cursor-pill="WHATSAPP"
            >
              <div>
                <div className="rf-cta-top">
                  <span>{de ? "Direkter Draht · ohne Umweg" : "Direct line · no middlemen"}</span>
                  <span>DE / RU / EN</span>
                </div>
                <h2>{de ? "Direkt per WhatsApp" : "Message on WhatsApp"}</h2>
                <p style={{ marginTop: 18, maxWidth: 520, fontSize: 17, color: "rgba(255,255,255,0.9)" }}>
                  {de
                    ? "Schreib mir kurz deinen Betrieb oder schick deine jetzige URL. Ich prüfe deine Sichtbarkeit bei Google und ChatGPT und melde mich persönlich."
                    : "Send me your business name or current URL. I review your Google and ChatGPT visibility and reply personally."}
                </p>
              </div>
              <div className="rf-cta-foot">
                <span>{de ? "WhatsApp öffnen (+49 172 8471641)" : "Open WhatsApp (+49 172 8471641)"}</span>
                <span>↗</span>
              </div>
            </a>
          </div>

          <QuickInquiryForm lang={locale} />
        </div>
      </section>
    </div>
  );
}
