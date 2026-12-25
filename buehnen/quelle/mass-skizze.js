// Die Belohnung: erste Skizze der Website des Besuchers. Am Rechner malt sie entwurf.js (1280 x 830), fürs Handy gibt es hier eine eigene Hochkant-Fassung aus denselben Angaben.
// Alles bleibt im Browser, nichts wird verschickt.
import { genau, seite } from './entwurf.js';
import { blob } from './basis.js';
import { WORT } from '#sprache';
import { MASS } from '#mass';
export const QUER = [1280, 830], HOCH = [390, 603];

/** Farbe des Aufdrucks: Kennt die Seite das Gewerbe, ist der Name in der Farbe der Skizze gedruckt, so wie eine Firma ihren Zollstock bestellen würde. Sonst im Rot der Skala */
const EIGEN = { maler: '#c4140c', beauty: '#93305a' };
export function aufdruck({ art, name, beruf }) {
  const g = genau(art, name, beruf); if (g.id === 'anderes' && !g.fein) return EIGEN.maler; if (EIGEN[g.id]) return EIGEN[g.id];
  const v = [1, 3, 5].map((i) => parseInt(g.farbe.slice(i, i + 2), 16)), m = (Math.max(...v) + Math.min(...v)) / 2; return `rgb(${v.map((x) => Math.round(Math.max(0, Math.min(255, m + (x - m) * 1.3)) * .82)).join()})`;
}

/** Schriften der Skizze, erst wenn sie gebraucht werden */
let da = null; export const schriften = (text = '') => { const eins = da ||= Promise.all([document.fonts.load('850 60px Schild', WORT.proben), document.fonts.load('800 50px Schild', WORT.proben), document.fonts.load('550 28px "Sofia Sans"', WORT.proben), document.fonts.load('750 28px "Sofia Sans"', WORT.proben)]); return /[^\u0000-\u00ff]/.test(text) ? eins.then(() => document.fonts.load('850 60px Schild', text)).catch(() => {}) : eins; };

const F = {}; function foto(id, fertig) {
  const f = F[id]; if (f?.weg) return null; if (f?.bild) return f; if (f) { f.ruf.add(fertig); return null; }
  const n = F[id] = { bild: null, ruf: new Set([fertig]) }, alle = () => { const l = [...n.ruf]; n.ruf.clear(); for (const r of l) r?.(); };
  blob(`seiten/foto-${id}.webp`).then((b) => createImageBitmap(b)).then((b) => {      // Farbe der Unterlage aus dem Foto lesen: so geht das Bild ohne Kante in die Fläche darunter über
    const c = Object.assign(document.createElement('canvas'), { width: 8, height: 8 }).getContext('2d'); c.drawImage(b, b.width * .04, b.height * .80, b.width * .30, b.height * .18, 0, 0, 8, 8); const d = c.getImageData(0, 0, 8, 8).data; let s = [0, 0, 0]; for (let i = 0; i < 256; i += 4) for (let k = 0; k < 3; k++) s[k] += d[i + k] / 64; n.ton = s.map(Math.round); n.bild = b; alle(); }).catch(() => { n.weg = true; alle(); });
  return null;
}
const dunkler = (h, k) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k)); }, rgb = (t, a = 1) => `rgba(${t.join()},${a})`, hell = ([r, g, b]) => (.299 * r + .587 * g + .114 * b) / 255;
function passend(x, t, breit, gross, schnitt) { let g = gross; do { x.font = `${schnitt} ${g}px Schild`; g -= 1; } while (x.measureText(t).width > breit && g > 9); return g + 1; }
function umbruch(x, t, b) { const z = []; let r = ''; for (const w of t.split(' ')) { if (r && x.measureText(r + w).width > b) { z.push(r.trim()); r = ''; } r += w + ' '; } z.push(r.trim()); return z; }

