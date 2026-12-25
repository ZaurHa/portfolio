// Bühne der Richtung „Nach Maß“: gelbe Wand, Werkbank aus Buche, ein Zollstock aus zehn Gliedern, Licht vom Fenster.
// Die Schrift ist HTML und liegt wie gedruckt darüber. Dahinter filmt eine Kamera: Jede Stelle der Seite ist eine Einstellung.
// Ein Platzhalter im HTML ([data-bild]) sagt, wo das Motiv im Bild sitzt. Eine Einheit der Welt = ein Glied des Zollstocks (20 cm).
import {
  WebGLRenderer, PerspectiveCamera, Camera, Scene, Mesh, BufferGeometry, BufferAttribute, SphereGeometry, BoxGeometry, PlaneGeometry, MeshBasicMaterial, ShaderMaterial, CanvasTexture, Texture, SRGBColorSpace, NoToneMapping,
  DirectionalLight, PMREMGenerator, Color, Vector2, Vector3, Matrix4, Quaternion, BackSide, LinearMipmapLinearFilter, WebGLRenderTarget, DepthTexture, HalfFloatType, UnsignedIntType,
} from 'three';
import { BR, DI, G, GEM, K, KORN, N, TAU, UE, klemm, misch, stufe, weich } from './mass-licht.js';
import { stoffe } from './mass-stoffe.js';
import { ORT, RISS, TON, raum } from './mass-raum.js';
import { DRUCK, FLACH, mensch, mutter, plakat, stift, tafel, winkel, zollstock } from './mass-modell.js';
import { FUSS, HOCH, QUER, aufdruck, beschriften as fussnote, klack, schriften, skizze } from './mass-skizze.js';
import { $, $$, S, W, feld, handy, ruhig } from './mass-seite.js';
import { rolle } from './rolle.js';
import { datei } from './basis.js';
import { MASS } from '#mass';

const klein = handy.matches, hochkant = () => handy.matches, niedrig = () => !handy.matches && innerHeight < 761;
const neuLaden = () => { if (![...document.querySelectorAll('#ende input,#ende textarea')].some((e) => !/hidden|radio|checkbox/.test(e.type) && e.value.trim())) location.reload(); };      // nie, solange jemand eine Anfrage schreibt
if (!klein) handy.addEventListener('change', () => { if (handy.matches) neuLaden(); });      // Fenster auf Handybreite gezogen: Bilder und Tische neu einrichten

// ---------- Formen: Richtung jedes Gliedes in Grad, dazu die Lage im Stapel
const st = 41.41, wechsel = [0, 1, 0, 1, 0, 1, 0, 1, 0, 1], turm = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], oben = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0];
const FORM = {      // r: welche Gelenke das Maß geben (der Rest hängt zusammengeklappt daran)
  haus: { w: [-st, -st, 270, 180, 180, 180, 90, st, st, -st], h: [0, 1, 0, 1, 0, 1, 0, 2, 1, 2] },
  quer: { w: [0, 90, 90, 180, 180, 180, 270, 270, 0, 0], h: wechsel },
  hoch: { w: [90, 90, 90, 180, 180, 270, 270, 270, 0, 0], h: wechsel },
  quad: { w: [90, 90, 180, 180, 270, 270, 0, 0, 179.8, .2], h: [0, 1, 0, 1, 0, 1, 0, 1, 2, 3], r: [0, 8] },
  kehr: { w: [0, 269.9, 270.1, 180, 180, 180, 89.9, 90.1, 0, 0], h: wechsel },      // quer, nach unten gewendet. Die Zehntelgrade sorgen dafür, dass die Seiten dabei nach innen knicken
  zick: { w: [0, 205, -20, 197, -19, 199, -18, 197, -17, 196], h: oben, r: [0, 1] },
  stapel: { w: [0, 179.4, .4, 180.7, -.5, 179.7, .3, 180.5, -.6, 180.2], h: oben, r: [0, 1] },
  mess: { w: [1, 179, .6, 181.4, -.9, 180, 0, 0, 0, 0], h: [7, 6, 5, 4, 3, 2, 1, 0, 1, 0], r: [6, 10] },
  kurz: { w: [1.4, 178.8, .7, 181.2, -.8, 180.6, -.4, 180, 0, 0], h: oben, r: [8, 10] },
  strecke: { w: Array(N).fill(0), h: wechsel },
  stern: { w: [252, 180, 324, 252, 396, 324, 468, 396, 540, 468], h: wechsel },
  feld: { w: [0, 0, 90, 180, 180, 180, 180, 270, 0, 0], h: wechsel },      // Suchfeld: vier breit, eins hoch. Am Handy drei breit
  feldkurz: { w: [0, 0, 90, 180, 180, 180, 270, 0, 179.8, .2], h: [0, 1, 0, 1, 0, 1, 0, 1, 2, 3], r: [0, 8] },
  frage: { w: [81.4, 34.2, -13, -60.2, -107.4, -141, -101, 78, -98, 83], h: [0, 1, 0, 1, 0, 1, 0, 2, 3, 4], r: [0, 7] },
  pack: { w: [180, 0, 180, 0, 180, 0, 180, 0, 180, 0], h: turm },
};
function pose(w) { const p = [[0, 0]]; for (let i = 0; i < N; i++) p.push([p[i][0] + Math.cos(w[i]), p[i][1] + Math.sin(w[i])]); return p; }
function mitte(p, [a, b] = [0, N]) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = a; i <= b; i++) { const [x, y] = p[i]; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return [(x0 + x1) / 2, (y0 + y1) / 2, y0]; }

// ---------- Einstellungen: b Ort des Motivs, t Blickpunkt (vom Ort aus), k Kamera [Drehung, Neigung, Rolle, Bildwinkel], m Maß, das in den Platzhalter passt,
// d Drehung des Zollstocks, liegt 0 oder 1, haengt 1: an der Wand statt auf der Werkbank, s Licht [Richtung, Höhe], wz Wand, f Fenster [Stärke, x, y, Größe], tief Unschärfe in Pixeln, warm 0 Morgen bis 1 Abend, lack 0 weiß 1 gelb, grund worauf man blickt, kopf Glieder mit gewendetem Aufdruck
// h gilt am Handy, n in niedrigen Fenstern
const WZ = -1.8, Q = klein ? 26 : 47, WS = Q + 13.1, WEITE = 2.06, tisch = klein ? (i) => [i * WEITE, 10] : (i) => [0, 10 + i * 3.55];      // Tische: am Rechner untereinander, am Handy nebeneinander wie die Wischrichtung
const BILD = {
  haus: { form: 'haus', b: [0, 0, 0], t: [-.1, 1.22, 0], k: [0, -8, 0, 26], m: [3.5, 2.7], d: 15, s: [44, 21], wz: WZ, f: [.62, 1.7, .1], tief: 0, warm: 0 },
  leiste: { form: 'zick', b: [0, 7, 0], t: [0, 0, .454], k: [0, 0, 0, 20], m: [1.075, .172], ort: .467, d: 0, haengt: 1, s: [-38, 34], wz: -.03, f: [.5, .1, .2, .5], tief: 0, warm: 0 },
  tippen: { form: 'stapel', b: [0, 0, 0], t: [.02, .12, .3], k: [-13, -23, 0, 26], m: [1.16, .66], d: -4, s: [44, 26], wz: WZ, f: [.5, 1.7, .1], tief: 9, warm: 0 },
  rahmen: { form: 'quer', b: [0, 0, -1.42], t: [0, 1.086, 0], k: [0, 0, 0, 22], m: [3.24, 2.24], d: 0, s: [38, 31], wz: WZ, f: [.5, 1.1, -.1, 1.25], tief: 0, warm: 0, h: { form: 'hoch', b: [0, 7, 0], t: [0, 0, 0], m: [2.24, 3.24], haengt: 1, wz: -.2, s: [-36, 36], f: [.4, .3, .1, 1.1] } },
  suche: { form: 'feld', b: [0, 0, -1.64], t: [0, .586, 0], k: [0, 0, 0, 22], m: [4.24, 1.24], d: 0, s: [38, 31], wz: WZ, f: [.5, 1.4, .3, 1.25], tief: 0, warm: .03, kopf: [3, 4, 5, 6], h: { form: 'feldkurz', b: [0, 7, 0], t: [0, 0, 0], m: [3.24, 1.24], haengt: 1, wz: -.2, s: [-36, 36], f: [.4, .3, .1, 1.1], kopf: [3, 4, 5] } },
  mess: { form: 'mess', b: [0, 0, Q], t: [-.045, .1, 0], k: [0, -40, 0, 24], m: [4.12, .3], d: 0, liegt: 1, s: [-116, 38], wz: WZ, f: [0, 0, 0], tief: 0, warm: .3, lack: 1, grund: 'papier', h: { form: 'kurz', m: [2.16, .3], t: [0, .17, 0] } },
  makro: { form: 'strecke', b: [0, 0, Q + 7], t: [0, .04, 0], k: [-33, -27, 0, 30], m: [.36, .16], d: 0, liegt: 1, s: [-118, 34], wz: WZ, f: [0, 0, 0], tief: 34, warm: .3, lack: 1, grund: 'papier', h: { m: [.24, .2], k: [-38, -34, 0, 30], tief: 40 } },
  stern: { form: 'stern', b: [-14, 0, Q + 15], t: [-.2, 1.12, -.5], k: [-5, -7, 0, 32], m: [3.5, 2.6], d: 22, s: [43, 21], wz: WS, f: [.45, 1.2, .1], tief: 0, warm: .5 },
  frage: { form: 'frage', b: [0, 0, Q + 23], t: [.1, .05, .58], k: [8, -62, 0, 26], m: [3.1, 4.4], d: 8, liegt: 1, s: [-64, 30], wz: WS, f: [0, 0, 0], tief: 0, warm: .6, lack: 1, grund: 'holz' },
  zaur: { form: 'hoch', b: [3, 0, Q + 14.6], t: [0, 1.56, 0], k: [0, -3, 0, 24], m: [2.24, 3.24], d: 7, s: [50, 17], wz: WS, f: [.5, .2, .1], tief: 0, warm: 1, kunde: 8 },
};
const DREH = klein ? [-1.7, 1.4, -1.2, 1.8, -1.5, 1.2, -1.8, 1.3] : [-1.6, 2, -2.4, 1.6, -1.6, 1.8, 1.7, -1.2]; let kunden = $$('.kunden li');
function tischeStellen() { let n = 0; kunden.forEach((o, i) => { const form = klein || o.dataset.kunde === 'zaira' ? 'hoch' : n++ % 2 ? 'kehr' : 'quer', d = DREH[i]; BILD['tisch' + i] = { form, b: [tisch(i)[0], 0, tisch(i)[1]], t: [0, 0, 0], k: [0, -83, d * .55, 21], m: form === 'hoch' ? [2.24, 3.28] : [3.24, 2.2], d, liegt: 1, s: [-68 + i * 18, 40 + 9 * Math.sin(i / 7 * Math.PI)], wz: WZ, f: [0, 0, 0], tief: 0, warm: .02 + i * .03, lack: 1, grund: 'holz', kunde: i }; }); }
tischeStellen();
const cm = (m) => m / 20 - 5;       // Zentimeter auf dem geraden Zollstock, gemessen von seiner Mitte
const NAH = [      // ort: Die gemessene Zahl steht unter ihrem Schritt. 1 dicht am Anfang, 2 das ganze erste Glied mit dem Namen, 3 von oben, 30 von der anderen Seite
  { ort: .07, k: [-6.5, -36, 0, 22], m: [.5, .27], t: [0, .04, .01], tief: 40, s: [-122, 34], n: { k: [-4, -36, 0, 22] }, h: { ort: .3, m: [.25, .24], k: [-27, -34, 0, 30], t: [0, .05, .02], tief: 40 } },
  { ort: .29, k: [-7, -40, 0, 24], m: [1.16, .42], t: [0, .02, .04], tief: 12, s: [-112, 36], n: { k: [-4, -42, 0, 24], t: [cm(2), .02, -.09] } },
  { ort: .4, k: [0, -76, 5, 24], m: [.82, .4], t: [0, .04, .05], tief: 12, s: [-104, 38] },
  { ort: .74, k: [6.5, -38, 0, 24], m: [.48, .26], t: [0, .04, .005], tief: 32, s: [-86, 34], n: { k: [4.5, -38, 0, 24] }, h: { ort: .4, m: [.3, .27], k: [-33, -40, 0, 30], t: [0, .05, .03], tief: 34 } },
], MARKEN = [1, 2, 3, 30];
MARKEN.forEach((m, i) => { const o = NAH[i], auf = (x) => x && (x.t ? { ...x, t: [cm(m) + x.t[0], x.t[1], x.t[2]] } : x); BILD['makro' + i] = { ...BILD.makro, ...auf(o), marke: cm(m), stift: klein || m === 30 ? 156 : 120, n: o.n, h: auf(o.h), warm: .3 + i * .06 }; });
// Wandfarbe: im Licht, im Schatten, in der Ecke. Der Tag läuft von Morgengelb nach Abendorange. GRUND: die Farbe, durch die weich überblendet wird, wenn die Kamera den Platz wechselt
const lin = (...h) => h.flatMap((x) => new Color(x).toArray()), TAG = [[0, lin('#ffc91a', '#e6a406', '#8f5600')], [.6, lin('#ffbd12', '#e09a06', '#854e00')], [1, lin('#f79a14', '#cc6b04', '#6d3300')]], GRUND = { holz: lin('#d6b48e'), papier: lin('#efe7d6') };
const wandton = ({ warm }) => { const i = warm <= .6 ? 0 : 1, [a, A] = TAG[i], [b, B] = TAG[i + 1]; return A.map((x, k) => misch(x, B[k], (warm - a) / (b - a))); };

