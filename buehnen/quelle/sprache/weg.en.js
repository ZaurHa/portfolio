// Woerter, die nur die Buehne „Der Weg deines Kunden“ selbst auf die Seite schreibt, auf Englisch. Aufbau in allen Sprachen gleich. Im Code: import { WEG } from '#weg'
import { ohneDoppelt } from '../basis.js';
export const WEG = {
  bitte: 'Please choose', auf: 'Done', zu: 'Change',
  suchen: ([a, b], muster) => `${muster ? 'Take a painter: ' : ''}some people search “${a}”, others “${b}”.`.replace(/^./, (z) => z.toUpperCase()), suchenOhne: 'Some people search for your trade, others for one specific service.',
  ohneName: 'What is your business called? Your name will appear on the sketch.', frage: (n) => `What does ${n} do?`, skizze: 'This is the first sketch of your website.', wer: (n, g, o) => { const w = ohneDoppelt(n, g || '', '')[0]; return `${n}${w ? `, ${w}` : ''} in ${o}`; },
  frei: 'The way to you <span>is clear</span>', freiAnsage: 'The way to you is clear. The first sketch of your website stands on the roof of your business.', zukurz: 'Keep dragging to the main road',
  titel: (n) => (n ? `First website sketch for ${n}` : 'First sketch of a website'), kopiert: 'Link copied. You can paste and send it now', kopierSelbst: 'Copy the link from the address bar',
  bewegung: ['Pause motion', 'Turn motion on'], bewegt: ['Motion is on', 'Motion is off'], nr: (i, n) => `${i} of ${n}`, weiter: 'Next', zumPreis: 'See the price',
  mast: [['One-time price', '1,500', '€'], ['Required plan', '0', '€'], ['Care plan', '69', '€ a month']],
  finger: ['YOUR', 'WEBSITE'],
  bild: '-en',
};