/** Startseite auf dem Handy: Foto oben, darunter Überschrift, Text, Knopf und drei Leistungen */
function handyseite(x, { name, ort, art, beruf }, fertig) {
  const [W, H] = HOCH, g = genau(art, name, beruf), f = g.bild === null ? null : foto(g.bild || g.id, fertig), grund = f?.ton || dunkler(g.farbe, .84), dunkel = hell(grund) > .55, schrift = dunkel ? '#2a1d18' : '#fffaf0', unten = 546, [w, o = ''] = g.titel(ort).split(WORT.trenner);
  x.fillStyle = rgb(grund); x.fillRect(0, 0, W, H); x.textBaseline = 'alphabetic'; x.textAlign = 'left';
  if (f) {
    const hoch = 306, b = f.bild, s = hoch / b.height * 1.06, bb = W / s; x.save(); x.beginPath(); x.rect(0, 0, W, hoch); x.clip(); x.drawImage(b, Math.min(b.width - bb, b.width * .34 + Math.max(0, b.width * .66 - bb) * .62), 0, bb, hoch / s, 0, 0, W, hoch); x.restore();
    let v = x.createLinearGradient(0, 0, 0, 96); const k = dunkel ? grund : grund.map((q) => Math.round(q * .45)); v.addColorStop(0, rgb(k, .9)); v.addColorStop(.52, rgb(k, .62)); v.addColorStop(1, rgb(k, 0)); x.fillStyle = v; x.fillRect(0, 0, W, 96);
    v = x.createLinearGradient(0, hoch - 92, 0, hoch + 1); v.addColorStop(0, rgb(grund, 0)); v.addColorStop(1, rgb(grund)); x.fillStyle = v; x.fillRect(0, hoch - 92, W, 94);
  } else { x.save(); x.beginPath(); x.rect(0, 0, W, unten); x.clip(); x.font = '900 560px Schild'; x.textAlign = 'right'; x.fillStyle = rgb(grund.map((q) => Math.round(q * .8))); x.fillText((name.match(/\p{L}/u) || ['B'])[0].toUpperCase(), W + 22, 392); x.restore(); x.textAlign = 'left'; }
  x.fillStyle = schrift; passend(x, name, 268, 31, 800); x.fillText(name, 22, 40); x.fillStyle = schrift; for (const y of [24, 31, 38]) x.fillRect(W - 48, y, 26, 3);
  const gr = Math.min(76, passend(x, w, W - 44, 76, 850), o ? passend(x, o, W - 44, 76, 850) : 76), tz = (x.font = '600 17.5px "Sofia Sans"', umbruch(x, g.text(ort), W - 46)), lang = tz.length > 3, y0 = (f ? 324 : 296) - (lang ? 20 : 0); x.font = `850 ${gr}px Schild`; x.fillText(w, 20, y0); if (!f) x.fillStyle = '#ffd766'; x.fillText(o, 20, y0 + gr * .92); x.fillStyle = schrift;
  x.font = '600 17.5px "Sofia Sans"'; const y1 = y0 + gr * .92 + 30 + (tz.length - 1) * 22, ky = Math.min(y1 + 20, unten - 60); tz.forEach((z, n) => x.fillText(z, 22, y1 - (tz.length - 1 - n) * 22));
  x.font = '750 19px "Sofia Sans"'; const kb = x.measureText(g.knopf).width + 44; x.fillStyle = dunkel ? '#2a1d18' : '#ffbf00'; x.beginPath(); x.roundRect(22, ky, kb, 46, 4); x.fill(); x.fillStyle = dunkel ? '#fffaf0' : '#17171b'; x.fillText(g.knopf, 44, ky + 29.5);
  x.fillStyle = '#fffaf0'; x.fillRect(0, unten, W, H - unten); x.fillStyle = '#17171b'; const dr = (W - 22) / 3, pg = Math.min(27, ...g.punkte.map((p) => passend(x, p, dr - 22, 27, 850))); x.font = `850 ${pg}px Schild`; g.punkte.forEach((p, n) => { const px = 22 + n * dr; if (n) x.fillRect(px - 11, unten + 17, 1.6, H - unten - 34); x.fillText(p, px, unten + (H - unten) / 2 + pg * .33); });
}