// ---------- Bühne
const lein = $('#buehne'), r = new WebGLRenderer({ canvas: lein, alpha: false, antialias: true, powerPreference: 'high-performance' });
r.outputColorSpace = SRGBColorSpace; r.toneMapping = NoToneMapping; r.setClearColor('#ffc400', 1);
const sz = new Scene(), kam = new PerspectiveCamera(30, 1, .05, 200); let vw = 1, vh = 1, dpr = 0, kt = 0;      // kt: so weit liegt die Leinwand ueber dem Bildrand (iPhone mit offener Tastatur)
let stoff = stoffe(r, klein);

// Studio für die Spiegelungen in Lack und Messing: hohes Fenster links, heller Streifen rechts, gelber Widerschein von unten und hinten
function studio() {
  const s = new Scene(), k = (f, h, p, g) => { const m = new Mesh(new BoxGeometry(...g), new MeshBasicMaterial({ color: new Color(f).multiplyScalar(h) })); m.position.set(...p); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new Mesh(new SphereGeometry(20, 32, 16), new MeshBasicMaterial({ color: new Color('#cfc6b4').multiplyScalar(.52), side: BackSide })));
  k('#ffffff', 5.2, [-9, 8, 6], [5, 7, .1]); k('#fff3dc', 2.2, [10, 5, 2], [1.4, 11, .1]); k('#ffffff', 1.3, [2, 13, -2], [9, 3, .1]); k('#3a2a16', 1, [6, 1, 12], [7, 5, .1]);
  const b = new Mesh(new PlaneGeometry(60, 60), new MeshBasicMaterial({ color: new Color('#d9b184').multiplyScalar(.62) })); b.rotation.x = -Math.PI / 2; b.position.y = -5; s.add(b);
  const d = new Mesh(new PlaneGeometry(60, 40), new MeshBasicMaterial({ color: new Color('#ffbe00').multiplyScalar(.58) })); d.position.z = -9; s.add(d);
  const g = new PMREMGenerator(r), t = g.fromScene(s, .02).texture; g.dispose(); return t;
}
sz.environment = studio(); sz.environmentIntensity = .72;
const sonne = new DirectionalLight('#fff4e2', 3); sz.add(sonne, sonne.target);
const platz = raum(stoff, sz); ORT.uRau.value = klein ? .6 : 1; ORT.uBogen.value.set(-9.2, Q - 9.4, 9.4, Q + 12.2);
const zst = zollstock(stoff, klein, sz), { zoll, glied } = zst;

// ---------- Dinge auf der Werkbank: Bilder der Websites, Porträt, Bleistift, Winkel, das Plakat mit der Skizze
const dinge = []; function ding(o, halb, ort, drehen, weit = 6) { o.position.set(...ort); if (drehen) o.quaternion.setFromEuler(drehen); o.updateMatrixWorld(true); const d = { o, halb: new Vector3(...halb), m: o.matrixWorld.clone().invert(), x: ort[0], z: ort[2], weit, ki: o.userData.ki, teil: false }; o.visible = false; dinge.push(d); if (o.mitte) d.c = new Vector3(...o.mitte); for (const [x, a, b, c] of o.stufen || []) dinge.push({ o, haupt: d, halb: new Vector3(a, b, c), c: new Vector3(x, 0, 0), m: new Matrix4(), ki: d.ki, teil: true }); messen(d); sz.add(o); return d; }
const SCHUB = new Matrix4(); function messen(d) { d.m.copy(d.o.matrixWorld).invert(); for (const t of dinge) if (t.haupt === d) t.m.makeTranslation(-t.c.x, 0, 0).multiply(d.m); if (d.c) d.m.premultiply(SCHUB.makeTranslation(-d.c.x, -d.c.y, -d.c.z)); }
const setze = (d, x, y, z, e) => { d.o.position.set(x, y, z); d.o.quaternion.setFromEuler(e); d.o.updateMatrixWorld(true); messen(d); d.x = x; d.z = z; };
const ich = mensch($('[data-tafel=zaur]')); { const B = BILD.zaur; ich.rotation.y = B.d * G; ich.visible = false; ich.position.set(B.b[0], 1.5 + BR / 2, B.b[2]); ich.translateZ(-.012); ich.updateMatrixWorld(true); RISS.uZm.value.copy(ich.matrixWorld).invert(); sz.add(ich); }      // Zaur steht schon da, der Rahmen faltet sich um ihn
const blaetter = new Map(kunden.map((o, i) => { const img = $('img', o), hoch = klein || +img.getAttribute('height') > +img.getAttribute('width'), m = tafel(img, hoch ? 1.8 : 2.8, hoch ? 2.8 : 1.8), B = BILD['tisch' + i]; return [o.dataset.kunde, ding(m, [hoch ? .9 : 1.4, hoch ? 1.4 : .9, .008], [B.b[0], .008, B.b[2]], FLACH(B.d), klein ? 3.4 : 5.2)]; }));
async function bilderLaden() { for (const m of [...blaetter.values()].map((d) => d.o).concat(ich)) { const { img, u } = m.userData, b = new Image(); b.src = klein && m !== ich ? datei(`mass/${img.closest('li').dataset.kunde}-handy.webp`) : img.src; try { await b.decode(); } catch { continue; } const t = new Texture(b); t.colorSpace = SRGBColorSpace; t.anisotropy = 16; t.minFilter = LinearMipmapLinearFilter; t.needsUpdate = true; r.initTexture(t); u.uBild.value = t; u.uDa.value = 1; if (m === ich) RISS.uZa.value = t; wach = 30; await new Promise((f) => setTimeout(f, 30)); } probe = true; wach = 30; setTimeout(() => { window.bilderDa = window.untenBereit = true; }, 60); }

