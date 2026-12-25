# Die drei Bühnen der Startseite

Die Startseite (`/de`, `/en`, `/ru`) gibt es in drei Fassungen, „Bühnen“ genannt. Eine läuft, die anderen beiden sind unter eigener Adresse zu sehen.

| Name | Titel | Passt zu |
| --- | --- | --- |
| `licht` | Licht an | Winterabend, Advent, dunkle Jahreszeit |
| `weg` | Der Weg deines Kunden | Schnee |
| `mass` | Nach Maß | das ganze Jahr, am besten Frühling und Sommer |

## Umschalten

**Vom Handy oder Rechner, ohne Code:** auf github.com im Repo auf „Actions“, links „Bühne umschalten“, dann „Run workflow“, Fassung wählen, grüner Knopf. Nach etwa zwei Minuten läuft die andere Fassung.

**Von Hand:** in `buehnen/buehne.json` den Namen hinter `"aktiv"` ändern, zum Beispiel `{ "aktiv": "weg" }`, und auf `main` bringen. Cloudflare baut die Seite neu.

Vorher ansehen: `https://brandwerkx.de/de/buehne/weg` (Google bekommt davon nichts mit, diese Adressen stehen auf noindex).

Adresse, Titel, Beschreibung, Überschrift `h1`, Fragen und Links sind in allen drei Bühnen gleich. Google merkt vom Umschalten fast nichts.

**Datum notieren:** Jeden Wechsel mit Datum festhalten. Sonst weiß später niemand, ob mehr oder weniger Anfragen an der neuen Startseite lagen oder am Wetter. Nach einem Livegang am besten 30 Tage bei einer Fassung bleiben und erst dann wechseln.

Die Unterseiten behalten bei allen drei Bühnen dasselbe Aussehen.

## Der persönliche Link

`https://brandwerkx.de/de#laden=Malerei Huber|Wolfratshausen|maler|` zeigt die Startseite gleich mit Schild und Skizze dieses Betriebs. Alle drei Bühnen verstehen denselben Link, er bleibt also nach dem Umschalten gültig.

- Reihenfolge: Name, Ort, Gewerbe, eigener Beruf, getrennt durch senkrechte Striche. Nur der Name muss da sein.
- Gewerbe: die Kürzel (`id`) stehen in `quelle/entwurf.js`. Bei `anderes` zählt der Beruf dahinter.
- Alles hinter dem `#` bleibt im Browser des Besuchers und geht an keinen Server.

## Aufbau

| Ort | Inhalt |
| --- | --- |
| `buehne.json` | welche Bühne läuft |
| `seiten/<bühne>.<sprache>.html` | die Seite einer Bühne: Texte rund um die 3D-Welt |
| `kern/<sprache>.html` | gemeinsame Teile aller Bühnen: Studio mit `h1`, Stimmen, Vergleich, Fragen, Formular, Seitenliste, drei Gesichter, Menü, Fuß. Die Sterne-Zeile und das Zitat von Zaira K. im Teil „stimmen“ gelten auch für die Unterseiten: `lib/stimmen.ts` liest sie beim Bauen von hier. Ändert sich die Zahl der Bewertungen, auch den Kopf von `seiten/licht.*.html` und `seiten/weg.*.html` nachziehen (class `sterne`) |
| `stil/kern.css`, `stil/<bühne>.css` | Aussehen |
| `quelle/` | Programme. `kern.js` ist das Formular, `licht.js`, `weg.js`, `mass.js` sind die Bühnen |
| `quelle/sprache/<sprache>.js` | Wörter, die das Programm selbst schreibt. Im Code: `import { WORT } from '#sprache'` |
| `quelle/sprache/weg.<sprache>.js`, `mass.<sprache>.js` | dasselbe nur für diese Bühne: `import { WEG } from '#weg'`, `import { MASS } from '#mass'` |
| `quelle/basis.js` | holt Dateien: `datei('licht/start-breit.webp')`, `json(…)`, `blob(…)`, `gepackt('stadt/frei.binz')` |
| `../public/buehne/` | Bilder, Schriften und 3D-Daten |
| `bauen.mjs` | setzt alles zusammen, läuft nach `next build` |
| `vorschau.mjs` | zeigt das Ergebnis am eigenen Rechner |

