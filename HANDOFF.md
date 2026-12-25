# Stand der Website brandwerkx.de

Stand: 25.12.2026. Befehle, Aufbau und Regeln stehen in `CLAUDE.md`, die Startseiten in `buehnen/LIESMICH.md`. Das Repo ist öffentlich, private Notizen und Kundenzahlen gehören nicht hierher.

## Was gerade gilt

- **Neue Startseite in drei Bühnen:** `licht`, `weg`, `mass`, in allen drei Sprachen. Umschalten in `buehnen/buehne.json`. Online seit dem 25.12.2026, 1:28 Uhr. Testanfrage und Bestätigung kamen an, Google und Bing kennen die neue Sitemap.
- **Handy und Schnee nachgebessert (25.12.2026, zweites Update):** Bei „Licht an“ stehen die Läden am Handy länger ganz im Bild, und niemand läuft mehr vor den Websites durch. „Der Weg“ rollt genauso ruhig und ist bereit zum Umschalten. Regeln und Stellschrauben: `buehnen/LIESMICH.md`, „Kamera beim Rollen“.
- **Projekte:** neun Websites von Kunden, alle online, dazu eigene Produkte und Werkzeuge. Zuletzt dazugekommen: Olymp Dienstleistung (23.12.2026).
- **Unterseiten am 24.12.2026 durchgesehen:** Preise, Zahlen und Aussagen in allen Sprachen gleich, unbelegte Angaben entfernt, ein Datensatz für die Firma, neues Vorschaubild, Weiterleitungen für `/de/muster/*` und `/en/muster/*`.
- **Suchbegriffe am 24.12.2026 ergänzt** (Auswertung der Search Console, die Zahlen liegen nicht in diesem Repo): Preistabelle mit drei Beispielen auf der Kostenseite, mehr zu Umland, Webagentur, Online-Marketing, WordPress und Onlineshop, mehr Verweise zwischen den Seiten. Adressen, Titel und alle bisherigen Suchwörter sind geblieben. Regel: ergänzen, nicht streichen.

## Technik, die man wissen muss

- **Reihenfolge beim Bauen:** `next build`, dann `scripts/postbuild.mjs`: 404-Seite, Startseiten (`buehnen/bauen.mjs`), zuletzt die Kommentare `email_off` auf allen übrigen Seiten. Ohne sie schreibt Cloudflare die E-Mail-Adressen im HTML um.
- **Videoschleifen:** `public/videos/*.mp4`, H.264 ohne Ton. `components/v3/TileVideo.tsx` lädt sie erst im Sichtbereich. Der Bereich drumherum braucht `data-tile-videos` und eine `id`, dazu gehört der Pause-Knopf `TileVideoToggle.tsx`. Neu aufnehmen: `scripts/hero-videos/README.md`.
- **Landingpages (`lib/landing.ts`):** Ein Abschnitt kann eine Preistabelle (`tabelle`) und eine Zeile mit Links (`mehr`) haben. Der Linktext nennt das Thema der Zielseite.
- **Preise ändern sich?** Dann überall: `lib/landing.ts` (Tabelle und „Stand der Preise“ auf der Kostenseite), `lib/loesungen-*.ts`, `lib/ru-hub.ts`, `buehnen/kern/*.html`, `buehnen/seiten/*.html`, `buehnen/schutz.json` und `public/llms.txt`.
- **Vorschaubild:** `public/images/teilen.jpg`. Die Startseiten haben eigene Bilder in `public/buehne/<bühne>/teilen.jpg`.
- **Vorschau eines Zweigs:** Jeder Push bekommt bei Cloudflare eine Adresse unter `*.portfolio-dcp.pages.dev` (noindex).
- **KI-Chancen:** Die Seiten unter `/de/ki-chancen` werden noch gebaut, leiten aber auf `/de/loesungen` weiter.

## Stolperfallen

- `next dev` geht für die Sprachseiten nicht („missing generateStaticParams“). Bauen und Vorschau benutzen.
- Next verlangt für die 404-Seite `app/[lang]/seite-nicht-gefunden`, daraus wird `out/404.html`.
- Auf den Muster-Seiten setzt jeder Wechsel einen neuen Rahmen ein (`key` im `iframe`), der gewählte Entwurf steht hinter `#` in der Adresse.
- Cloudflare entfernt die Endung `.html` aus Adressen.

## Zurück zur alten Fassung

Nur wenn nach einem Livegang etwas Wichtiges nicht geht, zum Beispiel das Formular.

1. **Sofort, ohne Code:** dash.cloudflare.com, „Workers & Pages“, Projekt `portfolio`, „Deployments“. Bei der letzten guten Fassung auf die drei Punkte, dann „Rollback to this deployment“. Das wirkt in Sekunden, hält aber nur bis zum nächsten Push auf `main`.
2. **Danach im Code**, sonst bringt der nächste Push die neue Fassung wieder: Dieser Befehl setzt `main` ohne Konflikte auf den Stand von `8b28643` (die neue Seite, wie sie am 25.12.2026 online ging), die Geschichte bleibt erhalten. Mit `2fa1134` an beiden Stellen kommt die Seite von vor dem Umbau zurück.

   ```bash
   git fetch -q origin && git push origin "$(git commit-tree '8b28643^{tree}' -p origin/main -m 'Zurück auf den Stand 8b28643'):main"
   ```

   Bis das erledigt ist: keine Fassung umschalten und keine neue Ausgabe von „KI-Chancen“ freigeben, beides schiebt auf `main`.

Stört nur eine der drei Fassungen, reicht das Umschalten (`buehnen/LIESMICH.md`).

## Als Nächstes

1. Wirkung bei Google abwarten (Mitte Januar und Mitte Februar 2027 nachsehen), bevor Titel, Beschreibungen oder H1 noch einmal geändert werden.
2. Neue Kundenwebsite oder neuer Text auf einem Schild: Bilder erneuern, wie es in `buehnen/LIESMICH.md` steht.