const flach = (x, z, y, grad, o, halb) => ding(o, halb, [x, y, z], FLACH(grad), 5), stiftlage = (g) => [.0185 - .375 * Math.cos(g * G), BR / 2 + .039 + .375 * Math.sin(g * G)];
const s1 = stift(stoff), s2 = stift(stoff), s3 = stift(stoff), s4 = stift(stoff), d1 = flach(0, 0, .036, 58, s1, s1.halb), d2 = flach(0, 0, .036, -22, s2, s2.halb); if (!klein) flach(3.1, Q + .36, .036, 164, s3, s3.halb);
s4.scale.setScalar(.6); const anriss = flach(cm(1) + stiftlage(120)[0], Q + 7 + stiftlage(120)[1], .022, 120, s4, s4.halb);      // zeigt in der Nahaufnahme auf 1, 2, 3 und 30
const auf2 = (px, pz, grad, x, y) => [px + x * Math.cos(grad * G) - y * Math.sin(grad * G), pz - x * Math.sin(grad * G) - y * Math.cos(grad * G)], [wa, wb] = winkel(stoff), dwa = flach(0, 0, .055, 0, wa, [.55, .11, .055]), dwb = flach(0, 0, .058, 0, wb, [.105, .85, .01]);
{ const F = BILD.frage, q = pose(FORM.frage.w.map((g) => g * G)), c = mitte(q, FORM.frage.r), [mxx, mz] = auf2(F.b[0], F.b[2], F.d, q[7][0] - c[0] - .02, q[7][1] - c[1] - .66), sk = flach(mxx, mz, .095, 14, mutter(), [.135, .2338, .095]); for (const g of [60, -60]) dinge.push({ ...sk, teil: true, m: new Matrix4().makeRotationZ(g * G).multiply(sk.m) }); }      // drei gedrehte Kästen ergeben genau den Sechskant
// Kundenseiten, Namen und Werkzeug nach der Reihenfolge der Liste. Wer sein Gewerbe nennt, sieht zuerst einen Betrieb, der zu ihm passt
let flachForm = false; function legen() {
  tischeStellen(); kunden.forEach((o, i) => { const B = BILD['tisch' + i], d = blaetter.get(o.dataset.kunde), u = d.o.userData.u, k = klein && flachForm ? 1.8 / 2.8 : 1; d.o.scale.set(1, k, 1); u.uAus.value = k; u.uVon.value = k < 1 ? +o.dataset.ab || 0 : 0; d.halb.y = d.o.geometry.parameters.height / 2 * k; setze(d, B.b[0], .008, B.b[2], FLACH(B.d)); zst.zeile(zst.fremd, $('b', o).textContent, i, 9); });
  const wo = (i, x, z) => (klein ? [0, -60] : [tisch(i)[0] + x, tisch(i)[1] + z]), zi = Math.max(1, kunden.findIndex((o) => o.dataset.kunde === 'zaira')), wi = wo(zi, 1.4, 1.5), gr = -6; setze(d1, ...((p) => [p[0], .036, p[1]])(wo(zi === 2 ? 3 : 2, 1.72, 1.72)), FLACH(58)); setze(d2, ...((p) => [p[0], .036, p[1]])(wo(5, 1.66, 1.78)), FLACH(-22));
  const [ax_, az_] = auf2(...wi, gr, .55, 0), [bx, bz] = auf2(...wi, gr, .13, .94), da = !klein && kunden[zi]?.dataset.kunde === 'zaira'; setze(dwa, ax_, .055, da ? az_ : -60, FLACH(gr)); setze(dwb, bx, .058, da ? bz : -60, FLACH(gr));
}
const PASST = { maler: 'tankardar', bau: 'tankardar', elektro: 'tankardar', sanitaer: 'tankardar', garten: 'tankardar', beauty: 'zaira', friseur: 'zaira', umzug: 'flott', kfz: 'dpfkat' }, liste = $('.kunden'), wisch = $('.wisch'), stand = $('.stand');
function ordnen() { const vorn = S.name && PASST[S.art] || 'tankardar', o = kunden.find((x) => x.dataset.kunde === vorn); if (!o || kunden[0] === o) return; const ab = $('.projekte').getBoundingClientRect(); if (ab.top < innerHeight * .9 && ab.bottom > 0) return; liste.prepend(o); kunden = $$('.kunden li'); legen(); wischen(); kLetzt = -1; }
function wischen() { wisch.textContent = ''; kunden.forEach((o) => { const a = $('a', o).cloneNode(false); a.tabIndex = -1; wisch.append(a); }); }

// Das Plakat mit der Skizze: hinter dem Rahmen aufgehängt, rollt sich von oben nach unten ab
const PB = klein ? 1.846 : 2.846, PH = klein ? 2.846 : 1.846, skizzen = document.createElement('canvas'), skizzenBild = new CanvasTexture(skizzen); skizzen.width = skizzen.height = 4; skizzenBild.colorSpace = SRGBColorSpace; skizzenBild.anisotropy = 8; skizzenBild.minFilter = LinearMipmapLinearFilter;
const pl = plakat(skizzenBild, PB, PH), dpl = ding(pl, [PB / 2, PH / 2, .008], [0, 0, -80], null, 9); dpl.eigen = true; let plDa = false, plAuftrag = 0;
function malePlakat() { const s = L.sitz[2], breit = s ? Math.exp(s[2]) * PB * (dpr || 1) : 900, k = Math.min(klein ? 3 : 2, Math.max(1, Math.ceil(breit / (klein ? HOCH : QUER)[0] * 11) / 10)); const nr = ++plAuftrag, m = () => { if (nr !== plAuftrag) return; const b = skizzen.width, h = skizzen.height; skizze(skizzen, klein, k, S, m); if (skizzen.width !== b || skizzen.height !== h) skizzenBild.dispose(); skizzenBild.needsUpdate = plDa = true; probe = true; wach = Math.max(wach, 30); }; schriften(S.name + S.ort).then(m); }
const vorrat = document.createElement('canvas'); let vorArt = ''; function vorladen() { if (S.name && S.art !== vorArt) { vorArt = S.art; skizze(vorrat, klein, .1, S, () => {}); } }      // Foto schon holen, während der Besucher noch schreibt

// ---------- Unschärfe für die Nahaufnahme: ganzes Bild einmal halb so groß, 44 Proben im Kreis der örtlichen Unschärfe, ein weicher Durchgang gegen Punktmuster, dann mischen
const nach = { voll: null, halb: null, weg: null }, dreieck = new BufferGeometry(); dreieck.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
const NV = 'varying vec2 u; void main(){ u = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', TIEFE = 'uniform vec2 uNF; uniform vec2 uFok; float weit(float d){ return uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x)); } float kreis(float z){ return clamp(uFok.y * (z - uFok.x) / z, -30., 30.); }';
const nu = { uNF: { value: new Vector2() }, uFok: { value: new Vector2() }, uB: { value: null }, uT: { value: null }, uS: { value: null }, uPx: { value: new Vector2() } };
const pass = (fs) => new ShaderMaterial({ uniforms: nu, depthTest: false, depthWrite: false, vertexShader: NV, fragmentShader: `varying vec2 u; uniform sampler2D uB, uT, uS; uniform vec2 uPx; ${TIEFE} ${KORN} ${fs}` });
const p1 = pass('void main(){ gl_FragColor = vec4(sRGBTransferEOTF(texture2D(uB, u)).rgb, kreis(weit(texture2D(uT, u).r))); }');
const p2 = pass(`void main(){ vec4 m = texture2D(uS, u); float cm = abs(m.a), R = cm; for (int i = 0; i < 16; i++) { float a = float(i) * 2.39996323, d = 3. + float(i) * 1.55; vec4 q = texture2D(uS, u + vec2(cos(a), sin(a)) * uPx * d); if (q.a < m.a) R = max(R, min(abs(q.a), abs(q.a) * smoothstep(d * .75, d * 1.05, abs(q.a)) + cm)); }
  if (R < .35) { gl_FragColor = vec4(m.rgb, R); return; } R = max(R, .7); vec3 c = m.rgb; float n = 1.; for (int i = 1; i <= 44; i++) { float d = sqrt(float(i) / 44.) * R, a = float(i) * 2.39996323; vec4 q = texture2D(uS, u + vec2(cos(a), sin(a)) * uPx * d); float k = abs(q.a); if (q.a > m.a) k = min(k, cm * 1.6 + .3); float w = smoothstep(d - 1.2, d + .4, k); c += q.rgb * w; n += w; } gl_FragColor = vec4(c / n, R); }`);
const p4 = pass(`void main(){ vec4 m = texture2D(uS, u); float r = clamp(m.a * .17, .0, 2.6); vec4 c = m * 2.; float n = 2.; for (int i = 0; i < 8; i++) { float a = float(i) * .78539816 + .39; vec4 q = texture2D(uS, u + vec2(cos(a), sin(a)) * uPx * r); float w = smoothstep(.0, 1., q.a / max(m.a, .01) * 1.6); c += q * w; n += w; } gl_FragColor = vec4(c.rgb / n, m.a); }`);
const p3 = pass(`void main(){ vec4 b = texture2D(uS, u); float k = max(abs(kreis(weit(texture2D(uT, u).r))), b.a); vec3 c = mix(texture2D(uB, u).rgb, sRGBTransferOETF(vec4(b.rgb, 1.)).rgb, smoothstep(.3, .95, k)); gl_FragColor = vec4(c, 1.);
  gl_FragColor.rgb += korn(gl_FragCoord.xy) / 160.; }`);
