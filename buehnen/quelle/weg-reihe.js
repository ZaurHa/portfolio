// Die Reihe links neben dem Hof: Wechselwand, Preismast und drei Schilder stehen nebeneinander, alle mit dem Gesicht nach vorn, dahinter Wald und Berge.
// Die Kamera gleitet auf einer Schiene davor entlang und endet vor der eigenen Tafel. Sie dreht sich nie, und nichts laeuft im Bild zurueck.
import { Mesh } from 'three';
import { Teile, teilMat, ausBlick, HOF } from './hof.js';
import { TAFEL } from './weg-hof.js';
import { AUFBAU } from './weg-wand.js';
import { SCHILD } from './weg-schilder.js';
import { tafelschatten } from './weg-schatten.js';
import { klemm, mix, sacht, weich, schiene } from './weg-plan.js';

/** Meter von der Kamera bis zur Reihe, und ihre Augenhoehe */
export const TIEFE = 62, AUGE = 6;
/** Vor einem Halt ist die Kamera nur so schnell wie dieser Anteil vom Schnitt, sie bleibt aber nie ganz stehen */
const BREMSE = .5;
/** So weit hinten steht die Reihe (Hofkoordinaten). Zieht der Besucher seine Strasse mitten hindurch, rueckt sie auf den naechsten freien Platz */
const PLATZ = [263, 250, 277, 238, 226];
/** Von der Wand zum Mast faehrt die Kamera erst zur Seite und steigt erst ab diesem Anteil des Wegs. Sonst schoebe sich die Website des Kunden am Handy unter die Ueberschrift */
const STEIGT = { breit: .6, hoch: .54 };
/** Linke Hauswand, halbe Breite von Wand (quer, hochkant), Mast und Schild, Luft zum Bildrand */
const HAUS = -34, HALB = { breit: 15.6, hoch: 10.1, mast: 4.05, schild: 5.85 }, LUFT = .35, TAFELTIEFE = 270 + TAFEL.v;

