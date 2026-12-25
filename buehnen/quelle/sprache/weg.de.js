// Woerter, die nur die Buehne „Der Weg deines Kunden“ selbst auf die Seite schreibt, auf Deutsch. Aufbau in allen Sprachen gleich. Im Code: import { WEG } from '#weg'
import { ohneDoppelt } from '../basis.js';
const ERSTE = 'Das ist die erste Skizze deiner Website.';
export const WEG = {
  bitte: 'Bitte auswählen', auf: 'Fertig', zu: 'Ändern',
  /** zwei Suchen eines Gewerbes. muster: Der Beruf ist noch unbekannt, dann steht ein Maler als Beispiel da */
  suchen: ([a, b], muster) => `${muster ? 'Zum Beispiel ein Maler: ' : ''}Manche suchen „${a}“, andere „${b}“.`, suchenOhne: 'Manche suchen nach deinem Beruf, andere nach einer einzelnen Leistung.',
  ohneName: 'Wie heißt dein Betrieb? Dann steht dein Name auf der Skizze.', frage: (n) => `Was macht ${n}?`, skizze: ERSTE, wer: (n, g, o) => { const w = ohneDoppelt(n, g || '', '')[0]; return `${n}${w ? `, ${w}` : ''} in ${o}`; },
  frei: 'Der Weg zu dir <span>ist frei</span>', freiAnsage: 'Der Weg zu dir ist frei. Auf dem Dach von deinem Betrieb steht die erste Skizze deiner Website.', zukurz: 'Zieh weiter bis zur Hauptstraße',
  titel: (n) => (n ? `Erste Skizze der Website für ${n}` : 'Erste Skizze einer Website'), kopiert: 'Link kopiert. Du kannst ihn jetzt einfügen und verschicken', kopierSelbst: 'Kopier dir den Link oben aus der Adresszeile',
  bewegung: ['Bewegung anhalten', 'Bewegung einschalten'], bewegt: ['Die Bewegung ist an', 'Die Bewegung ist aus'], nr: (i, n) => `${i} von ${n}`, weiter: 'Weiter', zumPreis: 'Zum Preis',
  /** Anzeige am Preismast */
  mast: [['Website einmalig', '1.500', '€'], ['Pflichtabo', '0', '€'], ['Betreuung', '69', '€ im Monat']],
  /** mit dem Finger in den Schnee auf der Tafel geschrieben, zwei Zeilen */
  finger: ['DEINE', 'WEBSITE'],
  bild: '',                                                                              // Zusatz im Namen der Startbilder: start-breit-ru.webp
};