Next baut für die drei Startseiten nur eine Hülle (`app/[lang]/page.tsx`, `app/ru/page.tsx`): Titel, Beschreibung, Canonical, hreflang, JSON-LD. `bauen.mjs` übernimmt diese Angaben und setzt den sichtbaren Teil ein. Die Fragen für Google (FAQPage) entstehen aus dem Text der Seite.

Platzhalter in den HTML-Dateien: `{{kopf}}` Angaben aus der Hülle, `{{stil}}` Aussehen, `{{js}}` Programme, `{{d:ordner/datei}}` Adresse einer Datei aus `public/buehne`, `{{kern:name}}` ein gemeinsamer Teil. Dazu zwei Zeilen im Kopf: `<!-- fussnote: … -->` (Quellenangabe im Fuß) und `<!-- teilen: … -->` (Beschreibung des Vorschaubilds).

## Arbeiten

```
npm run build                                       alles bauen
node buehnen/bauen.mjs                              nur die Startseiten neu zusammensetzen (2 Sekunden)
node buehnen/bauen.mjs --nur weg --ziel /tmp/probe  eine Bühne in einen eigenen Ordner bauen
npm run vorschau                                    http://localhost:4802/de
```

**Nach jeder Änderung am Formular oder am Aussehen** einmal alles durchspielen wie ein Besucher, in jeder Fassung, am Handy und am Rechner: Namen eintippen, Licht anmachen, Formular ausfüllen, abschicken, danach „Zurück“ aus der Datenschutzerklärung. Regeln im Stil, die an einem data-Attribut hängen, brauchen den Elementnamen davor (`span[data-beispiel]`, nicht `[data-beispiel]`). Ohne ihn war schon einmal das Feld für die Nachricht verschwunden.

## Kamera beim Rollen

Regeln, damit einem beim Rollen nicht schwindlig wird und man die Läden gut sieht:

1. Die Kamera bewegt sich nur so weit, wie der Besucher rollt. Die Seite rollt nie von selbst.
2. Eine Richtung, kein Vor und Zurück, kein schneller Schwenk. Am Handy wandert das Bild nie weiter als der Finger, am Rechner höchstens doppelt so weit wie gerollt. Am hohen Bildschirm gleitet die Kamera langsam an einem Laden vorbei, solange seine Website ganz im Bild steht, und fährt dann gleichmäßig zum nächsten (`gleitet` und `TEMPO`). Anhalten und von selbst einrasten tut sie nie.
3. Beim Heranfahren schrumpft der Abstand in gleichen Verhältnissen (`heran` in `regie.js`). In gleichen Metern gerechnet rast das Bild am Ende.
4. Wo die Kamera schnell woanders sein muss, ist ein Schnitt besser als eine Fahrt: vom eigenen Laden zum Anfang der Straße, nach einem Klick im Menü und beim Tipp auf die Uhr am iPhone. Bei „Der Weg“ zieht dabei ein Schneeschauer durchs Bild, auch zwischen den eigenen Wegen und der Kundenwand und wenn jemand vor oder hinter der Wand einen Namen oder Pfeil antippt.
5. Ein Text, der einmal steht, bleibt stehen, bis der nächste kommt. Kein Halt ist ohne Worte, und keiner verschwindet, um gleich wiederzukommen. Bei „Licht an“: Der Name wechselt in einem Zug, sobald der nächste Laden näher an der Bildmitte steht als der alte (`wechsel` und `MARKE`). Sieben Pixel Spiel sorgen dafür, dass er genau auf der Grenze nicht hin und her springt. Am Rechner fährt die Preistafel durch den Platz ihres Textes: Sobald sie ihn berührt, nimmt sie ihn mit hinaus (`schieben`), damit nie Text über den Ziffern liegt.
6. Höhen für die Fahrt immer aus 100svh rechnen, nie aus `innerHeight`: Klappt am Handy die Adressleiste ein, springt sonst das Bild.
7. Quer steht der Text zu einem Laden als schmaler Streifen unten auf der dunklen Straße, wie eine Bildunterschrift. Darüber gehört das Bild dem Laden. Die Kamera misst den Streifen (`fen`) und stellt den Laden genau in den Platz darüber. Dunkel wird nur dieser Streifen (`steil`).
8. Die Fahrt beginnt mit dem ersten gerollten Pixel, auch vom Startbild zur Skizze (`_anfang`).
9. Ein Laden kommt nach dem anderen: Die beiden Häuser ohne Kunden (`LEER` in `strasse.js`) fallen weg, und die Nachbarn rücken zusammen (`ruecken` in `stadt.js`).
10. Überblendungen laufen nach der Uhr, nicht am Rollen: Wer mitten im Wechsel von der Straße in die Nacht anhält, sieht sonst zwei Bilder übereinander.
11. Kein Text über der Website eines Kunden und kein Mensch davor: Die Fußgänger am Anfang der Straße gehen von den beiden Websites am Gehweg weg (`START` in `passanten.js`), und wer gleich davor stünde, kommt nicht ins Bild (`_quer`). Am Handy quer steht bei den Läden nur Name, Ort und Link. Am Handy hochkant bekommt das Menü auf der ganzen Straße einen dunklen Grund, weil Preistafel und Schilder darunter durchlaufen.
12. Schrift über Spiegelungen und Lampen braucht überall 4,5 zu 1, große Schrift 3 zu 1.