export class Reihe {
  constructor(o, h, wand, schilder) {
    Object.assign(this, { o, h, wand, schilder, w: HOF.w, tiefe: PLATZ[0], hub: 0, nah: false }); this.schatten = Array.from({ length: 5 }, () => tafelschatten(o));
    const T = new Teile(); for (const q of [-2.9, 2.9]) T.quader(q, -1, 0, .5, 1.02, .7, '#565c61', 7); this.beine = new Mesh(T.geo(), teilMat(o, false)); this.beine.frustumCulled = false; h.mastG.add(this.beine);      // hochkant steht der Mast auf laengeren Beinen
  }
  /** Plaetze und Kamera aus dem Fenster rechnen. Steht die Kamera vor einem Stueck, ist der Nachbar links ganz im Bild oder ganz draussen.
   *  B, H: Fenster. frei: Platz zwischen den Texten. wand und hof: Massstab { pxm, z, v } und { pxm, u, v } */
  stellen({ B, H, hoch: hk, frei: f, wand: W0, hof: A }) {
    this.steigt = STEIGT[hk ? 'hoch' : 'breit']; const s = W0.pxm, W = B / s, F = s * TIEFE, kopf = f.kopf || 64, titel = f.fahrt || kopf + .08 * H, D = TAFELTIEFE - (this._platz() - TIEFE), hof = { X: -16 - (A.u - .5) * B / A.pxm, F: A.pxm * D, cy: A.v * H + (TAFEL.z + TAFEL.h / 2 - AUGE) * A.pxm, tag: 1 };
    // uM, uE: Platz des Mastes im Bild, wenn der Preis kommt und wenn er geht. Dazwischen zieht er langsam. uS: Platz der Schilder
    const hW = hk ? HALB.hoch : HALB.breit, [uM, uE] = hk ? [.55, .45] : [.80, .67], uS = hk ? .5 : .625, cyW = W0.v * H + (W0.z - AUGE) * s; let kM, kS, cyM, cyS, lift = 0;
    if (hk) {                                                                              // hochkant: Mast im Fenster ueber der Karte, Wald und Berge schauen gerade noch darueber. Schilder gross zwischen Ueberschrift und unterem Rand, aber nie tiefer als der Horizont am Mast: So steigt das Bild auf der ganzen Fahrt nur in eine Richtung
      const [o, u] = f.preis || [kopf + 4, .57 * H], platz = H - 54 - titel, fuss = (y) => titel + y + (12.6 * kS - AUGE) * s; cyM = u - .008 * H; const unten = AUGE + (cyM - u + 10) / s, oben = AUGE + (cyM - o - 8) / s; kM = klemm((oben - unten) / 15.4, .3, .9 * W / 8); lift = Math.max(0, unten - 1.3 * kM);
      kS = Math.min(.94 * W / 11.6, (platz - .03 * H) / 12.6 / s); kS = Math.min(kS, Math.max(.82 * kS, ((cyM - titel - 8) / s + AUGE) / 12.6)); cyS = Math.max(fuss(8), klemm(fuss(.45 * (platz - 12.6 * kS * s)), Math.min(cyM, hof.cy), Math.max(cyM, hof.cy)));
    } else { cyM = cyS = Math.min(cyW, .965 * H - AUGE * s); kM = Math.min(1, (.92 * H - kopf) / 16.9 / s); kS = Math.min(1, (.965 * H - titel - 12) / 12.7 / s); }
    const hM = HALB.mast * kM, hS = HALB.schild * kS, l = LUFT, d = hk ? W / 2 + hS + l : Math.max(2 * hS + 1.2, Math.min(17, uS * W - hS - l)), s3 = Math.min(hof.X - B / hof.F * TIEFE / 2 - hS - l, HAUS - (1 - uS) * W * D / TIEFE - l);      // Schild 3: vom Haus aus nicht mehr zu sehen, und umgekehrt
    const S = [s3 - 2 * d, s3 - d, s3], m = S[0] - Math.max(hM + uS * W, hS + (1 - uM) * W) - l, w = m - Math.max(hW + uM * W, hM + W / 2) - l; this.r = { wand: w, mast: m, schilder: S }; this.mastLinks = m - hM;
    this.halte = [{ X: w, F, cy: cyW, tag: .84 }, ...[uM, uE].map((u) => ({ X: m - (u - .5) * W, F, cy: cyM, tag: .87 })), ...S.map((x, i) => ({ X: x - (uS - .5) * W, F, cy: cyS, tag: .89 + i * .03 })), hof];
    // Aufstellen
    const t = this.tiefe, K = (r) => ausBlick(r, t), [wx, wy] = K(w), [mx, my] = K(m), G = this.h.mastG; this.wand.stellen({ x: wx, y: wy, w: this.w }); G.position.set(mx, lift, -my); G.rotation.y = this.w; G.scale.setScalar(kM); this.beine.scale.y = Math.max(.001, lift / kM); this.beine.visible = lift > .01; this.mast = { x: mx, y: my, z: lift + 9 * kM, w: this.w }; this.schilder.stellen(S.map(K), this.w, kS);
    const Q = AUFBAU[hk ? 'hoch' : 'breit'], rahmen = ([x, y, b, h]) => [x - .44, x + b + .44, y - .34, y + h + .8], { b, h: ho, z, luecke } = SCHILD, k = (R, q, y = 0) => R.map(([a, e, u, o]) => [a * q, e * q, u && u * q + y, o * q + y]);
    this.schatten[0].stellen(wx, wy, this.w, [rahmen(Q.bild), rahmen(Q.text), ...Q.posten.map((x) => [x - .45, x + .45, 0, 3.2])]); this.schatten[1].stellen(mx, my, this.w, k([[-4, 4, 1.3, 16.7], [-3.25, -2.55, 0, 1.3], [2.55, 3.25, 0, 1.3]], kM, lift));
    S.forEach((x, i) => { const [a, e] = K(x); this.schatten[2 + i].stellen(a, e, this.w, k([[-b / 2, b / 2, z, z + ho], [-b / 2, b / 2, z + ho + luecke, z + 2 * ho + luecke + .3], [-b * .34 - .14, -b * .34 + .14, 0, z], [b * .34 - .14, b * .34 + .14, 0, z], [-b / 2, b / 2, z + ho, z + ho + luecke * .4]], kS)); });
  }
  /** Freier Platz fuer die Reihe: Kein Fuss steht auf der eigenen Strasse */
  _platz() {
    const W = this.h.weg, r = this.r; if (!r || this.fuer === W) return this.tiefe; this.fuer = W; const P = []; for (let s = 0; s < W.lang; s += 5) P.push(W.bei(s)); const orte = [r.wand - 13, r.wand - 5, r.wand + 6, r.mast - 3, r.mast + 3, ...r.schilder.flatMap((x) => [x - 4, x + 4])];
    const frei = (t) => orte.every((q) => { const [x, y] = ausBlick(q, t); return P.every(([a, b]) => Math.hypot(a - x, b - y) > 11); }); return this.tiefe = PLATZ.find(frei) ?? PLATZ[0];
  }
  /** Fahrplan: auf welcher Rollhoehe die Kamera vor welchem Stueck steht. ab: Abschnitte aus dem Plan */
  fahrplan(ab) {
    const a = Object.fromEntries(ab.map((x) => [x.name, x])), n = this.halte.length - 4, f = a.fahrt; if (!f || !a.kontakt) return;
    this.Y = [a.kunden.bis, a.preis.von, a.preis.bis, ...Array.from({ length: n }, (_, i) => mix(f.von, f.bis, i / (n - 1))), a.kontakt.von]; this.X = schiene(this.Y, this.halte.map((q) => q.X), BREMSE);
  }
  /** Kamera auf der Rollhoehe y: { r, f, h, F, cx, cy, tag }. name und p: ohne Rollhoehe genau vor diesem Stueck (weniger Bewegung) */
  bei(y, B, name, p) {
    const P = this.halte, L = P.length - 1, x = !name ? this.X(y) : name === 'preis' ? (P[1].X + P[2].X) / 2 : P[name === 'fahrt' ? 3 + Math.round(p * (L - 4)) : L].X; let j = 0; while (j < P.length - 2 && x > P[j + 1].X) j++; const a = P[j], b = P[j + 1], u = sacht((x - a.X) / (b.X - a.X)), v = j || name ? u : sacht(((y - this.Y[0]) / (this.Y[1] - this.Y[0]) - this.steigt) / (1 - this.steigt));
    return { r: x, f: this.tiefe - TIEFE, h: AUGE, F: a.F * (b.F / a.F) ** u, cx: B / 2, cy: mix(a.cy, b.cy, v), tag: mix(a.tag, b.tag, u) };
  }
  /** Was steht gerade da? Die Wand stellt sich beim Anflug auf (nach der Uhr), Mast und Schilder kommen erst dazu, wenn sie ausserhalb des Bildes stehen. So taucht nichts ploetzlich auf.
   *  an: Wand soll stehen. fahrt: Kamera ist auf der Schiene. st: Stand der Kamera beim Anflug */
  zeigen(hoch, B, { an, fahrt, st, gleich }, dt) {
    this.hub = gleich ? +an : klemm(this.hub + (an ? dt : -dt) / .5); const v = weich(this.hub), da = this.hub > 0, rest = da && (fahrt || !!st && st.cx + (this.mastLinks - st.r) * st.F / (this.tiefe - st.f) > B);
    this.wand.hub(v); this.wand.zeigen(hoch, da); this.schatten[0].hub(v); this.schatten[0].visible = da; this.h.mastG.visible = rest; this.schilder.zeigen(rest); for (let i = 1; i < 5; i++) this.schatten[i].visible = rest;
  }
}
