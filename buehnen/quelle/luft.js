// Richtung A „Der Weg deines Kunden“: das echte Geretsried an einem Wintermorgen. Der Weg zum Betrieb ist zugeschneit.
// Der Besucher schreibt den Namen seines Betriebs, ein Raeumer macht den Weg frei, und auf dem Dach steht die erste Skizze seiner Website.
import { Ort, WINTERMORGEN, dachdicke, Weg, catmull } from './ort.js';
import { Hof, HOF, ausBlick } from './hof.js';
import { Gruen } from './gruen.js';
import { Strich } from './zeichnen.js';
import { HofBau, TAFEL } from './weg-hof.js';
import { Wand, AUFBAU } from './weg-wand.js';
import { Reihe, TIEFE, AUGE } from './weg-reihe.js';
import { Schilder } from './weg-schilder.js';
import { Netz } from './weg-netz.js';
import { raeumer } from './weg-raeumer.js';
import { wagenschatten, wagenschattenStellen, stangenschatten, kante } from './weg-schatten.js';
import { klemm, mix, weich, rampe, gleiten } from './weg-plan.js';
import { WORT } from '#sprache';

const GRAD = 180 / Math.PI, KW = HOF.w;
const WAND = { s: 628, quer: -23, dreh: -.86 }, MAST = { x: -529, y: 387, w: -2.59 };       // Zwei Lichtungen im Wald. Hier standen Wechselwand und Preismast frueher. Die Standbilder vom Anfang zeigen den Wald genau so, deshalb bleibt er, wie er ist
const HOFWEG = [[24, 19], [24, 9], [20.5, -2], [12, -8.6], [-2, -10.4], [-14, -11.4], [-26, -13.5]];   // So faehrt der Raeumer durch den Hof und aus dem Bild (Hofkoordinaten u, v)
/** Der Morgen beginnt mit einem rosa Streifen Sonne, damit der Schnee nicht grau wirkt */
const MORGEN = WINTERMORGEN.map((z, i) => (i ? z : { ...z, sf: [2.7, 1.30, .74], ho: '#4a86d2', hm: '#a4c4ee', hh: '#ffc39a', hg: '#efc4d4', bod: '#7f9ad0', d: [1 / 42000, 1 / 9500], um: 1.16, bel: 1.26 }));
const NAH = 1.17, R0 = -62;                                                                        // Rechner: Die Kamera steht links vom Hof, damit links Platz fuer den Namen ist
const LOS = 66;                                                                        // Meter, die der Raeumer am Anfang schon geschafft hat: So steht er frei neben Wald und Eingabekarte, und hinter ihm liegt schon ein Stueck Strasse
/** Nach „Weg freiraeumen“, in Sekunden: drei Einstellungen wie im Film, das Tal, der Raeumer bei der Arbeit (ab nah), der eigene Hof (ab hof). Die beiden Schnitte deckt der Schneeschauer zu.
 *  Als ein Flug raste das Bild am Handy ueber leeren Schnee. rutscht: Der Schnee geht von der Tafel, text: Die Texte kommen, tempo: Meter je Sekunde, so faehrt ein echter Raeumer */
const FLUG = { nah: .16, hof: 2.3, rutscht: 2.65, text: 3.9, dauer: 4.5, tempo: 17 };
/** Anflug auf die Kundenwand. hin: So weit fliegt die Kamera vor dem Schnitt schon auf sie zu (Anteil des ganzen Wegs), gross: So gross steht sie danach im Bild (Anteil der vollen Groesse). Dazwischen laege nur leerer Schnee */
const ANFLUG = { hin: .05, gross: .52 };

export class Luft {
  /** el: { leinwand, griff } melde(art): 'zieht' | 'zukurz' | 'flug' | 'gebaut' */
  constructor(el, { dpr, handy, ruhig, melde = () => {} }) {
    dachdicke(.42);
    Object.assign(this, { el, handy, ruhig, melde, phase: 'offen', uhr: 0, gezeigt: false, zeit: 30, stapf: 0, nah: 1, zw: 0, frei: {}, nr: 0, rut: 0 });
    this.o = new Ort(el.leinwand, { dpr, handy, winter: true, fein: true, zeiten: MORGEN, sonne: [182, 12] }); this.o.mEnde.uniforms.uTafel.value = 1;
  }

