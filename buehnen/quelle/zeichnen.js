// Die eigene Strasse: Der Finger zieht eine Lichtlinie ueber das Feld, daraus wird ein fahrbarer Verlauf.
import { Mesh, BufferGeometry, BufferAttribute, DynamicDrawUsage, DoubleSide } from 'three';
import { catmull } from './ort.js';
const ab = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** gleiche Abstaende entlang der Linie */
export function gleich(P, d) { const r = [P[0]]; let rest = d; for (let i = 1; i < P.length; i++) { let a = P[i - 1]; let l = ab(a, P[i]); while (l >= rest && l > 0) { a = mix(a, P[i], rest / l); r.push(a); l = ab(a, P[i]); rest = d; } rest -= l; } if (ab(r.at(-1), P.at(-1)) > d * .35) r.push(P.at(-1)); else r[r.length - 1] = P.at(-1); return r; }

/** Gezogene Punkte (Hof -> Hauptstrasse) werden zum Verlauf (Hauptstrasse -> Hof): glatt, kein Knick enger als etwa 14 m, rechtwinklig angeschlossen */
export function verlauf(roh, tor, aus, muendung, normal) {
  const d = 6, w = (i) => [muendung[0] + normal[0] * i, muendung[1] + normal[1] * i], v = (i) => [tor[0] + aus[0] * i, tor[1] + aus[1] * i];
  const innen = roh.filter((p) => ab(p, tor) > 26 && ab(p, muendung) > 30); let P = gleich([v(0), v(12), v(22), ...innen, w(24), w(12), w(0)], d); const fest = 3;
  const glatt = (t, wo) => { const Q = P.map((p) => p); for (let i = fest; i < P.length - fest; i++) if (!wo || wo[i]) Q[i] = mix(P[i], mix(P[i - 1], P[i + 1], .5), t); P = Q; };
  for (let i = 0; i < 7; i++) glatt(.6); P = gleich(P, d);
  for (let r = 0; r < 90; r++) { const eng = new Uint8Array(P.length); let n = 0; for (let i = 1; i < P.length - 1; i++) { const a = Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]), b = Math.atan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0]); if (Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))) > .40) { n++; for (let k = -3; k <= 3; k++) if (P[i + k]) eng[i + k] = 1; } } if (!n) break; glatt(.7, eng); if (r % 6 === 5) P = gleich(P, d); }
  return catmull(P.reverse(), 4);
}