const ganz = new Mesh(dreieck, p1), pk = new Camera(), ps = new Scene(); ganz.frustumCulled = false; ps.add(ganz);
function ziehe(mat, ziel, quelle) { ganz.material = mat; nu.uS.value = quelle; r.setRenderTarget(ziel); r.render(ps, pk); }
let probe = false; function malen(tief, fokus) {
  if (deckt && !erst) return;      // liegt Papier über dem ganzen Bild, ruht die Grafikkarte
  if (tief < .4 && !probe) { r.setRenderTarget(null); r.render(sz, kam); return; }
  const b = Math.round(vw * dpr), h = Math.round(vh * dpr); if (!nach.voll) { nach.voll = new WebGLRenderTarget(b, h, { samples: 4, colorSpace: SRGBColorSpace, internalFormat: 'RGBA8', depthTexture: new DepthTexture(b, h, UnsignedIntType) }); nach.voll.isXRRenderTarget = true; nach.halb = new WebGLRenderTarget(b >> 1, h >> 1, { type: HalfFloatType, depthBuffer: false }); nach.weg = nach.halb.clone(); }
  if (nach.voll.width !== b || nach.voll.height !== h) { nach.voll.setSize(b, h); nach.halb.setSize(b >> 1, h >> 1); nach.weg.setSize(b >> 1, h >> 1); }
  nu.uNF.value.set(kam.near, kam.far); nu.uFok.value.set(fokus, tief * vh / 900 * dpr / 2); nu.uPx.value.set(2 / b, 2 / h); nu.uB.value = nach.voll.texture; nu.uT.value = nach.voll.depthTexture;
  probe = false; r.setRenderTarget(nach.voll); r.render(sz, kam); ziehe(p1, nach.halb, null); ziehe(p2, nach.weg, nach.halb.texture); ziehe(p4, nach.halb, nach.weg.texture); ziehe(p3, null, nach.halb.texture);
}

// ---------- Stationen: aus der Reihenfolge der Platzhalter im HTML
// Zwei Arten von Übergang: „gerollt“ folgt dem Finger (Falten neben der Textspalte, Fahrt über den Tisch), „Flug“ läuft in einem Zug durch, sobald das nächste Motiv ins Bild kommt.
// In Ruhe steht immer eine ganze Einstellung im Bild, nie eine halbe.
const boegen = $$('.bogen'); let decken = [], deckt = false, stationen = [], ziele = [], lagen = [], tisch0 = 0, wischt = null, tafelV = [], teilung = 240;
const DIM = 34, vektor = (B) => { const t = wandton(B); return Float64Array.of(...B.b, B.b[0] + B.t[0], B.b[1] + B.t[1], B.b[2] + B.t[2], ...B.k, B.d, B.liegt || 0, ...B.s, B.wz, B.f[0], B.f[1], B.f[2], B.tief, B.warm, B.f[3] || 1, ...t, B.lack || 0, ...(GRUND[B.grund] || t.slice(0, 3))); };
const einstellung = (name) => { let B = BILD[name]; if (hochkant() && B.h) B = { ...B, ...B.h }; if (niedrig() && B.n) B = { ...B, ...B.n }; if (hochkant() && name === 'suche' && !S.zeigt) B = { ...B, wz: BILD.leiste.wz }; if (hochkant() && flachForm && name.startsWith('tisch')) B = { ...B, form: 'quad', m: [2.24, 2.24] }; return B; };
const ZICK = FORM.zick.w.slice(); function zickzack(el) {      // so viele Glieder, wie in den ersten Bildschirm passen
  const q = el.getBoundingClientRect(); if (q.width < 40) return; const s = Math.min(q.width / 1.075, q.height / .172), frei = ($('#start').getBoundingClientRect().bottom - 68 - q.top - q.height / 2) / s - BR / 2; let n = 1, y = 0; while (n < N) { const z = y - Math.sin(ZICK[n] * G); if (z > frei && n > 1) break; y = z; n++; }
  FORM.zick.w = ZICK.map((g, k) => (k < n ? g : ZICK[n - 1] + (k - n + 1) * 180 + [0, .5, -.4][k % 3])); }

// Auftritt in der ersten Ansicht: 0 das Haus (am Handy die Latte mit dem Eingabefeld), 1 zusammengeklappt mit dem Namen obenauf, 2 der Rahmen mit der Skizze
const L = { lauf: 0, rolle: 0, sitz: [null, null, null], v: [], w: [], h: [], form: [], klack: new Uint8Array(N) };
const inSeite = (el, B) => { const q = el.getBoundingClientRect(); return q.width < 40 || q.height < 30 ? null : [q.left + q.width * (B.ort ?? .5), q.top + scrollY + q.height / 2, Math.log(Math.max(1, Math.min(q.width / B.m[0], q.height / B.m[1])))]; };
function messeStart() {
  const hk = hochkant(), B0 = einstellung(hk ? 'leiste' : 'haus'), B1 = hk ? B0 : einstellung('tippen'), B2 = einstellung('rahmen'), alt = L.sitz; let s0 = alt[0], s1 = alt[1];
  if (!S.zeigt || !hk) { const el = $(hk ? '.leiste' : '.f-haus'), q = el.getBoundingClientRect(); s0 = inSeite(el, B0) || s0; if (hk) s1 = s0; else if (q.width > 40) s1 = [q.left + q.width * .53, q.top + scrollY + q.height * .52, Math.log(Math.max(1, Math.min(q.width / B1.m[0], q.height / B1.m[1])))]; }
  L.sitz = [s0, s1, (S.zeigt || !hk ? inSeite($('.f-rahmen'), B2) : null) || alt[2]]; L.B = [B0, B1, B2]; L.v = L.B.map(vektor); L.form = [B0.form, 'stapel', B2.form]; L.w = L.form.map((f) => FORM[f].w.map((g) => g * G)); L.h = L.form.map((f) => FORM[f].h);
}
function stationenBauen() {
  const y = scrollY, h = innerHeight, hk = hochkant(); if (hk) { if (!S.zeigt) zickzack($('.leiste')); const q = $('.f-tisch').getBoundingClientRect(), f = q.height / 3.28 < innerWidth * .62 / 1.828; if (f !== flachForm) { flachForm = f; legen(); } }
  decken = boegen.map((e) => { const q = e.getBoundingClientRect(); return [q.top + y, q.bottom + y]; });
  messeStart(); const erster = S.zeigt ? $('.f-rahmen') : $(hk ? '.leiste' : '.f-haus');
  stationen = [erster, ...$$('[data-bild]').filter((e) => !e.closest('#start'))].flatMap((el) => {
    const q = el.getBoundingClientRect(); if (!q.width) return []; const kl = !hk && el.closest('.kleb'), namen = el === erster ? [S.zeigt ? 'rahmen' : el.dataset.bild] : ((hk && el.dataset.handy) || el.dataset.bild).split(' '), n = namen.length;
    return namen.map((name, i) => { const B = einstellung(name), o = { el, name, B, v: vektor(B), links: q.left, kunde: B.kunde ?? -1, n: i, sek: el.closest('section,.wand').getBoundingClientRect().top + y, blatt: 'blatt' in el.dataset, frueh: 'frueh' in el.dataset, vorab: +el.dataset.vorab || 0 };
      if (kl) { const s = kl.parentElement.getBoundingClientRect().top + y, R = kl.parentElement.offsetHeight - h, a = s + R * i / n, b = s + R * (i + 1) / n; o.von = a + (b - a) * (i ? .32 : -.12); o.bis = b - (b - a) * (i < n - 1 ? .32 : -.1); o.mitte = (a + b) / 2; o.kommt = s + q.top - kl.getBoundingClientRect().top + q.height / 2 - h / 2; }
      else { const c = q.top + y + q.height / 2 - h / 2; o.von = c - .15 * h; o.bis = c + .15 * h; o.mitte = c; o.oben = q.top + y; o.kommt = c + (n > 1 ? i * .36 * h : 0); } return o; });
  });
  const ende = Math.max(1, W.scrollHeight - h), n = stationen.length; stationen[0].von = -1e9; stationen[0].bis = Math.min(stationen[0].bis, .1 * h);
  for (let i = 1; i < n; i++) { const a = stationen[i - 1], b = stationen[i], fest = a.el === b.el; b.flug = hk || (!fest && !('falten' in b.el.dataset));
    if (b.flug) { b.ab = Math.max((a.ab ?? 0) + 8, b.blatt ? b.sek - 1.04 * h : b.n ? b.kommt - .08 * h : hk ? b.vorab ? b.sek - b.vorab * h : Math.max((a.kommt + b.kommt) / 2, Math.min(b.oben - .74 * h, b.frueh ? b.sek - .5 * h : 1e9)) : Math.min(b.kommt - .34 * h, b.sek - (b.frueh ? .42 : b.name === 'tisch0' ? .5 : .60) * h)); b.ab = Math.min(b.ab, ende - 12 * (n - i)); a.bis = Math.min(a.bis, b.ab - 1); b.von = Math.max(b.von, b.ab); continue; }
    if (b.von - a.bis < .3 * h && !fest) { const m = (a.bis + b.von) / 2; a.bis = m - .18 * h; b.von = m + .18 * h; } if (b.von <= a.bis) b.von = a.bis + 1; if (b.bis < b.von) b.bis = b.von; }
  const l = stationen[n - 1]; if (!l.flug && l.von > ende - .04 * h) { l.von = ende - .04 * h; stationen[n - 2].bis = Math.min(stationen[n - 2].bis, l.von - .3 * h); } l.bis = 1e9;
  tisch0 = stationen.findIndex((s) => s.name === 'tisch0'); wischt = hk ? stationen[tisch0] : null; tafelV = wischt ? kunden.map((_, i) => vektor(einstellung('tisch' + i))) : [];
  if (wischt) { teilung = Math.exp(sitz(wischt)[2]) * WEITE; wisch.style.setProperty('--b', teilung.toFixed(2) + 'px'); }
  ziele = stationen.map((s) => FORM[s.B.form].w.map((g) => g * G)); lagen = stationen.map((s) => FORM[s.B.form].h); for (let i = 1; i < ziele.length; i++) for (let k = 0; k < N; k++) ziele[i][k] = nahe(ziele[i][k], ziele[i - 1][k]);
}
const nahe = (z, bei) => z - Math.round((z - bei) / TAU) * TAU;      // derselbe Winkel, der dem anderen am nächsten liegt
function suche(y) { for (let i = 0; ; i++) { const a = stationen[i], b = stationen[i + 1]; if (!b) return i; if (b.flug) { if (y < b.ab) return i; } else if (y < b.von) return i + klemm((y - a.bis) / (b.von - a.bis)); } }
function sitz(s) { const q = s.el.getBoundingClientRect(), [b, h] = s.B.m; return [q.left + q.width * (s.B.ort ?? .5), q.top + q.height / 2 - kt, Math.log(Math.max(1, Math.min(q.width / b, q.height / h)))]; }
// Wischen am Handy: Der Tisch folgt dem Finger Punkt für Punkt
function wischlage() { const p = klemm(wisch.scrollLeft / teilung, 0, 7), a = Math.min(6, Math.floor(p)), f = p - a; for (let k = 0; k < DIM; k++) wischt.v[k] = misch(tafelV[a][k], tafelV[a + 1][k], f); wischt.kunde = Math.round(p); return [a, f]; }
function wische(n, ms = 460) { const a = wisch.scrollLeft, b = n * teilung, t0 = performance.now(); if (ruhig) { wisch.scrollLeft = b; return; } wisch.style.scrollSnapType = 'none'; const s = () => { const t = klemm((performance.now() - t0) / ms); wisch.scrollLeft = a + (b - a) * weich(t); wach = 40; if (t < 1) requestAnimationFrame(s); else wisch.style.scrollSnapType = ''; }; s(); }