  /** preise: Zeilen auf dem Preismast. drin: [[gross, klein], ...] fuer die Schilder am Weg */
  async laden(pfad, { preise, drin, anzahl }) {
    const o = this.o, boden = o._boden.bind(o); o._boden = (d) => { this._lichtung(d); boden(d); };
    await o.laden(pfad); const h = this.h = new Hof(o, { schlicht: true, netz: (h) => { this.netz = new Netz(o, h); } }); h.vorab = h.bau = LOS + 12; h.bauen(); this.hof = new HofBau(o, h); this.hof.neu = () => { this.neu = true; };
    { const { x, y, w } = this.lichtung; h.mehrNah = []; for (const q of [-46, -24, 0, 24, 46]) for (const v of [-26, -62]) h.mehrNah.push([x + Math.cos(w) * q + Math.sin(w) * v, y + Math.sin(w) * q - Math.cos(w) * v]); } const g = this.g = new Gruen(o, h); o._baeume({ hof: o.d.hof, b: g.rest }); o._baeume({ hof: o.d.hof, b: g.nahe.flatMap((l, k) => { const r = []; for (let i = 0; i < l.length; i += 4) r.push(l[i], -l[i + 1], l[i + 2] * 10, k); return r; }) }, true); g.bauen(); g.zeigen(false);                                     // keine Grasbueschel im Schnee
    h.preismast(preise); this.schilder = new Schilder(o, h, drin); this.wand = new Wand(o, h, anzahl); this.reihe = new Reihe(o, h, this.wand, this.schilder); this.wortX = h.asphalt.uniforms.uT.value.x;
    this.netz.stand(0, 0, false, 0); this.groesse(); this._stellen(); o.schatten([h.hof.x + 60, h.hof.y - 30], 430, 1500);
    this.strich = new Strich(o, h); this._griff(); return this;
  }
  /** Zwei Lichtungen im Wald, und die Feldwege vor dem Hof fallen weg: Dort liegt am Anfang der Name im Schnee, spaeter steht dort die Reihe mit Wand, Mast und Schildern */
  _lichtung(d) {
    const p = []; for (let i = 0; i < d.r.NS.length; i += 2) p.push([d.r.NS[i] / 10, d.r.NS[i + 1] / 10]); const [x0, y0, a] = new Weg(p).bei(WAND.s), x = x0 + Math.sin(a) * WAND.quer, y = y0 - Math.cos(a) * WAND.quer, w = a + WAND.dreh; this.lichtung = { x, y, w };
    const nah = (a, b) => { const dx = a + 930, dy = b - 650, c = Math.cos(KW), q = Math.sin(KW), r = dx * c + dy * q, f = dy * c - dx * q; return r > -200 && r < 70 && f > 110 && f < 350; };                              // Feldwege quer durch den Namen fallen weg
    d.w = d.w.flatMap((l) => { if (l[0] < 4 || l[0] === 7) return [l]; const T = [[]]; for (let i = 1; i < l.length; i += 2) { const s = T.at(-1), n = s.length; let zu = nah(l[i] / 10, l[i + 1] / 10); if (n && !zu) for (let k = 1; k < 20 && !zu; k++) zu = nah((s[n - 2] + (l[i] - s[n - 2]) * k / 20) / 10, (s[n - 1] + (l[i + 1] - s[n - 1]) * k / 20) / 10); if (zu) T.push([]); if (!nah(l[i] / 10, l[i + 1] / 10)) T.at(-1).push(l[i], l[i + 1]); } return T.filter((s) => s.length > 3).map((s) => [l[0], ...s]); });
    const b = []; for (let i = 0; i < d.b.length; i += 4) { const dx = d.b[i] - x, dy = d.b[i + 1] - y, quer = Math.abs(dx * Math.cos(w) + dy * Math.sin(w)), vor = dx * Math.sin(w) - dy * Math.cos(w); if (vor > -46 && vor < 95 && quer < 24 + Math.max(0, -vor) * .45) continue; { const mx = d.b[i] - MAST.x, my = d.b[i + 1] - MAST.y, v = mx * Math.sin(MAST.w) - my * Math.cos(MAST.w), q = mx * Math.cos(MAST.w) + my * Math.sin(MAST.w), D = 30 - v; if (v > -44 && v < 34 && q > -D * .95 - 4 && q < D * .36 + 4) continue; } b.push(d.b[i], d.b[i + 1], d.b[i + 2], d.b[i + 3]); } d.b = b;
  }
  /** Alles, was am Verlauf der eigenen Strasse haengt: der Weg des Raeumers und die Schatten der Stangen. Die Reihe weicht ihr aus */
  _stellen() {
    raeumer(this.o, this.h); wagenschatten(this.o, this.h); stangenschatten(this.o, this.h); kante(this.h); const h = this.h, W = h.weg, P = []; for (let s = 0; s < W.lang - 4; s += 5) P.push(W.bei(s).slice(0, 2)); for (const [u, v] of HOFWEG) P.push(this.hof.K(u, v)); this.fahrt = new Weg(catmull(P, 5));
    this.fahrplan();
  }
  /** Wand, Mast und Schilder aufstellen und die Schiene davor legen. Nach jeder Aenderung an Fenster, Texten oder Strasse. ab: Abschnitte aus dem Plan */
  fahrplan(ab) { if (ab) this.ab = ab; const R = this.reihe; R.stellen({ B: this.B, H: this.H, hoch: this.hoch, frei: this.frei, wand: this._wandMass(), hof: this._hofMass('kontakt') }); this.wandOrt = this.wand.ort; this.mast = R.mast; if (this.ab) R.fahrplan(this.ab); this.neu = true; }
  groesse() {
    const r = this.el.leinwand.getBoundingClientRect(); this.B = r.width; this.H = r.height; this.o.groesse(r.width, r.height); this.netz?.lage(r.height < 520 && r.width > r.height * 1.9); this._nameLegen();
  }
  get hoch() { return this.B / this.H < .95; }
  /** Freies Fenster zwischen den Texten, in Bildpunkten von oben: [oben, unten] */
  _fenster(name, oben, unten) { const f = this.frei[name]; return f ? f : [oben * this.H, unten * this.H]; }

