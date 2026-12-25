// Eigene Wege fuer die wichtigsten Leistungen. Jeder zweigt von einer echten Strasse ab oder kommt vom Bildrand, traegt ein gelbes Schild und fuehrt zum Hof. Auf jedem faehrt ein Kunde.
import { Mesh, Group, Vector3 } from 'three';
import { band, bandGeo, catmull, Weg } from './ort.js';
import { Teile, teilMat, pkw, ausBlick, FARBE } from './hof.js';
import { SPRACHE } from '#sprache';

const klemm = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), weich = (a, b, v) => { v = klemm((v - a) / (b - a)); return v * v * (3 - 2 * v); };
/** P: Verlauf. breit und hoch: Platz des Schildes am Rechner und am Handy (rechts, vorn). Am Handy stehen nur drei Schilder, dafuer gross genug zum Lesen */
const WEGE = [
  { P: [[-233, 329], [-206, 322], [-170, 314], [-132, 302], [-96, 288], [-62, 277], [-38, 270]], breit: [-160, 334], flach: [-89, 322], hoch: [-128, 392], lack: [176, 38, 30] },
  { P: [[49, 414], [40, 396], [37, 372], [35, 346], [30, 320], [23, 296]], breit: [90, 432], hoch: [92, 470], lack: [238, 238, 234] },
  { P: [[300, 220], [250, 236], [200, 246], [150, 250], [105, 254], [66, 260], [26, 266]], breit: [103, 284], lack: [36, 72, 112] },
  { P: [[150, 96], [132, 132], [106, 164], [78, 190], [52, 212], [32, 230], [17, 247]], breit: [86, 206], hoch: [62, 148], lack: [203, 156, 36] },
  { P: [[98, 328], [84, 337], [67, 334], [53, 318], [42, 300], [25, 283]], breit: [114, 354], lack: [62, 68, 74] },
];
const FORM = { b: 30, h: 12.6, u: 4, B: 1000, H: 420 }, BREIT = { ...FORM, k: 1.62 }, HOCH = { ...FORM, k: 4.1 };

/** Schrift in Schwarz auf Gelb wie ein deutscher Wegweiser, zwei Zeilen, damit die Buchstaben gross sind */
function malen(c, text) {
  const x = c.getContext('2d'), B = c.width, H = c.height; x.lang = SPRACHE; x.fillStyle = FARBE.gelb; x.fillRect(0, 0, B, H); x.strokeStyle = x.fillStyle = '#17181a'; x.lineWidth = H * .035; x.beginPath(); x.roundRect(H * .06, H * .06, B - H * .12, H * .88, H * .10); x.stroke(); x.textAlign = 'center'; x.textBaseline = 'middle'; x.letterSpacing = '0px';
  const w = text.split(' '); let Z = [text]; if (w.length > 1) { let best = 1e9; for (let i = 1; i < w.length; i++) { const l = [w.slice(0, i).join(' '), w.slice(i).join(' ')], n = Math.max(...l.map((t) => t.length)); if (n < best) { best = n; Z = l; } } }
  let g = H * (Z.length > 1 ? .40 : .56); do { x.font = `800 ${g}px "Sofia Sans"`; g *= .97; } while (Math.max(...Z.map((t) => x.measureText(t).width)) > B * .89); Z.forEach((t, i) => x.fillText(t, B / 2, H * (Z.length > 1 ? .31 + i * .41 : .54)));
}