/** Malt die Skizze in eine Zeichenfläche, k-fach so fein wie das Grundmaß */
export function skizze(c, hoch, k, wer, fertig) {
  const [W, H] = hoch ? HOCH : QUER, b = Math.round(W * k), h = Math.round(H * k); if (c.width !== b || c.height !== h) { c.width = b; c.height = h; } const x = c.getContext('2d'); x.setTransform(b / W, 0, 0, h / H, 0, 0); x.letterSpacing = '0px'; x.lang = 'ru';      // sonst zeichnet Sofia Sans kyrillische Buchstaben in bulgarischer Form (geprüft 24.12.2026)
  if (hoch) handyseite(x, wer, fertig); else seite({ width: W, height: H, getContext: () => x }, wer, fertig); x.setTransform(1, 0, 0, 1, 0, 0);
}

/** Ohne 3D: dieselbe Skizze mit einem gezeichneten Zollstock außen herum. Maße wie der Rahmen aus zehn Gliedern (drei breit, zwei hoch) */
export function gerahmt(c, hoch, breite, wer, fertig, fein) {
  const [gx, gy] = hoch ? [2, 3] : [3, 2], q = fein || Math.min(2, devicePixelRatio || 1), E = Math.min(760, breite) * q / (gx + .172), R = .172 * E, B = Math.round((gx + .172) * E), H = Math.round((gy + .172) * E), innen = document.createElement('canvas'); c.width = B; c.height = H; const x = c.getContext('2d');
  skizze(innen, hoch, (B - 2 * R) / (hoch ? HOCH : QUER)[0], wer, fertig); x.fillStyle = '#d8b98a'; x.fillRect(R * .8, R * .8, B - 1.6 * R, H - 1.6 * R); x.drawImage(innen, R, R, B - 2 * R, H - 2 * R);
  const latte = (n, dreh, px, py) => { x.save(); x.translate(px, py); x.rotate(dreh); x.fillStyle = '#fff8e8'; x.beginPath(); x.roundRect(-E / 2 - R * .38, -R / 2, E + R * .76, R, R * .16); x.fill(); x.strokeStyle = '#b98a4e'; x.lineWidth = Math.max(1, R * .04); x.stroke(); x.fillStyle = '#15120b'; for (let m = 1; m < 40; m++) { const u = -E / 2 + m * E / 40; if (Math.abs(u) > E / 2 - R * .6) continue; x.fillRect(u, -R / 2, Math.max(1, E * .003), R * (m % 10 ? .13 : .24)); } x.textAlign = 'center'; x.textBaseline = 'middle'; const t = n % 2 ? 'BrandWerkX' : wer.name; let g = R * .5; x.font = `900 ${g}px Mass`; const w = x.measureText(t).width; if (w > E * .74) x.font = `900 ${g * E * .74 / w}px Mass`; x.fillStyle = n % 2 ? '#15120b' : aufdruck(wer); x.fillText(t, 0, R * .13); x.restore(); };
  let n = 0; for (let i = 0; i < gx; i++) latte(n++, 0, R / 2 + (i + .5) * E, R / 2); n = gx % 2; for (let i = 0; i < gy; i++) latte(n++, Math.PI / 2, B - R / 2, R / 2 + (i + .5) * E); n = 0; for (let i = 0; i < gx; i++) latte(n++, 0, R / 2 + (i + .5) * E, H - R / 2); n = 1; for (let i = 0; i < gy; i++) latte(n++, -Math.PI / 2, R / 2, R / 2 + (i + .5) * E);
  const ge = (px, py) => { x.fillStyle = '#c79a45'; x.beginPath(); x.arc(px, py, R * .34, 0, 7); x.fill(); x.fillStyle = '#8f6a26'; x.beginPath(); x.arc(px, py, R * .11, 0, 7); x.fill(); }; for (let i = 0; i <= gx; i++) for (const py of [R / 2, H - R / 2]) ge(R / 2 + i * E, py); for (let i = 1; i < gy; i++) for (const px of [R / 2, B - R / 2]) ge(px, R / 2 + i * E);
}