const w = FORM.pack.w.map((g) => g * G), v = new Float64Array(N), lage = Float64Array.from(turm), Z = new Float64Array(DIM + 3), rest = new Float64Array(DIM + 3), alt = new Float64Array(DIM + 3);
let tau = 0, wunsch = -1, halt = -1, richtung = 1, still = 0, regung = 0, erst = true, start = 0, letzt = 0, wach = 60, mx = 0, my = 0, ax = 0, ay = 0, px = -1e4, py = -1e4, zvx = 0, zvy = 0, altY = -1, flugJ = -1, quer = 0, raus = 0, drin = false, schnapp = false, nachgeben = false, dunst = 0, tiefe = 1; const qs = new Quaternion(), ql = new Quaternion(), qz = new Quaternion(), M4 = new Matrix4(), V3 = new Vector3(), O3 = new Vector3(), Y = new Vector3(0, 1, 0), X = new Vector3(1, 0, 0), ABEND = new Color('#ffcf8a');

// Falten wie in der Hand: Ein Glied bleibt liegen, von dort geht ein Gelenk nach dem anderen auf (a = 1) oder zu (a = 0). So bleibt der Zollstock unterwegs im Umriss der Form und läuft nicht quer über den Text
const zw = new Float64Array(N), offen = new Float64Array(N), PACK = { w: FORM.pack.w.map((g) => g * G), h: turm }, STAPEL = { w: FORM.stapel.w.map((g) => g * G), h: FORM.stapel.h }; let bund = null;
const bundVon = (...f) => (f.some((x) => x === 'mess' || x === 'kurz' || x === 'zick') ? STAPEL : PACK);
const WENDE = [0, 0, 2, 2, 4, 2, 2, 0, 0, 0];      // so viele Lagen höher liegt jedes Glied, wenn der Rahmen beim Wenden flach zusammenklappt
function falten(p, a, form, ruht = -1) { bund = p; let m = 0, gut = 1e9; if (ruht >= 0) m = ruht; else if (form !== 'zick') for (let k = 0; k < N; k++) { const x = Math.abs(nahe(zw[k] - p.w[k], 0)) + Math.abs(k - 4.4) * .07; if (x < gut) { gut = x; m = k; } }
  const ab = .52 / Math.max(1, Math.max(m, N - 1 - m) - 1), auf = (n) => stufe(klemm((a - n * ab) / .48)), d = Array.from(zw, (x, k) => (k === m ? 0 : nahe(x - zw[k < m ? k + 1 : k - 1], 0))), c = zw[m], dreh = d.reduce((x, y, k) => x + (Math.abs(y) < 3 ? (k > m ? y : -y) : 0), 0) > .3 ? 1 : -1, zu = (k, n, r) => nahe(p.w[k] - p.w[n], (Math.abs(d[k]) < .02 ? r : Math.sign(d[k])) * Math.PI);
  zw[m] = misch(nahe(p.w[m], c), c, offen[m] = auf(0)); for (let k = m + 1; k < N; k++) zw[k] = zw[k - 1] + misch(zu(k, k - 1, dreh), d[k], offen[k] = auf(k - m - 1)); for (let k = m - 1; k >= 0; k--) zw[k] = zw[k + 1] + misch(zu(k, k + 1, -dreh), d[k], offen[k] = auf(m - k - 1)); }

