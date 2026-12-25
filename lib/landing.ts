/**
 * Inhalte der SEO-Landingpages unter /de/webdesign/<slug>.
 * Keyword-Schutz (PR #26 / Search Console): Alle bisherigen Slugs, Titel-Keywords und FAQs
 * (u. a. „Webdesign Geretsried“ und „Ist BrandWerkX eine Webdesign-Agentur aus Geretsried?“)
 * bleiben erhalten. Preise einheitlich: 1.500 € pauschal für 5 bis 10 Seiten, größer oder mehrsprachig Festpreis nach dem Gespräch, Betreuung 69 € im Monat (§ 19 UStG).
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
  /** Preistabelle: drei Spaltenköpfe, je Zeile der Name und drei Werte. Am Handy steht der Name über den Werten. */
  tabelle?: { kopf: [string, string, string]; zeilen: [string, string, string, string][] };
  bullets?: string[];
  /** Eine Zeile mit Links unter dem Abschnitt. Der Linktext nennt immer das Thema der Zielseite. */
  mehr?: { vor: string; links: { href: string; text: string }[] };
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
    metaTitle: 'Website erstellen lassen ohne Baukasten | 1.500 €',
    metaDescription:
      'Website erstellen lassen für 1.500 € pauschal: individuelles Webdesign aus Geretsried für Google, Maps & ChatGPT. Ohne Baukasten, 1 Monat Änderungen drin.',
    eyebrow: 'Website erstellen lassen',
    h1: 'Website erstellen lassen: individuell gebaut für Google und ChatGPT',
    intro:
      'BrandWerkX baut Websites für Handwerker, Bau-, Logistik- und lokale Betriebe, für Selbstständige und Kleinunternehmen, immer ohne Baukasten. Du bekommst ein eigenes Design, eine eigene Seite für jede wichtige Leistung und einen Monat Änderungen. Alles ist so aufgebaut, dass Google und ChatGPT es lesen können. 5 bis 10 Seiten kosten 1.500\u00a0€ pauschal (Endpreis nach §\u00a019\u00a0UStG). Dein fester Ansprechpartner ist Zaur Hatuev aus Geretsried.',
    sections: [
      {
        title: 'Was du statt eines Baukastens bekommst',
        bullets: [
          'Eigenständiges Studio-Design statt austauschbarer Standardvorlage.',
          'Eigene Seiten für deine Leistungen und Orte statt einer einzigen langen Seite.',
          'Kurze Ladezeit, Schriften ohne fremde Server (gut für den Datenschutz) und Angaben, die Google und ChatGPT richtig lesen können.',
          'Domain und Hosting laufen auf deinen Namen, die Zugänge hast du. Ein Baukasten-Abo brauchst du nicht.',
          'Anfrageformular, Google-Unternehmensprofil und die Einrichtung deiner Internetadresse sind im Festpreis enthalten.',
        ],
      },
      {
        title: 'Erste Firmenwebsite oder alte Homepage ersetzen',
        bullets: [
          'Noch keine Website: Ich richte deine Internetadresse und dein Google-Profil ein und schreibe die Texte aus deinen Stichpunkten.',
          'Alte Homepage: Schick mir die Adresse, dann sage ich dir, was ich ändern würde und was bleiben kann.',
          'Adresse und E-Mail: Deine Internetadresse und deine E-Mail-Adressen kannst du behalten.',
          'Vertrag mit einer Agentur: Läuft die Internetadresse noch dort, sage ich dir, was du anfordern musst.',
        ],
      },
      {
        title: 'So läuft es ab',
        bullets: [
          'Kurzes Erstgespräch per Telefon, Video oder WhatsApp, auf Deutsch, Russisch oder Englisch.',
          'Schriftliches Angebot mit der Liste deiner Seiten, Festpreis und Termin. Erst wenn du zusagst, fange ich an.',
          'Drei Richtungen für das Design, als Bilder. Du suchst dir eine aus.',
          'Bau und Vorschau-Link zum Prüfen. Online geht die Website erst mit deinem Ja, danach melde ich sie bei Google und Bing an.',
          'Übergabe, danach ein Monat Änderungen ohne Aufpreis. Nach 30 Tagen sehe ich nach, was die Leute bei Google suchen, und passe deine Texte an.',
        ],
      },
      {
        title: 'Website zum Festpreis: klarer Rahmen ohne Kleingedrucktes',
        text: 'Eine Unternehmens-Website mit 5 bis 10 Seiten kostet 1.500\u00a0€ pauschal. Für mehr Seiten oder mehrere Sprachen bekommst du nach dem Gespräch einen Festpreis. Als Kleinunternehmer nach §\u00a019\u00a0UStG weise ich keine Umsatzsteuer aus. Wenn du willst, betreue ich die Seite danach für 69\u00a0€ im Monat, jederzeit kündbar.',
        mehr: { vor: 'Mit drei Beispielen zum Nachrechnen:', links: [{ href: '/de/webdesign/website-kosten', text: 'Was kostet eine Website?' }] },
      },
    ],
    faqs: [
      { q: 'Was kostet es, eine Website erstellen zu lassen?', a: 'Eine Unternehmens-Website mit 5 bis 10 Seiten kostet 1.500\u00a0€ pauschal. Für mehr Seiten oder mehrere Sprachen bekommst du nach dem Gespräch einen Festpreis. Die Betreuung ist freiwillig und kostet 69\u00a0€ im Monat, jederzeit kündbar: kleine Änderungen an Texten und Bildern, Updates und Backups, dazu jeden Monat ein Blick in die Google-Zahlen. Den SEO-Ausbau gibt es ab 99\u00a0€ im Monat: alles aus der Betreuung, dazu laufend neue Texte und Abschnitte für Google. Alle Preise sind Endpreise ohne Umsatzsteuer nach §\u00a019\u00a0UStG.' },
      { q: 'Wie lange dauert es, bis die Website online ist?', a: 'Meist 1 bis 2 Wochen, sobald ich deine Angaben habe und du den Entwurf freigegeben hast. Große Websites brauchen länger. Den Termin schreibe ich ins Angebot.' },
      { q: 'Muss ich Texte und Bilder selbst liefern?', a: 'Du lieferst dein Logo, ein paar Stichpunkte und vorhandene Fotos. Daraus entstehen die Seitentexte auf Deutsch, Russisch oder Englisch. Für den ersten Entwurf nutze ich KI, danach überarbeite und lese ich jede Seite selbst. Wenn Fotos fehlen, finden wir zusammen eine Lösung.' },
      { q: 'Gehört mir die Website nach der Übergabe?', a: 'Ja, zu 100\u00a0%. Domain, Hosting und Code gehören dir. Dazu bekommst du 1 Monat Änderungen inklusive und kannst danach frei entscheiden, ob du eine laufende Betreuung wünschst.' },
      { q: 'Wer baut mir eine Webseite für meinen Betrieb?', a: 'Ich selbst, Zaur Hatuev, Webdesigner aus Geretsried. Du redest vom ersten Gespräch bis zur fertigen Webseite mit mir, auf Deutsch, Russisch oder Englisch. Das geht in ganz Deutschland per Telefon, Video oder WhatsApp. In München und im Oberland komme ich auf Wunsch auch vorbei.' },
      { q: 'Kannst du meine alte WordPress-Website ersetzen?', a: 'Ja, das nennt man Relaunch. Ich baue sie neu, mit eigenem Code statt mit WordPress oder einem Baukasten. Dadurch fällt später wenig Technik an.' },
      { q: 'Kann ich bei dir auch einen Onlineshop erstellen lassen?', a: 'Ein fertiges Paket dafür habe ich nicht, und im Festpreis von 1.500\u00a0€ ist kein Shop drin. Hast du nur wenige Produkte, reicht oft eine normale Website: Seiten mit Fotos, Beschreibung und Preisen, und wer kaufen will, schreibt dir über das Formular oder per WhatsApp. Brauchst du Warenkorb und Online-Zahlung, schreib mir, was du verkaufst. Dann sage ich dir, ob ich das übernehme.' },
    ],
    related: ['website-kosten', 'seo-optimierung', 'handwerker', 'geretsried'],
  },
  {
    slug: 'website-kosten',
    kind: 'leistung',
    label: 'Was kostet eine Website?',
    metaTitle: 'Was kostet eine Website? Preise: 1.500 € pauschal',
    metaDescription:
      'Was kostet eine Website für Betriebe wirklich? 1.500 € pauschal (§ 19 UStG). Hier steht, was alles drin ist und was Domain & Hosting im Jahr kosten.',
    eyebrow: 'Preise & Kosten',
    h1: 'Was kostet eine Website? Die Preise im Überblick',
    intro:
      'Eine individuell gestaltete Unternehmens-Website mit 5 bis 10 Seiten kostet bei BrandWerkX 1.500\u00a0€ pauschal, ohne Baukasten (Endpreis ohne Umsatzsteuer nach §\u00a019\u00a0UStG). Danach zahlst du normalerweise nur noch die Internetadresse, meist 10 bis 15\u00a0€ im Jahr. Für größere oder mehrsprachige Websites bekommst du nach dem Gespräch einen Festpreis. Die freiwillige Betreuung kostet 69\u00a0€ im Monat und ist jederzeit kündbar.',
    sections: [
      {
        title: 'Was kostet eine Website einmalig, im Monat und im Jahr?',
        text: 'Eine professionelle Website mit 5 bis 10 Seiten in einer Sprache kostet bei mir einmalig 1.500\u00a0€. Im Monat fällt normalerweise nichts an, im Jahr nur die Internetadresse. Wo „freiwillig“ steht, entscheidest du selbst. Stand der Preise: Dezember 2026.',
        tabelle: {
          kopf: ['Einmalig', 'Im Monat', 'Im Jahr'],
          zeilen: [
            ['Website mit 5 bis 10 Seiten', '1.500\u00a0€', '0\u00a0€', '0\u00a0€'],
            ['Internetadresse (Domain)', '0\u00a0€', '0\u00a0€', 'meist 10 bis 15\u00a0€'],
            ['Speicherplatz (Hosting)', '0\u00a0€', 'meist 0\u00a0€', 'meist 0\u00a0€'],
            ['Betreuung, freiwillig', '0\u00a0€', '69\u00a0€', 'also 828\u00a0€'],
            ['SEO-Ausbau mit Betreuung, freiwillig', '0\u00a0€', 'ab 99\u00a0€', 'also ab 1.188\u00a0€'],
            ['Weitere Seite später, freiwillig', 'ab 99\u00a0€', '0\u00a0€', '0\u00a0€'],
          ],
        },
      },
      {
        title: 'Einmalige Kosten: Website zum Festpreis',
        bullets: [
          'Unternehmens-Website mit 5 bis 10 Seiten: 1.500\u00a0€ pauschal, inklusive Design, Texten, Einrichtung der Internetadresse, Anfrageformular, Google-Unternehmensprofil, Grundlage für Google und ChatGPT, Einbau von Impressum und Datenschutz, 1 Monat Änderungen und Anpassung der Texte nach 30 Tagen.',
          'Mehr als 10 Seiten oder mehrere Sprachen: Festpreis nach dem Gespräch, schriftlich, bevor es losgeht. Der Preis richtet sich nach der Zahl der Seiten und Sprachen.',
          'Google-Unternehmensprofil einrichten: in der Website für 1.500\u00a0€ enthalten, einzeln einmalig 149\u00a0€.',
          'Schnellere Ladezeit für eine bestehende Website: einmalig 199\u00a0€.',
          'Später eine weitere Seite, zum Beispiel für eine neue Leistung oder eine Nachbarstadt: ab 99\u00a0€.',
          'Erstgespräch per Telefon, Video oder WhatsApp: kostet nichts.',
          'Zahlung: auf Rechnung per Überweisung. Wann du zahlst, steht im Angebot, bevor es losgeht.',
        ],
      },
      {
        title: 'Laufende Kosten im Monat und im Jahr',
        bullets: [
          'Domain (deine Internetadresse): läuft auf deinen Namen. Ich richte sie mit ein, du bezahlst sie direkt beim Anbieter, meist 10 bis 15\u00a0€ im Jahr.',
          'Hosting: kostet für Websites dieser Größe bei Cloudflare normalerweise nichts. Ist es bei dir anders, sage ich es dir vorher.',
          'Betreuung (freiwillig): 69\u00a0€ im Monat, jederzeit kündbar. Kleine Änderungen an Texten und Bildern, Updates und Backups, dazu jeden Monat ein Blick in die Google-Zahlen.',
          'SEO-Ausbau (freiwillig): ab 99\u00a0€ im Monat. Alles aus der Betreuung, dazu laufend neue Texte und Abschnitte für Google.',
        ],
        mehr: { vor: 'Mehr dazu:', links: [{ href: '/de/loesungen/website-wartung', text: 'Was zur Betreuung gehört' }] },
      },
      {
        title: 'Was eine Firmenwebsite in drei Jahren kostet: drei Beispiele',
        text: 'Gerechnet für 5 bis 10 Seiten in einer Sprache und ohne Kosten für das Hosting. So ist es meistens.',
        bullets: [
          'Ohne Betreuung und ohne spätere Änderungen: 1.500\u00a0€ für die Website und dreimal 10 bis 15\u00a0€ für die Internetadresse. Zusammen 1.530 bis 1.545\u00a0€.',
          'Mit einem Jahr Betreuung: Dazu kommen zwölfmal 69\u00a0€, also 828\u00a0€. Zusammen 2.358 bis 2.373\u00a0€.',
          'Mit zwei weiteren Seiten statt der Betreuung: Dazu kommen zweimal ab 99\u00a0€, also ab 198\u00a0€. Zusammen ab 1.728\u00a0€.',
        ],
      },
      {
        title: 'Was macht eine Website teurer?',
        text: 'Der Preis richtet sich nach dem Umfang, nicht nach deinem Ort oder deiner Branche. In diesen Fällen bekommst du nach dem Gespräch einen eigenen Festpreis:',
        bullets: [
          'Mehr als 10 Seiten, zum Beispiel für viele Leistungen oder Orte.',
          'Mehrere Sprachen. Jede Sprache bekommt eigene Seiten mit eigener Adresse.',
          'Eigene Videos, ein Preisrechner oder ein Bewerbungsformular.',
        ],
        mehr: {
          vor: 'Zwei Zusätze und was sie kosten:',
          links: [
            { href: '/de/loesungen/mitarbeiter-finden', text: 'Karriereseite mit Kurzbewerbung ab 990\u00a0€' },
            { href: '/de/loesungen/ki-chatbot', text: 'KI-Chatbot ab 500\u00a0€, Betrieb ab 29\u00a0€ im Monat' },
          ],
        },
      },
      {
        title: 'Was nicht im Preis drin ist und was ich von dir brauche',
        bullets: [
          'Gebühr für die Internetadresse: Die geht direkt an den Anbieter, nicht an mich.',
          'Impressum und Datenschutzerklärung: Den Wortlaut lieferst du, ich baue ihn ein.',
          'Logo, Stichpunkte und Fotos: Gib mir, was du hast, Fotos gern vom Handy. Ein neues Logo ist nicht drin. Fehlen Fotos, finden wir zusammen eine Lösung.',
          'Änderungen nach dem ersten Monat: Kleine Änderungen stecken in der Betreuung für 69\u00a0€ im Monat. Ohne Betreuung sage ich dir den Preis vorher.',
          'Notdienst rund um die Uhr: Den biete ich nicht an, auch nicht in der Betreuung.',
          'Platz 1 bei Google: Den kann dir niemand garantieren, ich auch nicht.',
        ],
      },
      {
        title: 'Worauf du beim Preisvergleich achten solltest',
        text: 'Baukästen sind schnell eingerichtet und kosten meist eine monatliche Gebühr, solange die Website läuft. Achte beim Vergleich auf den Festpreis, die Zahl der Seiten und die Ladezeit am Handy. Frag auch, wem Domain und Code gehören und wer dir nach dem Start hilft. Preise anderer Anbieter nenne ich hier nicht, weil ich sie nicht nachprüfen kann. Stell diese sechs Fragen bei jedem Angebot, egal ob es von einer Agentur oder von einem Freelancer kommt:',
        bullets: [
          'Ist es ein Festpreis oder wird nach Stunden abgerechnet?',
          'Kommt noch Umsatzsteuer dazu?',
          'Wie viele Seiten sind drin, und wer schreibt die Texte?',
          'Was zahle ich danach im Monat und im Jahr? Rechne es auf drei Jahre aus.',
          'Was passiert mit der Website, wenn ich kündige?',
          'Was kostet es, später einen Text oder ein Bild zu ändern? Bei mir kostet es im ersten Monat nichts, danach steckt es in der Betreuung für 69\u00a0€ im Monat, und ohne Betreuung sage ich dir den Preis vorher.',
        ],
      },
    ],
    faqs: [
      { q: 'Warum lohnt sich eine individuelle Website für 1.500\u00a0€ gegenüber einem Baukasten?', a: 'Du zahlst einmal und nicht jeden Monat. Jede wichtige Leistung bekommt eine eigene Seite, damit Kunden sie bei Google finden können. Und die Website gehört dir.' },
      { q: 'Gibt es versteckte Kosten?', a: 'Nein. Der Festpreis und alle Seiten stehen schriftlich fest, bevor es losgeht. Laufend zahlst du die Internetadresse direkt beim Anbieter, für .de meist 10 bis 15\u00a0€ im Jahr. Hosting kostet bei Websites dieser Größe normalerweise nichts, sonst sage ich es dir vorher. Den Wortlaut für Impressum und Datenschutzerklärung lieferst du, aus einem Generator im Internet oder vom Anwalt.' },
      { q: 'Wird Umsatzsteuer aufgeschlagen?', a: 'Nein. Als Kleinunternehmer nach §\u00a019\u00a0UStG weise ich keine Umsatzsteuer aus. Die genannten Preise sind Endpreise.' },
      { q: 'Was kostet eine Homepage im Jahr?', a: 'Ohne Betreuung nur die Internetadresse, für .de meist 10 bis 15\u00a0€. Hosting kostet bei 5 bis 10 Seiten normalerweise nichts. Die Betreuung ist freiwillig und kostet 69\u00a0€ im Monat, in zwölf Monaten also 828\u00a0€. Kündigen kannst du jederzeit, deine Website bleibt trotzdem online.' },
      { q: 'Was kostet eine Website für Selbstständige und Kleinunternehmen?', a: 'Für alle dasselbe: 1.500\u00a0€ pauschal, wenn 5 bis 10 Seiten in einer Sprache reichen. Einem Malerbetrieb können zum Beispiel sechs Seiten genügen: Startseite, Innenräume, Treppenhäuser, Fassaden, Über uns und Kontakt.' },
      { q: 'Gilt der Preis für eine Webseite oder für die ganze Homepage?', a: 'Für die ganze Homepage, also deinen kompletten Auftritt mit 5 bis 10 Seiten. Viele sagen Website, Webseite oder Internetseite und meinen dasselbe. Eine einzelne Seite ist dabei ein eigener Bereich mit eigener Adresse, zum Beispiel für eine Leistung.' },
      { q: 'Wie kann ich eine Website günstig erstellen lassen?', a: 'Nutze die 10 Seiten aus: Bis dahin bleibt es bei 1.500\u00a0€, eine weitere Seite kostet später ab 99\u00a0€. Brauchst du nur eine einzelne Landingpage, nenne ich dir nach dem Gespräch einen Festpreis. Hast du mehr Zeit als Geld, kannst du auch mit einem Baukasten anfangen. Texte, Aufbau und Änderungen machst du dann selbst.' },
    ],
    related: ['website-erstellen-lassen', 'seo-optimierung', 'landingpage-erstellen', 'handwerker', 'muenchen'],
  },
  {
    slug: 'seo-optimierung',
    kind: 'leistung',
    label: 'SEO-Optimierung',
    metaTitle: 'SEO & ChatGPT-Sichtbarkeit für kleine Unternehmen',
    metaDescription:
      'SEO-Optimierung für Handwerker, Bau und Logistik: Technik, eigene Seiten je Leistung, Google-Profil, Bing und KI-Suche. Betreuung für 69 € im Monat.',
    eyebrow: 'SEO & KI-Sichtbarkeit',
    h1: 'SEO-Optimierung für kleine Unternehmen bei Google und ChatGPT',
    intro:
      'Bei BrandWerkX ist SEO (Suchmaschinenoptimierung) kein Zusatz, sondern in jeder Website von Anfang an drin: eigene Seiten für deine Leistungen, kurze Ladezeit, klare Angaben zu deinem Ort und Fakten, die ChatGPT lesen kann. Nach 30 Tagen sehe ich in der Google Search Console nach, was die Leute suchen, und passe deine Texte an. Die Betreuung mit Blick in die Google-Zahlen kostet 69\u00a0€ im Monat und ist jederzeit kündbar. Laufend neue Texte und Abschnitte für Google gibt es ab 99\u00a0€ im Monat.',
    sections: [
      {
        title: 'Was ich optimiere',
        bullets: [
          'Technik: Seitentitel und Beschreibungen, kurze und lesbare Adressen, eine Sitemap für Google, eine eigene Adresse je Sprache und kurze Ladezeit am Handy.',
          'Inhalte: eigene Seiten für echte Suchanfragen, zum Beispiel für dein Gewerk mit Ort oder für eine einzelne Leistung.',
          'Lokale Sichtbarkeit: einheitliche Angaben zu Name, Adresse und Telefon sowie ein optimiertes Google-Unternehmensprofil.',
          'KI-Suche (GEO): Ich schreibe deine Angaben so auf, dass ChatGPT und andere KI-Suchen sie richtig lesen können. Auch bei Bing melde ich deine Website an.',
        ],
        mehr: {
          vor: 'Wie das vor Ort aussieht:',
          links: [{ href: '/de/webdesign/geretsried', text: 'SEO in Geretsried' }],
        },
      },
      {
        title: 'Einrichtung von Search Console und Bing',
        text: 'Ich richte die Google Search Console und die Bing Webmaster Tools für deine Domain ein und melde deine Seiten dort an. Nach 30 Tagen zeige ich dir, bei welchen Suchbegriffen du erscheinst und welche davon Klicks bringen. Einen Cookie-Banner brauchst du dafür nicht.',
      },
      {
        title: 'SEO für deine bestehende Website',
        text: 'Es muss nicht gleich eine neue Website sein. Ich sehe mir deine an und sage dir, was sich lohnt. Diese Teile kannst du einzeln buchen:',
        bullets: [
          'Google-Unternehmensprofil einrichten: einmalig 149\u00a0€.',
          'Website schneller machen: einmalig 199\u00a0€, gemessen vorher und nachher.',
          'Eigene Seite für eine weitere Leistung oder eine Nachbarstadt: ab 99\u00a0€.',
          'Betreuung: 69\u00a0€ im Monat, jederzeit kündbar. Kleine Änderungen, Updates und jeden Monat ein Blick in die Google-Zahlen.',
          'SEO-Ausbau mit laufend neuen Texten für Google: ab 99\u00a0€ im Monat, die Betreuung ist drin.',
        ],
        mehr: { vor: 'Mehr dazu:', links: [{ href: '/de/loesungen/google-unternehmensprofil', text: 'Google-Unternehmensprofil einrichten' }] },
      },
      {
        title: 'Ehrlich gesagt',
        text: 'Niemand kann Platz 1 bei Google garantieren. Was du bekommst: Technik, die Google gut lesen kann, eigene Seiten für deine Leistungen und echte Zahlen aus der Google Search Console, mit denen wir die Website Schritt für Schritt verbessern.',
      },
    ],
    faqs: [
      { q: 'Was kostet SEO-Optimierung?', a: 'Die Grundlage für Google und ChatGPT ist in jeder neuen Website drin, auch die Anpassung nach 30 Tagen. Betreuung mit Blick in die Google-Zahlen kostet 69\u00a0€ im Monat, laufend neue Texte für Google ab 99\u00a0€ im Monat.' },
      { q: 'Wie schnell sehe ich Ergebnisse?', a: 'Das ist je nach Branche, Ort und Wettbewerb verschieden, einen Termin kann dir niemand seriös zusagen. Nach 30 Tagen schauen wir in die Google Search Console: Dort siehst du, bei welchen Suchbegriffen deine Seite schon erscheint, und danach passe ich deine Texte an.' },
      { q: 'Brauche ich ein Google-Unternehmensprofil?', a: 'Ja, wenn dich Kunden in deinem Ort finden sollen. Ich prüfe mit dir, ob dein Betrieb ein Profil haben darf, und richte es ein.' },
      { q: 'Optimierst du auch für ChatGPT und KI-Suche?', a: 'Ja. Ich halte deine Angaben überall gleich und schreibe sie so auf, dass KI-Systeme dein Angebot richtig verstehen. Auch bei Bing melde ich deine Website an. Ob ChatGPT dich nennt, entscheidet das System selbst, das kann niemand versprechen.' },
      { q: 'Bist du eine SEO-Agentur?', a: 'Nein, BrandWerkX ist ein Ein-Personen-Studio aus Geretsried. Webdesign, Texte und Suchmaschinenoptimierung bekommst du aus einer Hand, und du redest immer mit mir. In München und im Oberland komme ich auf Wunsch vorbei, sonst reden wir per Telefon, Video oder WhatsApp.' },
      { q: 'Was bringt SEO einem Handwerksbetrieb?', a: 'Wer eine Fassade streichen lassen will, tippt genau das bei Google ein und nicht deinen Firmennamen. Mit einer eigenen Seite für jede wichtige Leistung, deinem Ort und deiner Telefonnummer können dich auch Leute finden, die dich noch nicht kennen.' },
    ],
    related: ['website-kosten', 'handwerker', 'geretsried', 'muenchen'],
  },
  {
    slug: 'landingpage-erstellen',
    kind: 'leistung',
    label: 'Landingpage erstellen',
    metaTitle: 'Landingpage erstellen lassen | schnell, mobil, auf Anfragen ausgelegt',
    metaDescription:
      'Landingpage erstellen lassen: eine Angebotsseite für eine einzige Leistung, mit klarem Weg zur Anfrage. Lädt schnell am Handy, Festpreis nach dem Gespräch.',
    eyebrow: 'Landingpage',
    h1: 'Landingpage erstellen lassen',
    intro:
      'Eine Landingpage wirbt für ein einziges Angebot und führt zu einem einzigen Schritt: Anfrage, Anruf oder Termin. BrandWerkX baut Landingpages, die am Handy schnell laden, und komplette Websites ohne Baukasten. Eine Website mit 5 bis 10 Seiten kostet 1.500\u00a0€ pauschal. Nur eine einzelne Landingpage? Dafür nenne ich dir nach dem Gespräch einen Festpreis.',
    sections: [
      {
        title: 'Wann sich eine Landingpage lohnt',
        bullets: [
          'Du bewirbst eine konkrete Einzelleistung oder regionale Aktion.',
          'Du schaltest Google Ads und brauchst eine schnelle Seite, auf der Besucher direkt anfragen können.',
          'Du willst eine bestehende Website um gezielte Branchen- oder Angebotsseiten erweitern.',
          'Du willst in einer Nachbarstadt gefunden werden, in der du wirklich arbeitest. Dann braucht die Seite eigene Angaben zu diesem Ort, nicht nur einen anderen Ortsnamen.',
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
      { q: 'Was kostet eine Landingpage?', a: 'Für eine einzelne Landingpage nenne ich dir nach dem Gespräch einen Festpreis, schriftlich, bevor es losgeht. Hast du schon eine Website, kostet eine weitere Seite für eine Leistung oder einen Ort ab 99\u00a0€. Eine ganze Website mit 5 bis 10 Seiten kostet 1.500\u00a0€ pauschal. Umsatzsteuer kommt nicht dazu (§\u00a019\u00a0UStG).' },
      { q: 'Was ist der Unterschied zwischen Landingpage und mehrseitiger Website?', a: 'Eine Landingpage dreht sich um ein einziges Angebot, deine Homepage zeigt den ganzen Betrieb. Willst du mit mehreren Leistungen oder Orten gefunden werden, empfehle ich eine mehrseitige Website.' },
      { q: 'Wie lange dauert eine Landingpage?', a: 'Meist 1 bis 2 Wochen, sobald deine Angaben und deine Freigabe da sind. Wir klären alles per Telefon, Video oder WhatsApp, in ganz Deutschland.' },
      { q: 'Kann ich die Website später um weitere Branchen- und Ortsseiten erweitern?', a: 'Ja. Die Website ist so gebaut, dass jederzeit weitere Seiten dazukommen können.' },
      { q: 'Schreibst du auch die Texte für die Landingpage?', a: 'Ja. Du gibst mir Stichpunkte, dein Logo und vorhandene Fotos, daraus schreibe ich den Text auf Deutsch, Russisch oder Englisch. Für den ersten Entwurf nutze ich KI, danach überarbeite und lese ich alles selbst.' },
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
      'Website für Handwerker, Trockenbau, Renovierung und Bauunternehmen: mobil optimiert, gut lesbar für Google und ChatGPT, auf Deutsch und Russisch.',
    eyebrow: 'Für Handwerk & Bau',
    h1: 'Website für Handwerker und Baubetriebe: gefunden werden, wenn der Kunde sucht',
    intro:
      'Wer einen Maler, Trockenbauer, Installateur oder Elektriker braucht, sucht am Handy und ruft den ersten an, der ordentlich wirkt. BrandWerkX baut Handwerker- und Bau-Websites, die schnell laden, Gewerke und Einzugsgebiet klar benennen und Anfragen per WhatsApp oder Anruf in Sekunden möglich machen. 5 bis 10 Seiten kosten 1.500\u00a0€ pauschal.',
    sections: [
      {
        title: 'Was eine starke Handwerker-Website leisten muss',
        bullets: [
          'Eigene Seite für jede wichtige Leistung, zum Beispiel Fassade, Treppenhaus, Trockenbau, Türen oder Bad, dazu die Orte im Umkreis.',
          'Eigener Bereich für Firmenkunden und Hausverwaltungen neben Privatkunden.',
          'Telefonnummer, WhatsApp und kurzes Anfrageformular auf jeder Seite mit einem Fingertipp erreichbar.',
          'Verständliche deutsche Texte mit den richtigen Fachbegriffen, auf Wunsch auch in weiteren Sprachen (Russisch, Ukrainisch, Englisch).',
          'Impressum und Datenschutzerklärung baue ich ein, den Wortlaut lieferst du. Die Schriften liegen auf deiner eigenen Website.',
        ],
      },
      {
        title: 'Website für Handwerker erstellen lassen',
        text: 'Tagsüber Baustelle, abends Angebote: Für die eigene Homepage bleibt da oft keine Zeit. Also lass sie machen. Du erzählst mir am Telefon oder per WhatsApp, was du machst. Ich kümmere mich um die Texte und baue die Website, meist in 1 bis 2 Wochen. Das brauche ich von dir:',
        bullets: [
          'Dein Logo, falls es eins gibt.',
          'Ein paar Fotos von fertigen Arbeiten, gern vom Handy.',
          'Stichpunkte: welche Arbeiten du machst, wo du arbeitest und welche Aufträge du gern hättest.',
          'Den Wortlaut für Impressum und Datenschutzerklärung, aus einem Generator im Internet oder vom Anwalt.',
          'Dein Ja, bevor die Website online geht. Vorher siehst du alles in einer Vorschau.',
        ],
      },
      {
        title: 'Website für Bauunternehmen und Baufirmen',
        text: 'Bei einem Bauunternehmen geht es oft um größere Aufträge. Bauherren und Hausverwaltungen wollen deshalb vor dem Anruf sehen, ob du so etwas schon gemacht hast. Das gehört auf deine Website:',
        bullets: [
          'Fertige Projekte mit Foto, Ort und einem Satz dazu, was gemacht wurde.',
          'Eine eigene Seite für jede Leistung, zum Beispiel Umbau, Sanierung oder Innenausbau.',
          'Dein Einsatzgebiet, also die Städte und Orte, die du wirklich anfährst.',
          'Offene Stellen, wenn du Leute suchst. Eine Karriereseite mit kurzer Bewerbung vom Handy gibt es als Zusatz ab 990\u00a0€.',
        ],
        mehr: { vor: 'Mehr zur Karriereseite:', links: [{ href: '/de/loesungen/mitarbeiter-finden', text: 'Mitarbeiter finden' }] },
      },
      {
        title: 'Referenzen aus Bau und DPF-Reinigung',
        text: 'Für TanKarDar UG (Trockenbau, Türen und Innenausbau im Raum Bonn und Köln) entstand eine viersprachige Website mit Spachtelstufen-Tabelle, Firmenkunden-Bereich und Google-Profil. Für SM Team DPF & Kat in Geretsried zeigt dpfkat.de echte Videos aus der eigenen Anlage mit klarem Festpreis.',
      },
      {
        title: 'Website für Trockenbau und Innenausbau',
        text: 'Am Ende sieht der Kunde nur eine glatte Wand. Was Q2, Q3 oder Q4 bedeutet, weiß er meistens nicht. Erklär es ihm auf deiner Website, dann versteht er dein Angebot besser. Bei TanKarDar steht dafür eine Tabelle zu den Spachtelstufen. Diese Website hat über 50 Seiten in vier Sprachen. So groß musst du nicht anfangen: 5 bis 10 Seiten reichen für den Start, weitere können jederzeit dazukommen.',
      },
      {
        title: 'Kosten einer Handwerker-Website: einmalig und laufend',
        text: 'Das kennst du von deinen eigenen Angeboten: Umfang und Preis stehen schriftlich fest, bevor es losgeht.',
        bullets: [
          'Einmalig: 1.500\u00a0€ für 5 bis 10 Seiten in einer Sprache, mit Texten, Anfrageformular und Google-Unternehmensprofil. Umsatzsteuer kommt nicht dazu (§\u00a019\u00a0UStG).',
          'Im Jahr: meist 10 bis 15\u00a0€ für die Internetadresse, direkt beim Anbieter. Hosting kostet bei Websites dieser Größe normalerweise nichts, sonst sage ich es dir vorher.',
          'Auf Wunsch: Betreuung für 69\u00a0€ im Monat, mit kleinen Änderungen, Updates und einem Blick in die Google-Zahlen. Du kannst jederzeit kündigen, deine Website bleibt trotzdem online.',
          'Später mehr: Eine zusätzliche Seite für ein neues Gewerk oder einen Nachbarort kostet ab 99\u00a0€.',
        ],
        mehr: { vor: 'Mehr zu den Preisen:', links: [{ href: '/de/webdesign/website-kosten', text: 'Was kostet eine Website?' }] },
      },
      {
        title: 'Lokal gefunden werden',
        text: 'Handwerk ist regional. SEO für Handwerker heißt deshalb: Kunden aus deiner Gegend sollen dich bei Google finden. Jede Website bekommt klare Titel mit Gewerk und Ort, einheitliche Firmendaten und ein eingerichtetes Google-Unternehmensprofil. Das ist im Festpreis schon drin. Ich sitze in Geretsried. In München und im ganzen Oberland, etwa in Wolfratshausen und Bad Tölz, komme ich auf Wunsch vorbei, sonst reden wir per Telefon, Video oder WhatsApp.',
        mehr: { vor: 'Dein Betrieb sitzt in München oder im Umland?', links: [{ href: '/de/webdesign/muenchen', text: 'Webdesign in München' }] },
      },
    ],
    faqs: [
      { q: 'Was kostet eine Website für Handwerker oder eine Baufirma?', a: '5 bis 10 Seiten kosten 1.500\u00a0€ pauschal (§\u00a019\u00a0UStG, keine Umsatzsteuer). Für mehr Seiten oder mehrere Sprachen bekommst du nach dem Gespräch einen Festpreis.' },
      { q: 'Muss ich mich um Domain, Hosting oder Technik kümmern?', a: 'Nein. Ich begleite dich Schritt für Schritt beim Einrichten von Domain, E-Mail und Google-Profil, sodass am Ende alles auf deinen Namen läuft.' },
      { q: 'Kann ich meine Telefonnummer direkt mit WhatsApp verknüpfen?', a: 'Ja. Ein direkter WhatsApp- und Anruf-Button gehört bei Handwerker- und Bau-Websites zum Standard.' },
      { q: 'Für welche Gewerke baust du Websites?', a: 'Für alle, die Kunden vor Ort haben, zum Beispiel Trockenbauer, Maler, Elektriker, Installateure oder Bodenleger. Echte Beispiele gibt es bisher für Trockenbau und Innenausbau, dazu für die DPF- und Katalysator-Reinigung. Für Klempner und Elektriker gibt es Entwürfe zum Ansehen, mit erfundenen Firmen.' },
      { q: 'Hilft die Website bei der Suche in meinem Ort?', a: 'Ja, durch eigene Seiten für deine Gewerke und Orte und ein vollständiges Google-Profil. Nach 30 Tagen sehe ich in der Google Search Console nach, was die Leute suchen, und passe deine Texte an.' },
    ],
    related: ['website-erstellen-lassen', 'seo-optimierung', 'geretsried', 'muenchen', 'website-kosten'],
  },
  {
    slug: 'kosmetikstudio',
    kind: 'branche',
    label: 'Website für Kosmetikstudios',
    metaTitle: 'Website für Kosmetikstudios und Beauty-Betriebe',
    metaDescription:
      'Website für Kosmetikstudios, Massage und Beauty-Betriebe: lebendige Videos, klare Behandlungen, Terminanfrage per WhatsApp. Referenz: Zaira Beauty Face.',
    eyebrow: 'Für Beauty & Kosmetik',
    h1: 'Website für Kosmetikstudios und Beauty-Betriebe',
    intro:
      'Ein Beauty- oder Massage-Studio verkauft Vertrauen und Atmosphäre. BrandWerkX gestaltet lebendige Websites mit übersichtlichen Behandlungs- und Preisseiten und direkter Terminanfrage per WhatsApp. 5 bis 10 Seiten kosten 1.500\u00a0€ pauschal. Bewegte Videoszenen kommen auf Wunsch dazu, den Preis dafür nenne ich dir vorher. Referenz ist Zaira Beauty Face in Geretsried.',
    sections: [
      {
        title: 'Was ein Kosmetikstudio auf der Website braucht',
        bullets: [
          'Eigene Behandlungsseiten (z. B. Aquafacial, Microneedling, Lashlifting, Massage) für lokale Google-Suchen.',
          'Echte Fotos aus deinem Studio statt kühler Stockbilder, auf Wunsch auch kurze Videos.',
          'Klare Preise und Terminanfrage per WhatsApp, Telefon oder Formular in Sekunden.',
          'Eine Darstellung, die zuerst fürs Handy gebaut ist: große Schrift, schnelle Bilder, Termin mit einem Fingertipp.',
          'Auch für Massage- und Wellness-Studios: eine eigene Seite je Behandlung, offene Preise und Termine per WhatsApp.',
        ],
      },
      {
        title: 'Referenz: Zaira Beauty Face',
        text: 'Für Zaira Beauty Face in Geretsried habe ich Rebranding und Website aus einer Hand gebaut: neues Logo, neue Farben, bewegte Szenen auf der Startseite und eine Terminanfrage direkt vom Handy. Jede Behandlung ist mit klaren Worten erklärt, damit neue Kundinnen wissen, was sie erwartet.',
      },
    ],
    faqs: [
      { q: 'Was kostet eine Website für ein Kosmetikstudio?', a: 'Eine individuell gestaltete Studio-Website mit 5 bis 10 Seiten kostet 1.500\u00a0€ pauschal (Endpreis nach §\u00a019\u00a0UStG). Ein Monat Änderungen ist drin. Willst du eigene Videos, nenne ich dir den Preis dafür vorher.' },
      { q: 'Machst du Webdesign für Kosmetikstudios auch in München?', a: 'Ja. In München und im Oberland komme ich auf Wunsch in dein Studio, sonst reden wir per Telefon, Video oder WhatsApp. Ein Beispiel gibt es direkt südlich von München: Für Zaira Beauty Face in Geretsried habe ich Logo, Farben und Website gemacht. 5 bis 10 Seiten kosten 1.500\u00a0€ pauschal, auch in München.' },
      { q: 'Wer ändert später meine Preise und Behandlungen?', a: 'Im ersten Monat mache ich Änderungen ohne Aufpreis. Danach schickst du mir neue Preise und Behandlungen, und ich trage sie ein: mit der Betreuung für 69\u00a0€ im Monat, jederzeit kündbar, oder einzeln nach Aufwand. Den Preis sage ich dir vorher.' },
      { q: 'Ist die Website mit Instagram und Google Maps verknüpfbar?', a: 'Ja. Von der Website kommt man mit einem Fingertipp zu Instagram, WhatsApp und deinem Google-Profil. Einen Cookie-Banner brauchst du dafür nicht.' },
    ],
    related: ['website-erstellen-lassen', 'landingpage-erstellen', 'geretsried', 'muenchen', 'website-kosten'],
  },
  {
    slug: 'logistik-und-transport',
    kind: 'branche',
    label: 'Website für Logistik & Transport',
    metaTitle: 'Website für Logistik, Lager und Transport',
    metaDescription:
      'B2B-Websites für Logistik-, Lager- und Transportunternehmen: Werkvertrag, eine Seite je Leistung, Rechner und Karte. Referenzen: MRG, IP, MH, Olymp.',
    eyebrow: 'Für Logistik & Transport',
    h1: 'Website für Logistik, Lager und Transport',
    intro:
      'Logistik- und Transportunternehmen gewinnen B2B-Aufträge, wenn Werkvertrag, Leistungen, Einsatzgebiet und Nachweise auf den ersten Blick überzeugen. Genau solche Websites baut BrandWerkX. Eine Logistik-Website mit 5 bis 10 Seiten in einer Sprache kostet 1.500\u00a0€. Referenzen sind MRG Trans & Logistik (Hamburg), IP Logistik (Gütersloh), MH Logistik (Herford) und Olymp Dienstleistung (Hamburg).',
    sections: [
      {
        title: 'Was eine B2B-Logistik-Website zeigen sollte',
        bullets: [
          'Eine eigene Seite für jede Leistung: Containerentladung, Kommissionierung, Lagerlogistik im Werkvertrag, Verpackung, Staplerpersonal.',
          'Klare Abgrenzung zwischen Werkvertrag und Arbeitnehmerüberlassung (§\u00a01\u00a0AÜG) und sichtbare Nachweise wie TÜV oder GVP.',
          'Kleine Helfer zum Ausprobieren, zum Beispiel ein Rechner für Pick-Kosten, dazu eine Karte mit dem Einsatzgebiet.',
          'Klar aufgeschriebene Fakten, damit Entscheider dich auch über ChatGPT und andere KI-Suchen finden können.',
        ],
      },
      {
        title: 'Referenzen in der Logistik: vier Firmen, vier Websites',
        text: 'MRG Trans & Logistik hat über 50 Seiten zu Leistungen und Ratgeberthemen, IP Logistik eine Karte mit dem Einsatzgebiet und den TÜV-Nachweis auf der Startseite, MH Logistik einen Rechner für Pick-Kosten. Olymp Dienstleistung aus Hamburg ist mit 45 Seiten online. Ich kenne also die Fragen, die Auftraggeber in dieser Branche stellen.',
      },
    ],
    faqs: [
      { q: 'Was kostet eine Website für ein Logistikunternehmen?', a: 'Eine Logistik-Website mit 5 bis 10 Seiten in einer Sprache kostet 1.500\u00a0€. Für größere Websites, etwa mit 30 bis 60 Seiten zu Leistungen und Orten, bekommst du nach dem Gespräch einen Festpreis, schriftlich, bevor es losgeht.' },
      { q: 'Kann eine Bewerber- und Jobseite für Lagerpersonal integriert werden?', a: 'Ja. Bewerber melden sich vom Handy, ohne Lebenslauf. Die Stellen sind so angelegt, dass sie in der Jobsuche von Google erscheinen können.' },
      { q: 'Kann die Website mehrsprachig gebaut werden?', a: 'Ja, auf Deutsch, Englisch und Russisch. Ich spreche alle drei und lese jede Fassung selbst, der erste Entwurf entsteht mit KI. Weitere Sprachen gehen auch. Jede Sprache bekommt eine eigene Adresse. Der Preis richtet sich nach Seiten und Sprachen und steht vor dem Start schriftlich fest. Beispiele: TanKarDar in vier Sprachen, Flott Umzug mit Seiten auf Englisch, Russisch und Türkisch.' },
      { q: 'Was ist, wenn du ausfällst?', a: 'BrandWerkX bin ich allein. Deshalb laufen Domain, Hosting und Code auf deinen Namen. Deine Website bleibt online, auch wenn ich krank oder im Urlaub bin, und jeder andere Entwickler kann sie übernehmen.' },
    ],
    related: ['umzugsunternehmen', 'website-kosten', 'seo-optimierung', 'muenchen'],
  },
  {
    slug: 'umzugsunternehmen',
    kind: 'branche',
    label: 'Website für Umzugsunternehmen',
    metaTitle: 'Website für Umzugsunternehmen | mehr Anfragen vor Ort',
    metaDescription:
      'Website für Umzugsunternehmen und Entrümpelung: mobile Anfrage in vier Schritten, eigene Seiten für Halteverbot & Firmenumzug, Google-Profil. Referenzen: Flott Umzug & SM Team.',
    eyebrow: 'Für Umzug & Entrümpelung',
    h1: 'Website für Umzugsunternehmen: schneller zur qualifizierten Anfrage',
    intro:
      'Wer einen Umzug plant, vergleicht am Handy zwei oder drei Anbieter und schickt dort eine Anfrage ab, wo Leistungen, Vertrauen und Anfrageweg sofort klar sind. BrandWerkX baut schnelle Umzugs-Websites, erprobt bei Flott Umzug & Transport (Bielefeld) und SM Team Umzug (Geretsried). 5 bis 10 Seiten kosten 1.500\u00a0€ pauschal.',
    sections: [
      {
        title: 'Was eine gute Umzugs-Website braucht',
        bullets: [
          'Eigene Seiten für Privatumzug, Firmenumzug, Fernumzug, Seniorenumzug, Möbelmontage, Entrümpelung und Halteverbotszone.',
          'Umzugsanfrage fürs Handy (Start, Ziel, Etage, Fläche, Wunschtermin), damit du direkt kalkulieren kannst, statt zehnmal nachzufragen.',
          'Echte Einsatzfotos und sichtbare Google-Bewertungen statt austauschbarer Stockbilder.',
          'Verbindung zu deinem Google-Unternehmensprofil, ein kurzer Link für Bewertungen und ein Eintrag bei Bing Places.',
        ],
      },
      {
        title: 'Referenzen aus dem Umzugsalltag',
        text: 'Für Flott Umzug & Transport in Bielefeld entstanden ein neues Logo, eine Anfrage in vier Schritten und eigene Leistungsseiten. Bei SM Team Umzug in Geretsried siehst du zuerst echte Fotos vom Team und rufst mit einem Fingertipp an.',
      },
    ],
    faqs: [
      { q: 'Was kostet eine Website für ein Umzugsunternehmen?', a: 'Eine individuelle Umzugs-Website mit 5 bis 10 Seiten kostet 1.500\u00a0€ pauschal (Endpreis nach §\u00a019\u00a0UStG). Eigene Leistungsseiten, ein Anfrageformular fürs Handy und die Grundlage für Google sind drin.' },
      { q: 'Hilfst du auch beim Google-Unternehmensprofil und bei Bewertungen?', a: 'Ja. Bei einer neuen Website von mir ist die Einrichtung im Festpreis enthalten, einzeln kostet sie 149\u00a0€ einmalig. Ich pflege Kategorien, Leistungen und Einzugsgebiet ein und richte dir einen Kurzlink ein, mit dem Kunden nach dem Umzug schnell bewerten können.' },
      { q: 'Kann die Umzugs-Website auf Deutsch und Russisch erscheinen?', a: 'Ja, zweisprachige Websites für Umzug und Transport sind jederzeit möglich. Den Festpreis dafür bekommst du nach dem Gespräch.' },
    ],
    related: ['logistik-und-transport', 'website-kosten', 'seo-optimierung', 'geretsried'],
  },

  // -------------------------------------------------------------------- Orte
  // Zuständig ist je Suchbegriff genau eine Seite: „geretsried“ für alles mit Geretsried (Webdesign, SEO, Online-Marketing,
  // Agentur), „oberland“ für Wolfratshausen, Bad Tölz und Penzberg, „muenchen“ für München und das Umland.
  // Links zwischen den Seiten nennen den Ort der Zielseite, zum Beispiel „Webdesign in Geretsried“.
  {
    slug: 'geretsried',
    kind: 'ort',
    label: 'Webdesign Geretsried',
    metaTitle: 'Webdesign Geretsried | Websites & SEO für Betriebe im Oberland',
    metaDescription:
      'Webdesign & SEO in Geretsried von Zaur Hatuev: Websites für Betriebe im Oberland. 1.500 € pauschal, SEO-Grundlage & Google-Profil inklusive.',
    eyebrow: 'Webdesign & SEO Geretsried',
    h1: 'Webdesign aus Geretsried für Betriebe im Oberland',
    intro:
      'BrandWerkX sitzt in Geretsried (Steiner Ring 64, 82538 Geretsried). Als Webdesigner vor Ort baue ich individuelle Websites mit lokalem SEO für Handwerker, Werkstätten, Studios und Unternehmen aus Geretsried, Wolfratshausen, Bad Tölz und München. 5 bis 10 Seiten kosten 1.500\u00a0€ pauschal, die Grundlage für Google und ChatGPT ist drin.',
    sections: [
      {
        title: 'Warum ein Webdesigner aus der Region',
        bullets: [
          'Ich kenne Geretsried, das Oberland und die lokalen Suchbegriffe, mit denen Kunden hier nach Betrieben suchen.',
          'Dein Ansprechpartner ist eine Person: direkt erreichbar per Telefon (0172 8471641), WhatsApp und E-Mail.',
          'Antwort in der Regel innerhalb von 24\u00a0Stunden, auf Deutsch, Russisch oder Englisch.',
        ],
        mehr: {
          vor: 'Dein Betrieb sitzt woanders?',
          links: [
            { href: '/de/webdesign/oberland', text: 'Webdesign in Wolfratshausen und Bad Tölz' },
            { href: '/de/webdesign/muenchen', text: 'Webdesign in München' },
          ],
        },
      },
      {
        title: 'Referenzen direkt aus Geretsried',
        text: 'In Geretsried habe ich unter anderem die Websites für SM Team DPF & Kat Service (dpfkat.de), SM Team Umzug (smdienstleistung.de) und Zaira Beauty Face (zairabeauty.de) umgesetzt.',
      },
      {
        title: 'SEO in Geretsried: was ich für dich mache',
        text: 'Wer deinen Namen kennt, findet dich meist auch so. SEO ist für alle anderen da: für Leute, die nur eintippen, was sie brauchen und wo. Einen festen Platz bei Google kann dir niemand versprechen, auch keine SEO-Agentur. Das hier kann ich tun:',
        bullets: [
          'Jede wichtige Leistung bekommt eine eigene Seite, und jeder Titel sagt, was du machst und wo. Auf dpfkat.de heißt er zum Beispiel „DPF-Reinigung Geretsried: Preise, Abholung und Ablauf“.',
          'Name, Adresse und Telefon stehen überall gleich, auf der Website und im Google-Profil. Das hilft Google, beides deinem Betrieb zuzuordnen.',
          'Nach 30 Tagen sehe ich in der Google Search Console nach, was die Leute gesucht haben, und passe deine Texte an. Das ist im Festpreis drin.',
          'Wenn du willst, kommen danach laufend neue Texte und Abschnitte dazu. Dieser SEO-Ausbau kostet ab 99\u00a0€ im Monat, die Betreuung ist dann schon drin.',
        ],
        mehr: {
          vor: 'Mehr dazu:',
          links: [{ href: '/de/webdesign/seo-optimierung', text: 'SEO-Optimierung für kleine Unternehmen' }],
        },
      },
      {
        title: 'Was heißt Online-Marketing für einen Betrieb in Geretsried?',
        text: 'Online-Marketing heißt: Wer im Internet nach deiner Arbeit sucht, soll dich finden, dir vertrauen und dich anrufen. Dafür brauchst du nicht alles auf einmal. Das Google-Profil und die Website sind im Festpreis von 1.500\u00a0€ drin, bezahlte Anzeigen nicht. Ich würde in dieser Reihenfolge anfangen:',
        bullets: [
          'Zuerst das Google-Profil: Es kostet bei Google nichts und zeigt in der Suche und in Google Maps deine Adresse, Öffnungszeiten, Fotos und Bewertungen.',
          'Dann die Firmenwebsite: Sie sagt, was du machst, wo du arbeitest und wie man dich erreicht. Wer dein Profil gesehen hat, prüft hier, ob du zu seinem Auftrag passt.',
          'Danach die Bewertungen: Bitte jeden Kunden um eine, den kurzen Link dafür bekommst du von mir. Nur die zufriedenen zu fragen, verbietet Google.',
          'Mit der Zeit weitere Seiten: Fehlt zu einer Leistung noch eine eigene Seite, kommt sie dazu, ab 99\u00a0€.',
          'Zum Schluss bezahlte Anzeigen: Bei Google Ads, in der Fachsprache SEA, zahlst du für jeden Klick. Deshalb sollte deine Website vorher stimmen.',
        ],
        mehr: {
          vor: 'Mehr dazu:',
          links: [
            { href: '/de/loesungen/google-unternehmensprofil', text: 'Google-Unternehmensprofil einrichten' },
            { href: '/de/webdesign/website-kosten', text: 'Was kostet eine Website?' },
          ],
        },
      },
      {
        title: 'Klarer Festpreis statt Agentur-Stundensatz',
        text: 'Eine Unternehmens-Website mit 5 bis 10 Seiten kostet 1.500\u00a0€ pauschal, inklusive Google-Unternehmensprofil, 1 Monat Änderungen und Anpassung der Texte nach 30 Tagen. Betreuung danach ist freiwillig und kostet 69\u00a0€ im Monat, jederzeit kündbar. Als Kleinunternehmer nach §\u00a019\u00a0UStG weise ich keine Umsatzsteuer aus.',
      },
    ],
    faqs: [
      { q: 'Ist BrandWerkX eine Webdesign-Agentur aus Geretsried?', a: 'Nein, BrandWerkX bin ich allein: Zaur Hatuev, Webdesigner aus Geretsried. Was eine Webagentur oder Werbeagentur für eine neue Firmenwebsite macht, bekommst du auch von mir. Ich plane, gestalte und baue sie selbst und kümmere mich um Google-Profil und SEO. Du sprichst immer direkt mit mir, ohne Projektmanager dazwischen. Passt etwas nicht zu mir, sage ich dir das gleich.' },
      { q: 'Machst du auch Google Ads?', a: 'Nur in ausgewählten Fällen, zum Beispiel wenn bei dir gerade Saison ist. Das Werbebudget läuft dann über dein eigenes Werbekonto. Im Festpreis sind bezahlte Anzeigen nicht drin.' },
      { q: 'Machst du SEO auch für eine Website, die es schon gibt?', a: 'Ja, in Geretsried und in ganz Deutschland. Ich sehe mir deine Website zuerst an und sage dir, ob sich SEO dafür lohnt oder ob eine neue günstiger kommt. Der SEO-Ausbau kostet ab 99\u00a0€ im Monat: laufend neue Texte und Abschnitte für Google, dazu kleine Änderungen und jeden Monat ein Blick in die Google-Zahlen.' },
      { q: 'Arbeitest du auch mit Kunden außerhalb von Geretsried?', a: 'Ja, mit Betrieben im gesamten Oberland, in München und deutschlandweit per Telefon, Video und WhatsApp. Im Landkreis Bad Tölz-Wolfratshausen und in München komme ich auf Wunsch auch zu dir in den Betrieb.' },
      { q: 'Wie komme ich in Kontakt?', a: 'Per Telefon oder WhatsApp unter 0172 8471641, per E-Mail an zaur@brandwerkx.de oder über das Kontaktformular auf dieser Website.' },
      { q: 'Was kostet eine Website in Geretsried?', a: 'Eine individuelle Unternehmens-Website mit 5 bis 10 Seiten kostet 1.500\u00a0€ pauschal (§\u00a019\u00a0UStG), ohne laufendes Baukasten-Abo.' },
    ],
    related: ['oberland', 'muenchen', 'handwerker', 'website-erstellen-lassen'],
  },
  {
    slug: 'oberland',
    kind: 'ort',
    label: 'Webdesign Wolfratshausen & Bad Tölz',
    metaTitle: 'Webdesign Wolfratshausen, Bad Tölz und Oberland',
    metaDescription:
      'Webdesign für Wolfratshausen, Bad Tölz, Penzberg und das Oberland: individuelle Websites für Betriebe, 1.500 € pauschal. BrandWerkX aus Geretsried.',
    eyebrow: 'Webdesign Oberland',
    h1: 'Webdesign für Wolfratshausen, Bad Tölz und das Oberland',
    intro:
      'Du hast einen Betrieb in Wolfratshausen, Bad Tölz, Penzberg oder anderswo im Oberland? Ich baue dir eine Website, die am Handy schnell lädt, gut zu lesen ist und auf jeder wichtigen Seite deinen Ort nennt. Mein Studio BrandWerkX sitzt gleich in der Nähe, in Geretsried. 5 bis 10 Seiten kosten 1.500\u00a0€ pauschal.',
    sections: [
      {
        title: 'Gefunden werden, wenn jemand im Oberland sucht',
        bullets: [
          'Kunden tippen die Leistung und den Ort ein, etwa „Werkstatt Wolfratshausen“ oder „Trockenbau Bad Tölz“.',
          'Deshalb steht beides auf deiner Website: im Titel, in der Überschrift und auf der Seite zu jeder Leistung.',
          'Name, Adresse und Telefonnummer sind überall gleich, auch in deinem Google-Profil. Das hilft Google Maps und KI-Systemen wie ChatGPT, deinen Betrieb richtig zuzuordnen.',
        ],
      },
      {
        title: 'Webdesign in Wolfratshausen: eine Website für zwei Städte',
        text: 'Wolfratshausen und Geretsried sind Nachbarstädte. Arbeitest du in beiden, suchen Kunden mal mit dem einen und mal mit dem anderen Ortsnamen. Wenn du für deinen Betrieb in Wolfratshausen eine Website erstellen lassen willst, reden wir deshalb zuerst darüber, wo du arbeitest und welche Aufträge du haben möchtest.',
        bullets: [
          'Im Titel und in der Überschrift steht, was du machst und wo du sitzt. Die Nachbarstadt kommt dort dazu, wo es um dein Einsatzgebiet geht.',
          'Hast du Aufträge in beiden Städten, zeigen wir Fotos davon und schreiben den Ort dazu.',
          'SEO heißt hier einfach: Wer in Wolfratshausen nach deiner Arbeit sucht, soll dich finden. Deshalb bekommt jede wichtige Leistung eine eigene Seite. Nach 30 Tagen sehe ich nach, mit welchen Wörtern und Orten die Leute gesucht haben, und passe deine Texte an. Das ist im Festpreis drin.',
        ],
        mehr: {
          vor: 'Dein Betrieb sitzt in Geretsried?',
          links: [{ href: '/de/webdesign/geretsried', text: 'Webdesign in Geretsried' }],
        },
      },
      {
        title: 'Webdesign in Bad Tölz: für Einheimische und für Gäste',
        text: 'Bad Tölz ist Kreisstadt und ein Ziel für Ausflügler und Urlauber. Wer nicht aus der Stadt ist, kennt deinen Betrieb meist nicht und sucht unterwegs mit dem Handy. Dein Online-Marketing braucht deshalb zuerst drei einfache Dinge:',
        bullets: [
          'Ein Google-Profil, das stimmt: Öffnungszeiten, Adresse, Telefon und aktuelle Fotos.',
          'Eine Website, die am Handy sofort zeigt, was du anbietest, was es kostet und wie man zu dir kommt.',
          'Eine zweite Sprache, wenn auch Gäste aus dem Ausland kommen. Ich spreche Deutsch, Englisch und Russisch. Den Festpreis dafür nenne ich dir nach dem Gespräch.',
        ],
        mehr: {
          vor: 'Mehr dazu:',
          links: [{ href: '/de/loesungen/google-unternehmensprofil', text: 'Google-Unternehmensprofil einrichten' }],
        },
      },
      {
        title: 'Ein Webdesigner aus der Nachbarschaft',
        text: 'Ich sitze in Geretsried und komme auf Wunsch zu dir in den Betrieb. Den Rest klären wir am Telefon oder per WhatsApp.',
      },
    ],
    faqs: [
      { q: 'Für welche Orte baust du Websites?', a: 'Für alle Orte im Landkreis Bad Tölz-Wolfratshausen, im Münchner Süden sowie deutschlandweit.' },
      { q: 'Bist du eine Webdesign-Agentur aus Bad Tölz oder Wolfratshausen?', a: 'Nein, ich bin Webdesigner und sitze in Geretsried, im selben Landkreis. Hinter BrandWerkX steht keine Webagentur mit mehreren Leuten, du redest immer mit dem, der deine Website baut. Das geht per Telefon, Video oder WhatsApp. Auf Wunsch komme ich auch nach Bad Tölz oder Wolfratshausen in deinen Betrieb.' },
      { q: 'Brauche ich für jeden Ort im Oberland eine eigene Seite?', a: 'Nein. Meist reicht es, wenn dein Sitz und dein Einsatzgebiet klar auf der Website stehen. Eine eigene Seite lohnt sich erst, wenn du zu dem Ort etwas zu zeigen hast, zum Beispiel einen fertigen Auftrag mit Fotos. Kommt sie später dazu, kostet sie ab 99\u00a0€. Dieselbe Seite nur mit einem anderen Ortsnamen hilft niemandem.' },
      { q: 'Was kostet eine Website für meinen Betrieb im Oberland?', a: '5 bis 10 Seiten kosten 1.500\u00a0€ pauschal, als Endpreis ohne Umsatzsteuer nach §\u00a019\u00a0UStG. Ein Monat Änderungen und die Anpassung deiner Texte nach 30 Tagen sind drin.' },
      { q: 'Was kostet SEO für einen Betrieb in Wolfratshausen oder Bad Tölz?', a: 'Bei einer neuen Website ist die Grundlage für Google im Festpreis von 1.500\u00a0€ drin. Danach kannst du den SEO-Ausbau dazunehmen: ab 99\u00a0€ im Monat für laufend neue Texte und Abschnitte für Google, kleine Änderungen sind dabei. Für eine Website, die es schon gibt, geht das auch. Ich sehe sie mir vorher an.' },
      { q: 'Richtest du auch das Google-Unternehmensprofil ein?', a: 'Ja. Bei einer neuen Website von mir ist das im Festpreis enthalten, inklusive Kategorien, Leistungsbeschreibungen und Bewertungs-Kurzlink. Einzeln kostet die Einrichtung 149\u00a0€ einmalig.' },
    ],
    related: ['geretsried', 'muenchen', 'handwerker', 'seo-optimierung', 'website-kosten', 'website-erstellen-lassen'],
  },
  {
    slug: 'muenchen',
    kind: 'ort',
    label: 'Webdesign München',
    metaTitle: 'Webdesign München | Websites für Kleinunternehmen & B2B',
    metaDescription:
      'Webdesign für München: individuelle Websites ohne Baukasten für Kleinunternehmen, Handwerker, Bauunternehmen und Logistik. 1.500 € pauschal.',
    eyebrow: 'Webdesign München',
    h1: 'Webdesign für München: Websites für Kleinunternehmen, Handwerk und B2B',
    intro:
      'BrandWerkX erstellt individuelle Websites für Kleinunternehmen, Handwerker, Bauunternehmen, Dienstleister und B2B-Betriebe im Raum München. 5 bis 10 Seiten kosten 1.500\u00a0€ pauschal. Als Alternative zur großen Webdesign-Agentur sitzt mein Studio direkt südlich von München in Geretsried: Du redest direkt mit mir, deinem Webdesigner, und zahlst keinen großen Apparat mit.',
    sections: [
      {
        title: 'Website für Kleinunternehmen in München',
        text: 'Kleine Unternehmen und Selbstständige brauchen keine riesige Website. 5 bis 10 Seiten reichen meistens, wenn klar dasteht, was du machst, wo du arbeitest und wie man dich erreicht. Um die Texte kümmere ich mich. Du schickst mir Stichpunkte, dein Logo und ein paar Fotos, gern vom Handy. So kann deine Website aufgebaut sein:',
        bullets: [
          'Startseite: was du machst, für wen und in welchem Stadtteil oder Ort. Die Telefonnummer steht gleich oben.',
          'Eine eigene Seite für jede wichtige Leistung. Wer genau danach sucht, landet eher dort als auf einer langen Sammelseite.',
          'Eine Seite über dich und dein Team. Kunden wollen wissen, mit wem sie es zu tun haben.',
          'Kontakt mit Telefon, WhatsApp und kurzem Formular, am Handy mit einem Fingertipp.',
          'Dazu Impressum und Datenschutzerklärung. Mehr brauchst du am Anfang meist nicht, weitere Seiten können später jederzeit dazukommen.',
        ],
      },
      {
        title: 'Webdesign in München: Kosten und was drin ist',
        text: '5 bis 10 Seiten in einer Sprache kosten 1.500\u00a0€ pauschal. Das ist der Endpreis, Umsatzsteuer kommt nicht dazu (§\u00a019\u00a0UStG). Das Angebot bekommst du schriftlich, bevor es losgeht.',
        bullets: [
          'Im Paket drin: Design, Texte, Anfrageformular, Google-Unternehmensprofil, Einrichtung der Internetadresse, ein Blatt mit allen Zugängen, ein Monat Änderungen und die Anpassung deiner Texte nach 30 Tagen.',
          'Nicht drin: ein neues Logo und der Wortlaut für Impressum und Datenschutzerklärung. Den Wortlaut lieferst du, aus einem Generator im Internet oder vom Anwalt. Ich baue ihn ein.',
          'Wird es größer: Für mehr als 10 Seiten oder mehrere Sprachen bekommst du nach dem Gespräch einen Festpreis. Eine einzelne weitere Seite gibt es später ab 99\u00a0€.',
          'Laufend zahlst du die Internetadresse, für .de meist 10 bis 15\u00a0€ im Jahr. Hosting kostet bei Websites dieser Größe normalerweise nichts, sonst sage ich es dir vorher. Freiwillig ist die Betreuung für 69\u00a0€ im Monat, mit kleinen Änderungen, Updates und einem Blick in die Google-Zahlen.',
          'Vergleichst du mehrere Angebote? Dann frag überall, wie viele Seiten drin sind, ob Umsatzsteuer dazukommt und wem Domain und Code danach gehören.',
        ],
        mehr: { vor: 'Mehr zu den Preisen:', links: [{ href: '/de/webdesign/website-kosten', text: 'Was kostet eine Website?' }] },
      },
      {
        title: 'Website erstellen lassen in München: so läuft es ab',
        text: 'Eine Webseite erstellen zu lassen klingt nach viel Arbeit. Bei mir sind es vier Schritte:',
        bullets: [
          'Wir reden kurz per Telefon, Video oder WhatsApp. In München komme ich auf Wunsch auch in deinen Betrieb. Danach hast du einen Vorschlag für deine Seiten und einen Festpreis.',
          'Du siehst drei Richtungen für das Design als Bilder, für Handy und Rechner, zum Beispiel ruhig und schlicht, klassisch oder modern und kräftig. Eine suchst du dir aus.',
          'Ich baue die Website, meist in 1 bis 2 Wochen. Du prüfst alles in der Vorschau. Online geht sie erst mit deinem Ja.',
          'Nach 30 Tagen sehe ich in der Google Search Console nach, was die Leute suchen, und passe deine Texte an.',
        ],
        mehr: { vor: 'Mehr dazu:', links: [{ href: '/de/webdesign/website-erstellen-lassen', text: 'Website erstellen lassen' }] },
      },
      {
        title: 'Warum nicht die große Agentur',
        bullets: [
          'Du sprichst direkt mit dem Entwickler, der deine Website gestaltet und programmiert.',
          'Klarer Festpreis (1.500\u00a0€ für 5 bis 10 Seiten) statt Agentur-Stundensatz und Projektmanagement-Aufschlag.',
          'Webdesign, Webentwicklung und SEO kommen aus einer Hand. Die Texte schreibe ich so, dass deine Kunden und Google sie verstehen.',
          'Zusammenarbeit auf Deutsch, Russisch oder Englisch.',
        ],
      },
      {
        title: 'Webdesign für Handwerker und Bauunternehmen in München',
        text: 'Wer in München einen Maler, Trockenbauer oder Elektriker braucht, sucht am Handy nach Gewerk und Ort. Darauf baue ich deine Homepage auf:',
        bullets: [
          'Für Handwerker stehen Gewerk und Einsatzgebiet ganz oben. So sieht der Kunde sofort, ob er bei dir richtig ist.',
          'Für Bauunternehmen kommt ein Bereich für Firmenkunden und Hausverwaltungen dazu. So habe ich es für TanKarDar gebaut, einen Betrieb für Trockenbau und Innenausbau im Raum Bonn und Köln.',
          'Zum Ansehen gibt es sechs Entwürfe für einen Klempner in München und Umland. Den Betrieb darin habe ich erfunden.',
        ],
        mehr: {
          vor: 'Mehr dazu:',
          links: [
            { href: '/de/webdesign/handwerker', text: 'Website für Handwerker & Bau' },
            { href: '/muster', text: 'Design-Muster für Klempner und Elektriker' },
          ],
        },
      },
      {
        title: 'Für München besonders wichtig',
        text: 'In München ist der Wettbewerb um gute Suchbegriffe hoch. Genau deshalb zählen starke Gestaltung, eigene Seiten für deine Leistungen, kurze Ladezeit und die Auswertung nach 30 Tagen. Dazu kommt dein Stadtteil: Ein Café in Schwabing sollte ihn auf der Startseite, beim Kontakt und im Google-Profil nennen. Dann sehen Kunden sofort, dass du in der Nähe bist.',
      },
      {
        title: 'Dein Betrieb sitzt in Starnberg, Fürstenfeldbruck oder Dachau?',
        text: 'Dann gehört dein eigener Ort auf die Homepage, nicht nur das Wort München. Kunden suchen nach Leistung plus Ort, etwa „Elektriker Dachau“.',
        bullets: [
          'Dein Ort steht im Titel, in der Überschrift und beim Kontakt, und genauso im Google-Unternehmensprofil.',
          'Arbeitest du auch in München, steht das dabei. Eine eigene Seite für einen Nachbarort gibt es ab 99\u00a0€. Sie lohnt sich nur, wenn du dort wirklich arbeitest.',
          'Dein Webdesigner muss nicht im selben Ort sitzen, das gilt auch für Gilching oder Germering. Das meiste klären wir am Telefon oder per WhatsApp, auf Wunsch treffen wir uns.',
        ],
        mehr: {
          vor: 'Dein Betrieb sitzt südlich von München?',
          links: [
            { href: '/de/webdesign/geretsried', text: 'Webdesign in Geretsried' },
            { href: '/de/webdesign/oberland', text: 'Webdesign in Wolfratshausen und Bad Tölz' },
          ],
        },
      },
    ],
    faqs: [
      { q: 'Wo sitzt BrandWerkX?', a: 'In Geretsried (82538), direkt südlich von München. Wir reden per Telefon, Video oder WhatsApp. In München und im Oberland komme ich auf Wunsch auch vorbei.' },
      { q: 'Was kostet Webdesign für München bei BrandWerkX?', a: 'Eine individuelle Unternehmens-Website mit 5 bis 10 Seiten kostet 1.500\u00a0€ pauschal (§\u00a019\u00a0UStG), mit Texten, Anfrageformular und Google-Profil. Der Preis richtet sich nach dem Umfang, nicht nach der Postleitzahl.' },
      { q: 'Gibt es auch günstiges Webdesign in München?', a: 'Günstig heißt für jeden etwas anderes. Reicht dir eine einzelne Landingpage, nenne ich dir dafür nach dem Gespräch einen eigenen Festpreis. Ein Baukasten ist am Anfang billiger. Dafür zahlst du meist jeden Monat, solange die Website läuft, und machst Texte und Änderungen selbst.' },
      { q: 'Ich suche in München eine Agentur für Webdesign und SEO aus einer Hand. Bin ich bei dir richtig?', a: 'Ja, wenn du lieber mit einer Person als mit einem Team arbeitest. BrandWerkX ist keine Agentur, sondern mein Webdesign-Studio in Geretsried, südlich von München. Webdesign und SEO mache ich selbst, die Grundlage für Google ist im Festpreis drin. Für ein kleines Unternehmen reicht das meistens. Eine Webagentur mit Team passt eher, wenn du rund um die Uhr jemanden erreichen musst, denn einen Notdienst biete ich nicht an. Achte bei jedem Anbieter darauf, dass Domain, Hosting und Code auf deinen Namen laufen. Bei mir ist das so: Falle ich einmal aus, bleibt deine Website online, und jeder andere Entwickler kann sie übernehmen.' },
      { q: 'Hast du Referenzen aus der Region München?', a: 'Ja. Direkt südlich von München, in Geretsried, habe ich Websites für den Umzugsbetrieb und die DPF-Reinigung von SM Team und für das Kosmetikstudio Zaira Beauty Face gebaut. Die Umzugs-Website von SM Team ist für Kunden im Raum München und im Oberland gemacht. Andere Betriebe sitzen weiter weg, zum Beispiel in Bielefeld, Hamburg und Bornheim bei Bonn. Alle Beispiele mit Bildern findest du im Menü unter „Projekte“. Kundenstimmen und der Link zu den Google-Bewertungen stehen auf der Startseite.' },
      { q: 'Ich brauche kurzfristig eine Website. Wie schnell geht das?', a: 'Meist 1 bis 2 Wochen, sobald du eine Richtung ausgesucht hast und ich deine Angaben habe. Sofort, also von heute auf morgen, geht es nicht. Wenn es eilt, sag es gleich im ersten Gespräch und schick Logo, Stichpunkte und Fotos zusammen, dann verlieren wir keine Zeit. Große Websites brauchen länger. Den Termin schreibe ich ins Angebot.' },
      { q: 'Machst du auch Webdesign mit WordPress?', a: 'Alle Websites, die du hier siehst, sind mit eigenem Code gebaut, ohne WordPress und ohne Baukasten. So fällt wenig Technik an, und die Seiten laden am Handy schnell. Willst du später etwas ändern, schreibst du mir. Im ersten Monat ist das im Preis drin, danach sage ich dir vorher, was es kostet. Hast du schon eine Website mit WordPress, schaue ich sie mir an und sage dir, ob sich die Wartung lohnt oder ein Neubau günstiger kommt.' },
      { q: 'Machst du auch einen Relaunch, wenn ich schon eine Website habe?', a: 'Ja, einen Relaunch habe ich zum Beispiel für MH Logistik in Herford gemacht. Schick mir die Adresse deiner Website, dann sage ich dir, was ich ändern würde und was bleiben kann. Diese erste Beratung kostet nichts. Deine Internetadresse und deine E-Mail-Adressen kannst du behalten. Läuft die Adresse noch über eine Agentur, sage ich dir, was du dort anfordern musst. Der Preis ist derselbe wie für jede neue Website: 1.500\u00a0€ pauschal für 5 bis 10 Seiten. Stört dich nur die lange Ladezeit, kann ich auch nur die verbessern, für einmalig 199\u00a0€.' },
      { q: 'Kann ich bei dir auch ein Logo erstellen lassen?', a: 'Im Festpreis für die Website ist kein Logo drin, du schickst mir deins. Zusammen mit einer Website habe ich aber schon neue Logos gemacht, zum Beispiel für Zaira Beauty Face und für Flott Umzug in Bielefeld. Brauchst du auch eins, sag es im ersten Gespräch. Dann klären wir vorher, ob das passt und was es kostet.' },
      { q: 'Baust du auch Websites für Kosmetikstudios, Cafés, Berater oder Startups?', a: 'Ja. Für ein Kosmetikstudio gibt es schon ein Beispiel, Zaira Beauty Face. Ist deine Branche noch nicht dabei, klären wir zuerst, was deine Kunden wissen wollen und mit welchen Wörtern sie bei Google suchen. Ein Café oder Restaurant zeigt zum Beispiel Speisekarte, Öffnungszeiten und Adresse ganz oben. Ein Berater oder ein Versicherungsbüro zeigt seine Leistungen und einen kurzen Weg zum Gespräch. Einem Startup reicht am Anfang oft eine einzelne Landingpage.' },
      { q: 'Kann ich vor dem Start unverbindlich mit dir sprechen?', a: 'Ja. Das Erstgespräch ist kostenlos: telefonisch oder per WhatsApp unter 0172 8471641 oder über das Formular.' },
    ],
    related: ['geretsried', 'handwerker', 'logistik-und-transport', 'seo-optimierung', 'oberland', 'kosmetikstudio'],
  },
];

export function getLanding(slug: string): LandingPage | undefined {
  return landingPages.find((p) => p.slug === slug);
}