  // ---------- Name und Gewerbe des Besuchers
  name(w) { this.werte = w; const t = (w.name || WORT.betrieb).toUpperCase(); if (t !== this.imSchnee) { this.imSchnee = t; this.zeilen = this.h.spurN.malen(t, this.hoch ? 13 : 17); this.stapf = 0; this._nameLegen(); } this.hof.setzen(w); if (this.phase !== 'offen') this.hof.malen(); this.neu = true; }
  /** Der Name liegt im Schnee: am Rechner links neben dem Hof, am Handy davor */
  _nameLegen() {
    const zwei = this.zeilen > 1; let r, f, b, t, w = 0; if (this.hoch) { b = 54; r = -20; f = zwei ? 221 : 227; t = zwei ? 46 : 55; }
    else { const li = R0 - (this.B / 2 - Math.max(30, this.B * .039)) * (zwei ? 113 : 124) / this._startK(); b = Math.min(94, -50 - li); r = -50 - b / 2; f = zwei ? 261 : 258; t = Math.min(zwei ? 57 : 66, b * (zwei ? .70 : .80)); w = 4 / GRAD; }
    const [x, y] = ausBlick(r, f); this.h.spurN.legen(x, y, this.h.hof.w + w, b, t);
  }

  // ---------- Kamera. Ein Blick: Ort, Ziel, Bildwinkel, Verschiebung und Stimmung. tag: 0 kalte Fruehe, 1 klarer Vormittag
  _b(r, f, h) { const [x, y] = ausBlick(r, f); return [x, h, -y]; }
  _blick(p, z, w = {}) { return { x: p[0], y: p[1], z: p[2], zx: z[0], zy: z[1], zz: z[2], fov: 34, hoch: 0, rechts: 0, tag: 1, fs: 0, fy: .5, fb: .3, weiss: 0, ...w }; }
  /** Genau von vorn auf eine Tafel: Sie bleibt ein sauberes Rechteck. D Abstand, hc Augenhoehe, pxm Bildpunkte je Meter, u und v Platz der Tafelmitte im Bild, seit seitliche Fahrt (die Tafel steht still, die Landschaft zieht vorbei) */
  _vorn({ x, y, z, w }, { D, hc, pxm, u = .5, v = .5, seit = 0, ...rest }) {
    const nx = Math.sin(w), ny = -Math.cos(w), cx = x + nx * D + Math.cos(w) * seit, cy = y + ny * D + Math.sin(w) * seit;
    return this._blick([cx, hc, -cy], [cx - nx * D, hc, -(cy - ny * D)], { fov: 2 * Math.atan(this.H / 2 / (D * pxm)) * GRAD, hoch: v - .5 + (z - hc) * pxm / this.H, rechts: u - .5 + seit * pxm / this.B, ...rest });
  }
  _startK() { return this.hoch ? 2.55 * this.B : Math.min(1.373 * this.H, (this.B / 2 - 10) * 1.685) * NAH; }
  /** Erstes Bild: Hof, zugeschneiter Weg und der Name liegen genau in dem Fenster, das die Texte frei lassen */
  _start() {
    const { H } = this, K = this._startK(), fov = 2 * Math.atan(H / 2 / K) * GRAD;
    if (this.hoch) { const [o, u] = this._fenster('start', .42, .78), y0 = o + .012 * H, h = klemm((u - 10 - y0) * mix(144, 127, this.zw) / K, 19, 96); return this._blick(this._b(-20, 66, h), this._b(-20, 1000, h), { fov, hoch: y0 / H - .5, tag: 0 }); }
    const [o] = this._fenster('start', .34, 1), y0 = o + .05 * H, h = klemm((.93 * H - y0) * 127 / K, 26, 90); return this._blick(this._b(R0, 120, h), this._b(R0, 1000, h), { fov, hoch: y0 / H - .5, tag: 0 });
  }
  /** Massstab und Platz der Dachtafel im Bild */
  _hofMass(fenster) {
    const { B, H } = this, [o, u] = this._fenster(fenster, .16, this.hoch ? .56 : .97);
    if (this.hoch) { const eng = u - o < 250, ueber = eng ? .5 : 1.3, voll = .94 * B / (TAFEL.b + .8), pxm = Math.min(voll, (u - o - 14) / (TAFEL.h + 2), Math.max(.68 * voll, (u - o - 14) / (TAFEL.h + 3.2 + ueber))); return { pxm, u: .5, v: (o + (eng ? 3 : 8) + (ueber + TAFEL.h / 2) * pxm) / H }; }   // Kurzes Handy: Tafel dicht unter die Ueberschrift, damit auch das Ladenschild noch ins Bild passt
    const pxm = Math.min(.53 * B / TAFEL.b, (.968 * B - (this.frei.links || .41 * B) - 6) / (TAFEL.b + 1.4), (H - o - 14) / (H < 520 ? 17.5 : 22.4)); return { pxm, u: 1 - (TAFEL.b / 2 + .6) * pxm / B - .032, v: (o + 6 + (1.3 + TAFEL.h / 2) * pxm) / H };
  }
  /** Der Hof von vorn mit der Tafel auf dem Dach */
  _hofBlick(fenster, { D = 62, hc = 6, seit = 0, ...w } = {}) { const [x, y] = this.hof.K(TAFEL.u, TAFEL.v); return this._vorn({ x, y, z: TAFEL.z + TAFEL.h / 2, w: this.h.hof.w }, { D, hc, ...this._hofMass(fenster), seit, ...w }); }