function bild(jetzt) {
  requestAnimationFrame(bild); zaehlen(jetzt); drosseln(jetzt - letzt); const dt = Math.min(.034, Math.max(.001, (jetzt - letzt) / 1000)); letzt = jetzt; if (erst) start = regung = jetzt; const hk = hochkant();
  const y = rolle(); if (y !== altY) { richtung = Math.sign(y - altY); altY = y; still = regung = jetzt; wach = 40; wunsch = -1; } { const o = lein.getBoundingClientRect().top; if (o !== kt) { kt = o; wach = 40; } } deckt = decken.some(([o, u]) => y >= o + .2 * innerHeight && y + 1.2 * innerHeight <= u); const auf = ruhig ? 1 : klemm((jetzt - start - 180) / 1600), da = stationen[Math.round(tau)];

  // Auftritt: Beim Tippen klappt das Haus zusammen und zeigt den Namen groß, danach geht ein Gelenk nach dem anderen auf, bis der Rahmen steht. Dann rollt sich die Skizze ab
  { const vorn = tau < .02 && y < innerHeight * .3, ziel = S.zeigt ? 2 : vorn && !hk && !ruhig && y < innerHeight * .2 && jetzt - S.anschlag < (S.imFeld && !S.name ? 5000 : 2600) ? 1 : 0, a = L.lauf, b = L.rolle;
    if (ruhig || !vorn || erst) { L.lauf = ziel === 2 ? 2 : 0; L.rolle = ziel === 2 ? 1 : 0; } else {
      if (L.lauf < ziel) L.lauf = Math.min(ziel, L.lauf + dt / (L.lauf < 1 ? (ziel === 2 ? .6 : 1.05) : 1.95)); else if (L.lauf > ziel) { if (L.rolle > 0) L.rolle = Math.max(0, L.rolle - dt / .3); else L.lauf = Math.max(ziel, L.lauf - dt / (L.lauf > 1 ? .9 : 1)); }
      if (ziel === 2 && L.lauf > 1.84) L.rolle = Math.min(1, L.rolle + dt / .9); }
    if (a !== L.lauf || b !== L.rolle) { wach = 40; regung = jetzt; } }
  const traum = !ruhig && !deckt && !document.hidden && da?.B.f[0] > 0 && jetzt - regung < 60000; if (auf < 1 || dunst > .004) wach = Math.max(wach, 20); if (wach-- <= 0 && (!traum || nn & 1)) return;

  let soll = wunsch >= 0 ? wunsch : suche(y); if (wunsch < 0 && !ruhig) { if (Math.abs(soll - Math.round(soll)) > .001 && jetzt - still > 170) halt = Math.round(soll); else if (halt >= 0 && (halt - soll) * richtung <= 0) halt = -1; if (halt >= 0) soll = halt; } else halt = -1;
  const d = soll - tau, weit = Math.abs(d), sprung = weit > 1.4 && !erst && !ruhig; if (ruhig) tau = Math.round(soll); else if (erst || sprung) { tau = sprung ? Math.round(soll) : soll; if (sprung) { schnapp = true; dunst = 1; flugJ = -1; quer = 0; } } else if (weit > 1e-4) { wach = 40; const o = d > 0 ? Math.floor(tau + 1e-6) + 1 : Math.ceil(tau - 1e-6); tau += stationen[o]?.flug ? Math.sign(d) * Math.min(weit, dt / (stationen[o].B.form === stationen[o - 1]?.B.form ? .95 : 1.25) * Math.max(1, weit * 1.6)) : d * (1 - Math.exp(-dt * (halt >= 0 ? 5.5 : 9))); } else tau = soll;
  const i = Math.min(stationen.length - 1, Math.floor(tau + 1e-9)), j = Math.min(stationen.length - 1, i + 1), t = klemm(tau - i), A = stationen[i], B = stationen[j], flug = i !== j && B.flug && t > 1e-5, e = weich(t), ws = wischt && (A === wischt || B === wischt) ? wischlage() : null, a = sitz(A), b = i === j ? a : sitz(B); let ruck = nachgeben, ew = e, es = e, elicht = e, gleich = false, nebel = 0;
  if (nachgeben) { nachgeben = false; alt.set(Z); } if (!flug) { if (flugJ >= 0 && quer && (quer > 0) === (Math.round(tau) < flugJ)) { alt.set(Z); ruck = true; } flugJ = -1; quer = 0; } else {
    // Vor und nach einer Nahaufnahme, oder wenn das alte Motiv schon weg ist: Das alte geht nach oben oder unten hinaus, das neue kommt von der Seite, an der kein Text steht. Wechselt dabei der Platz, blendet das Bild kurz durch eine glatte Fläche
    const anders = A.B.wz !== B.B.wz || (A.B.grund || '') !== (B.B.grund || ''); if (flugJ !== j) { flugJ = j; drin = false; const q = (d > 0 ? A : B).el.getBoundingClientRect(), weg = q.bottom < 70 || q.top > vh - (hk ? 60 : 0); quer = weg || (A.B.tief > 0) !== (B.B.tief > 0) || A.B.wz !== B.B.wz || (A.B.grund === 'papier') !== (B.B.grund === 'papier') ? Math.sign(d) : 0; raus = weg ? (anders ? .16 : 0) : .28; }
    if (quer) { const u = quer > 0 ? t : 1 - t, x = klemm((u - raus) / (1 - raus)), neu = quer > 0 ? b : a, voll = (quer > 0 ? B : A).B.tief > 0; if (x > 0 !== drin) { drin = x > 0; gleich = true; } es = ew = drin === quer > 0 ? 1 : 0; elicht = quer > 0 ? weich(klemm(x * 2)) : 1 - weich(klemm(x * 2)); if (anders) nebel = u < raus ? stufe(u / raus) : 1 - stufe(klemm((u - raus) / .34));
      if (drin) neu[0] = misch(voll ? neu[0] + 1.15 * vw : !hk && neu[0] < vw * .5 ? -.24 * vw : 1.24 * vw, neu[0], 1 - (1 - x) ** 3), neu[1] += hk && (quer > 0 ? B : A).B.form === 'stern' ? 56 * Math.sqrt(1 - x) : 0; else { const o = quer > 0 ? a : b, q = (quer > 0 ? A : B).el.getBoundingClientRect(); o[1] += (q.top + q.height / 2 < vh / 2 ? -(q.bottom + .14 * vh) : vh - q.top + .14 * vh) * (u / raus) ** 2; } }
    else { a[1] = klemm(a[1], -.3 * vh, 1.3 * vh); b[1] = klemm(b[1], -.3 * vh, 1.3 * vh); } }
  for (let k = 0; k < DIM; k++) Z[k] = misch(A.v[k], B.v[k], k === 30 ? ew : k > 20 || k === 19 ? e : k > 11 && k !== 14 && k !== 18 ? elicht : ew); for (let k = 0; k < 3; k++) Z[DIM + k] = misch(a[k], b[k], es);
  const beginn = i === 0 && t < 1e-5 && L.lauf !== (S.zeigt ? 2 : 0) && L.sitz[0], l = L.lauf, zweit = l > 1; let nw = 0; if (beginn) { nw = zweit ? weich(klemm((l - 1) / .62)) : hk ? 0 : weich(klemm((l - .42) / .58)); const p = L.v[zweit ? 1 : 0], q = L.v[zweit ? 2 : 1], sp = L.sitz[zweit ? 1 : 0], sq = L.sitz[zweit ? 2 : 1] || sp; for (let k = 0; k < DIM; k++) Z[k] = misch(p[k], q[k], nw); for (let k = 0; k < 3; k++) Z[DIM + k] = misch(sp[k], sq[k], nw) - (k === 1 ? y : 0); }
  if (ruck) for (let k = 0; k < Z.length; k++) rest[k] = alt[k] - Z[k]; const zer = Math.exp(-dt * 5.5); for (let k = 0; k < Z.length; k++) { rest[k] *= zer; if (Math.abs(rest[k]) < 1e-4) rest[k] = 0; else wach = 40; Z[k] += rest[k]; } const fest = ruhig || erst; dunst *= Math.exp(-dt * 7.5);

  // Wessen Name steht auf dem Zollstock? Bei den Projekten der des Kunden, sonst der des Besuchers
  { const g = DRUCK.uNg.value, z = DRUCK.uNz.value; if (ws && A === wischt && t < 1e-3) { g.set(0, klemm(1 - 2.6 * ws[1]), klemm(2.6 * ws[1] - 1.6)); z.set(ws[0], ws[0] + 1); } else if (A.kunde === B.kunde) { g.set(A.kunde < 0 ? 1 : 0, A.kunde < 0 ? 0 : 1, 0); z.set(Math.max(0, A.kunde), 0); } else { const p = klemm(1 - 2.6 * e), q = klemm(2.6 * e - 1.6); g.set((A.kunde < 0 ? p : 0) + (B.kunde < 0 ? q : 0), A.kunde < 0 ? 0 : p, B.kunde < 0 ? 0 : q); z.set(Math.max(0, A.kunde), Math.max(0, B.kunde)); } DRUCK.uGelb.value = klemm(Z[30]); DRUCK.uNf.value.lerp(druckfarbe, .1); }

  // Zollstock: Winkel mit Feder, dann Lage in der Welt
  const eins = quer ? (drin === quer > 0 ? j : i) : flug ? (t < .46 ? i : j) : -1, form = eins >= 0 ? stationen[eins].B.form : ''; bund = null; for (let k = 0; k < N; k++) zw[k] = eins >= 0 ? ziele[eins][k] : misch(ziele[i][k], ziele[j][k], stufe(klemm(t * 1.5 - .5 * k / (N - 1))));
  let hb = null; if (beginn) { const n = zweit ? 2 : 0; hb = L.h[n]; for (let k = 0; k < N; k++) zw[k] = L.w[n][k]; falten(STAPEL, zweit ? klemm((l - 1.03) / .8) : 1 - klemm(l / (hk ? .96 : .6)), L.form[n], zweit ? 0 : -1); if (zweit && S.zeigt) for (let k = 1; k < N; k++) { if (offen[k] > .93 && !L.klack[k]) { L.klack[k] = 1; klack(.7 + .3 * Math.random()); navigator.vibrate?.(6); } } if (l < 1.05) L.klack.fill(0); }
  else if (quer) { if (drin && !stationen[eins].B.tief && form !== 'mess' && form !== 'kurz') { const x = klemm(((quer > 0 ? t : 1 - t) - raus) / (1 - raus)); falten(bundVon(form), klemm((x - .2) / .8), form); } } else if (flug) { if (A.B.form !== B.B.form) falten(bundVon(A.B.form, B.B.form), eins === i ? 1 - t / .46 : (t - .46) / .54, form); } else if (auf < 1) falten(bundVon(A.B.form), auf, A.B.form);
  const daempf = bund ? 21 : 15.5, en = eins < 0 ? e : quer ? (eins === j ? 1 : 0) : e;
  const wende = eins < 0 && A.B.liegt && B.B.liegt && A.B.form !== B.B.form ? Math.sin(Math.PI * t) : 0; let unruhe = 0; for (let k = 0; k < N; k++) {
    const z = zw[k];
    if (fest || gleich || schnapp) { w[k] = z; v[k] = 0; } else { if (Math.abs(z - w[k]) > TAU * .75) w[k] = nahe(w[k], z); for (let s = 0; s < 2; s++) { v[k] += ((z - w[k]) * 190 - v[k] * daempf) * dt / 2; w[k] += v[k] * dt / 2; } }
    unruhe += Math.abs(v[k]) + Math.abs(z - w[k]); const g = hb ? hb[k] : eins >= 0 ? lagen[eins][k] : misch(lagen[i][k], lagen[j][k], e) + wende * WENDE[k], q = bund ? misch(bund.h[k], g, offen[k]) : g; lage[k] = fest || gleich || schnapp ? q : misch(lage[k], q, 1 - Math.exp(-dt * 14));
  } schnapp = false; if (unruhe > .004) wach = Math.max(wach, 12);
  const P = pose(w), li = Z[11], dr = Z[10] * G, ma = mitte(P, FORM[beginn ? L.form[zweit ? 2 : 0] : A.B.form].r), mb = beginn ? mitte(P, FORM.stapel.r) : mitte(P, FORM[B.B.form].r), mg = beginn ? (zweit ? 1 - nw : nw) : en, cx = misch(ma[0], mb[0], mg), cy = misch(ma[1], mb[1], mg); qs.setFromAxisAngle(Y, dr); ql.setFromAxisAngle(X, -Math.PI / 2).premultiply(qs); qz.slerpQuaternions(qs, ql, li);
  const hub = quer ? 0 : Math.sin(Math.PI * t), haengt = beginn ? (L.B[0].haengt ? 1 : 0) : misch(A.B.haengt || 0, B.B.haengt || 0, en), ankY = misch(mitte(P)[2] - BR / 2, cy, Math.max(li, haengt)), lift = ruhig ? 0 : (A.B.form === B.B.form ? 0 : A.B.liegt && B.B.liegt ? .42 : .1) * hub * hub + (ws ? .14 * Math.sin(Math.PI * ws[1]) ** 2 : 0);
  M4.makeRotationFromQuaternion(qz); const m = M4.elements; let tiefst = 1e9; for (const [x, y] of P) tiefst = Math.min(tiefst, m[1] * (x - cx) + m[5] * (y - ankY)); tiefst -= BR / 2 * Math.abs(m[5]); O3.set(Z[0], Z[1] + lift, Z[2]); O3.y += Math.max(0, -(O3.y + tiefst));
  // Freie Bahn: Beim Falten bleibt der Zollstock rechts von der Textspalte
  if (hub > .001 && !flug && !ruhig && !erst && !hk && !A.B.tief) { let l = 1e9; M4.setPosition(O3); for (const [x, y] of P) l = Math.min(l, (V3.set(x - cx, y - ankY, 0).applyMatrix4(M4).project(kam).x * .5 + .5) * vw); const weg = misch(A.links, B.links, e) - 24 - l; if (weg > 0) O3.addScaledVector(V3.setFromMatrixColumn(kam.matrixWorld, 0), weg * Math.min(1, hub * 3) / Math.exp(Z[DIM + 2])); }
  M4.setPosition(O3); zoll.matrix.copy(M4); zoll.matrixWorldNeedsUpdate = true; GEM.uZ.value.copy(M4).invert();
  for (let k = 0; k < N; k++) { const p = P[k], q = P[k + 1], gx = (p[0] + q[0]) / 2 - cx, gy = (p[1] + q[1]) / 2 - ankY, gz = DI / 2 + lage[k] * DI * 1.09, co = Math.cos(w[k]), si = Math.sin(w[k]), f = k ? k === 9 ? -UE / 2 : 0 : UE / 2; glied[k].position.set(gx, gy, gz); glied[k].rotation.z = w[k]; GEM.uG.value[k].set(gx + f * co, gy + f * si, co, si); GEM.uH.value[k] = gz; }
  { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, h1 = 0; for (let k = 0; k <= N; k++) { const [x, y] = P[k]; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); if (k < N) h1 = Math.max(h1, GEM.uH.value[k]); } V3.set((x0 + x1) / 2 - cx, (y0 + y1) / 2 - ankY, h1 / 2).applyMatrix4(M4); GEM.uHu.value.set(V3.x, V3.y, V3.z, Math.hypot(x1 - x0, y1 - y0, h1) / 2 + .24);
    // Plakat: hängt im Rahmen, solange er steht. Zieht der Zollstock weiter, rollt es sich wieder ein
    const ab = i === 0 && plDa ? stufe(klemm(L.rolle)) * (1 - stufe(klemm(t * 2.6))) : 0; if (ab > .001) { if (t < 1e-5) { pl.position.copy(V3.set((x0 + x1) / 2 - cx, (y0 + y1) / 2 - ankY, -.007).applyMatrix4(M4)); pl.quaternion.copy(qz); } pl.stelle(ab); pl.updateMatrixWorld(true); dpl.halb.set(PB / 2, Math.max(.01, PH * ab / 2), .006); dpl.m.copy(pl.matrixWorld).multiply(M4B.makeTranslation(0, PH * (1 - ab) / 2, 0)).invert(); dpl.x = pl.position.x; dpl.z = pl.position.z; } dpl.an = ab > .001; }

  { const nun = eins >= 0 ? eins : Math.round(tau); zst.kopf(stationen[nun].B.kopf || (klein && nun <= tisch0 ? [1, 3, 4, 5] : [3, 4, 5])); }      // gewendet wird, während der Zollstock zusammengeklappt ist

  // Licht und Farben. Wo ein Fenster ins Bild scheint, wandert das Licht ganz langsam
  const uhrzeit = ruhig ? 0 : jetzt / 1000, az = (Z[12] + 1.5 * Math.sin(uhrzeit * TAU / 25) * klemm(Z[15] * 2)) * G - (1 - weich(auf)) * .5, el = Z[13] * G, Li = GEM.uL.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)); sonne.position.copy(Li).multiplyScalar(10); const wm = klemm(Z[19]); GEM.uWarm.value = wm; sonne.color.set('#fff8ee').lerp(ABEND, wm); sonne.intensity = 3 * misch(1, klemm(.78 / Math.max(.2, m[8] * Li.x + m[9] * Li.y + m[10] * Li.z), .85, 2), .85);
  TON.hell.fromArray(Z, 21); TON.dunkel.fromArray(Z, 24); TON.tief.fromArray(Z, 27); GEM.uFen.value.set(Z[15], Z[16] + (ruhig ? 0 : .11 * Math.sin(uhrzeit * TAU / 31)), Z[17], Z[20]); GEM.uAnk.value.set(Z[3], Z[4], Z[5]); ORT.uFlach.value = klemm(Z[11]); platz.stelle(Z[14]); ORT.uFl.value.set(Z[31], Z[32], Z[33], Math.max(nebel, dunst < .01 ? 0 : dunst));

  // Kamera: Entfernung aus der Größe des Platzhalters, Lage im Bild über die Verschiebung des Objektivs
  if (!ruhig) { const g = 1 - Math.exp(-dt * 4); ax += (mx - ax) * g; ay += (my - ay) * g; if (Math.abs(mx - ax) + Math.abs(my - ay) > .002) wach = Math.max(wach, 10); }
  const grade = i === 0 ? misch(misch(1, .3, klemm(L.lauf - 1)), 1, e) : 1, s = Math.exp(Z[DIM + 2]), fov = Z[9] * G, D = vh / (2 * Math.tan(fov / 2) * s) * (1 + .1 * (1 - weich(auf))); kam.rotation.set((Z[7] - ay * 2.2 * grade) * G, (Z[6] - ax * 5 * grade) * G, Z[8] * G, 'YXZ'); kam.position.set(Z[3], Z[4], Z[5]).add(V3.set(0, 0, D).applyEuler(kam.rotation)); ORT.uAuge.value.copy(kam.position);
  kam.near = Math.max(.02, D * .06); kam.far = D + 170; kam.fov = Z[9]; kam.aspect = vw / vh; kam.updateProjectionMatrix(); kam.projectionMatrix.elements[8] = 1 - 2 * Z[DIM] / vw; kam.projectionMatrix.elements[9] = 2 * Z[DIM + 1] / vh - 1; kam.projectionMatrixInverse.copy(kam.projectionMatrix).invert(); kam.updateMatrixWorld(true);

  // Der Bleistift reißt am Zollstock entlang an: Strich bis zur Spitze, dazu eine Marke bei 1, 2, 3 und 30
  const an = A.B.marke ?? B.B.marke; if (an !== undefined) { const g = misch(A.B.stift ?? B.B.stift, B.B.stift ?? A.B.stift, e), [sx, sy] = stiftlage(g), wo = misch(an, B.B.marke ?? an, e); anriss.x = wo + sx; anriss.o.position.x = anriss.x; anriss.o.position.z = Q + 7 + sy; anriss.o.quaternion.setFromEuler(FLACH(g)); anriss.o.updateMatrixWorld(true); messen(anriss); ORT.uStrich.value.set(cm(0) + .01, wo, Q + 7 + BR / 2 + .024, 1); MARKEN.forEach((x, k) => ORT.uMarken.value[k].set(cm(x), wo > cm(x) - .004 ? 1 : 0, 0)); }
  let n = 0; for (const d of dinge) { const u = d.haupt || d, da = (u.eigen ? u.an : Math.hypot(Z[3] - u.x, Z[5] - u.z) < u.weit) && n < K; if (d.haupt && !da) continue; d.o.visible = da; if (da) { GEM.uK.value[n].copy(d.m); GEM.uKb.value[n].copy(d.halb); V3.set(d.c?.x || 0, 0, 0).applyMatrix4(d.o.matrixWorld); GEM.uKh.value[n].set(V3.x, V3.y, V3.z, d.halb.length() + .12); if (d.eigen) GEM.uKh.value[n].w = Math.hypot(PB, PH) / 2 + .12; if (d.ki) { if (d.teil) d.ki.value.y = n; else d.ki.value.set(n, n); } n++; } } GEM.uKn.value = n;
  ich.visible = tau > stationen.length - 1.99 && Math.hypot(Z[3] - BILD.zaur.b[0], Z[5] - BILD.zaur.b[2]) < 9; RISS.uZd.value = 0; if (ich.visible) { let f = 0; for (let k = 0; k <= N; k++) { const [x, y] = P[k], [x1, y1] = P[(k + 1) % (N + 1)]; f += (x * y1 - x1 * y) / 2; V3.set(x - cx, y - ankY, DI / 2).applyMatrix4(M4).applyMatrix4(RISS.uZm.value); ich.userData.u.uEck.value[k].set(V3.x, V3.y); } RISS.uZd.value = ich.userData.u.uDa.value * stufe(klemm((Math.abs(f) / 6 - .4) / .5)); }
  stupsen(); tiefe = D; malen(Z[18], D); marke(y, unruhe); if (erst) { erst = false; window.bereit = true; W.classList.add('bereit'); setTimeout(bilderLaden, 60); }
}
const M4B = new Matrix4();
// Der Zeiger stupst einzelne Glieder an
function stupsen() { if (ruhig || klein) return; if (zvx * zvx + zvy * zvy > 9 && !(L.lauf > 1 && tau < .02)) for (let k = 0; k < N; k++) { const g = GEM.uG.value[k], h = GEM.uH.value[k], q = [-1, 1].map((u) => { V3.set(g.x + g.z * .5 * u, g.y + g.w * .5 * u, h).applyMatrix4(zoll.matrix).project(kam); return [(V3.x * .5 + .5) * vw, (.5 - V3.y * .5) * vh]; }), dx = q[1][0] - q[0][0], dy = q[1][1] - q[0][1], l = Math.hypot(dx, dy) || 1, rx = px - (q[0][0] + q[1][0]) / 2, ry = py - (q[0][1] + q[1][1]) / 2, u = (rx * dx + ry * dy) / l, n = (-rx * dy + ry * dx) / l; if (Math.abs(u) < l * .55 && Math.abs(n) < l * .14) { v[k] += klemm((zvx * dy - zvy * dx) / l * (u / l) * -.1, -2.4, 2.4); wach = Math.max(wach, 30); } } zvx *= .7; zvy *= .7; }

