// Woerter, die nur die Buehne „Nach Maß“ selbst schreibt oder auf Flaechen malt, auf Deutsch. Im Code: import { MASS } from '#mass'. Aufbau in allen Sprachen gleich.
// Was alle Buehnen brauchen (Ort, Knopf in der Skizze, Gewerbe), steht in de.js.
export const MASS = {
  proben: 'Maßäöü€',                                                                    // Buchstaben, deren Schriften geladen sein muessen, bevor gemalt wird
  druck: 'Webdesign nach Maß', ruf: 'Zaur 0172 8471641', ich: 'Zaur Hatuev',             // Aufdruck auf dem Zollstock
  gruss: 'Hallo Zaur, ich möchte eine Website für meinen Betrieb.', grussName: (n) => `Hallo Zaur, hier ist ${n}. Ich möchte eine Website.`,
  grussSkizze: (n, was) => `Hallo Zaur, hier ist ${n}. Ich habe auf deiner Website die erste Skizze für meinen Betrieb gesehen${was ? ` (${was})` : ''}. Können wir darüber sprechen?`, wasWo: (art, ort) => `${art} in ${ort}`,
  betreff: 'Neue Website', betreffName: (n) => `Website für ${n}`,
  waehlen: 'Bitte wählen', anderes: 'Etwas anderes', fehlt: 'Schreib hier den Namen deines Betriebs hinein.',
  da: (n, titel) => `Die erste Skizze für ${n} ist da: ${titel}.`, skizzeVon: (n, titel) => `Skizze einer Website für ${n || 'deinen Betrieb'}: ${titel}`,
  datei: 'skizze', teilen: 'So könnte unsere Website aussehen.',
  fuer: 'Erste Skizze für', wer: 'Zaur Hatuev, Webdesign nach Maß aus Geretsried', telefon: '0172 8471641',   // Fuss des Bildes zum Weitergeben
  suchen: ['Wimpernlifting Geretsried', 'Fassade streichen lassen', 'Klavier transportieren', 'Bremsen wechseln'], zitat: (n) => `„${n}“`,
  stand: (n, alle) => `${n} von ${alle}`, weiter: 'Weiter', vorn: 'Von vorn', weiterLang: 'Weiter zur nächsten Website',
};
