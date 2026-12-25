// Das Suchfeld aus dem Zollstock: Darin tippt jemand, was Leute bei Google eingeben. Nennt der Besucher seinen Betrieb, stehen dort die Suchen zu seinem Gewerbe und Ort.
import { suche } from './entwurf.js';
import { MASS } from '#mass';
import { $, S, bekannt, betrieb, film, handy, ruhig } from './mass-seite.js';

const kasten = $('.f-suche'), zeile = $('.sucht'), wort = $('#sucht'), halter = wort.parentElement, wer = $('#wer'), wessen = $('#wessen'), WER = wer.textContent, WESSEN = wessen.textContent;
const ALLGEMEIN = MASS.suchen, HOEHE = 1.04;
const messer = document.createElement('canvas').getContext('2d'), breite = (t) => { messer.font = '900 100px Mass'; return messer.measureText(t).width - 4.5 * t.length; };
let liste = [], stand = '', nr = 0, laenge = 0, weg = false, uhr = 0, an = false, rund = false;

// Am Handy zwei Zeilen, so geteilt, dass beide möglichst gleich lang sind
function umbrechen(t) { if (!handy.matches) return t; let gut = t, b = breite(t); for (let i = t.indexOf(' '); i > 0; i = t.indexOf(' ', i + 1)) { const m = Math.max(breite(t.slice(0, i)), breite(t.slice(i + 1))); if (m < b) { b = m; gut = t.slice(0, i) + '\n' + t.slice(i + 1); } } return gut; }
function zeig() { const t = liste[nr]; wort.textContent = t.slice(0, laenge); halter.style.minHeight = t.split('\n').length * HOEHE + 'em'; halter.classList.toggle('tippt', !weg && laenge < t.length); }
function einrichten() {
  const weiss = bekannt(), neu = (weiss ? suche(S.art, S.ort, S.name, S.beruf).slice(0, 4) : ALLGEMEIN).map(umbrechen), teile = neu.flatMap((t) => t.split('\n')), zeilen = Math.max(...neu.map((t) => t.split('\n').length));
  // Eine Schriftgröße für alle Suchen, damit beim Tippen nichts springt
  if (zeile.clientWidth) kasten.style.setProperty('--g', Math.min(100 * zeile.clientWidth / (Math.max(...teile.map(breite)) + 16), zeile.clientHeight / (zeilen * HOEHE + .12), 150).toFixed(2) + 'px');
  wer.textContent = weiss ? betrieb().wer : WER; wessen.textContent = S.name ? MASS.zitat(S.name) : WESSEN;
  const k = neu.join('|'); if (k === stand) return; stand = k; liste = neu; nr = 0; weg = rund = false; laenge = ruhig || !film() ? 99 : 0; zeig(); if (an) { clearTimeout(uhr); uhr = setTimeout(schritt, 240); }
}
// Eine Runde durch alle Suchen, dann bleibt die erste stehen. Neben dem Text läuft nichts endlos weiter
function schritt() {
  if (!an) return; const t = liste[nr]; let warten;
  if (!weg && laenge < t.length) { laenge++; warten = laenge < t.length ? 48 + Math.random() * 74 : 90; } else if (rund && !nr) { halter.classList.add('fertig'); return; } else if (!weg) { weg = true; warten = 2300; } else if (laenge) { laenge--; warten = 24; } else { weg = false; nr = (nr + 1) % liste.length; rund ||= !nr; warten = 380; }
  halter.classList.remove('fertig'); zeig(); uhr = setTimeout(schritt, warten);
}
/** Die Bühne sagt Bescheid, wenn das Feld steht. Vorher und danach ist es leer */
S.tippen = (ja) => { an = ja && !ruhig; clearTimeout(uhr); if (ja && rund && !nr) { rund = false; laenge = 0; weg = false; zeig(); } if (an) uhr = setTimeout(schritt, 240); };
S.hoerer.add((was) => { if (was !== 'vorher') einrichten(); });
new ResizeObserver(einrichten).observe(kasten); document.fonts.load('900 60px Mass', MASS.proben).then(einrichten); einrichten();
