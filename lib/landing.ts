/**
 * Inhalte der SEO-Landingpages unter /de/webdesign/<slug>.
 * Keyword-Schutz (PR #26 / Search Console): Alle bisherigen Slugs, Titel-Keywords und FAQs
 * (u. a. „Webdesign Geretsried“ und „Ist BrandWerkX eine Webdesign-Agentur aus Geretsried?“)
 * bleiben erhalten. Preise einheitlich auf Option A (ab 1.500 € pauschal, § 19 UStG).
 * Neu: /de/webdesign/umzugsunternehmen.
 */
export type LandingKind = 'leistung' | 'branche' | 'ort';

export interface LandingFaq {
  q: string;
  a: string;
}

export interface LandingSection {
  title: string;
  text?: string;
  bullets?: string[];
}

export interface LandingPage {
  slug: string;
  kind: LandingKind;
  label: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sections: LandingSection[];
  faqs: LandingFaq[];
  related: string[];
}

export const PHONE_DISPLAY = '0172 8471641';
export const PHONE_TEL = '+491728471641';

export const KIND_LABEL: Record<LandingKind, string> = {
  leistung: 'Leistungen',
  branche: 'Branchen',
  ort: 'Regionen',
};

export const landingPages: LandingPage[] = [
  // ---------------------------------------------------------------- Leistungen
  {
    slug: 'website-erstellen-lassen',
    kind: 'leistung',
    label: 'Website erstellen lassen',
    metaTitle: 'Website erstellen lassen | ohne Baukasten ab 1.500 €',
    metaDescription:
      'Website erstellen lassen ab 1.500 € pauschal: individuelles Webdesign von BrandWerkX aus Geretsried für Google, Maps und ChatGPT. Ohne Baukasten-Abo, 1 Monat Änderungen inklusive.',
    eyebrow: 'Website erstellen lassen',
    h1: 'Website erstellen lassen: individuell gebaut für Google und ChatGPT',
    intro:
      'BrandWerkX baut Websites für Handwerker, Bau-, Logistik- und lokale Betriebe ohne Baukasten. Du bekommst ein eigenständiges Design, eine saubere Multi-Page-Struktur für Google und ChatGPT sowie 1 Monat Änderungen inklusive, ab 1.500 € pauschal (Endpreis nach § 19 UStG). Dein fester Ansprechpartner ist Zaur Hatuev aus Geretsried.',
    sections: [
      {
        title: 'Was du statt eines Baukastens bekommst',
        bullets: [
          'Eigenständiges Studio-Design statt austauschbarer Standardvorlage.',
          'Gezielte Leistungs- und Ortsseiten statt eines schwachen One-Pagers.',
          'Schnelle statische Auslieferung, lokale Schriften (DSGVO-freundlich) und saubere Schema-Daten für Google und KI-Suche.',
          'Domain und Hosting liegen direkt in deinem eigenen Konto, ohne monatliches Baukasten-Abo.',
        ],
      },
      {
        title: 'So läuft es ab',
        bullets: [
          'Kurzes Erstgespräch per Telefon, Video oder WhatsApp auf Deutsch oder Russisch.',
          'Analyse deiner Branche und Vorschlag für Design und Seitenstruktur.',
          'Bau, Prüfung per Vorschau-Link und sauberer Livegang inkl. Search Console und Bing Webmaster.',
          'Übergabe mit 1 Monat kostenfreien Änderungen und 30-Tage-Keyword-Update anhand echter Suchdaten.',
        ],
      },
      {
        title: 'Klarer Rahmen ohne Kleingedrucktes',
        text: 'Eine Standard-Unternehmens-Website startet bei 1.500 € pauschal. Größere B2B- oder mehrsprachige Websites kalkuliere ich vorab zum festen Preis. Als Kleinunternehmer nach § 19 UStG weise ich keine Umsatzsteuer aus. Optionale laufende Betreuung und SEO-Nachschärfung gibt es ab 69 € pro Monat.',
      },
    ],
    faqs: [
      { q: 'Was kostet es, eine Website erstellen zu lassen?', a: 'Eine individuelle Unternehmens-Website startet bei 1.500 € pauschal. Größere B2B- oder mehrsprachige Projekte kalkuliere ich vor dem Start zum Festpreis. Optionale Betreuung und SEO-Updates kosten ab 69 € pro Monat. Alle Preise sind Endpreise ohne Umsatzsteuer nach § 19 UStG.' },
      { q: 'Wie lange dauert es, bis die Website online ist?', a: 'Je nach Umfang dauert eine fertige Website in der Regel 1 bis 2 Wochen, sobald Kerninfos und Entwurfsfreigabe stehen.' },
      { q: 'Muss ich Texte und Bilder selbst liefern?', a: 'Du lieferst Logo, Kerninfos und vorhandene Fotos. Daraus schreibe ich die kompletten Seitentexte auf Deutsch, Russisch oder Englisch. Wenn Fotos fehlen, klären wir gemeinsam eine ehrliche, hochwertige Bildlösung.' },
      { q: 'Gehört mir die Website nach der Übergabe?', a: 'Ja, zu 100 %. Domain, Hosting und Code gehören dir. Dazu bekommst du 1 Monat Änderungen inklusive und kannst danach frei entscheiden, ob du eine laufende Betreuung wünschst.' },
    ],
    related: ['website-kosten', 'seo-optimierung', 'handwerker', 'geretsried'],
  },
  {
    slug: 'website-kosten',
    kind: 'leistung',
    label: 'Was kostet eine Website?',
    metaTitle: 'Was kostet eine Website? Preise ab 1.500 € klar erklärt',
    metaDescription:
      'Was kostet eine Website für Betriebe wirklich? Festpreis ab 1.500 € (§ 19 UStG), laufende Kosten für Domain & Hosting im eigenen Konto und was im Paket steckt.',
    eyebrow: 'Preise & Kosten',
    h1: 'Was kostet eine Website? Die Preise im Überblick',
    intro:
      'Eine individuell gestaltete Unternehmens-Website ohne Baukasten kostet bei BrandWerkX ab 1.500 € pauschal (Endpreis ohne Umsatzsteuer nach § 19 UStG). Größere B2B- oder mehrsprachige Websites bekommen vorab ein festes Angebot. Optionale Betreuung startet bei 69 € pro Monat.',
    sections: [
      {
        title: 'Einmalige Kosten',
        bullets: [
          'Unternehmens-Website (Standard, 5 bis 10 Seiten): ab 1.500 € pauschal inkl. Design, SEO-/KI-Basis, Impressum/Datenschutz-Einbau und 1 Monat Änderungen.',
          'Mehrsprachige oder große B2B-Website (20 bis 60+ Seiten): ab 2.500 € (typischerweise 2.500 bis 5.000 € zum Festpreis nach Erstgespräch).',
          'Google-Unternehmensprofil einrichten und optimieren: einmalig 149 €.',
          'Speed-Optimierung für bestehende Websites: einmalig 199 €.',
        ],
      },
      {
        title: 'Laufende Kosten',
        bullets: [
          'Domain: läuft direkt auf deinem Namen (für .de in der Regel rund 10 bis 15 € pro Jahr).',
          'Hosting: für schnelle statische Websites auf Cloudflare oft 0 € laufende Hostinggebühr.',
          'Laufende Betreuung, Änderungen und Statistik-Auswertung (optional): ab 69 € pro Monat.',
        ],
      },
      {
        title: 'Worauf du beim Preisvergleich achten solltest',
        text: 'Billige Baukasten-Lockangebote binden dich oft über Jahre an monatliche Gebühren, liefern kaum Google-Sichtbarkeit und gehören dir nicht. Prüfe immer Festpreis, Seitentiefe, mobile Ladezeit, Eigentum an Domain und Code sowie echte Nachbetreuung nach 30 Tagen. Alle BrandWerkX-Preise sind Endpreise nach § 19 UStG.',
      },
    ],
    faqs: [
      { q: 'Warum lohnt sich eine individuelle Website ab 1.500 € gegenüber einem Baukasten?', a: 'Du zahlst einmalig statt endloser Baukasten-Abos, bekommst eine auf echte Suchbegriffe aufgebaute Multi-Page-Struktur, maximale Ladegeschwindigkeit und volle Unabhängigkeit.' },
      { q: 'Gibt es versteckte Kosten?', a: 'Nein. Der Festpreis und alle enthaltenen Seiten stehen schriftlich vor dem Start fest.' },
      { q: 'Wird Umsatzsteuer aufgeschlagen?', a: 'Nein. Als Kleinunternehmer nach § 19 UStG weise ich keine Umsatzsteuer aus. Die genannten Preise sind Endpreise.' },
    ],
    related: ['website-erstellen-lassen', 'seo-optimierung', 'landingpage-erstellen'],
  },
  {
    slug: 'seo-optimierung',
    kind: 'leistung',
    label: 'SEO-Optimierung',
    metaTitle: 'SEO & ChatGPT-Sichtbarkeit für kleine Unternehmen',
    metaDescription:
      'SEO-Optimierung für Handwerker, Bau und Logistik: Technik, Multi-Page-Inhalte, Google-Profil, Bing und ChatGPT-Empfehlungen. Betreuung ab 69 € pro Monat.',
    eyebrow: 'SEO & KI-Sichtbarkeit',
    h1: 'SEO-Optimierung für kleine Unternehmen bei Google und ChatGPT',
    intro:
      'Bei BrandWerkX ist SEO kein Zusatz, sondern das Fundament jeder Website: saubere Multi-Page-Struktur, schnelle Ladezeit, lokale Signale, Bing-Indexierung und klare Fakten für ChatGPT. Nach 30 Tagen werten wir die Google Search Console aus und schärfen gezielt nach. Laufende Begleitung ab 69 € pro Monat.',
    sections: [
      {
        title: 'Was ich optimiere',
        bullets: [
          'Technik: Seitentitel, Beschreibungen, saubere URLs, Sitemap, hreflang bei Mehrsprachigkeit und mobile Geschwindigkeit.',
          'Inhalte: eigene Seiten für echte Suchanfragen statt allgemeiner Floskeln, z. B. Gewerk + Ort oder konkrete B2B-Leistungen.',
          'Lokale Sichtbarkeit: einheitliche Angaben zu Name, Adresse und Telefon sowie ein optimiertes Google-Unternehmensprofil.',
          'KI-Suche (GEO): strukturierte Schema-Daten, Bing Webmaster & IndexNow sowie eine saubere llms.txt, damit ChatGPT und Perplexity dich korrekt empfehlen.',
        ],
      },
      {
        title: 'Einrichtung von Search Console und Bing',
        text: 'Ich richte Google Search Console und Bing Webmaster Tools für deine Domain ein, reiche die Sitemap ein und zeige dir nach 30 Tagen, welche Suchbegriffe wirklich Impressionen und Klicks bringen. Ganz ohne Cookie-Banner.',
      },
      {
        title: 'Ehrlich gesagt',
        text: 'Niemand kann Platz 1 bei Google garantieren. Was ich garantiere, ist eine saubere technische Grundlage, gezielte Nischenseiten und echte Daten, anhand derer wir systematisch verbessern.',
      },
    ],
    faqs: [
      { q: 'Was kostet SEO-Optimierung?', a: 'Bei jeder neuen Website ab 1.500 € ist die komplette SEO- und KI-Grundlage plus 30-Tage-Keyword-Update enthalten. Laufende SEO-Begleitung und Wartung gibt es optional ab 69 € pro Monat.' },
      { q: 'Wie schnell sehe ich Ergebnisse?', a: 'Technische Verbesserungen und Indexierung greifen oft nach wenigen Wochen; stabile Google-Rankings bauen sich über 1 bis 6 Monate messbar auf.' },
      { q: 'Brauche ich ein Google-Unternehmensprofil?', a: 'Für lokale Suchen ist es einer der stärksten Hebel. Ich prüfe mit dir die Berechtigung und richte das Profil sauber ein.' },
      { q: 'Optimierst du auch für ChatGPT und KI-Suche?', a: 'Ja. Einheitliche Fakten, Schema.org, Bing-Indexierung und eine gepflegte llms.txt sorgen dafür, dass KI-Systeme dein Angebot sauber erfassen und zitieren.' },
    ],
    related: ['website-kosten', 'handwerker', 'geretsried', 'muenchen'],
  },
  {
    slug: 'landingpage-erstellen',
    kind: 'leistung',
    label: 'Landingpage erstellen',
    metaTitle: 'Landingpage erstellen lassen | schnell, mobil, auf Anfragen ausgelegt',
    metaDescription:
      'Landingpage erstellen lassen: eine fokussierte Angebotsseite mit klarem Aufruf zur Anfrage. Blitzschnell geladen, mobil optimiert und sauber strukturiert.',
    eyebrow: 'Landingpage',
    h1: 'Landingpage erstellen lassen',
    intro:
      'Eine Landingpage bündelt alle Argumente für ein klares Angebot auf einer fokussierten Seite: Anfrage, Anruf oder Termin. BrandWerkX baut schnelle, mobil optimierte Landingpages und komplette Multi-Page-Websites ab 1.500 € pauschal ohne Baukasten.',
    sections: [
      {
        title: 'Wann sich eine Landingpage lohnt',
        bullets: [
          'Du bewirbst eine konkrete Einzelleistung oder regionale Aktion.',
          'Du schaltest Google Ads und brauchst eine schnelle Zielseite mit hoher Abschlussrate.',
          'Du willst eine bestehende Website um gezielte Branchen- oder Angebotsseiten erweitern.',
        ],
      },
      {
        title: 'Was auf eine starke Landingpage gehört',
        bullets: [
          'Eine klare Überschrift, die Leistung und Nutzen in einem Satz nennt.',
          'Echte Beweise: Projektbilder, Videos, Bewertungen und ein nachvollziehbarer Ablauf.',
          'Direkte Kontaktwege: kurzes Formular, Telefon und WhatsApp mit einem Fingertipp.',
        ],
      },
    ],
    faqs: [
      { q: 'Was ist der Unterschied zwischen Landingpage und mehrseitiger Website?', a: 'Eine Landingpage fokussiert auf ein einziges Angebot. Für dauerhafte Google- und ChatGPT-Sichtbarkeit über mehrere Suchbegriffe empfehle ich immer eine mehrseitige Struktur.' },
      { q: 'Wie lange dauert eine Landingpage?', a: 'Sobald Infos und Freigabe da sind, ist die Seite in wenigen Werktagen einsatzbereit.' },
      { q: 'Kann ich später um weitere Branchen- und Ortsseiten erweitern?', a: 'Ja. Der Code bleibt sauber modular, sodass jederzeit weitere Zielseiten ergänzt werden können.' },
    ],
    related: ['website-erstellen-lassen', 'website-kosten', 'kosmetikstudio'],
  },

  // ----------------------------------------------------------------- Branchen
  {
    slug: 'handwerker',
    kind: 'branche',
    label: 'Website für Handwerker & Bau',
    metaTitle: 'Website für Handwerker & Bau | Anfragen statt Visitenkarte',
    metaDescription:
      'Website für Handwerker, Trockenbau, Renovierung und Bauunternehmen: mobil optimiert, lokal bei Google und ChatGPT auffindbar, auf Deutsch und Russisch.',
    eyebrow: 'Für Handwerk & Bau',
    h1: 'Website für Handwerker und Baubetriebe: gefunden werden, wenn der Kunde sucht',
    intro:
      'Wer einen Trockenbauer, Renovierungsbetrieb, Klempner oder Elektriker braucht, sucht am Handy und kontaktiert den ersten seriösen Betrieb. BrandWerkX baut Handwerker- und Bau-Websites ab 1.500 € pauschal, die schnell laden, Gewerke und Einzugsgebiet klar benennen und Anfragen per WhatsApp oder Anruf in Sekunden möglich machen.',
    sections: [
      {
        title: 'Was eine starke Handwerker-Website leisten muss',
        bullets: [
          'Eigene Leistungsseiten pro Gewerk und Region, z. B. Trockenbau, Türen, Böden, Sanitär oder Notdienst plus Städte im Umkreis.',
          'Eigener Bereich für Firmenkunden und Hausverwaltungen neben Privatkunden.',
          'Telefonnummer, WhatsApp und kurzes Anfrageformular auf jeder Seite mit einem Tipp erreichbar.',
          'Saubere deutsche Fachtexte, auf Wunsch zusätzlich mehrsprachig (Deutsch, Russisch, Ukrainisch, Englisch).',
          'Technisch korrekter Einbau von Impressum, Datenschutz und lokalen Schriften.',
        ],
      },
      {
        title: 'Referenzen aus Bau und Werkstatt',
        text: 'Für TanKarDar UG (Trockenbau, Türen und Innenausbau im Raum Bonn und Köln) entstand eine viersprachige Website mit Spachtelstufen-Tabelle, Firmenkunden-Bereich und Google-Profil. Für SM Team DPF & Kat in Geretsried zeigt dpfkat.de echte Videos aus der eigenen Anlage mit klarem Festpreis.',
      },
      {
        title: 'Lokal gefunden werden',
        text: 'Handwerk ist regional. Jede Website bekommt saubere Titel mit Gewerk und Ort, einheitliche Firmendaten und optional (als zubuchbares Extra für 149 € einmalig) ein voll eingerichtetes Google-Unternehmensprofil.',
      },
    ],
    faqs: [
      { q: 'Was kostet eine Website für Handwerker oder eine Baufirma?', a: 'Eine individuelle Unternehmens-Website startet bei 1.500 € pauschal (§ 19 UStG, keine Umsatzsteuer). Mehrsprachige Seiten oder große Leistungsstrukturen kalkuliere ich fair vorab im Festpreisangebot.' },
      { q: 'Muss ich mich um Domain, Hosting oder Technik kümmern?', a: 'Nein. Ich begleite dich Schritt für Schritt beim Einrichten von Domain, E-Mail und Google-Profil, sodass am Ende alles sauber auf deinem eigenen Konto liegt.' },
      { q: 'Kann ich meine Telefonnummer direkt per WhatsApp verknüpfen?', a: 'Ja. Ein direkter WhatsApp- und Anruf-Button gehört bei Handwerker- und Bau-Websites zum Standard.' },
      { q: 'Hilft die Website bei der Suche in meinem Ort?', a: 'Ja, durch gezielte Gewerk- und Ortsseiten sowie ein starkes Google-Profil. Nach 30 Tagen schärfe ich die Suchbegriffe anhand der Google Search Console nach.' },
    ],
    related: ['website-erstellen-lassen', 'seo-optimierung', 'geretsried', 'muenchen'],
  },
  {
    slug: 'kosmetikstudio',
    kind: 'branche',
    label: 'Website für Kosmetikstudios',
    metaTitle: 'Website für Kosmetikstudios und Beauty-Betriebe',
    metaDescription:
      'Website für Kosmetikstudios, Massage und Beauty-Betriebe: lebendige Videos, klare Behandlungen, Terminanfrage per WhatsApp. Referenzen: Zaira Beauty Face und Jira.',
    eyebrow: 'Für Beauty & Kosmetik',
    h1: 'Website für Kosmetikstudios und Beauty-Betriebe',
    intro:
      'Ein Beauty- oder Massage-Studio verkauft Vertrauen und Atmosphäre. BrandWerkX gestaltet lebendige Websites mit bewegten Videoszenen, übersichtlichen Behandlungs- und Preisseiten sowie direkter WhatsApp-Terminanfrage ab 1.500 € pauschal. Referenzen sind Zaira Beauty Face und Jira\'s Thaimassage in Geretsried.',
    sections: [
      {
        title: 'Was ein Kosmetikstudio auf der Website braucht',
        bullets: [
          'Eigene Behandlungsseiten (z. B. Aquafacial, Microneedling, Lashlifting, Massage) für lokale Google-Suchen.',
          'Lebendige Videos und echte Atmosphäre statt kühler Stockbilder.',
          'Klare Preise und Terminanfrage per WhatsApp, Telefon oder Formular in Sekunden.',
          'Perfekte mobile Darstellung, denn fast alle Kundinnen öffnen die Website am Smartphone.',
        ],
      },
      {
        title: 'Referenzen: Zaira Beauty Face & Jira\'s Thaimassage',
        text: 'Für Zaira Beauty Face habe ich Rebranding und Website aus einer Hand gebaut. Für Jira\'s Thaimassage entstand eine stimmungsvolle Markenwelt im Abendlicht mit Videoschleifen und sieben gezielten SEO-Unterseiten.',
      },
    ],
    faqs: [
      { q: 'Was kostet eine Website für ein Kosmetikstudio?', a: 'Eine individuell gestaltete Studio-Website startet bei 1.500 € pauschal (Endpreis nach § 19 UStG) inklusive 1 Monat Änderungen.' },
      { q: 'Wer ändert später meine Preise und Behandlungen?', a: 'Im ersten Monat übernehme ich Änderungen kostenfrei; danach kannst du Anpassungen selbst vornehmen oder optional das Betreuungspaket ab 69 € pro Monat nutzen.' },
      { q: 'Ist die Website mit Instagram und Google Maps verknüpfbar?', a: 'Ja. Instagram, WhatsApp und dein Google-Unternehmensprofil greifen nahtlos ineinander, ganz ohne lästigen Cookie-Banner.' },
    ],
    related: ['website-erstellen-lassen', 'landingpage-erstellen', 'geretsried', 'muenchen'],
  },
  {
    slug: 'logistik-und-transport',
    kind: 'branche',
    label: 'Website für Logistik & Transport',
    metaTitle: 'Website für Logistik, Lager und Transport',
    metaDescription:
      'B2B-Websites für Logistik-, Lager- und Transportunternehmen: Werkvertrag, klare Leistungen, interaktive Tools und SEO/KI-Struktur. Referenzen: MRG, IP, MH, Olymp.',
    eyebrow: 'Für Logistik & Transport',
    h1: 'Website für Logistik, Lager und Transport',
    intro:
      'Logistik- und Transportunternehmen gewinnen B2B-Aufträge, wenn Werkvertrag, Leistungen, Einsatzgebiet und Nachweise auf den ersten Blick überzeugen. BrandWerkX baut individuelle Logistik-Websites ab 1.500 € pauschal. Referenzen sind MRG Trans & Logistik (Hamburg), IP Logistik (Gütersloh), MH Logistik (Herford) und Olymp Dienstleistung (Hamburg).',
    sections: [
      {
        title: 'Was eine B2B-Logistik-Website zeigen sollte',
        bullets: [
          'Konkrete Nischenseiten: Containerentladung, Kommissionierung, Lagerlogistik im Werkvertrag, Verpackung, Staplerpersonal.',
          'Saubere rechtliche Abgrenzung (Werkvertrag vs. Arbeitnehmerüberlassung nach § 1 AÜG) und sichtbare Nachweise wie TÜV oder GVP.',
          'Interaktive Helfer wie Container-Rechner oder klare Einsatzgebiets-Karten.',
          'Strukturierte Fakten und llms.txt, damit Entscheider dich auch über ChatGPT und KI-Suchen finden.',
        ],
      },
      {
        title: 'Erprobte Referenzen in der Logistik',
        text: 'Von 50+ B2B-Leistungs- und Ratgeberseiten bei MRG Trans & Logistik über den Container-Rechner von IP Logistik bis zum Personal-Relaunch von MH Logistik und Olymp Dienstleistung: Alle Branchen-Besonderheiten sind eingespielt.',
      },
    ],
    faqs: [
      { q: 'Was kostet eine Website für ein Logistikunternehmen?', a: 'Eine kompakte Unternehmens-Website startet bei 1.500 € pauschal. Umfangreiche B2B-Plattformen mit 30 bis 60 Leistungs- und Ortsseiten bekommen vorab ein transparentes Festpreisangebot.' },
      { q: 'Kann eine Bewerber- und Jobseite für Lagerpersonal integriert werden?', a: 'Ja. Kurzbewerbungen vom Smartphone ohne Lebenslauf-Hürde und Google-for-Jobs-Auszeichnung sind erprobt.' },
      { q: 'Kann die Website mehrsprachig gebaut werden?', a: 'Ja, auf Deutsch, Englisch, Russisch und weiteren Sprachen mit sauberem hreflang.' },
    ],
    related: ['umzugsunternehmen', 'website-kosten', 'seo-optimierung', 'muenchen'],
  },
  {
    slug: 'umzugsunternehmen',
    kind: 'branche',
    label: 'Website für Umzugsunternehmen',
    metaTitle: 'Website für Umzugsunternehmen | mehr Anfragen vor Ort',
    metaDescription:
      'Website für Umzugsunternehmen und Entrümpelung: mobile 5-Schritte-Anfrage, eigene Seiten für Halteverbot & Firmenumzug, Google-Profil. Referenzen: Flott Umzug & SM Team.',
    eyebrow: 'Für Umzug & Entrümpelung',
    h1: 'Website für Umzugsunternehmen: schneller zur qualifizierten Anfrage',
    intro:
      'Wer einen Umzug plant, vergleicht am Handy zwei oder drei Anbieter und schickt dort eine Anfrage ab, wo Leistungen, Vertrauen und Anfrageweg sofort klar sind. BrandWerkX baut schnelle Umzugs-Websites ab 1.500 € pauschal, erprobt bei Flott Umzug & Transport (Bielefeld) und SM Team Umzug (Geretsried).',
    sections: [
      {
        title: 'Warum Umzugs-Websites mit Nischenseiten gewinnen',
        bullets: [
          'Eigene Seiten für Privatumzug, Firmenumzug, Fernumzug, Seniorenumzug, Möbelmontage, Entrümpelung und Halteverbotszone.',
          'Strukturierte mobile Umzugsanfrage (Start, Ziel, Etage, Fläche, Wunschtermin), damit du direkt kalkulieren kannst statt zehnmal nachzufragen.',
          'Echte Einsatzfotos und sichtbare Google-Bewertungen statt austauschbarer Stockbilder.',
          'Verzahnung mit deinem Google-Unternehmensprofil, Bewertungs-Kurzlink und Bing Places.',
        ],
      },
      {
        title: 'Referenzen aus dem Umzugsalltag',
        text: 'Für Flott Umzug & Transport in Bielefeld entstanden neues Logo, eine 5-Schritte-Anfrage und eigene Leistungsseiten. Für SM Team Umzug in Geretsried stehen echte Teamfotos und der Anruf mit einem Fingertipp im Fokus.',
      },
    ],
    faqs: [
      { q: 'Was kostet eine Website für ein Umzugsunternehmen?', a: 'Eine individuelle Umzugs-Website mit eigenen Leistungsseiten, mobilem Anfrageformular und SEO-Basis startet bei 1.500 € pauschal (Endpreis nach § 19 UStG).' },
      { q: 'Hilfst du auch beim Google-Unternehmensprofil und Bewertungen?', a: 'Ja, als optionales Extra für 149 € einmalig optimiere ich Kategorien, Leistungen und Einzugsgebiet und richte dir einen einfachen Kurzlink ein, mit dem Kunden nach dem Umzug in 20 Sekunden bewerten können.' },
      { q: 'Kann die Umzugs-Website auf Deutsch und Russisch erscheinen?', a: 'Ja, zweisprachige Websites für Umzug und Transport sind jederzeit möglich.' },
    ],
    related: ['logistik-und-transport', 'website-kosten', 'seo-optimierung', 'geretsried'],
  },

  // -------------------------------------------------------------------- Orte
  {
    slug: 'geretsried',
    kind: 'ort',
    label: 'Webdesign Geretsried',
    metaTitle: 'Webdesign Geretsried | Websites & SEO für Betriebe im Oberland',
    metaDescription:
      'Webdesign & SEO in Geretsried von Zaur Hatuev: individuelle Websites für Betriebe im Oberland ab 1.500 € pauschal, Google & ChatGPT inklusive.',
    eyebrow: 'Webdesign & SEO Geretsried',
    h1: 'Webdesign aus Geretsried für Betriebe im Oberland',
    intro:
      'BrandWerkX sitzt in Geretsried (Steiner Ring 64, 82538 Geretsried). Als Webdesigner vor Ort baue ich individuelle Websites und lokales SEO für Handwerker, Werkstätten, Studios und Unternehmen aus Geretsried, Wolfratshausen, Bad Tölz und München, ab 1.500 € pauschal inklusive SEO- und KI-Grundlage.',
    sections: [
      {
        title: 'Warum ein Webdesigner aus der Region',
        bullets: [
          'Ich kenne Geretsried, das Oberland und die lokalen Suchbegriffe, mit denen Kunden hier nach Betrieben suchen.',
          'Dein Ansprechpartner ist eine Person: direkt erreichbar per Telefon (0172 8471641), WhatsApp und E-Mail.',
          'Antwort in der Regel innerhalb von 24 Stunden, auf Deutsch und Russisch.',
        ],
      },
      {
        title: 'Referenzen direkt aus Geretsried',
        text: 'In Geretsried habe ich unter anderem die Websites für SM Team DPF & Kat Service (dpfkat.de), SM Team Umzug (smdienstleistung.de), Zaira Beauty Face (zairabeauty.de) und Jira\'s Thaimassage am Johannisplatz (aktuell als Vorschau) umgesetzt.',
      },
      {
        title: 'Klarer Festpreis statt Agentur-Stundensatz',
        text: 'Unternehmens-Website ab 1.500 € pauschal inklusive 1 Monat Änderungen und 30-Tage-Search-Console-Update. Optionale Betreuung ab 69 € pro Monat, Google-Unternehmensprofil optional für 149 € einmalig. Als Kleinunternehmer nach § 19 UStG weise ich keine Umsatzsteuer aus.',
      },
    ],
    faqs: [
      { q: 'Ist BrandWerkX eine Webdesign-Agentur aus Geretsried?', a: 'BrandWerkX ist ein Ein-Personen-Studio. Ich, Zaur Hatuev, arbeite als Webdesigner in Geretsried und plane, gestalte und baue deine Website selbst. Du sprichst also immer direkt mit mir, ohne Projektmanager dazwischen. Das spart Abstimmung und sorgt für kurze Wege.' },
      { q: 'Arbeitest du auch mit Kunden außerhalb von Geretsried?', a: 'Ja, mit Betrieben im gesamten Oberland, in München und deutschlandweit per Telefon, Video und WhatsApp.' },
      { q: 'Wie komme ich in Kontakt?', a: 'Per Telefon oder WhatsApp unter 0172 8471641, per E-Mail an brandwerkx@gmail.com oder über das Kontaktformular auf dieser Website.' },
      { q: 'Was kostet eine Website in Geretsried?', a: 'Eine individuelle Unternehmens-Website startet bei 1.500 € pauschal (§ 19 UStG), ohne laufendes Baukasten-Abo.' },
    ],
    related: ['oberland', 'muenchen', 'handwerker', 'website-erstellen-lassen'],
  },
  {
    slug: 'oberland',
    kind: 'ort',
    label: 'Webdesign Wolfratshausen & Bad Tölz',
    metaTitle: 'Webdesign Wolfratshausen, Bad Tölz und Oberland',
    metaDescription:
      'Webdesign für Wolfratshausen, Bad Tölz, Penzberg und das Oberland: individuelle Websites für Betriebe ab 1.500 € pauschal. BrandWerkX aus Geretsried.',
    eyebrow: 'Webdesign Oberland',
    h1: 'Webdesign für Wolfratshausen, Bad Tölz und das Oberland',
    intro:
      'Betriebe in Wolfratshausen, Bad Tölz, Penzberg und dem restlichen Oberland brauchen eine Website, die bei regionalen Suchen sofort überzeugt. BrandWerkX aus Geretsried baut sie ab 1.500 € pauschal: blitzschnell, mobil optimiert und mit sauberen lokalen Signalen.',
    sections: [
      {
        title: 'Lokale Suchen im Oberland gezielt abholen',
        bullets: [
          'Kunden suchen nach Leistung plus Ort, etwa „Werkstatt Wolfratshausen“ oder „Trockenbau Bad Tölz“.',
          'Deine Website bildet genau diese Kombination in Titeln, Überschriften und Leistungsseiten sauber ab.',
          'Einheitliche Firmendaten und ein gepflegtes Google-Profil sorgen für Sichtbarkeit in Maps und KI-Antworten.',
        ],
      },
      {
        title: 'Direkte Zusammenarbeit aus der Nachbarschaft',
        text: 'Durch den Sitz in Geretsried sind die Wege kurz. Wir stimmen Entwürfe schnell per WhatsApp, Video oder Telefon ab, sodass dein Tagesgeschäft ungestört weiterläuft.',
      },
    ],
    faqs: [
      { q: 'Für welche Orte baust du Websites?', a: 'Für alle Orte im Landkreis Bad Tölz-Wolfratshausen, im Münchner Süden sowie deutschlandweit.' },
      { q: 'Was kostet eine Website für meinen Betrieb im Oberland?', a: 'Ab 1.500 € pauschal als Endpreis ohne Umsatzsteuer nach § 19 UStG, inkl. 1 Monat Änderungen und 30-Tage-Keyword-Check.' },
      { q: 'Richtest du auch das Google-Unternehmensprofil ein?', a: 'Ja, als optionales Extra für 149 € einmalig, inklusive Kategorien, Leistungsbeschreibungen und Bewertungs-Kurzlink.' },
    ],
    related: ['geretsried', 'handwerker', 'seo-optimierung'],
  },
  {
    slug: 'muenchen',
    kind: 'ort',
    label: 'Webdesign München',
    metaTitle: 'Webdesign München | Websites für Kleinunternehmen & B2B',
    metaDescription:
      'Webdesign für München: individuelle Websites ohne Baukasten für Kleinunternehmen, Handwerker, Bauunternehmen und Logistik ab 1.500 € pauschal.',
    eyebrow: 'Webdesign München',
    h1: 'Webdesign für München: Websites für Kleinunternehmen, Handwerk und B2B',
    intro:
      'BrandWerkX erstellt individuelle Websites für Kleinunternehmen, Handwerker, Bauunternehmen, Dienstleister und B2B-Betriebe im Raum München ab 1.500 € pauschal. Als Alternative zur großen Webdesign-Agentur sitzt mein Studio direkt südlich von München in Geretsried: direkter Kontakt ohne Agentur-Overhead.',
    sections: [
      {
        title: 'Warum nicht die große Agentur',
        bullets: [
          'Du sprichst direkt mit dem Entwickler, der deine Website gestaltet und programmiert.',
          'Klarer Festpreis ab 1.500 € statt Agentur-Stundensatz und Projektmanagement-Aufschlag.',
          'Saubere Zusammenarbeit auf Deutsch, Russisch und Englisch.',
        ],
      },
      {
        title: 'Für München besonders wichtig',
        text: 'In München ist der Wettbewerb um gute Suchbegriffe hoch. Genau deshalb zählen starke Gestaltung, gezielte Leistungs- und Nischenseiten, maximale Ladegeschwindigkeit und eine saubere Auswertung nach 30 Tagen.',
      },
    ],
    faqs: [
      { q: 'Wo sitzt BrandWerkX?', a: 'In Geretsried (82538), direkt südlich von München. Die Zusammenarbeit läuft effizient per Telefon, Video oder WhatsApp.' },
      { q: 'Was kostet Webdesign für München bei BrandWerkX?', a: 'Eine individuelle Unternehmens-Website startet bei 1.500 € pauschal (§ 19 UStG). Der Preis richtet sich nach dem Umfang, nicht nach der Postleitzahl.' },
      { q: 'Kann ich vor dem Start unverbindlich sprechen?', a: 'Ja. Das Erstgespräch ist kostenlos: telefonisch oder per WhatsApp unter 0172 8471641 oder über das Formular.' },
    ],
    related: ['geretsried', 'handwerker', 'logistik-und-transport', 'seo-optimierung'],
  },
];

export function getLanding(slug: string): LandingPage | undefined {
  return landingPages.find((p) => p.slug === slug);
}