  // ---------- Fahrten beim Rollen. Die Kamera dreht sich dabei nie: Sie schaut immer genau nach hinten auf die Berge und wird nur verschoben, wie eine Kamera auf Schienen
  /** Stand { r, f, h, F, cx, cy, tag }: Ort in Hofkoordinaten, Brennweite in Bildpunkten, Fluchtpunkt im Bild (cy ist der Horizont) */
  _gerade({ r, f, h, F, cx, cy, tag }) { return this._blick(this._b(r, f, h), this._b(r, f + 100, h), { fov: 2 * Math.atan(this.H / 2 / F) * GRAD, hoch: cy / this.H - .5, rechts: cx / this.B - .5, tag }); }
  _stand(k) { const a = k.x + 930, b = -k.z - 650, c = Math.cos(KW), s = Math.sin(KW); return { r: a * c + b * s, f: b * c - a * s, h: k.y, F: this.H / 2 / Math.tan(k.fov / 2 / GRAD), cx: (k.rechts + .5) * this.B, cy: (k.hoch + .5) * this.H, tag: k.tag }; }
  /** Stand, in dem ein Punkt P [r, f, h] im Bild bei x, y mit s Bildpunkten je Meter steht. d: so weit davor ist die Kamera, n: so viel hoeher je Meter Abstand, q: so viel weiter rechts */
  _auf([r, f, h], { x, y, s, d, n, q, tag }) { return { r: r + q * d, f: f - d, h: h + n * d, F: s * d, cx: x + q * d * s, cy: y - n * d * s, tag }; }
  /** Flug von Stand A nach Stand Z um einen festen Punkt: Er bleibt im Blick und wandert auf geradem Weg an seinen neuen Platz. Abstand und Massstab aendern sich in gleichen Verhaeltnissen, sonst rast das Bild am Ende */
  _um(P, A, Z, e) {
    const m = (S) => { const d = P[1] - S.f, s = S.F / d; return { d, s, n: (S.h - P[2]) / d, q: (S.r - P[0]) / d, x: S.cx + (P[0] - S.r) * s, y: S.cy + (S.h - P[2]) * s }; }, a = m(A), z = m(Z), geo = (k) => a[k] * (z[k] / a[k]) ** e, ger = (k) => mix(a[k], z[k], e);
    return this._auf(P, { x: ger('x'), y: ger('y'), s: geo('s'), d: geo('d'), n: ger('n'), q: ger('q'), tag: mix(A.tag, Z.tag, e) });
  }
  /** Wie weit der Raeumer nach t Sekunden ist: am Start, bei der Arbeit auf halber Strecke, am Ende fertig */
  _raeumer(t) { return t < FLUG.nah ? LOS : t < FLUG.hof ? mix(LOS, this.h.weg.lang, .3) + FLUG.tempo * (t - FLUG.nah) : this.fahrt.lang; }
  /** Die drei Einstellungen. Der Schauer ist so schnell wie nach einem Sprung (weg.js): .16 s zu, .36 s auf. Im Hof rueckt die Kamera noch ein wenig heran. p: So weit hat der Besucher am Anfang schon gerollt */
  _flug(t, p) {
    const weiss = Math.max(...[FLUG.nah, FLUG.hof].map((s) => weich(t < s ? 1 - (s - t) / .16 : 1 - (t - s) / .36))); if (t < FLUG.nah) return { ...this._start(), weiss };
    if (t >= FLUG.hof) { const q = 1.1 - .1 * gleiten((t - FLUG.hof) / (FLUG.dauer - FLUG.hof), 0, .7); return this._hofBlick('ziel', { tag: .92, D: 62 * q, pxm: this._hofMass('ziel').pxm / q, seit: mix(0, 5, p), weiss }); }
    const W = this.fahrt, s = this._raeumer(t), M = (a) => W.bei(klemm(a, 0, W.lang)), hk = this.hoch; let x = 0, y = 0; for (const q of [-20, -4, 12, 28, 44]) { const [a, b] = M(s + q); x += a / 5; y += b / 5; }
    const [px, py] = M(s), [ax, ay] = M(s + 34), [bx, by] = M(s - 6), l = Math.hypot(ax - bx, ay - by) || 1, w = this.h.hof.w; let dx = .36 * (ax - bx) / l + .8 * Math.sin(w), dy = .36 * (ay - by) / l - .8 * Math.cos(w); const n = Math.hypot(dx, dy), D = hk ? 21 : 27; dx /= n; dy /= n;
    return this._blick([x + dx * D, 9, -(y + dy * D)], [mix(px, x, .35), 3, -mix(py, y, .35)], { fov: hk ? 54 : 42, tag: .62, hoch: hk ? .03 : .06, weiss });
  }
  /** Uebergaenge zwischen zwei Abschnitten. y: Rollhoehe, u: 0..1 vor der Naht, 1..2 dahinter (Plan.bei) */
  zwischen(a, b, t, y, u) {
    if (a === 'start') return this._gerade(this._um([-14, 272, 8], this._stand(this.phase === 'flug' ? this._hofBlick('ziel', { tag: .92, seit: 5 }) : this.blick('start', 1)), this._stand(this.blick('netz', 0)), gleiten(t, .2, .2)));
    if (a === 'netz') {      // Ein Schnitt statt eines Flugs: Von hoch oben bis vor die Wand laegen 1.350 Pixel fast leerer Schnee
      const f = this.reihe.tiefe, A = this._stand(this.blick('netz', 1)), Z = this._stand(this.blick('kunden', 0)), nah = 1 + Math.log(ANFLUG.gross) / Math.log(Z.F / (f - Z.f) / (A.F / (f - A.f)));
      return this._gerade(this._um([this.reihe.r.wand, f, this._wandMass().z], A, Z, u <= 1 ? ANFLUG.hin * gleiten(u, .4, 0) : mix(nah, 1, gleiten(u - 1, 0, .4))));
    }
    return this._gerade(this.reihe.bei(y, this.B));
  }
  blick(name, p, y) {
    const hk = this.hoch, { B, H } = this;
    if (name === 'start') return this.phase === 'flug' ? this._flug(this.uhr, p) : this.phase === 'frei' ? this._hofBlick('ziel', { tag: .92, seit: this.ruhig ? 0 : mix(0, 5, p) }) : this._start();
    if (name === 'netz') {                                                                  // von schraeg oben auf die Wege. Nicht gekippt, sondern das Bild nach unten verschoben: So bleiben Haeuser und Baeume gerade, und die Kamera muss sich nie drehen
      if (this.ruhig) p = .5; const [o, u] = this._fenster('netz', .07, .56); if (hk) return this._gerade(this._auf([-12, 318, 0], { x: B / 2, y: (o + u) / 2, s: Math.min(1.75 * B, (u - o - 30) / .26) / mix(702, 684, p), d: 740, n: .53, q: 0, tag: .72 }));
      return this._gerade(this._auf([-22, 312, 0], { x: .63 * B, y: H / 2, s: Math.min(H / 2, B / 3.44) / Math.tan(18.5 / GRAD) / mix(406, 416, p), d: 440, n: mix(.515, .54, p), q: mix(.07, .09, p), tag: .72 }));
    }
    if (name === 'kunden') { const r = this._wandMass(); return this._vorn({ ...this.wandOrt, z: r.z }, { D: TIEFE, hc: AUGE, pxm: r.pxm, u: r.u, v: r.v, seit: this.ruhig ? 0 : mix(-8, 0, p), tag: .84 }); }      // Die Wand steht still, nur die Landschaft dahinter zieht ein wenig
    return this._gerade(this.ruhig || y === undefined ? this.reihe.bei(0, B, name, p) : this.reihe.bei(y, B));
  }
  /** Massstab und Platz der Wechselwand im Bild */
  _wandMass() {
    const { B, H } = this, hk = this.hoch, o = this.frei.wandOben || 64, u = this.frei.wandUnten || H, oben = hk ? 30 : 16.8, unten = hk ? 2.1 : 2.5, br = hk ? 20.2 : 31.4, pxm = Math.min(.962 * B / br, (u - o - 12) / (oben - unten)), z = (oben + unten) / 2; return { pxm, z, u: .5, v: (o + u) / 2 / H };
  }
  /** Textfeld oder Bild der Wand in Bildpunkten, sobald die Kamera davor steht */
  textfeld(was = 'text') { const { pxm, z, u, v } = this._wandMass(), [l, un, b, h] = AUFBAU[this.hoch ? 'hoch' : 'breit'][was]; return { x: u * this.B + l * pxm, y: v * this.H - (un + h - z) * pxm, b: b * pxm, h: h * pxm }; }

