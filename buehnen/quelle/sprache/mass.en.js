// Woerter, die nur die Buehne „Nach Maß“ („Made to measure“) selbst schreibt oder auf Flaechen malt, auf Englisch. Aufbau wie mass.de.js.
export const MASS = {
  proben: 'Madeäöüß€',
  druck: 'Made to measure', ruf: 'Zaur +49 172 8471641', ich: 'Zaur Hatuev',
  gruss: 'Hi Zaur, I would like a website for my business.', grussName: (n) => `Hi Zaur, this is ${n}. I would like a website.`,
  grussSkizze: (n, was) => `Hi Zaur, this is ${n}. I saw the first sketch for my business on your website${was ? ` (${was})` : ''}. Can we talk about it?`, wasWo: (art, ort) => `${art} in ${ort}`,
  betreff: 'New website', betreffName: (n) => `Website for ${n}`,
  waehlen: 'Please choose', anderes: 'Something else', fehlt: 'Type the name of your business here.',
  da: (n, titel) => `The first sketch for ${n} is here: ${titel}.`, skizzeVon: (n, titel) => `Sketch of a website for ${n || 'your business'}: ${titel}`,
  datei: 'sketch', teilen: 'Our website could look like this.',
  fuer: 'First sketch for', wer: 'Zaur Hatuev, websites made to measure, Geretsried', telefon: '+49 172 8471641',
  suchen: ['lash lift Geretsried', 'exterior house painting', 'piano movers', 'brake repair near me'], zitat: (n) => `“${n}”`,
  stand: (n, alle) => `${n} of ${alle}`, weiter: 'Next', vorn: 'Start over', weiterLang: 'Next website',
};