export class Netz {
  constructor(o, h) {
    this.o = o; this.h = h; this.zeit = 0; this.s = WEGE.map((W) => {
      const w = new Weg(catmull(W.P.map((q) => ausBlick(...q)), 10)), b = 7.5, uB = { value: 0 }, m = h.asphalt.clone(); m.uniforms = { ...h.asphalt.uniforms, uBau: uB, uT: { value: new Vector3(-999, 1, 1) } }; m.fragmentShader = h.asphalt.fragmentShader.replace(/R = [\d.]+ \+ .*?;/, `R = ${(b / 2).toFixed(2)};`); h._netz(bandGeo(band(w.p, b + 4, .03)), m, -13);
      const bau = (M, ort) => { if (!ort) return null; const c = Object.assign(document.createElement('canvas'), { width: M.B, height: M.H }), T = new Teile(), g = new Group(), tex = h.textur(c), e = h.bildTafel(tex, 0, 0, 0, M.b, M.h, 0, { leucht: .5 }); o.welt.remove(e); e.position.set(0, M.u + M.h / 2, .3); g.add(e); T.quader(0, M.u - .2, 0, M.b + .4, M.h + .4, .4, '#dfe3e6'); for (const q of [-M.b * .32, M.b * .32]) T.quader(q, 0, -.1, .5, M.u + M.h, .5, '#7b8186', 7);
        const k = new Mesh(T.geo(), teilMat(o, false)); k.frustumCulled = false; g.add(k); const [x, y] = ausBlick(...ort); g.position.set(x, 0, -y); g.rotation.y = h.hof.w; g.visible = false; o.welt.add(g); return { g, c, tex }; };
      return { w, uB, breit: bau(BREIT, W.breit), hoch: bau(HOCH, W.hoch) };
    });
    h.netzS = this.s; this.autos = h._viele(pkw(), this.s.map(() => [0, -9999, 0, 1]), WEGE.map((W) => [...W.lack.map((v) => v / 255), 0]), '', true);
  }
  /** Handy quer: Die Textkarte reicht hoch, deshalb rueckt das linke Schild daneben */
  lage(flach) { this.s.forEach((s, i) => { const W = WEGE[i]; if (!W.flach) return; const [x, y] = ausBlick(...(flach ? W.flach : W.breit)); s.breit.g.position.set(x, 0, -y); }); }
  /** Fuenf Suchen, dieselbe Reihenfolge wie die Wege. Am Handy bekommen die drei wichtigsten ein Schild */
  namen(liste) { let n = 0; this.s.forEach((s, i) => { malen(s.breit.c, liste[i]); s.breit.tex.needsUpdate = true; if (s.hoch) { malen(s.hoch.c, liste[n++]); s.hoch.tex.needsUpdate = true; } }); }
  /** p 0..1: wie weit die Wege geraeumt sind. oben 0..1: Kamera hoch ueber dem Ort, dann sind Schilder und Autos groesser */
  stand(p, oben, hoch, dt) {
    this.zeit += dt; this.s.forEach((s, i) => {
      const L = s.w.lang, q = weich(i * .10, i * .10 + .5, p); s.uB.value = q * (L + 1) - .5 * (1 - q); if (this.h.netzWall) this.h.netzWall[i].visible = s.uB.value > 2; const h = weich(i * .10 - .02, i * .10 + .14, p);
      for (const [k, M] of [['breit', BREIT], ['hoch', HOCH]]) if (s[k]) { const an = h > .002 && (k === 'hoch') === hoch; s[k].g.visible = an; if (an) s[k].g.scale.setScalar(Math.max(.001, h + Math.sin(h * Math.PI) * .08) * (.3 + (M.k * (hoch ? 1 : s[k].g.position.distanceTo(this.o.kamera.position) / 400) - .3) * oben)); }   // weit weg groesser: So sind alle fuenf gleich gut zu lesen
      const v = 15, a = ((this.zeit + i * 3.7) * v) % (L + 46), [x, y, r] = s.w.bei(klemm(a, 0, L)), da = p > .02 && a > 1 && a < L - 3 && a < s.uB.value - 9; this.autos.i.set([x + Math.sin(r) * 1.5, da ? y - Math.cos(r) * 1.5 : -9999, r, (hoch ? 4.2 : 2.3) * Math.min(1, a / 14, (L - 3 - a) / 14)], i * 4);
    }); this.autos.ai.needsUpdate = true; this.autos.e.visible = p > .02;
  }
}