// Langsames Gerät: lieber etwas weniger Bildpunkte als Ruckeln. Kommen die Bilder auch dann so langsam, wenn nichts zu malen ist, spart das Handy Strom: dann bleibt es scharf
let zeiten = [], leer = [], vorher = false; const rang = (l, k) => [...l].sort((a, b) => a - b)[Math.floor(l.length * k)];
function drosseln(ms) {
  const an = wach > 0; if (ms < 150 && !an && !vorher) { leer.push(ms); if (leer.length > 12) leer.shift(); }
  if (ms < 150 && an && vorher && window.bilderDa && !window.film && dpr > 1 && zeiten.push(ms) >= 50) { const m = rang(zeiten, .5); zeiten = []; if (m > 21 && !(m < rang(leer, .2) * 1.25)) { dpr = Math.max(1, dpr * .82); r.setPixelRatio(dpr); r.setSize(vw, vh, false); wach = 30; } }
  vorher = an;
}

// Foto zum Weitergeben: dieselbe Bühne, einmal gerade von vorn, darunter für wen die Skizze ist. Null, solange der Rahmen noch nicht steht
S.aufnahme = () => {
  if (!S.zeigt || !plDa || tau > .02 || L.lauf < 2 || L.rolle < 1) return null; const B = L.B[2], b = klein ? 1080 : 1500, h = klein ? 1500 : 1090, s = Math.min(b * .87 / B.m[0], h * .89 / B.m[1]), D = h / (2 * Math.tan(B.k[3] * G / 2) * s), c = Object.assign(document.createElement('canvas'), { width: b, height: h + FUSS }), x = c.getContext('2d');
  r.setPixelRatio(1); r.setSize(b, h, false); kam.rotation.set(0, 0, 0); kam.position.set(Z[3], Z[4], Z[5] + D); kam.fov = B.k[3]; kam.aspect = b / h; kam.updateProjectionMatrix(); kam.updateMatrixWorld(true); ORT.uAuge.value.copy(kam.position); r.setRenderTarget(null); r.render(sz, kam); x.drawImage(lein, 0, 0);
  r.setPixelRatio(dpr); r.setSize(vw, vh, false); wach = 60; fussnote(x, h, b, S.name); return c;
};