| Bühne | Wo es eingestellt wird |
| --- | --- |
| `licht` | `quelle/regie.js`: Schienen, `BREMSE` (quer: wie viel langsamer vor einem Laden), `ANLAUF` (hochkant: wie weich die Fahrt zum nächsten beginnt und endet), `NACHT` (wo die Straße zur Nacht wird), Start (`_anfang`), Textwechsel (`_gleis`), Flug in die Nacht. `quelle/licht.js`: `LADEN` (Meter Straße im Bild, Versatz der Mitte, Höhe bis über das Schild, je für Handy, Tablet hochkant und quer), `SCHIRM` (wo die Website im Laden hängt, danach richtet sich hochkant die Fahrt), `TEMPO`, `MARKE` und `wechsel` (wo der Text wechselt), `neben` (quer rückt der Laden in der Ansicht für ChatGPT neben den Text), `FEDER`, der Schnitt nach einem Sprung (`rast`). `stil/licht.css`: Länge der Abschnitte. Hochkant ist das die Fahrt zum nächsten Laden (`vw`) plus der Weg, den die Kamera langsam vorbeigleitet (`svh`). An den vier Toren sind am Handy bis 800 Pixel Höhe Überschrift und Text kürzer, damit die Websites lesbar bleiben |
| `weg` | `quelle/weg-reihe.js`: Wand, Preismast und Schilder stehen in einer Reihe, die Kamera gleitet davor entlang (`PLATZ`, `BREMSE`, Halte in `stellen`). Von der Wand zum Mast fährt sie erst zur Seite und steigt dann (`STEIGT`), damit die Überschrift nie auf der Website eines Kunden liegt. `quelle/luft.js`: Flüge um einen festen Punkt (`zwischen`), der Schnitt zur Kundenwand (`ANFLUG`), die drei Einstellungen nach „Weg freiräumen“ in Sekunden (`FLUG`). `quelle/weg-plan.js`: an welcher Stelle eines Übergangs der Text wechselt (`zeiten`, hochkant eigene Zahlen) und wie weit der Finger dort wackeln darf, ohne dass etwas passiert (`SPIEL`). Ein Text bleibt stehen, bis der nächste kommt. `quelle/weg.js`: Schneeschauer nach einem Sprung oder Antippen (`getippt`), beim Schnitt zur Kundenwand und wenn jemand den Flug abkürzt, immer nach der Uhr (`vorhang`). Der Kontakt steht da, bis auf dem hellen Blatt die nächste Überschrift zu lesen ist (`blattText`). Eingerastet wird nirgends. Wechselt die Seite in die Fassung ohne 3D, steht der Besucher dort vor demselben Abschnitt oder Betrieb, auch nach dem Neuladen (`ohne`). `stil/weg.css`: Länge der Abschnitte (`--halt`, `--vor`, `--nach`, hochkant nach der Breite, damit das Bild nie schneller läuft als der Finger), Rollweg je Betrieb an der Wand (`--je`) |
| `mass` | keine Fahrt beim Rollen, der Film läuft auf Knopfdruck |

**Bewegung anhalten:** am Rechner der Schalter oben neben „Ton“, sonst im Menü, in jeder Bühne auch ganz unten. Es wirkt an Ort und Stelle, steht als `?ruhig=1` in der Adresse und geht in die anderen Sprachen mit.

