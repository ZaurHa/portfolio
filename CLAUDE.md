# CLAUDE.md

Anleitung für die Arbeit an diesem Repo. Es ist **öffentlich**: keine Suchzahlen, Zahlungen, privaten Notizen und keine Namen von Kunden ohne deren Erlaubnis in versionierte Dateien.

## Worum es geht

brandwerkx.de, die Website von Zaur Hatuev (BrandWerkX, Webstudio aus einer Person in Geretsried bei München). Besucher sind Besitzer kleiner Betriebe. Sprachen: Deutsch (`/de`), Englisch (`/en`), Russisch (`/ru`).

Next.js 14.1 (App Router, **statischer Export**), React 18, TypeScript, TailwindCSS 3. Hosting: Cloudflare Pages. Das Formular läuft als Pages Function und verschickt über Resend.

## Befehle

```bash
npm run build      # next build + scripts/postbuild.mjs (404, Startseiten, E-Mail-Schutz), Ergebnis in out/
npm run buehnen    # nur die Startseiten neu zusammensetzen (2 Sekunden, braucht out/)
npm run vorschau   # out/ unter http://localhost:4802/de, mit Attrappe für /api/contact
npm run preview    # wie bei Cloudflare, mit Function, _redirects und _headers
npm run lint
```

Tests gibt es nicht. `next dev` liefert für `[lang]`-Seiten einen Fehler 500, also immer bauen und die Vorschau ansehen.

## Aufbau

**Startseiten:** Drei Fassungen, „Bühnen“ genannt: `licht` (Licht an), `weg` (Der Weg deines Kunden), `mass` (Nach Maß). Welche läuft, steht in `buehnen/buehne.json`. Alles dazu in `buehnen/LIESMICH.md`. `app/[lang]/page.tsx` und `app/ru/page.tsx` liefern nur die Hülle mit Titel, Beschreibung, hreflang und JSON-LD.

**Unterseiten:** Next-Seiten in `app/[lang]` und `app/ru`. Inhalte: `lib/landing.ts`, `lib/ru-hub.ts`, `lib/loesungen-*.ts`, `lib/home.ts` (Preistafel und Ablauf), `app/[lang]/projekte/page.tsx`. Bausteine in `components/v3` und `components/refokus`, Aussehen in `app/design-v3.css` und `app/refokus.css`. Kopf, Menü und Fuß (`components/refokus/RefokusShell.tsx`) sehen aus wie auf der Startseite. Die Bilder aus der 3D-Straße im Seitenkopf verteilt `lib/strasse.ts`, die Schriften holt `lib/buehne.ts` aus `public/buehne/schriften`.

**Muster:** `/muster` ist die Übersicht (im Index), die Demos darunter tragen erfundene Firmen und stehen auf noindex.

**Statischer Export:** keine Middleware, keine Route Handler, kein `headers()`. Dynamische Seiten brauchen `generateStaticParams`. Weiterleitungen in `public/_redirects`, Header und noindex in `public/_headers`. Bilder als kleines WebP nach `public/images`.

**Suchmaschinen:** Metadaten nur über `pageMetadata()` in `lib/seo.ts`. Firmendaten stehen genau einmal in `lib/root.tsx` (`#business`, `#zaur`, `#website`), andere Seiten verweisen nur auf die Kennung. Vorschaubild: `public/images/teilen.jpg`, 1200 × 630. Nach inhaltlichen Änderungen `SITEMAP_LAST_MODIFIED` und `public/llms.txt` nachziehen.

**Formular:** `KontaktClient.tsx` (DE, EN) und `QuickInquiryForm.tsx` (RU) schicken JSON an `/api/contact`, ohne JavaScript ein normales Formular. Danach geht es zurück auf `/<sprache>/kontakt?sent=1#gesendet` oder `?error=1#fehler`. Der Anker zeigt die Meldung auch ohne JavaScript.

## Marke

Nacht `#10182f`, Creme `#fff8ea`, Gelb `#f7b500`. Schriften: Sofia Sans und Sofia Sans Extra Condensed, vom eigenen Server. Keine Verlaufs-Heros, kein Neon, kein Lila, keine Emoji, keine leuchtenden Schatten.

## Texte

- Kurze Sätze, einfache Wörter. Deutsch „du“, Russisch „вы“ klein, Stadt „Герецрид“, Englisch amerikanisch.
- Keine Gedankenstriche im sichtbaren Text, Überschriften ohne Schlusspunkt.
- Nur belegte Tatsachen. Keine Versprechen zu Plätzen bei Google oder ChatGPT, keine Messwerte. Dauer nur als „meist 1 bis 2 Wochen“.
- Preise überall gleich: 1.500 € pauschal für 5 bis 10 Seiten, mehr Seiten oder Sprachen „Festpreis nach dem Gespräch“, Betreuung 69 € im Monat, jederzeit kündbar. Keine Umsatzsteuer (§ 19 UStG).
- Telegram ist ein Kanal zum Mitlesen, kein Kontaktweg.

## Nicht ändern ohne Auftrag

- Adressen, Titel, Beschreibungen, H1, vorhandene Fragen samt Antworten, interne Links und hreflang. Google kennt sie.
- `/de|en/vibes/agb`, `/de|en/vibes/datenschutz`, `/de|en/datenschutz/siraj` und `public/vibes/`: Diese Adressen sind im App Store hinterlegt.
- `content/ki-chancen.json` füllt ein eigener Ablauf per Pull Request.
- Ein Merge nach `main` geht sofort live. Nur nach Zaurs Ja.