/** Fuß des Bildes zum Weitergeben: für wen die Skizze ist und wie man Zaur erreicht, gedruckt auf ein Stück Zollstock. Gibt die Höhe zurück */
export const FUSS = 236; export function beschriften(x, y, b, name) {
  const r = 64; x.fillStyle = '#fbf6ea'; x.fillRect(0, y, b, FUSS); x.fillStyle = '#14120c'; x.fillRect(0, y, b, 4); for (let m = 1; m * 15 < b; m++) x.fillRect(m * 15 - 1, y, 2.4, m % 10 ? m % 5 ? 15 : 23 : 33);
  x.textBaseline = 'alphabetic'; x.textAlign = 'left'; const W = b - 2 * r, passt = (z, g) => { do { x.font = `900 ${g}px Mass`; g -= 2; } while (x.measureText(z).width > W && g > 20); return g + 2; }, z = `${MASS.fuer} ${name}`;
  if (passt(z, 62) > 43) x.fillText(z, r - 2, y + 116); else { x.font = '900 40px Mass'; x.fillText(MASS.fuer, r - 1, y + 82); passt(name, 40); x.fillText(name, r - 1, y + 122); }      // langer Name: zwei Zeilen
  x.font = '650 32px Mass'; x.fillText(MASS.wer, r, y + 164, W); x.font = '850 32px Mass'; x.fillText(MASS.telefon, r, y + 207); const w = x.measureText(MASS.telefon).width; x.fillText('brandwerkx.de', r + w + 40, y + 207);
}
/** Die Skizze zum Weitergeben, wenn es kein Foto von der Bühne gibt: der gezeichnete Rahmen auf Gelb */
export function karte(hoch, wer) {
  const innen = document.createElement('canvas'), c = document.createElement('canvas'), r = 72; gerahmt(innen, hoch, hoch ? 560 : 760, wer, () => {}, 2); c.width = innen.width + 2 * r; c.height = innen.height + 2 * r + FUSS; const x = c.getContext('2d'); x.fillStyle = '#ffc81a'; x.fillRect(0, 0, c.width, c.height); x.drawImage(innen, r, r); beschriften(x, c.height - FUSS, c.width, wer.name); return c;
}

/** Das Einrasten der Gelenke: ein kurzes, trockenes Holzgeräusch, leise. Nur nach einer Eingabe des Besuchers, sonst bleibt es still */
let ak = null, rausch = null; export function tonBereit() { try { ak ||= new (window.AudioContext || window.webkitAudioContext)(); if (ak.state === 'suspended') ak.resume(); } catch { ak = null; } }
export function klack(laut = 1) {
  if (!ak || ak.state !== 'running') return; const t = ak.currentTime + .002;
  if (!rausch) { rausch = ak.createBuffer(1, ak.sampleRate * .05, ak.sampleRate); const d = rausch.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / d.length * 9); }
  const aus = ak.createGain(); aus.gain.value = .16 * laut; aus.connect(ak.destination);
  const n = ak.createBufferSource(), nf = ak.createBiquadFilter(); n.buffer = rausch; nf.type = 'bandpass'; nf.frequency.value = 2600 + Math.random() * 900; nf.Q.value = 1.1; n.connect(nf).connect(aus); n.start(t);
  for (const [hz, dauer, g] of [[760 + Math.random() * 90, .045, .5], [1730 + Math.random() * 160, .022, .28]]) { const o = ak.createOscillator(), h = ak.createGain(); o.frequency.setValueAtTime(hz * 1.12, t); o.frequency.exponentialRampToValueAtTime(hz, t + .012); h.gain.setValueAtTime(g, t); h.gain.exponentialRampToValueAtTime(.0008, t + dauer); o.connect(h).connect(aus); o.start(t); o.stop(t + dauer + .01); }
}