**Fenster ändert sich:** Beim Drehen des Handys, beim Zoomen und beim Ziehen am Fenster bleibt der Besucher an seiner Stelle (`platz` in `quelle/halt.js`). Ist das Fenster am Rechner niedriger als 330 Pixel, zum Beispiel bei 400 Prozent Zoom, zeigt die Seite die Fassung ohne 3D, und alles steht untereinander (`niedrig` in `quelle/licht.js`, dieselbe Grenze steht in `stil/licht.css`). Wird das Fenster wieder groß genug, lädt die Seite neu und steht an derselben Stelle in 3D. Schreibt gerade jemand eine Anfrage, lädt nichts neu.

**Was der Besucher eintippt,** steht nach dem Neuladen, nach „Zurück“ und nach einem Besuch auf einer Unterseite wieder da. Es liegt nur im Verlauf und im Zwischenspeicher dieses Browser-Tabs und ist weg, sobald der Tab zu ist.

**Von der Unterseite in die Szene:** Unten auf jeder Unterseite steht ein Feld für den Namen des Betriebs (`components/v3/NameProbe.tsx`). Es öffnet die Startseite mit dem persönlichen Link und einem fünften Teil `an`: Bei „Licht an“ geht das Licht dann von selbst an. Die Seiten für München und Geretsried geben ihren Ort mit, ein Ort im Namen geht vor. Das Bild daneben ist das Gesicht der Fassung, die gerade läuft, auf der München-Seite mit „Maler in München“ im Schaufenster (`gesicht-muenchen.webp`, bisher nur für „Licht an“). Fehlt so ein Bild, bleibt es bei Geretsried.

**Zum Testen** hinten an die Adresse hängen: `?ohne3d` (Standbild und Texte), `?ruhig` (weniger Bewegung), `?ki` (gleich in der Ansicht für ChatGPT), `?voll` (3D auch bei Datensparen).

**Langsame Geräte:** `schaerfe` in `quelle/halt.js` rechnet mit weniger Bildpunkten, wenn es länger ruckelt. Zeigt das Handy im Stromsparmodus nur 30 Bilder je Sekunde, bleibt das Bild scharf.

## Bilder erneuern

Neue Website eines Kunden, neues Logo oder neuer Text auf einem Schild: Dann stimmen die gemalten Bilder nicht mehr.

| Bild | Wo es zu sehen ist |
| --- | --- |
| `public/buehne/seiten/*.webp`, dazu `klein/` fürs Handy | Bildschirme in den Schaufenstern. Beide Größen erneuern |
| `public/buehne/<bühne>/start-*.webp` | erstes Bild, bis die 3D-Welt geladen ist. Bei „Licht an“ gibt es fünf Formate, damit das Bild auf jedem Gerät fast genau zur 3D-Welt passt: `breit`, `tablet`, `klein`, `kurz` (fast jedes Handy) und `handy`. Die Grenzen stehen in `seiten/licht.*.html` und als `FORMATE` in `quelle/licht.js`. Dazu gehört `quelle/startstand.js`: die Kamera jeder Aufnahme und der Platz von Schild und Schaufenster. Alles entsteht zusammen (Arbeitsordner, `umzug/startbilder.mjs`), sonst steht das Haus beim Wechsel zur 3D-Welt kurz doppelt da |
| `public/buehne/<bühne>/gesicht*.webp` | die drei Fassungen zum Anklicken, `gesicht-handy*` im Hochformat fürs Handy |
| `public/buehne/<bühne>/teilen*.jpg` | Vorschaubild bei WhatsApp und Co. |
| `public/images/strasse/*.webp`, dazu `*-handy.webp` | Köpfe der Unterseiten |

## Was nicht geändert werden darf

Der Bau prüft das selbst: In `schutz.json` steht, was Google von den drei Startseiten kennt (Titel, Beschreibung, `h1`, Fragen, Links). Fehlt davon etwas, bricht der Bau ab und online bleibt alles, wie es war.

- `h1`, die vier Fragen aus `schutz.json` samt Antworten (Preis, mehrere Unterseiten, zweisprachig, Domain; Russisch: alle acht) und die Seitenliste in `kern/*.html`. Google kennt sie. In welcher Reihenfolge die Fragen stehen, ist frei.
- Der Satz unter den Sternen, dass die Bewertungen nicht einzeln geprüft sind (Pflicht nach § 5b UWG). Er steht auch auf den Unterseiten immer direkt darunter.
- „Karte © OpenStreetMap-Mitwirkende“ (Lizenz).
- Das Haus neben dem Laden („Thaimassage“) ist erfunden und bleibt ohne Firmennamen.