  /** Dasselbe Feld, so wie die Kamera es gerade sieht: Damit haengt der Text schon waehrend der Anfahrt an der Wand */
  textfeldJetzt() { const [l, un, b, h] = AUFBAU[this.hoch ? 'hoch' : 'breit'].text, { x, y, w } = this.wandOrt, P = (a, z) => { const [u, v] = this.o.zeigen(x + Math.cos(w) * a, y + Math.sin(w) * a, z); return [u * this.B, v * this.H]; }, [x0, y0] = P(l, un + h), [x1, y1] = P(l + b, un); return { x: x0, y: y0, b: x1 - x0, h: y1 - y0 }; }

  // ---------- Weg freiraeumen
  _griff() {
    const { griff } = this.el, P = (e) => { const r = this.el.leinwand.getBoundingClientRect(), auf = e.pointerType === 'touch' ? 34 : 0; return this.o.boden((e.clientX - r.left) / r.width, (e.clientY - r.top - auf) / r.height); };
    griff.addEventListener('pointerdown', (e) => { if (this.phase !== 'offen') return; this.phase = 'zieht'; griff.setPointerCapture(e.pointerId); this.strich.beginnen(); this.strich.kraft.value = 1; this.h.hinweis = 0; this.melde('zieht'); e.preventDefault(); });
    griff.addEventListener('pointermove', (e) => { if (this.phase !== 'zieht') return; for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) if (this.strich.weiter(P(q))) { this._gezogen(); break; } });
    for (const t of ['pointerup', 'pointercancel']) griff.addEventListener(t, () => { if (this.phase !== 'zieht') return; if (this.strich.lang() > 46) this._gezogen(); else { this.phase = 'offen'; this.strich.kraft.value = 0; this.h.hinweis = 1; this.melde('zukurz'); } });
  }
  _gezogen() { this.linie = this.strich.g.drawRange.count / 6; this.strich.fertig(); this._stellen(); navigator.vibrate?.(18); this.phase = 'offen'; this.raeumen(); }
  /** Der Raeumer faehrt los */
  raeumen() { if (this.phase !== 'offen') return; this.phase = 'flug'; this.uhr = this.ruhig ? FLUG.dauer : 0; this.hof.malen(); this.neu = true; this.melde('flug'); }
  /** Flug abkuerzen: Die Tafel steht sofort da. Den Schneeschauer davor macht weg.js */
  fertig() { if (this.phase === 'flug') this.uhr = Math.max(this.uhr, FLUG.dauer - .02); }

  /** Die Skizze ist schon bekannt (Link oder neu geladen): Weg frei, Tafel frei, ohne Flug */
  sofort() { const h = this.h; this.phase = 'frei'; this.gezeigt = true; this.uhr = FLUG.dauer; this.stand = this.fahrt.lang; h.bau = h.weg.lang; for (const g of h.gaeste) g.s = g.w.lang; this.hof.malen(); this.neu = true; this.melde('gebaut'); }

  /** Bis hierher ist die Strasse frei: genau bis zum Schild */
  _frei() { return this.stand + 4.05 * (this.gross || 3.2); }
  /** Nur zum Pruefen: den Flug an der Stelle t (Sekunden) anhalten */
  halt(t) { this.takt = () => {}; this.phase = t >= FLUG.dauer ? 'frei' : 'flug'; this.uhr = t; this.stand = this._raeumer(t); this.h.bau = klemm(this._frei(), 0, this.h.weg.lang); this.hof.malen(); this.hof.frei(this._rutscht()); document.documentElement.dataset.strasse = t >= FLUG.text ? 'gebaut' : 'flug'; return 0; }
  /** Wie viel von der Tafel der Schnee im Flug schon freigibt */
  _rutscht() { return 1.02 * klemm((this.uhr - FLUG.rutscht) / 1.2); }
  /** Zeit vergeht. ort: Abschnitt im Bild { name, i, p, t }. Laeuft vor der Kamera, damit Bild und Raeumer zusammenpassen */
  takt(dt, { name, t, i = 0, p = 0 }) {
    const h = this.h, L = h.weg.lang, u = i === 0 ? t : i === 1 && !p && t ? t : 1; if (!this.ruhig) this.zeit += dt;                 // u: 0 am Anfang, 1 sobald der naechste Abschnitt da ist
    if (this.phase === 'offen') {                                                             // Nur gerollt, nicht geraeumt: Der Raeumer faehrt mit dem Rollen mit. Beim Zurueckrollen liegt der Schnee wieder da, und das Namensfeld wartet
      const a = this.ruhig ? +(u > .36) : weich((u - .06) / .62); this.stand = mix(LOS, this.fahrt.lang, a); h.bau = a ? Math.min(L, Math.max(h.vorab + .01, this._frei())) : h.vorab; if (!a) h.plan = 0;
      for (const g of h.gaeste) { const m = a ? Math.max(g.start, g.sj - 11 + Math.max(0, h.bau - 34) - g.abstand * .72) : g.start; if (g.s > m) { g.s = m; g.v = 0; } }
    }
    if (this.phase === 'flug') { this.uhr = u >= 1 ? FLUG.dauer : Math.min(FLUG.dauer, this.uhr + dt); this.stand = this._raeumer(this.uhr); if (this.uhr >= FLUG.nah) { h.bau = Math.min(L, this._frei()); h.plan = L + 40; } if (this.strich.kraft.value) this.strich.g.setDrawRange(0, Math.max(0, Math.floor((1 - (this.stand + 9) / L) * this.linie)) * 6); }   // Die gezogene Linie verschwindet unter dem Raeumer
    const kennt = (this.werte?.name || '').length > 1, soll = this.phase === 'frei' ? 1.02 : this.phase === 'flug' ? this._rutscht() : kennt && u >= 1 ? 1.02 : 0; if (soll && this.phase === 'offen') this.hof.malen();
    this.rut = this.phase === 'offen' && soll && name === 'kontakt' && !this.ruhig ? Math.min(soll, this.rut + dt / 1.5) : soll; this.hof.frei(this.rut); this.unruhig = this.phase === 'flug' || this.rut < soll;        // Wer seinen Namen erst unten schreibt, sieht den Schnee dort von der Tafel rutschen
    if (this.phase === 'flug' && this.uhr >= FLUG.text && !this.gezeigt) { this.gezeigt = this.neu = true; h.gaeste.forEach((g, i) => { g.s = this.ruhig ? g.w.lang : Math.max(g.s, g.w.lang - 44 - 33 * i); g.v = 9; });   // Der Weg ist frei: Die ersten Kunden biegen in den Hof ein
      this.melde('gebaut'); } if (this.phase === 'flug' && this.uhr >= FLUG.dauer) { this.phase = 'frei'; this.strich.kraft.value = 0; }
  }
  /** Ein Bild. teil: Abschnitt, netz: 0..1, weiss: 0..1 Uebergang ins weisse Blatt */
  bild(k, { teil, t = 0, p = 0, netz = 0, weiss = 0, gleich = false }, dt) {
    const h = this.h, o = this.o, el = this.el; this.stapf = Math.min(1, this.stapf + dt / .8); this.zw += ((this.zeilen > 1 ? 1 : 0) - this.zw) * (this.ruhig ? 1 : Math.min(1, dt * 5));   // zwei Zeilen brauchen vorn mehr Platz
    const flug = this.phase === 'flug', naheZiel = teil === 'start' && this.phase !== 'frei' && !(flug && this.uhr >= FLUG.hof) ? 1 - rampe(0, .4, t) : 0; this.nah = this.ruhig || flug ? naheZiel : this.nah + (naheZiel - this.nah) * Math.min(1, dt * 6);
    h.spurN.U.uNaK.value = (this.ruhig ? 1 : weich(this.stapf)) * this.nah; h.asphalt.uniforms.uT.value.x = teil === 'preis' || teil === 'fahrt' || teil === 'kontakt' ? -999 : this.wortX;
    this.netz.stand(netz, weich((k.y - 24) / 110), this.hoch, this.ruhig ? 0 : dt); if (h.uTa) h.uTa.value = 0; h.uLa.value = klemm(1.05 - k.tag * 2.2); o.tageszeit(k.tag); Object.assign(o.blick, k);
    const m = o.mEnde.uniforms; m.uSchaerfe.value.set(1 - k.fy, k.fb, k.fs * o.dpr * (this.H / 900), 1); m.uWeiss.value = Math.max(weiss, k.weiss);
    const an = teil !== 'start' && teil !== 'netz'; this.reihe.zeigen(this.hoch, this.B, { an, fahrt: teil !== 'kunden' || !t || p === 1, st: an && this._stand(k), gleich: gleich || this.ruhig }, dt); this.wand.schritt(this.ruhig ? 9 : dt);
    h.leerZiel = +(this.phase === 'flug'); h.schritt(this.zeit, this.ruhig && this.phase === 'frei' ? 0 : dt); this._raeumerStellen(k); o.zeichnen(this.zeit);
    if (teil === 'start' && (this.phase === 'offen' || this.phase === 'zieht') && !this.hoch) { const [x, y] = this.phase === 'zieht' ? this.strich.spitze : this.strich.tor, [u, w] = o.zeigen(x, y, 0); el.griff.style.transform = `translate(${u * this.B}px,${w * this.H}px)`; }
  }
  /** Raeumer auf seiner Strecke. Weit weg groesser, damit man ihn sieht, im Hof fast in echter Groesse */
  _raeumerStellen(k) {
    const h = this.h, W = this.fahrt, s = klemm(this.stand ?? LOS, 0, W.lang), [x, y, a] = W.bei(s), d = Math.hypot(x - k.x, y + k.z), nah = s > W.lang - 60, g = this.gross = klemm(d / 70, 1.35, nah ? 1.6 : 3.2); wagenschattenStellen(h, x, y, a, g, true); h.walze.position.set(x, 0, -y); h.walze.rotation.y = a; h.wSchatten.position.set(x + 2.4 * g / 2, .06, -y - .9 * g); h.wSchatten.rotation.y = nah ? a : .39; h.wSchatten.scale.setScalar(g / 2.6);
    h.walze.children[0].scale.setScalar(g); h.spray.scale.setScalar(g / 2.15); if (this.phase === 'flug' && this.uhr >= FLUG.nah) h.bau = Math.min(h.weg.lang, this._frei());
  }
}
