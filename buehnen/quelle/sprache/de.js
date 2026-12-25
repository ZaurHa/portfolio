// Alle Woerter, die das Programm selbst auf die Seite schreibt, auf Deutsch. Welche Sprachdatei gilt, setzt buehnen/bauen.mjs beim Bauen ein ('#sprache'). Aufbau in allen Sprachen gleich.
export const SPRACHE = 'de';
export const WORT = {
  menue: 'Leistungen     Über uns     Kontakt', betrieb: 'Dein Betrieb', ort: 'Geretsried', schild: 'Dein Name', mehr: 'mehr', aendern: 'ändern', trenner: / (?=in )/,
  wa: 'WhatsApp schreiben', waName: 'Per WhatsApp darüber reden', gruss: 'Hallo Zaur, ich war auf brandwerkx.de und möchte über eine Website sprechen.', grussName: (n, was, ort) => `Hallo Zaur, hier ist ${n}${was ? `, ${was}` : ''}${ort ? ` aus ${ort}` : ''}. Ich habe auf deiner Website gesehen, wie meine anfangen könnte, und möchte darüber sprechen.`,
  an: 'Das Licht in deinem Laden ist an.', aus: 'Das Licht ist aus.', klingelt: 'Es klingelt. Eine Beispielanfrage ist da.', frage: 'Was machst du? Bitte auswählen.', karte: 'Geretsried, nachgebaut.', beispiel: 'Als Beispiel Geretsried, nachgebaut.', kopiert: 'Link kopiert', geteilt: (n) => `Bei ${n} ist es noch dunkel. Mach mal das Licht an`, etwa: 'zum Beispiel eine Fassade streichen lassen will', fremd: (n, o) => `${n} in ${o}`, bewegung: ['Bewegung anhalten', 'Bewegung einschalten'], sprache: 'Im Entwurf gibt es Deutsch und Russisch', seiteVon: 'Website von ', skizze: 'Skizze deiner Website',
  echt: 'Echte Website, antippen', tafel: [['Website einmalig', '1.500', '€'], ['Pflichtabo', '0', '€'], ['Betreuung, freiwillig', '69', '€ im Monat']], proben: 'DEINäöü€', asphalt: 'DEINE WEBSITE', dach: '', dachOben: 9.55, dachUnten: 7.69, buchstaben: [8, .24, .94], bild: '',
};
/** GRUND und FEINER ueberschreiben die deutschen Texte aus entwurf.js und fein.js. Auf Deutsch gibt es nichts zu ueberschreiben */
export const GRUND = {}, FEINER = {};
/** Beruf, den die Seite nicht kennt: aus dem Namen oder vom Besucher selbst geschrieben */
export const eigen = (b) => ({ art: b, titel: (o) => `${b} in ${o}`, text: (o) => `${b} in ${o}. Hier steht, was du machst, was es kostet und wie man dich erreicht.`, punkte: ['Angebot', 'Preise', 'Kontakt'], frage: 'Hallo, ich habe Sie gerade gefunden. Kann ich morgen vorbeikommen?', suche: [`${b} {ort}`, `${b} in der Nähe`, `${b} Öffnungszeiten`, `${b} Preise`, `${b} Bewertungen`] });