// ---------- Seite
let nn = 0, uhr = 0; function zaehlen(t) { nn++; if (t - uhr > 1000) { window.fps = nn * 1000 / (t - uhr); nn = 0; uhr = t; } }
const zeiger = $('.skala b'), zahl = $('.skala b i'), schritte = $$('.schritte li'), hin = $('.hin'), suchfeld = $('.f-suche'); let kLetzt = -1, sLetzt = -1, zahlen = [], hinRuht = null, feldSteht = false;
function marke(y, unruhe) {
  const u = klemm(y / Math.max(1, W.scrollHeight - innerHeight)), x = u * (vw - 2), um = u > .94; zeiger.style.transform = `translateX(${x.toFixed(1)}px)`; const z = String(Math.round(u * 200)); if (zahl.textContent !== z) zahl.textContent = z; zeiger.classList.toggle('um', um);
  for (const o of zahlen) { const weg = um ? o.x > x - 46 && o.x < x + 14 : o.x > x - 14 && o.x < x + 46; if (weg !== o.weg) { o.weg = weg; o.e.style.opacity = weg ? 0 : 1; } }
  const nr = Math.round(tau), s = stationen[nr].name, ruht = Math.abs(tau - nr) < .06; if (ruht !== hinRuht) hin.classList.toggle('ruht', hinRuht = ruht); const ki = wischt ? wischt.kunde : s.startsWith('tisch') ? +s.slice(5) : nr < tisch0 ? 0 : 7, mi = s.startsWith('makro') ? +s.slice(5) : s === 'mess' || nr <= tisch0 + 7 ? 0 : 3;
  if (ki !== kLetzt) { kLetzt = ki; kunden.forEach((o, n) => o.classList.toggle('da', n === ki)); hin.href = $('a', kunden[ki]).href; $('span', stand).textContent = MASS.stand(ki + 1, 8); const k = $('button', stand); k.textContent = ki < 7 ? MASS.weiter : MASS.vorn; k.setAttribute('aria-label', ki < 7 ? MASS.weiterLang : MASS.vorn); } if (mi !== sLetzt) { sLetzt = mi; schritte.forEach((o, n) => o.classList.toggle('da', n === mi)); }
  const steht = s === 'suche' && Math.abs(tau - nr) < .01 && unruhe < .06; if (steht !== feldSteht) { feldSteht = steht; suchfeld.classList.toggle('steht', steht); S.tippen?.(steht); }
}
// Skala im Kopf: 200 Striche, so viele Zentimeter hat ein Zollstock. Die Zahlen neben der roten Marke machen ihr Platz
function skala() { const l = $('.skala canvas'), q = Math.min(3, devicePixelRatio), b = l.clientWidth, h = l.clientHeight, c = l.getContext('2d'), nah = b / 200, z = nah < 3.4 ? 5 : 1; l.width = b * q; l.height = h * q; c.scale(q, q); c.fillStyle = '#14120c'; for (const o of zahlen) o.e.remove(); zahlen = []; for (let m = 0; m <= 200; m += z) { const x = Math.round((1 + m / 200 * (b - 2)) * q) / q, zehn = m % 10 === 0; c.fillRect(x - .6, h - (zehn ? .46 : m % 5 ? .22 : .34) * Math.min(h, 24) * (h < 14 ? 1.7 : 1), 1.2, h); if (zehn && h > 14 && m && m < 200 && (nah > 3.4 || m % 20 === 0)) { const e = document.createElement('s'); e.textContent = m; e.style.left = x + 'px'; l.after(e); zahlen.push({ e, x, weg: false }); } } }
function groesse() { skala(); vw = lein.clientWidth; vh = lein.clientHeight; dpr = Math.min(devicePixelRatio, dpr || 9, klein ? 2 : 1.75); r.setPixelRatio(dpr); r.setSize(vw, vh, false); stationenBauen(); if (S.zeigt) malePlakat(); wach = 60; }

// Der Firmenname auf dem Zollstock. Am Handy liegt der Druck genau unter dem Eingabefeld, die Schriftgröße des Feldes geht mit
const messer = document.createElement('canvas').getContext('2d'), LEER = feld.placeholder, BLASS = new Color('#7a6245'), druckfarbe = BLASS.clone(), strichlein = $('.marke');
function einpassen(n) { feld.style.fontSize = ''; if (!hochkant() || S.zeigt) return; const c = getComputedStyle(feld), g = parseFloat(c.fontSize), frei = feld.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight) - 6; messer.font = `900 ${g}px Mass`; const b = messer.measureText(n || LEER).width * .97; if (b > frei) feld.style.fontSize = Math.max(16, g * frei / b).toFixed(1) + 'px'; strichlein.style.left = `calc(46.7% - ${(Math.min(b, frei) / 2 + 7).toFixed(1)}px)`; }
// Erkennt die Seite das Gewerbe, färbt sich der Name um, sonst wechselt die Farbe sofort
function faerben(gleich) { if (S.name) druckfarbe.set(aufdruck(S)); else druckfarbe.copy(BLASS); if (gleich || ruhig) DRUCK.uNf.value.copy(druckfarbe); else if (!DRUCK.uNf.value.equals(druckfarbe)) wach = Math.max(wach, 50); }
let gedruckt = null; function beschriften() { const n = S.name, k = n || LEER; einpassen(n); faerben(!n || !gedruckt || gedruckt === LEER); if (k === gedruckt) return; gedruckt = k; const druck = () => { zst.drucken(S.name || LEER); wach = Math.max(wach, 30); }; druck(); if (/[^\u0000-\u00ff]/.test(n)) document.fonts.load('900 60px Mass', n).then(druck, () => {}); }

S.hoerer.add((was) => { if (was === 'vorher') messeStart(); else if (was === 'zeigt') { ordnen(); stationenBauen(); beschriften(); einpassen(S.name); if (S.zeigt) malePlakat(); } else { beschriften(); if (S.zeigt) { malePlakat(); if (hochkant() && !ruhig && L.lauf === 2) nachgeben = true; } else vorladen(); } regung = performance.now(); wach = 60; });
if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', (e) => { if (px > -9999) { zvx = e.clientX - px; zvy = e.clientY - py; } px = e.clientX; py = e.clientY; mx = px / vw - .5; my = py / vh - .5; regung = performance.now(); wach = Math.max(wach, 8); }, { passive: true });
wischen(); wisch.addEventListener('scroll', () => { wach = 40; }, { passive: true }); wisch.addEventListener('click', (e) => { const n = [...wisch.children].indexOf(e.target.closest('a')); if (n >= 0 && n !== wischt.kunde) { e.preventDefault(); wische(n); } }); $('button', stand).addEventListener('click', () => wische((wischt.kunde + 1) % 8));
let rz = 0; new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(() => { if (lein.clientWidth !== vw || Math.abs(lein.clientHeight - vh) > 1) groesse(); else { stationenBauen(); wach = 60; } }, 60); }).observe(document.body); addEventListener('resize', () => { if (innerWidth !== vw || !klein) groesse(); });
const pin = $('.projekte'), stelle = (o) => stationen.findIndex((s) => s.name === 'tisch' + kunden.indexOf(o)); for (const o of kunden) { const a = $('a', o); o.addEventListener('pointerenter', (e) => { const q = pin.getBoundingClientRect(); if (e.pointerType === 'mouse' && !hochkant() && q.top < 40 && q.bottom > innerHeight - 40) { wunsch = stelle(o); wach = 60; } }); o.addEventListener('pointerleave', () => { wunsch = -1; wach = 60; }); a.addEventListener('focus', () => { if (!a.matches(':focus-visible')) return; if (wischt) wische(kunden.indexOf(o)); else scrollTo({ top: stationen[stelle(o)].mitte, behavior: 'instant' }); }); }
await Promise.allSettled([document.fonts.load('900 60px Mass', MASS.proben), document.fonts.load('700 60px Mass', MASS.proben)]); zst.skalen(); legen(); zst.zeile(zst.fremd, MASS.ich, 8, 9); groesse(); beschriften();
lein.addEventListener('webglcontextlost', (e) => { e.preventDefault(); W.classList.remove('film'); }); lein.addEventListener('webglcontextrestored', neuLaden);      // Grafikkarte weg: die Seite bleibt lesbar
window.pruef = { S, L, auftakt: () => { start = performance.now() + 150; schnapp = true; wach = 60; }, malen: () => malen(Z[18], tiefe), BILD, FORM, get stationen() { return stationen; }, Z, kam, r, sz, GEM, TON, ORT, vektor, sonne, glied, dinge, pl, skizzen, neu: () => { stationenBauen(); wach = 60; }, get tau() { return tau; }, wische }; r.compile(sz, kam); requestAnimationFrame(bild);