export class Strich {
  constructor(o, h) {
    this.o = o; this.h = h; this.max = 700; this.P = []; this.kraft = { value: 0 }; const n = this.max, g = this.g = new BufferGeometry(), x = new Uint32Array((n - 1) * 6); for (let i = 1; i < n; i++) { const m = i * 2; x.set([m - 2, m, m - 1, m - 1, m, m + 1], (i - 1) * 6); }
    this.p = new BufferAttribute(new Float32Array(n * 6), 3).setUsage(DynamicDrawUsage); this.u = new BufferAttribute(new Float32Array(n * 4), 2).setUsage(DynamicDrawUsage); g.setAttribute('position', this.p); g.setAttribute('uv', this.u); g.setIndex(new BufferAttribute(x, 1)); g.setDrawRange(0, 0); this.uL = { value: 0 };
    const m = o.mat({ side: DoubleSide, transparent: true, depthTest: false, depthWrite: false, uniforms: { uL: this.uL, uK: this.kraft }, vertexShader: `varying vec3 vW; varying vec2 vUv; void main(){ vUv = uv; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,
      fragmentShader: /* glsl */ `varying vec3 vW; varying vec2 vUv; uniform float uL, uK; void main(){ float x = abs(vUv.x), s = vUv.y, w = max(fwidth(vUv.x), .01), n = n2(vW.xz * 1.9);
        float m = smoothstep(1.15 + w, 1.15 - w, x), r = smoothstep(.55 + w, .55 - w, abs(x - 6.1)) * step(fract(s / 7. - uZeit * .5), .6), f = smoothstep(7., 5.6, x) * .16, k = exp(-pow(max(uL - s, 0.) / 26., 2.));
        float a = max(max(m * (.82 + .18 * n), r * .75), f) * uK; vec3 c = mix(vec3(1.9, 1.62, 1.1), vec3(5.2, 3.9, 1.9), k * m);
        #ifdef WINTER
        c = mix(vec3(1.25, .30, .015), vec3(2.6, .85, .06), k * m);
        #endif
 gl_FragColor = vec4(dunst(c, vW), min(a, 1.)); }` });
    this.e = new Mesh(g, m); this.e.frustumCulled = false; this.e.renderOrder = -11.5; o.flach.add(this.e);
    const ns = h.linien.NS.w; this.ns = []; for (let s = 0; s < ns.lang; s += 2) { const [a, b, r] = ns.bei(s); this.ns.push([a, b, r, s]); }
    const L = h.weg.lang, [tx, ty] = h.weg.bei(L), [ux, uy] = h.weg.bei(L - 12), l = Math.hypot(ux - tx, uy - ty); this.tor = [tx, ty]; this.aus = [(ux - tx) / l, (uy - ty) / l];
  }
  /** naechster Punkt der Hauptstrasse, nur im sinnvollen Abschnitt */
  haupt(p) { let b = 1e9, q = null; for (const n of this.ns) { if (n[3] < (this.o.winter ? 490 : 420) || n[3] > this.ns.at(-1)[3] - 560) continue; const d = (n[0] - p[0]) ** 2 + (n[1] - p[1]) ** 2; if (d < b) { b = d; q = n; } } return [q, Math.sqrt(b)]; }
  lang() { let l = 0; for (let i = 1; i < this.P.length; i++) l += ab(this.P[i], this.P[i - 1]); return l; }
  beginnen() { this.P = [this.tor, [this.tor[0] + this.aus[0] * 8, this.tor[1] + this.aus[1] * 8]]; this.weich = [...this.P]; this._netz(); }
  /** Neuer Punkt unter dem Finger. Liefert true, sobald die Hauptstrasse erreicht ist */
  weiter(p) {
    if (!p || this.lang() > 1150) return false; const a = this.P.at(-1), l = ab(a, p); if (l < 2.2) return false; const n = Math.ceil(l / 4);
    for (let i = 1; i <= n; i++) { const q = mix(a, p, i / n), [m, d] = this.haupt(q); if (d < 13 && ab(q, this.tor) > 60) { this.P.push([m[0], m[1]]); this._netz(); return true; } if (i === n || l > 12) this.P.push(q); }
    this._netz(); return false;
  }
  _netz() {
    let Q = gleich(this.P, 3.2); for (let r = 0; r < 4; r++) Q = Q.map((q, i) => (i && i < Q.length - 1 ? mix(q, mix(Q[i - 1], Q[i + 1], .5), .6) : q)); Q = Q.slice(0, this.max); let l = 0; const p = this.p.array, u = this.u.array;
    Q.forEach((q, i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], d = ab(a, b) || 1, nx = -(b[1] - a[1]) / d * 7, ny = (b[0] - a[0]) / d * 7; if (i) l += ab(q, Q[i - 1]); p.set([q[0] - nx, .04, -(q[1] - ny), q[0] + nx, .04, -(q[1] + ny)], i * 6); u.set([-7, l, 7, l], i * 4); });
    this.p.needsUpdate = this.u.needsUpdate = true; this.g.setDrawRange(0, Math.max(0, Q.length - 1) * 6); this.uL.value = l; this.spitze = Q.at(-1);
  }
  /** Linie steht: fehlendes Stueck ergaenzen, glaetten, Strasse neu verlegen */
  fertig() {
    const e = this.P.at(-1), [m] = this.haupt(e), nah = (this.tor[0] - m[0]) * Math.sin(m[2]) - (this.tor[1] - m[1]) * Math.cos(m[2]) > 0 ? 1 : -1, n = [Math.sin(m[2]) * nah, -Math.cos(m[2]) * nah];
    const P = verlauf(this.P, this.tor, this.aus, [m[0], m[1]], n); this.h.neueStrasse(P); return P;
  }
}
