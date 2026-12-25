// Alles, was sich bewegt oder gebaut wird: Zufahrt, Walze, Hof, Autos, Laternen, Tafeln, Preismast
import { Mesh, Group, BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute, DynamicDrawUsage, PlaneGeometry, CanvasTexture, Texture, Vector2, Vector3, DoubleSide, CustomBlending, DstColorFactor, OneFactor, AddEquation, LinearMipmapLinearFilter, NoColorSpace } from 'three';
import { band, bandGeo, catmull, Weg, haus, glsl, V_WELT } from './ort.js';
import { pflug, waelle, spray, rauch, namensspur } from './winter.js';
import { suche } from './entwurf.js';
import { blob } from './basis.js';
import { WORT, SPRACHE } from '#sprache';

export const FARBE = { blau: '#00589c', gelb: '#f5b500', weiss: '#f3f1ea', schwarz: '#26282a', orange: '#e35d12', rot: '#c4231c' };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const klemm = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), weich = (a, b, v) => { v = klemm((v - a) / (b - a)); return v * v * (3 - 2 * v); };

/** Koerper aus Quadern, Kegelstuempfen und Walzen in einem Netz. code: 0 matt, 1 warmes Licht, 2 vorn, 3 hinten, 4 Blinker, 5 Glas, 6 Rundumlicht, 7 Metall, 9 Lack der Instanz */
export class Teile {
  constructor() { this.p = []; this.n = []; this.f = []; }
  flaeche(e, n, c, code) { for (const i of [0, 1, 2, 0, 2, 3]) { this.p.push(...e[i]); this.n.push(...n); this.f.push(...c, code); } }
  /** Kegelstumpf mit rechteckigem Grund (x laengs, z quer), oben verschoben um dx */
  stumpf(cx, y0, cz, bx, bz, tx, tz, h, farbe, code = 0, dx = 0, w = 0) {
    const c = hex(farbe), C = Math.cos(w), S = Math.sin(w), R = ([x, y, z]) => [cx + x * C + z * S, y, cz - x * S + z * C], a = [[-bx / 2, y0, bz / 2], [bx / 2, y0, bz / 2], [bx / 2, y0, -bz / 2], [-bx / 2, y0, -bz / 2]].map(R), b = [[dx - tx / 2, y0 + h, tz / 2], [dx + tx / 2, y0 + h, tz / 2], [dx + tx / 2, y0 + h, -tz / 2], [dx - tx / 2, y0 + h, -tz / 2]].map(R);
    const N = (p, q, r) => { const u = q.map((v, i) => v - p[i]), v = r.map((k, i) => k - p[i]), m = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...m) || 1; return m.map((k) => k / l); };
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, e = [a[i], a[j], b[j], b[i]]; this.flaeche(e, N(e[0], e[1], e[2]), c, code); } this.flaeche(b, [0, 1, 0], c, code); this.flaeche([a[3], a[2], a[1], a[0]], [0, -1, 0], c, code); return this;
  }
  quader(cx, y0, cz, x, h, z, farbe, code = 0, w = 0) { return this.stumpf(cx, y0, cz, x, z, x, z, h, farbe, code, 0, w); }
  /** liegende Walze quer zur Fahrt */
  walze(cx, cy, cz, r, l, farbe, code = 0, n = 12) { const c = hex(farbe); for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832, P = (w, z) => [cx + Math.cos(w) * r, cy + Math.sin(w) * r, cz + z], m = (a + b) / 2; this.flaeche([P(a, l / 2), P(b, l / 2), P(b, -l / 2), P(a, -l / 2)], [Math.cos(m), Math.sin(m), 0], c, code); for (const s of [1, -1]) { this.p.push(cx, cy, cz + s * l / 2, ...P(s > 0 ? a : b, s * l / 2), ...P(s > 0 ? b : a, s * l / 2)); this.n.push(0, 0, s, 0, 0, s, 0, 0, s); for (let k = 0; k < 3; k++) this.f.push(...c.map((v) => v * .72), code); } } return this; }
  geo(inst) { const g = inst ? new InstancedBufferGeometry() : new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(this.p), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(this.n), 3)); g.setAttribute('f', new BufferAttribute(new Uint8Array(this.f), 4)); return g; }
}
const FRAG = /* glsl */ `varying vec3 vW, vN; varying vec4 vF; varying vec2 vI; uniform float uAn, uKraft;
  void main(){ vec3 n = normalize(vN), v = normalize(vW - cameraPosition); if (dot(n, v) > 0.) n = -n; int k = int(vF.a + .5); vec3 a = pow(vF.rgb, vec3(2.2)); float ao = .55 + .45 * smoothstep(-.3, 2.2, vW.y); vec3 lt = vec3(0.);
    if (k == 1) lt = vec3(3.4, 1.95, .85) * uAn * uKraft; else if (k == 2) { lt = vec3(9., 7.6, 5.6) * (.55 + uNacht); a = vec3(.6); } else if (k == 3) { lt = vec3(2.6, .10, .05) * (.35 + uNacht * .9 + vI.y * 2.2); a = vec3(.25,.01,.01); }
    else if (k == 4) { a = vec3(.35, .12, .02); lt = vec3(9., 3.1, .15) * vI.x * step(.5, fract(uZeit * 1.55)); } else if (k == 6) { a = vec3(.5, .2, .02); lt = vec3(10., 3.6, .2) * smoothstep(.72, 1., sin(uZeit * 7.)); }
    
    #ifdef DECKE
    if (k == 0 || k == 7) a = mix(a, WEISS, smoothstep(.55, .82, vN.y + (n2(vW.xz * 1.9) - .5) * .25));
    #endif
    float sch = schatten(vW, n); vec3 c = licht(a, n, sch, ao); if (k == 5 || k == 9 || k == 7) { float fr = (k == 5 ? .10 : .05) + .75 * pow(1. - abs(dot(n, v)), 4.); vec3 r = reflect(v, n); c = mix(c, himmel(r) , fr); c += uSF * pow(max(dot(r, uSonne), 0.), 60.) * sch * (k == 7 ? 1.2 : 2.2); }
    gl_FragColor = vec4(dunst(c + lt, vW), 1.); }`;
export const teilMat = (o, inst, extra = '', decke = !inst && o.winter) => o.mat({ side: DoubleSide, ...(decke ? { defines: { DECKE: 1 } } : {}), uniforms: { uAn: o.uAn, uKraft: { value: 1 }, uBau: o.uBau, uPlan: o.uPlan || (o.uPlan = { value: 0 }) }, fragmentShader: FRAG,
  vertexShader: inst ? /* glsl */ `attribute vec4 f, i, j; uniform float uBau, uPlan; varying vec3 vW, vN; varying vec4 vF; varying vec2 vI;
    void main(){ float c = cos(i.z), s = sin(i.z); mat3 R = mat3(c, 0., -s, 0., 1., 0., s, 0., c); vec3 p = position * abs(i.w); ${extra} vN = R * normal; vW = R * p + vec3(i.x, 0., -i.y); vF = f.a > 8.5 ? vec4(j.rgb, 9.) : f; vF.rgb = f.a > 8.5 ? j.rgb : f.rgb / 255.; vI = vec2(mod(j.a, 2.), step(1.5, j.a)); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`
    : /* glsl */ `attribute vec4 f; varying vec3 vW, vN; varying vec4 vF; varying vec2 vI; void main(){ vF = vec4(f.rgb / 255., f.a); vI = vec2(0.); vN = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }` });

/** Karosserie aus Laengsprofil x -> [Oberkante, halbe Breite, Unterkante], Glas nach Feldern */
function karosserie(b, S, { gurt = .90, dach = .64, glasSeite = [], glasVorn = [], glasHinten = [] }) {
  const n = 8, G = S.map(([x, yo, hb, yu]) => { const g = Math.min(gurt, yo), z = Math.max(0, Math.min(1, (yo - gurt) / .42)), rd = hb * (1 - z) + dach * z; return [[0, yu], [hb * .86, yu], [hb, yu + .15], [hb * 1.015, (yu + g) / 2 + .05], [hb * .975, g], [rd * .985 + (1 - z) * -.10, yo - .055 * (1 - z * .3)], [rd * .72, yo - .008], [0, yo]].map(([q, y]) => [x, y, q]); });
  const N = G.map((r, i) => r.map((_, j) => { const a = G[Math.max(0, i - 1)][j], c = G[Math.min(S.length - 1, i + 1)][j], d = r[Math.max(0, j - 1)], e = r[Math.min(n - 1, j + 1)], u = c.map((v, k) => v - a[k]), v = e.map((q, k) => q - d[k]); let m = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...m) || 1; m = m.map((k) => k / l); const p = r[j]; if (m[2] * p[2] + m[1] * (p[1] - .7) < 0) m = m.map((k) => -k); if (i === 0) m = [.8, m[1] * .5, m[2] * .5]; if (i === S.length - 1) m = [-.8, m[1] * .5, m[2] * .5]; return m; }));
  const lack = [255, 255, 255], glas = hex('#12161a'); for (let i = 0; i < S.length - 1; i++) for (let j = 0; j < n - 1; j++) { const xm = (S[i][0] + S[i + 1][0]) / 2, im = (l) => l.some(([a, c]) => xm < a && xm > c), g = (j === 4 && im(glasSeite)) || (j >= 5 && (im(glasVorn) || im(glasHinten))) || (j === 4 && im(glasVorn) && false); for (const m of [1, -1]) { const E = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]; for (const k of [0, 1, 2, 0, 2, 3]) { const [a, c] = E[k], p = G[a][c], q = N[a][c]; b.p.push(p[0], p[1], p[2] * m); b.n.push(q[0], q[1], q[2] * m); b.f.push(...(g ? glas : lack), g ? 5 : 9); } } }
  for (const [i, s] of [[0, 1], [S.length - 1, -1]]) for (const m of [1, -1]) for (let j = 1; j < n - 1; j++) for (const p of [G[i][0], G[i][j], G[i][j + 1]]) { b.p.push(p[0], p[1], p[2] * m); b.n.push(s, .1, 0); b.f.push(...lack, 9); }
}
const rad = (b, x, r, hb) => { for (const m of [1, -1]) { b.walze(x, r + .03, m * (hb - .10), r + .075, .235, '#0a0b0c', 0, 14); b.walze(x, r, m * (hb - .08), r, .235, '#17181a', 0, 14); b.walze(x, r, m * (hb - .075), r * .64, .245, '#9da2a6', 7, 10); b.walze(x, r, m * (hb - .072), r * .20, .25, '#33363a', 0, 6); } };
export function pkw() { const b = new Teile(); karosserie(b, [[2.16, .60, .70, .30], [2.10, .72, .80, .24], [1.92, .80, .87, .22], [1.45, .875, .90, .22], [1.02, .93, .905, .22], [.98, .95, .905, .22], [.30, 1.38, .91, .22], [.24, 1.405, .91, .22], [-.10, 1.45, .91, .22], [-.17, 1.455, .91, .22], [-.86, 1.43, .905, .22], [-1.02, 1.415, .90, .22], [-1.12, 1.40, .90, .22], [-1.74, 1.05, .89, .22], [-1.80, 1.02, .885, .22], [-2.02, .93, .86, .24], [-2.12, .82, .80, .28], [-2.16, .58, .72, .34]], { gurt: .93, dach: .62, glasSeite: [[.62, -.08], [-.17, -1.02]].map(([a, c]) => [a + .2, c]), glasVorn: [[.98, .28]], glasHinten: [[-1.12, -1.75]] });
  rad(b, 1.36, .325, .93); rad(b, -1.33, .325, .93); for (const z of [1, -1]) { b.stumpf(2.02, .66, z * .60, .22, .40, .16, .36, .12, '#ffffff', 2); b.stumpf(-2.04, .74, z * .66, .20, .30, .16, .28, .15, '#aa1111', 3); b.quader(.80, .96, z * .98, .13, .13, .17, '#ffffff', 9); } b.quader(2.13, .36, 0, .06, .16, .90, '#15171a'); b.quader(-2.15, .60, 0, .03, .11, .50, '#e8e8e2'); b.quader(2.17, .50, 0, .02, .10, .46, '#e8e8e2'); b.quader(1.95, .70, .84, .20, .09, .06, '#ff8800', 4); b.quader(-1.98, .80, .85, .16, .10, .06, '#ff8800', 4); return b; }
function bus() { const b = new Teile(); karosserie(b, [[2.62, .72, .80, .34], [2.56, .92, .90, .28], [2.36, 1.04, .955, .26], [2.02, 1.14, .975, .26], [1.98, 1.18, .975, .26], [1.36, 1.86, .98, .26], [1.28, 1.93, .98, .26], [1.0, 1.99, .98, .26], [.55, 2.02, .98, .26], [.47, 2.02, .98, .26], [-1.2, 2.04, .98, .26], [-2.5, 2.02, .97, .28], [-2.60, 1.94, .95, .34], [-2.64, .8, .93, .42]], { gurt: 1.12, dach: .86, glasSeite: [[1.72, .55]], glasVorn: [[1.98, 1.36]] });
  rad(b, 1.62, .36, 1.0); rad(b, -1.52, .36, 1.0); for (const z of [1, -1]) { b.stumpf(2.48, .82, z * .72, .22, .30, .16, .26, .17, '#ffffff', 2); b.quader(-2.63, .74, z * .84, .06, .52, .15, '#aa1111', 3); b.quader(1.72, 1.22, z * 1.06, .15, .30, .20, '#1a1c1f'); } b.quader(2.61, .44, 0, .05, .20, 1.1, '#15171a'); b.quader(-2.66, .62, 0, .02, .11, .5, '#e8e8e2'); b.quader(2.44, .84, .93, .18, .13, .06, '#ff8800', 4); b.quader(-2.6, 1.34, .95, .12, .14, .06, '#ff8800', 4); return b; }
function pkw_alt() { const b = new Teile(); for (const x of [1.36, -1.36]) for (const z of [.76, -.76]) b.walze(x, .33, z, .33, .24, '#16171a', 0, 9); b.stumpf(0, .30, 0, 4.30, 1.74, 4.18, 1.66, .50, '#ffffff', 9); b.stumpf(-.18, .80, 0, 2.75, 1.60, 1.70, 1.30, .56, '#14181c', 5, -.05); b.quader(-.23, 1.35, 0, 1.68, .05, 1.28, '#ffffff', 9); for (const z of [.60, -.60]) { b.quader(2.13, .54, z, .10, .17, .38, '#ffffff', 2); b.quader(-2.13, .58, z, .10, .17, .38, '#aa1111', 3); } b.quader(2.05, .55, .85, .22, .15, .06, '#ff8800', 4); b.quader(-2.05, .60, .85, .22, .15, .06, '#ff8800', 4); return b; }
function bus_alt() { const b = new Teile(); for (const x of [1.65, -1.55]) for (const z of [.86, -.86]) b.walze(x, .38, z, .38, .26, '#16171a', 0, 9); b.stumpf(-.45, .36, 0, 4.4, 1.96, 4.3, 1.86, 2.0, '#ffffff', 9); b.stumpf(2.1, .36, 0, 1.0, 1.94, .9, 1.9, .72, '#ffffff', 9); b.stumpf(1.95, 1.08, 0, 1.25, 1.86, .30, 1.72, 1.2, '#14181c', 5, -.28); b.quader(.95, 1.35, 0, 1.0, .62, 1.94, '#14181c', 5); for (const z of [.72, -.72]) { b.quader(2.60, .66, z, .10, .22, .32, '#ffffff', 2); b.quader(-2.64, .70, z, .10, .42, .22, '#aa1111', 3); } b.quader(2.5, .7, .96, .22, .16, .06, '#ff8800', 4); b.quader(-2.6, 1.1, .96, .14, .2, .06, '#ff8800', 4); return b; }
function lkw() { const b = new Teile(); for (const x of [4.6, 3.3, -2.4, -3.5, -4.6]) for (const z of [1.0, -1.0]) b.walze(x, .48, z, .48, .34, '#16171a', 0, 9); b.stumpf(4.9, .5, 0, 2.1, 2.42, 1.95, 2.36, 2.7, '#ffffff', 9, -.05); b.quader(5.93, 1.9, 0, .08, .85, 2.1, '#14181c', 5); b.quader(-1.0, 1.05, 0, 9.4, 2.75, 2.48, '#e9e7e1', 0); b.quader(-1.0, .85, 0, 9.4, .22, 2.3, '#33363a', 0); for (const z of [.92, -.92]) { b.quader(5.98, .72, z, .10, .24, .40, '#ffffff', 2); b.quader(-5.72, .95, z, .10, .24, .40, '#aa1111', 3); } return b; }
function walze() { const b = new Teile(), G = '#f2b705'; for (const x of [1.72, -1.72]) { b.walze(x, .78, 0, .78, 2.15, '#8b9096', 7, 20); for (const z of [1.16, -1.16]) b.quader(x * .9, .7, z, 1.5, .24, .12, '#2a2c2f'); } b.stumpf(1.2, 1.02, 0, 1.9, 1.72, 1.55, 1.55, .82, G); b.stumpf(-1.25, 1.02, 0, 2.1, 1.80, 1.95, 1.65, .72, G); b.quader(0, .95, 0, 1.0, .35, 1.5, '#2a2c2f'); b.quader(1.55, 1.30, 0, .75, .30, 1.66, '#26282a'); b.quader(-.55, 1.72, 0, .7, .22, .7, '#26282a'); b.quader(-.95, 1.9, 0, .16, .6, .7, '#26282a'); for (const x of [.55, -1.35]) for (const z of [.72, -.72]) b.quader(x, 1.72, z, .09, 1.45, .09, '#26282a'); b.stumpf(-.4, 3.14, 0, 2.55, 1.95, 2.3, 1.75, .14, G); b.quader(-.4, 3.28, 0, .34, .30, .34, '#ff8800', 6); for (const z of [.55, -.55]) b.quader(2.14, 1.35, z, .08, .2, .3, '#ffffff', 2); return b; }

const KW = 222 * Math.PI / 180; export const ausBlick = (r, f) => [-930 + r * Math.cos(KW) - f * Math.sin(KW), 650 + r * Math.sin(KW) + f * Math.cos(KW)];
export const NEU = { P: [[-104, 514], [-97, 494], [-74, 472], [-70, 446], [-92, 422], [-112, 398], [-96, 376], [-58, 364], [-14, 353], [16, 336], [19, 308], [18, 288]].map((q) => ausBlick(...q)), breit: 11 };
export const HOF = (([x, y]) => ({ x, y, w: KW }))(ausBlick(-6, 270));

export class Hof {
  constructor(o, { hof = HOF, neu = NEU, schlicht = false, netz = null } = {}) {
    this.netzEigen = netz;                                                                                                      // Richtung A baut ihre Wege selbst (weg-netz.js)
    this.schlicht = schlicht;                                                                                                   // true: ohne altes Firmenschild, ohne Hecken und Hofleuchten (Richtung A baut den Hof selbst)
    this.o = o; o.uAn ||= { value: 0 }; o.uBau ||= { value: 0 }; o.uPlan ||= { value: 0 }; o.uHin ||= { value: 1 }; this.hof = hof; this.neu = neu; this.weg = new Weg(catmull(neu.P, 14)); this.bau = 0; this.an = 0; this.plan = 0; this.hinweis = 1;
  }
  bauen() { this.eigen = []; this.sammeln = true; this._zufahrt(); this._laternen(); this.sammeln = false; this._hof(); this._verkehr(); this.sammeln = true; this._pfosten(); this.sammeln = false; this._tour(); this._netzStrassen(); if (this.o.winter) { waelle(this); rauch(this); this.spurN = namensspur(this); } }
  /** Ersetzt die eigene Strasse durch einen neuen Verlauf. P: Punkte von der Hauptstrasse zum Hof, schon geglaettet */
  neueStrasse(P) {
    const alt = this.eigen, wa = this.walze, ws = this.wSchatten; this.neu = { ...this.neu, P }; this.weg = new Weg(P); this.neu.wort = this._wortPlatz(); this.bau = 0; this.an = 0; this.plan = 0; this.fertig = false;
    this.eigen = []; this.sammeln = true; this._zufahrt(); this._laternen(); this._pfosten(); this.sammeln = false; this._gastWege(); this._tour();
    for (const e of alt) { e.parent?.remove(e); e.geometry.dispose(); e.material.dispose(); } wa.parent?.remove(wa); ws.parent?.remove(ws); this._mastStellen(); if (this.o.winter) waelle(this); this.umbau?.();
  }
  /** Geradestes Stueck fuer die Fahrbahnschrift, moeglichst nah am Hof. Dritter Wert: -1, wenn die Schrift sonst kopfstuende */
  _wortPlatz() {
    const W = this.weg, L = Math.min(88, W.lang * .36), K = []; for (let s = 0; s <= W.lang; s += 4) { const a = W.bei(s - 5)[2], b = W.bei(s + 5)[2]; K.push(Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a)))); }
    let best = 1e9, wo = 30; for (let s = 28; s + L < W.lang - 14; s += 4) { let k = 0; for (let q = s; q < s + L; q += 4) k += K[Math.round(q / 4)] ** 1.5; k += (W.lang - s - L) / W.lang * .25; if (k < best) { best = k; wo = s; } }
    const [x0, y0] = W.bei(wo), [x1, y1] = W.bei(wo + L), rechts = (x1 - x0) * Math.cos(KW) + (y1 - y0) * Math.sin(KW); return [wo, L, rechts < 0 ? -1 : 1];
  }
  _netz(g, m, r = 0, wirft = false) { const e = new Mesh(g, m); e.frustumCulled = false; e.renderOrder = r; (r < 0 ? this.o.flach : this.o.welt).add(e); if (wirft) this.o.werfer.push(e); if (this.sammeln) this.eigen.push(e); return e; }

  _zufahrt() {
    const o = this.o, W = this.weg, P = W.p, b = this.neu.breit, g0 = bandGeo(band(P, b + 26, .03)), g1 = bandGeo(band(P, b + 4, .03));
    // Einmuendung oeffnet sich zur Hauptstrasse
    const trichter = (g, w0, w1, lang) => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const s = u.getY(i), k = 1 + (w0 / w1 - 1) * Math.pow(klemm(1 - s / lang), 2.2); const m = i & ~1, cx = (p.getX(m) + p.getX(m + 1)) / 2, cz = (p.getZ(m) + p.getZ(m + 1)) / 2; if (k > 1.001) { p.setXYZ(i, cx + (p.getX(i) - cx) * k, p.getY(i), cz + (p.getZ(i) - cz) * k); u.setX(i, u.getX(i) * k); } } return g; };
    trichter(g1, 34, b + 4, 26);
    const V = `varying vec3 vW; varying vec2 vUv; void main(){ vUv = uv; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`;
    const mP = o.mat({ side: DoubleSide, transparent: true, depthTest: false, depthWrite: false, uniforms: { uBau: o.uBau, uPlan: o.uPlan, uHin: o.uHin, uL: { value: W.lang } }, vertexShader: V, fragmentShader: /* glsl */ `varying vec3 vW; varying vec2 vUv; uniform float uBau, uL, uPlan, uHin;
      #ifdef WINTER
      void main(){ float s = vUv.y, x = vUv.x; float n = fbm(vW.xz * .32) - .5; float vor = smoothstep(uBau + 1., uBau + 9., s) * step(uL - s, uPlan); vec3 N = vec3(0., 1., 0.); float sch = schatten(vW, N);
        float t = fract((s - abs(x) * 1.0 - uZeit * 2.2) / 15.), w = fwidth(s) / 15.; float pf = smoothstep(.0, w + .02, t) * smoothstep(.26 + w, .24, t) * smoothstep(4.6, 4.2, abs(x)) * smoothstep(4., 14., s) * smoothstep(uL + 2., uL - 6., s) * vor * 0.;                                   // Richtungspfeile aus: Aus der Naehe lagen sie wie Papier im Schnee
        float ab = smoothstep(b_ + 7.6, b_ + 3.6, abs(x) + n * 5.) * (1. - smoothstep(uBau - 6., uBau + 6., s + n * 10.)); vec3 nn = normalize(N + (vec3(n2(vW.xz * 1.7), 0., n2(vW.zx * 1.7 + 9.)) - vec3(.5, 0., .5)) * 1.0);
        float mu = exp(-pow((abs(x) - b_ - .2) / 1.0, 2.)) * smoothstep(5., 18., s) * smoothstep(uL + 2., uL - 8., s) * (1. - ab), ko = uL + 6. - fract(uZeit * .21) * (uL + 150.), sw = smoothstep(ko - 1.5, ko + 3., s) * exp(-max(s - ko, 0.) / 46.) * smoothstep(2.6, 2.0, abs(x)) * smoothstep(uL + 4., uL - 14., s) * uHin;
        vec3 or = vec3(1., .235, .012), c = licht(WEISS * .58, N, sch, 1.); float al = mu * .34; c = mix(c, licht(or, N, 1., 1.) * 1.05 + or * .25, step(.02, pf)); al = max(al, pf); c = mix(c, licht(WEISS * .97, nn, sch, 1.), step(max(pf, al), ab)); al = max(al, ab); float ro = smoothstep(2.0, 1.55, abs(x)) * smoothstep(0., .05, fract(s / 13.)) * smoothstep(.62, .57, fract(s / 13.)) * smoothstep(6., 12., s) * smoothstep(uL + 2., uL - 10., s) * uHin; sw = max(sw * 1.05, ro * .80); c = mix(c, or * (1.05 + .6 * uNacht), step(al, sw)); al = max(al, min(sw, 1.));
        gl_FragColor = vec4(dunst(c, vW), al); }
      #else
      void main(){ float s = vUv.y, x = vUv.x; float n = fbm(vW.xz * .32) - .5; float vor = smoothstep(uBau + 1., uBau + 9., s) * step(uL - s, uPlan);                                     // Absteckung: Kreidepfeile auf dem Feld
        float t = fract((s - abs(x) * 1.0 - uZeit * 2.2) / 15.); float w = fwidth(s) / 15.; float pf = smoothstep(.0, w + .02, t) * smoothstep(.24 + w, .22, t) * smoothstep(4.6, 4.2, abs(x)) * smoothstep(4., 14., s) * smoothstep(uL + 2., uL - 6., s);
        float ab = smoothstep(b_ + 4.6, b_ + 1.9, abs(x) + n * 4.) * (1. - smoothstep(uBau - 4., uBau + 14., s + n * 12.));
        vec3 a = mix(mix(${glsl('#7d6a48')}, ${glsl('#9a8a66')}, n + .5), mix(${glsl('#5d7037')}, ${glsl('#7f8c47')}, n2(vW.xz * 1.7)), smoothstep(uBau - 20., uBau - 90., s) * .92); vec3 c = licht(a, vec3(0.,1.,0.), schatten(vW, vec3(0.,1.,0.)), 1.); vec3 k = licht(${glsl('#fbf7ea')}, vec3(0.,1.,0.), schatten(vW, vec3(0.,1.,0.)), 1.) * 1.05;
        float al = max(ab, pf * vor * (.74 + n * .5)); c = mix(k * (1. + uNacht), c, step(.001, ab) * ab / max(al, .001));
        float ko = uL + 6. - fract(uZeit * .21) * (uL + 150.), sw = smoothstep(ko - 1.5, ko + 3., s) * exp(-max(s - ko, 0.) / 62.) * smoothstep(1.7, 1.2, abs(x)) * step(fract((s - ko) / 9.), .62) * smoothstep(uL + 4., uL - 14., s) * uHin; c = mix(c, vec3(2.6, 2.3, 1.7), step(al, sw)); al = max(al, sw * .95); gl_FragColor = vec4(dunst(c, vW), al); }
      #endif`.replaceAll('b_', (b / 2).toFixed(1)) });
    this._netz(g0, mP, -14);
    const mA = this.asphalt = o.mat({ side: DoubleSide, transparent: true, depthTest: false, depthWrite: false, uniforms: { uBau: o.uBau, uAn: o.uAn, tT: { value: this.wortTex() }, uT: { value: new Vector3(...(this.neu.wort || [166, 88, 1])) } }, vertexShader: V, fragmentShader: /* glsl */ `varying vec3 vW; varying vec2 vUv; uniform float uBau, uAn; uniform sampler2D tT; uniform vec3 uT;
      float strich(float x, float b){ float w = max(fwidth(x), .001); return clamp((b * .5 - abs(x)) / w + .5, 0., 1.) * min(1., b / w * 1.6); }
      void main(){ float s = vUv.y, x = vUv.x, R = ${(b / 2).toFixed(2)} + 40. * pow(clamp(1. - s / 26., 0., 1.), 2.2) * .29; float n = n2(vW.xz * 1.4) - .5, f = n2(vW.xz * 5.); if (s > uBau + min(15., uBau * .5) + n * 5. || uBau <= 0.) discard;
        #ifdef WINTER
        if (s > uBau + 4. + n * 2.) discard;                                                          // im Schnee liegt vor dem Raeumer nichts frei
        #endif
       
        float kante = max(fwidth(x), .02); float innen = clamp((R - abs(x)) / kante + .5, 0., 1.), rand = clamp((R + 1.5 + n * .8 - abs(x)) / kante + .5, 0., 1.);
        vec3 schot = mix(${glsl('#8d8472')}, ${glsl('#b3a88f')}, f); float fert = step(s, uBau); vec3 as = mix(${glsl('#2b2e33')}, ${glsl('#35383d')}, fbm(vW.xz * .18)) * (.92 + .16 * f); as = mix(as, as * .55, smoothstep(uBau - 26., uBau - 2., s) * .7);
        #ifdef WINTER
        schot = WEISS * (.84 + .2 * f); as = mix(${glsl('#20252b')}, ${glsl('#363d45')}, fbm(vW.xz * .18)) * (.92 + .16 * f); { float qx = abs(x) / R, st = n2(vec2(x * 1.7, s * .018)) * .62 + n2(vec2(x * 6.5, s * .034 + 5.)) * .38; as = mix(as, WEISS * .62, smoothstep(.58, .98, st + .24 * smoothstep(.55, 1., qx)) * .62); as = mix(as, WEISS * .95, smoothstep(min(R - 1.1 - (fbm(vW.xz * .45) - .5) * 2.6, R - .60), R - .30, abs(x))); }
        #endif
        vec2 tu = vec2((s - uT.x) / uT.y, x / 8.6 + .5); if (uT.z < 0.) tu = 1. - tu; float wo = step(0., tu.x) * step(tu.x, 1.) * step(0., tu.y) * step(tu.y, 1.); float l = strich(abs(x) - R + .55, .26) + strich(x, .22) * step(fract(s / 9.), .5) * smoothstep(20., 26., s) * step(1., step(s, uT.x - 4.) + step(uT.x + uT.y + 4., s)); l += wo * texture2D(tT, tu).r * (.86 + .14 * f); as = mix(as, ${glsl('#f4f1e8')}, clamp(l, 0., 1.) * .95 * step(s, uBau - 3.));
        vec3 a = mix(schot, as, innen * fert); vec3 N = vec3(0., 1., 0.), v = normalize(vW - cameraPosition); vec3 c = licht(a, N, schatten(vW, N), 1.); float fr = pow(1. - max(-v.y, 0.), 5.); c = mix(c, himmel(reflect(v, N)), fr * (.30 + .3 * smoothstep(uBau - 40., uBau, s)) * innen * fert);
        gl_FragColor = vec4(dunst(c, vW), rand); }` });
    this._netz(g1, mA, -12);
    // Absteckpfaehle mit Flatterband
    const st = new Teile(); st.quader(0, 0, 0, .16, 1.75, .16, '#c9a56a'); st.quader(0, 1.75, 0, .20, .42, .20, FARBE.orange); if (o.winter) { st.p.length = st.n.length = st.f.length = 0; for (let i = 0; i < 5; i++) st.quader(0, i * .5, 0, .17, .5, .17, i % 2 ? '#15181c' : '#f04e12'); } const l = []; for (let s = o.winter ? 42 : 16; s < W.lang - 4; s += 13) for (const k of [1, -1]) { const [x, y, a] = W.bei(s), q = b / 2 + 3; l.push([x - Math.sin(a) * q * k, y + Math.cos(a) * q * k, a, o.winter ? .95 : 1.7, s]); }
    this._viele(st, l.map((p) => p.slice(0, 4)), l.map((p) => [1, 1, 1, p[4]]), `float da = smoothstep(0., 14., uPlan - (${W.lang.toFixed(1)} - j.a)); p.y *= (da + sin(da * 3.1416) * .25) * (1. - smoothstep(j.a - 2., j.a + 6., uBau)); p.xz *= (1. - step(j.a + 6., uBau)) * step(.001, da);`.replace(/^([\s\S]*)$/, (z) => (o.winter ? `float da = smoothstep(0., 14., uPlan - (${W.lang.toFixed(1)} - j.a)); p.y *= da + sin(da * 3.1416) * .25; p.xz *= step(.001, da);` : z)), false, false);
    const bp = { p: [], u: [], k: [], x: [] }; for (const k of [1, -1]) { const Q = []; for (let s = 16; s < W.lang - 4; s += 3.25) { const [x, y, a] = W.bei(s), q = (b / 2 + 3) * k, d = Math.abs(((s - 16) / 13) % 1 - .5) * 2; Q.push([x - Math.sin(a) * q, y + Math.cos(a) * q, s, 2.35 + d * d * .55]); } const n = bp.p.length / 3; Q.forEach(([x, y, s, h], i) => { bp.p.push(x, h, -y, x, h + .42, -y); bp.u.push(0, s, 1, s); bp.k.push(0, 0); if (i) { const m = n + i * 2; bp.x.push(m - 2, m, m - 1, m - 1, m, m + 1); } }); }
    if (!o.winter) this._netz(bandGeo(bp), o.mat({ side: DoubleSide, uniforms: { uBau: o.uBau, uPlan: o.uPlan }, vertexShader: V, fragmentShader: `varying vec3 vW; varying vec2 vUv; uniform float uBau, uPlan; void main(){ if (vUv.y < uBau + 5. || ${W.lang.toFixed(1)} - vUv.y > uPlan - 10.) discard; vec3 a = mix(${glsl('#f6f3ea')}, ${glsl(FARBE.rot)}, step(.5, fract(vUv.y / 1.7 + vUv.x * .12))); vec3 c = licht(a, normalize(vec3(.3, .5, .6)), schatten(vW, vec3(0.)), 1.); gl_FragColor = vec4(dunst(c, vW), 1.); }` }), 0);
    this.walze = new Group(); const wm = new Mesh((o.winter ? pflug(new Teile()) : walze()).geo(), teilMat(o, false, '', false)); wm.scale.setScalar(2.15); wm.frustumCulled = false; this.walze.add(wm); o.welt.add(this.walze);
    // Schatten der Walze: weicher Fleck, weil der grosse Schatten nur einmal gerechnet wird
    const sf = new Mesh(new PlaneGeometry(26, 9), o.mat({ transparent: true, depthTest: false, depthWrite: false, vertexShader: V_WELT, fragmentShader: `varying vec2 vUv; varying vec3 vW; void main(){ vec2 q = (vUv - vec2(.42, .5)) * vec2(1.9, 2.6); float a = smoothstep(1., .25, length(q)) * .55 * (1. - uNacht * .5); gl_FragColor = vec4(uHM * .05, a); }` })); sf.rotation.x = -Math.PI / 2; sf.renderOrder = -10; sf.frustumCulled = false; this.wSchatten = new Group(); this.wSchatten.add(sf); o.flach.add(this.wSchatten); if (o.winter) { this.spray = spray(o); this.walze.add(this.spray); }
  }
  _viele(t, orte, farben, extra = '', dyn = false, wirft = false) {
    const g = t.geo(true), n = orte.length, i = new Float32Array(n * 4), j = new Float32Array(n * 4); orte.forEach((p, k) => i.set(p, k * 4)); farben.forEach((p, k) => j.set(p, k * 4)); const ai = new InstancedBufferAttribute(i, 4), aj = new InstancedBufferAttribute(j, 4); if (dyn) { ai.setUsage(DynamicDrawUsage); aj.setUsage(DynamicDrawUsage); } g.setAttribute('i', ai); g.setAttribute('j', aj); g.instanceCount = n;
    const e = this._netz(g, teilMat(this.o, true, extra)); return { e, i, j, ai, aj, n };
  }
  wortTex(t = WORT.asphalt) { const c = Object.assign(document.createElement('canvas'), { width: 2048, height: 200 }), x = c.getContext('2d'); x.lang = SPRACHE; x.fillStyle = '#000'; x.fillRect(0, 0, 2048, 200); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; let g = 236; x.letterSpacing = '26px'; do { x.font = `800 ${g}px "Sofia Sans"`; g *= .97; } while (x.measureText(t).width > 2030); x.save(); x.translate(1034, 112); x.scale(1, 210 / g); x.fillText(t, 0, 0); x.restore(); const k = this.textur(c); k.anisotropy = 16; return k; }
  schrift(text, sub = '', { b = 1536, h = 400, grund = FARBE.blau, farbe = '#ffffff', c = null } = {}) {
    c ||= Object.assign(document.createElement('canvas'), { width: b, height: h }); const x = c.getContext('2d'); x.lang = SPRACHE; x.fillStyle = grund; x.fillRect(0, 0, b, h); x.strokeStyle = farbe; x.lineWidth = h * .035; x.beginPath(); x.roundRect(h * .07, h * .07, b - h * .14, h - h * .14, h * .10); x.stroke();
    x.fillStyle = farbe; x.textAlign = 'center'; x.textBaseline = 'middle'; let g = h * (sub ? .46 : .54); do { x.font = `800 ${g}px "Sofia Sans"`; g *= .96; } while (x.measureText(text).width > b * .86); x.fillText(text, b / 2, h * (sub ? .43 : .54)); if (sub) { x.font = `600 ${h * .15}px "Sofia Sans"`; x.fillText(sub, b / 2, h * .76); } return c;
  }
  bildTafel(tex, x, y, z0, b, h, w, { leucht = 1, rolle = false } = {}) {
    const m = this.o.mat({ side: DoubleSide, uniforms: { t: { value: tex }, uAn: this.o.uAn, uK: { value: leucht }, uR: { value: new Vector2(0, 1) } }, vertexShader: `varying vec3 vW, vN; varying vec2 vUv; void main(){ vUv = uv; vN = mat3(modelMatrix) * normal; vec4 q = modelMatrix * vec4(position, 1.); vW = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }`,
      fragmentShader: `varying vec3 vW, vN; varying vec2 vUv; uniform sampler2D t; uniform float uAn, uK; uniform vec2 uR; void main(){ vec3 a = pow(texture2D(t, vec2(vUv.x, uR.x + vUv.y * uR.y)).rgb, vec3(2.2)); vec3 n = normalize(vN); vec3 c = licht(a, n, schatten(vW, n), 1.); c = max(c, a * 1.5 * (1. - uNacht * .55)); c += a * uAn * uK; gl_FragColor = vec4(dunst(c, vW), 1.); }` });
    const e = new Mesh(new PlaneGeometry(b, h), m); e.position.set(x, z0 + h / 2, -y); e.rotation.y = w; e.frustumCulled = false; this.o.welt.add(e); return e;
  }
  textur(c) { const t = c instanceof HTMLCanvasElement ? new CanvasTexture(c) : new Texture(c); t.colorSpace = NoColorSpace; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 8; t.needsUpdate = true; return t; }

  _hof() {
    const o = this.o, H = this.hof, ca = Math.cos(H.w), sa = Math.sin(H.w), K = (u, v) => [H.x + u * ca - v * sa, H.y + u * sa + v * ca];
    // Platz
    const pl = new Mesh(new PlaneGeometry(66, 46), o.mat({ transparent: true, depthTest: false, depthWrite: false, uniforms: { uAn: o.uAn }, vertexShader: V_WELT, fragmentShader: /* glsl */ `varying vec3 vW; varying vec2 vUv; uniform float uAn; void main(){ vec2 q = (vUv - .5) * vec2(66., 46.); float n = fbm(vW.xz * .4); vec2 e = vec2(33., 23.) - abs(q); float r = min(e.x, e.y) + (n - .5) * 1.4; vec2 z = abs(fract(q / vec2(1.6, .8) + vec2(.5 * step(1., mod(q.y / .8, 2.)), 0.)) - .5); float w = max(fwidth(q.x), .01), fu = smoothstep(.46 - w * .5, .5, max(z.x, z.y)) * clamp(1. - w * 2.4, 0., 1.);
        vec3 a = mix(${glsl('#a39a89')}, ${glsl('#b9b0a0')}, n) * (1. - fu * .30); float pa = 0.; if (q.y < -10. && q.y > -20.5 && q.x > -29. && q.x < 9.) { float t = abs(fract((q.x + 29.) / 4.75) - .5) * 4.75; pa = clamp((.10 - abs(t - 2.375)) / w + .5, 0., 1.); } a = mix(a, ${glsl('#f1eee4')}, pa * .85);
        #ifdef WINTER
        a = mix(${glsl('#2f343a')}, ${glsl('#474d54')}, n) * (1. - fu * .25); a = mix(a, ${glsl('#c9cdd2')}, pa * .7); { float sn = smoothstep(.46, .60, fbm(q * .13 + 3.) * .80 + .42 * smoothstep(9., 0., r) + .10 * n); a = mix(a, WEISS * (.86 + .2 * n), sn); }
        #endif
        vec3 N = vec3(0., 1., 0.); vec3 c = licht(a, N, schatten(vW, N), .9); vec2 d = q - vec2(-6., 2.); c += a * vec3(2.2, 1.25, .52) * uAn * (exp(-dot(d, d) / 160.) * 1.1 + exp(-dot(q - vec2(20., -12.), q - vec2(20., -12.)) / 90.) * .8); gl_FragColor = vec4(dunst(c, vW), smoothstep(0., .5, r)); }` }));
    pl.rotation.set(-Math.PI / 2, 0, H.w); pl.position.set(H.x, .03, -H.y); pl.renderOrder = -11; pl.frustumCulled = false; o.flach.add(pl);
    if (this.schlicht) return;                                                                                                  // Haus, Schild und Rand baut die Seite selbst (weg-hof.js)
    // Halle, Buero, Vordach
    const netz = new o.Netz(4000); const hx = (u, v, b, t, h, s, fl = 0, dr = 0) => { const [x, y] = K(u, v); haus(netz, x, y, b, t, H.w + dr, h, fl, s); };
    if (o.winter) { hx(-10, 13.4, 25, 14, 6.6, 4); hx(11, 13.4, 16, 12, 4.4, 2, 1); } else { hx(-12, 13, 30, 15, 6.4, 4); hx(12.5, 12, 11, 13, 5.8, 41, 0, Math.PI / 2); } const hu = o.hausM.uniforms; o.hausM.uniforms = {}; const hm = o.hausM.clone(); o.hausM.uniforms = hu; hm.uniforms = { ...o.hausM.uniforms, uAn: o.uAn }; hm.fragmentShader = o.hausM.fragmentShader.replace('varying vec3 vW, vN;', 'uniform float uAn; varying vec3 vW, vN;').replace('float an = step(', 'float an = uAn * step('); this._netz(netz.geo(), hm, 0, true);
    const T = new Teile(), Q = (u, v, y0, b, h, t, f, c = 0, w = 0) => { const [x, y] = K(u, v); T.quader(x, y0, -y, b, h, t, f, c, H.w + w); };
    if (o.winter) {
      Q(-12.6, 6.32, 0, 17.6, 3.5, .3, '#24282d'); for (const u of [-17.6, -11.2]) { Q(u, 6.14, .55, 5.7, 2.55, .2, '#f3dcae', 1); for (const k of [-1.9, 0, 1.9]) Q(u + k, 6.0, .55, .10, 2.55, .12, '#24282d'); } Q(-6.0, 6.14, .1, 1.5, 2.9, .2, '#f3dcae', 1); Q(-6.0, 6.0, 1.1, 1.5, .09, .12, '#24282d'); Q(-6.75, 6.0, .1, .12, 2.9, .12, '#24282d'); Q(-5.25, 6.0, .1, .12, 2.9, .12, '#24282d');
      { const [x, y] = K(-12.6, 6.3); for (let i = 0; i < 12; i++) { const q = -8.8 + i * 1.6, c0 = Math.cos(H.w), s0 = Math.sin(H.w); T.stumpf(x + q * c0, 3.35, -(y + q * s0), 1.6, 4.6, 1.6, .2, 1.05, i % 2 ? '#f6f1e6' : '#e4551a', 0, 0, H.w); Q(-12.6 + q, 3.98, 2.62, 1.6, .78, .10, i % 2 ? '#f6f1e6' : '#e4551a'); } }
      Q(11, 7.25, 0, 5.4, 3.7, .3, '#4b5157'); Q(11, 7.1, .1, 4.9, 3.4, .3, '#f3dcae', 1); for (let k = 1; k < 4; k++) Q(11, 6.93, .1 + k * .85, 4.9, .06, .1, '#4b5157'); Q(5.2, 7.25, 0, 1.1, 2.2, .2, '#4b5157');
      for (const u of [-20.9, -14.4, -3.6]) { const [x, y] = K(u, 4.9); T.stumpf(x, 0, -y, .8, .8, .95, .95, .7, '#5a5f64', 0, 0, H.w); T.stumpf(x, .7, -y, 1.0, 1.0, .06, .06, 2.0, '#2a4635', 0, 0, H.w); }
    } else {
    for (const u of [-20.5, -12, -3.5]) { Q(u, 5.32, 0, 5.4, 4.7, .28, '#5b6066'); Q(u, 5.18, .12, 4.9, 4.4, .28, '#e9d6ad', 1); for (let k = 1; k < 5; k++) Q(u, 5.02, .1 + k * .9, 4.9, .07, .10, '#4a4e52'); Q(u, 4.6, 5.5, 1.5, .14, .8, '#33363a'); Q(u, 4.55, 5.42, 1.2, .09, .5, '#fff1cc', 1); }
    Q(-12, 5.0, 4.95, 27, .2, 1.6, '#3a3e42');
    for (let i = 0; i < 3; i++) for (let k = 0; k < 4 - i; k++) Q(-28 + k * 0 + i * .1, 0 + k * 2.6 - 4 + i * 1.3, i * 1.05, 6.4, .95, 2.2, ['#b98a4e', '#a97a42', '#c79a5e'][(i + k) % 3]);                                                                             // Holzstapel
    for (const [u, v, f] of [[-29, 17, '#2f6d8c'], [-29, 13.4, '#8c3b2a']]) { Q(u, v, 0, 5.8, 2.5, 2.4, f); } }
    for (const [u, v] of [[-30, -19], [14, -21]]) { Q(u, v, 0, .3, 8.6, .3, '#53585d'); Q(u, v, 8.6, 1.6, .2, .6, '#53585d'); Q(u, v, 8.5, 1.2, .1, .5, '#fff1cc', 1); }
    for (let i = 0; i < 24; i++) { const s = i / 23, u = -33 + s * 66; if (u > 14 && u < 32) continue; const z = 1.5 + (i * 7 % 5) * .08; Q(u, 23.4, 0, 2.9, z, 1.5, o.winter ? (i % 2 ? '#24352a' : '#2b3d2e') : i % 2 ? '#3f5630' : '#4a6236'); if (o.winter) Q(u, 23.4, z, 3.0, .30 + (i * 5 % 4) * .05, 1.75, '#eef3f8'); } for (let i = 0; i < 16; i++) { Q(-33.6, -22 + i * 2.9, 0, 1.5, 1.4 + (i % 3) * .1, 2.9, o.winter ? (i % 2 ? '#24352a' : '#2b3d2e') : i % 2 ? '#3f5630' : '#4a6236'); if (o.winter) Q(-33.6, -22 + i * 2.9, 1.4 + (i % 3) * .1, 1.75, .30 + (i % 3) * .05, 3.0, '#eef3f8'); }
    // Firmenschild an zwei Pfosten
    const sw = H.w - .10, [sx, sy] = K(25, -21), sb = 24, sh = 6.4, c = Math.cos(sw), s = Math.sin(sw); T.quader(sx, 3.0, -sy, sb + .7, sh + .7, .5, '#c9cdcf', 0, sw); for (const q of [-8.6, 8.6]) T.quader(sx + q * c, 0, -sy - q * s, .55, 9.6, .55, '#7b8186', 7, sw);
    this._netz(T.geo(), teilMat(o, false), 0, true);
    this.schildBild = this.schrift('DEIN NAME', ''); this.schildTex = this.textur(this.schildBild); const f = [Math.sin(sw) * .32, Math.cos(sw) * .32]; this.schild = this.bildTafel(this.schildTex, sx + f[0], sy - f[1], 3.35, sb, sh, sw, { leucht: 1.25 });
    if (o.winter) this.bildTafel(this.schildTex, sx - f[0], sy + f[1], 3.35, sb, sh, sw + Math.PI, { leucht: 1.25 });
    this.schildOrt = [sx, sy, 3.35 + sh];
  }
  name(t) { if (!this.schildBild) return; this.schrift(t || 'DEIN NAME', '', { c: this.schildBild }); this.schildTex.needsUpdate = true; }

  _laternen() {
    const W = this.weg, b = this.neu.breit / 2 + 1.6, l = []; for (let s = this.o.winter ? 58 : 24, k = 0; s < W.lang - 6; s += 21, k++) { const [x, y, a] = W.bei(s), k0 = W.bei(s - 9)[2], k1 = W.bei(s + 9)[2], kr = Math.atan2(Math.sin(k1 - k0), Math.cos(k1 - k0)), q = this.schlicht ? 1 : Math.abs(kr) > .10 ? (kr > 0 ? -1 : 1) : k % 2 ? 1 : -1; l.push([x - Math.sin(a) * b * q, y + Math.cos(a) * b * q, a + (q > 0 ? Math.PI / 2 : -Math.PI / 2) + Math.PI, 1.25, s]); }
    const t = new Teile(); t.stumpf(0, 0, 0, .26, .26, .15, .15, 8.2, '#4b5055', 7); t.quader(-1.0, 8.1, 0, 2.2, .13, .14, '#4b5055', 7); t.quader(-1.8, 7.98, 0, 1.0, .13, .42, '#4b5055'); t.quader(-1.8, 7.90, 0, .86, .08, .34, '#fff0cc', 1);
    const m = this._viele(t, l.map((p) => p.slice(0, 4)), l.map((p) => [1, 1, 1, p[4]]), `float gr = smoothstep(j.a + 3., j.a + 15., uBau); float fe = gr + sin(gr * 3.14159) * .10; float na = distance(vec2(i.x, -i.y), cameraPosition.xz); p.y *= fe * step(9., na); p.xz *= smoothstep(0., .25, gr) * smoothstep(9., 12., na);`); m.e.material.uniforms.uAn = this.uLa = { value: 1 }; m.e.material.uniforms.uKraft.value = 3.2;
    // Lichtkegel auf Strasse und Feld: vervielfacht, was schon da ist
    const g = new InstancedBufferGeometry(), q = new PlaneGeometry(40, 40); q.rotateX(-Math.PI / 2); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); g.setAttribute('i', new InstancedBufferAttribute(new Float32Array(l.flatMap(([x, y, a, , s]) => [x + Math.cos(a) * -2.4, -(y + Math.sin(a) * -2.4), s, 0])), 4)); g.instanceCount = l.length;
    this._netz(g, this.o.mat({ transparent: true, depthTest: false, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: DstColorFactor, blendDst: OneFactor, uniforms: { uBau: this.o.uBau }, vertexShader: `attribute vec4 i; uniform float uBau; varying vec2 vUv; varying float vA; void main(){ vUv = uv - .5; vA = smoothstep(i.z + 9., i.z + 17., uBau); gl_Position = projectionMatrix * viewMatrix * vec4(position + vec3(i.x, .05, i.y), 1.); }`, fragmentShader: `varying vec2 vUv; varying float vA; void main(){ float d = length(vUv) * 2.; float f = pow(max(0., 1. - d), 2.2); gl_FragColor = vec4(vec3(1., .66, .30) * f * vA * mix(1.1, 26., uNacht * uNacht), 1.); }` }), -9);
  }

  // ---------- Verkehr. Jede Linie kennt ihre Fahrzeit, so faehrt niemand auf
  _linie(p, v = 19, kreis = true) {
    const w = new Weg(p), T = [0], S = [0]; for (let s = 2; s <= w.lang; s += 2) { const a = w.bei(s - 4)[2], b = w.bei(s + 4)[2]; const k = Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))) / 8; T.push(T.at(-1) + 2 / Math.min(v, Math.max(6.5, Math.sqrt(2.6 / Math.max(k, 1e-4))))); S.push(s); }
    for (let r = 0; r < 3; r++) for (let i = 1; i < T.length - 1; i++) T[i] = (T[i - 1] + T[i] * 2 + T[i + 1]) / 4;
    return { w, T, S, zeit: T.at(-1), s(t) { let a = 0, b = T.length - 1; while (b - a > 1) { const m = (a + b) >> 1; T[m] <= t ? (a = m) : (b = m); } return S[a] + (t - T[a]) / (T[b] - T[a] || 1) * 2; } };
  }
  _verkehr() {
    const d = this.o.d, L = this.linien = {}; for (const [k, r] of Object.entries(d.r)) { const p = []; for (let i = 0; i < r.length; i += 2) p.push([r[i] / 10, r[i + 1] / 10]); L[k] = this._linie(p, k.includes('Z') ? 11 : 19); }
    const LACK = ['#e9eaea', '#d9dcde', '#1d2024', '#3c4248', '#8d1f1a', '#1f3d63', '#c9ccce', '#5a6066', '#f0efe9', '#2e4a3a', '#a8adb1', '#b98d2c'], zahl = this.o.handy ? { NS: 13, SN: 13, NE: 5, EN: 5, SE: 4, ES: 4 } : { NS: 17, SN: 17, NE: 9, EN: 9, SE: 6, ES: 6, ZE: 5, EZ: 5 }; let z = 3; const zu = () => (z = (z * 16807) % 2147483647) / 2147483647; this.autos = [[], [], []];
    for (const [k, n] of Object.entries(zahl)) if (L[k]) for (let i = 0; i < n; i++) { const r = zu(), art = r < .68 ? 0 : r < .9 ? 1 : 2; this.autos[art].push({ l: L[k], t0: (i + (zu() - .5) * .5) / n * L[k].zeit, lack: art === 1 && zu() < .7 ? '#eeeeea' : LACK[Math.floor(zu() * LACK.length)] }); }
    // Abbieger: fahren hinter der Walze her und parken auf dem Hof
    this.gaeste = Array.from({ length: 7 }, (_, i) => ({ v: 0, da: 0, abstand: i * 24 + 6, art: i % 3 === 1 ? 1 : 0, lack: ['#a3241d', '#eeeeea', '#23456e', '#d7dadc', '#f1f0ea', '#c99a22', '#3b4147'][i] })); this._gastWege(); for (const g of this.gaeste) this.autos[g.art].push(g);
    const ko = [pkw(), bus(), lkw()], leer = (n) => Array.from({ length: n }, () => [0, -9999, 0, 1.5]); this.wagen = this.autos.map((l, i) => this._viele(ko[i], leer(l.length), l.map((a) => [...hex(a.lack).map((v) => Math.pow(v / 255, 1)), 0]), '', true));
    // Schatten und Scheinwerferkegel unter jedem Wagen
    const alle = this.autos.flat(), g = new InstancedBufferGeometry(), q = new PlaneGeometry(1, 1); q.rotateX(-Math.PI / 2); g.index = q.index; g.setAttribute('position', q.attributes.position); this.fleck = new InstancedBufferAttribute(new Float32Array(alle.length * 4), 4).setUsage(DynamicDrawUsage); g.setAttribute('i', this.fleck); g.instanceCount = alle.length; this.alle = alle;
    this._netz(g, this.o.mat({ transparent: true, depthTest: false, depthWrite: false, vertexShader: `attribute vec4 i; varying vec2 vP; void main(){ float c = cos(i.z), s = sin(i.z); vec3 p = position * vec3(17., 0., 9.); vP = p.xz; gl_Position = projectionMatrix * viewMatrix * vec4(i.x + p.x * c + p.z * s, .06, -i.y - p.x * s + p.z * c, 1.); }`, fragmentShader: `varying vec2 vP; void main(){ vec2 q = max(abs(vP) - vec2(2.6, .9), 0.); float a = exp(-dot(q, q) * .55) * .55; gl_FragColor = vec4(uHM * .04, a * (1. - uNacht * .4)); }` }), -8);
    this._netz(g, this.o.mat({ transparent: true, depthTest: false, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: DstColorFactor, blendDst: OneFactor, vertexShader: `attribute vec4 i; varying vec2 vP; void main(){ float c = cos(i.z), s = sin(i.z); vec3 p = position * vec3(34., 0., 13.) + vec3(19., 0., 0.); vP = p.xz; gl_Position = projectionMatrix * viewMatrix * vec4(i.x + p.x * c + p.z * s, .06, -i.y - p.x * s + p.z * c, 1.); }`, fragmentShader: `varying vec2 vP; void main(){ float x = vP.x - 2.5; float f = smoothstep(0., 4., x) * exp(-x / 11.) * exp(-pow(vP.y / (1.6 + x * .18), 2.)); gl_FragColor = vec4(vec3(1., .86, .62) * f * mix(.5, ${this.o.winter ? '2.6' : '30.'}, uNacht * uNacht), 1.); }` }), -7);
  }
  /** Wege der Abbieger: ein Stueck Hauptstrasse, die eigene Strasse, Parkplatz. Wird neu gerechnet, wenn der Besucher seine Kurve zieht */
  _gastWege() {
    const ns = this.linien.NS.w, H = this.hof, we = this.weg, hk = (a, b) => [H.x + a * Math.cos(H.w) - b * Math.sin(H.w), H.y + a * Math.sin(H.w) + b * Math.cos(H.w)]; let j = 0, best = 1e9; for (let s = 0; s < ns.lang; s += 1) { const [x, y] = ns.bei(s), q = Math.hypot(x - this.neu.P[0][0], y - this.neu.P[0][1]); if (q < best) { best = q; j = s; } } this.sAb = j; const ein = this.weg.bei(21);
    this.gaeste.forEach((g, i) => {
      const p = []; for (let s = j - 340; s < j - 15; s += 6) { const [x, y, a] = ns.bei(s); p.push([x + Math.sin(a) * 2.3, y - Math.cos(a) * 2.3]); } g.n0 = p.length; for (let s = 13; s <= we.lang - 3; s += 5) { const [x, y, a] = we.bei(s); p.push([x + Math.sin(a) * 2.6, y - Math.cos(a) * 2.6]); }
      const u = (this.schlicht ? [-12.4, -17.1, 15, -21.9, 20, -26.6, 25] : [-26.6, 4.2, -21.9, -.6, -17.1, -5.3, -12.4])[i]; p.push(hk(21, 6), hk(Math.max(u + 9, 12), -2.5), hk(u + 4, -4), hk(u, -9), hk(u, -15.6)); g.w = new Weg(catmull(p.filter((q, k) => k < 2 || k % 2 === 0 || k > p.length - 6), 6));
      let b = 1e9; for (let s = 0; s < g.w.lang; s += 1) { const [x, y] = g.w.bei(s), q = Math.hypot(x - ein[0], y - ein[1]); if (q < b) { b = q; g.sj = s; } } g.s = g.sj - 78 - g.abstand * 1.35; g.start = g.s; g.v = 0; });
  }
  leer = 0; leerZiel = 0;
  _fahren(zeit, dt) {
    const K = this.o.kamera.position, tiefKam = K.y < 30; this.leer += (this.leerZiel - this.leer) * Math.min(1, dt * 3);                              // leer: vor der Preistafel faehrt niemand durch den Text
     let f = 0; const F = this.fleck.array, bau = this.vorab && this.bau <= this.vorab ? 0 : this.bau; let vor = null;                                    // vorab: so weit ist in Richtung A schon geraeumt, bevor es losgeht
    for (const g of this.gaeste) {                                                                                           // Gaeste: Abstand zur Walze und zum Vordermann
      let ziel = g.sj - 11 + Math.max(0, bau - 34); if (bau < 6) ziel = -1e9; if (this.fertig) ziel = g.w.lang; else ziel -= g.abstand * .72; if (bau >= 6 && ziel < g.sj - 20) ziel = g.sj - 20 - g.abstand * .9; const rest = ziel - g.s;
      const vz = bau < 6 ? 0 : klemm(rest * .9, 0, g.s > g.w.lang - 34 ? 8 : 25); g.v += (vz - g.v) * Math.min(1, dt * 2.4); g.s = Math.min(g.w.lang, g.s + g.v * dt); }
    this.wagen.forEach((w, art) => { this.autos[art].forEach((a, k) => {
      let x, y, r, fl = 0; if (a.l) { const s = a.l.s((zeit + a.t0) % a.l.zeit); [x, y, r] = a.l.w.bei(s); const q = Math.min(1, Math.max(0, (Math.hypot(x + 552, y - 142) - 15) / 26)), e = 2.3 * q; x += Math.sin(r) * e; y -= Math.cos(r) * e; if (bau < 6 && k % 3 === 0 && a.l === this.linien.NS && s > this.sAb - 95 && s < this.sAb + 12) fl = 1; } else { [x, y, r] = a.w.bei(a.s); if (a.s <= a.start + .5) y = -9999; fl = (a.s > a.sj - 70 && a.s < a.sj + 8 ? 1 : 0) + (a.v < 9 ? 2 : 0); }
      let gr = 1.5; if (tiefKam) { const q = Math.hypot(x - K.x, y + K.z), vorn = (x - K.x) * Math.cos(r) + (y + K.z) * Math.sin(r), quer = Math.abs(-(x - K.x) * Math.sin(r) + (y + K.z) * Math.cos(r)), n = art === 2 ? 62 : 30; if (quer < 2.4 && q < n + 10) gr *= weich(n, n + 10, q); if (this.leer > .01) gr *= 1 - this.leer * (1 - weich(70, 100, q)); if (gr < .02) y = -9999; }
      w.i[k * 4] = x; w.i[k * 4 + 1] = y; w.i[k * 4 + 2] = r; w.i[k * 4 + 3] = gr; w.j[k * 4 + 3] = fl; F[f * 4] = x; F[f * 4 + 1] = y; F[f * 4 + 2] = r; f++; }); w.ai.needsUpdate = true; w.aj.needsUpdate = true; });
    this.fleck.needsUpdate = true;
  }
  _pfosten() {                                                                                                               // Leitpfosten an der Bundesstrasse
    const t = new Teile(); t.stumpf(0, 0, 0, .16, .20, .13, .17, 1.05, '#f4f3ee'); t.quader(0, .72, 0, .17, .20, .21, '#1a1c1e'); t.quader(.09, .76, 0, .02, .12, .07, '#ffd9a0', 1); const l = [], w = this.linien.NS.w; for (let s = 120; s < w.lang; s += 25) for (const k of [1, -1]) { const [x, y, a] = w.bei(s); if (Math.hypot(x + 552, y - 142) < 34 || Math.hypot(x - this.neu.P[0][0], y - this.neu.P[0][1]) < 24) continue; l.push([x + Math.sin(a) * 6.1 * k, y - Math.cos(a) * 6.1 * k, a + Math.PI, 1.35]); }
    this._viele(t, l, l.map(() => [1, 1, 1, 0]));
  }
  // ---------- Strecke des Besuchers: Bundesstrasse, Tafeln, Preismast, Abbiegen, Hof
  _tour() {
    const ns = this.linien.NS.w, j = this.sAb, p = [], we = this.weg, H = this.hof, hk = (a, b) => [H.x + a * Math.cos(H.w) - b * Math.sin(H.w), H.y + a * Math.sin(H.w) + b * Math.cos(H.w)];
    for (let s = this.o.winter ? 0 : Math.max(0, j - 700); s < j - 16; s += 8) { const [x, y, a] = ns.bei(s); p.push([x + Math.sin(a) * 2.2, y - Math.cos(a) * 2.2]); } const n0 = p.length; for (let s = 14; s <= we.lang - 2; s += 7) { const [x, y, a] = we.bei(s); p.push([x + Math.sin(a) * 2.4, y - Math.cos(a) * 2.4]); } p.push(hk(23, 12), hk(22, 4));
    this.tour = new Weg(catmull(p, 6)); let b = 1e9; for (let s = 0; s < this.tour.lang; s++) { const [x, y] = this.tour.bei(s), q = Math.hypot(x - p[n0][0], y - p[n0][1]); if (q < b) { b = q; this.sKurve = s; } }
    this.sAb0 ??= j; this.sTafel = this.o.winter ? (i) => 70 + i * 44 : (i) => 74 + i * 62 + this.sAb0 - j;
  }
  rechtsVon(s, quer, w = this.tour) { const [x, y, a] = w.bei(s); return [x + Math.sin(a) * quer, y - Math.cos(a) * quer, a]; }
  async tafeln(namen, pfad) {
    const T = new Teile(), B = 15.4, Ho = B * .625; this.tafel = [];
    await Promise.all(namen.map(async (n, i) => {
      const [x, y, a] = this.rechtsVon(this.sTafel(i), 17.5), w = a - Math.PI / 2 + .34, c = Math.cos(w), s = Math.sin(w), z = 3.4;                                        // zum Fahrer gedreht
      T.quader(x - s * -.0, z - .35, -y, B + .7, Ho + .7, .42, '#eceae3', 0, w); for (const q of [-5.2, 5.2]) T.quader(x + q * c - Math.sin(w) * .5, 0, -y - q * s - Math.cos(w) * .5, .46, z + Ho, .46, '#565c61', 7, w); for (const q of [-4.6, 0, 4.6]) T.quader(x + q * c + Math.sin(w) * 1.5, z + Ho + .9, -y - q * s + Math.cos(w) * 1.5, 1.1, .2, .5, '#fff1cc', 1, w);
      const bild = await createImageBitmap(await blob(`${pfad}/${n}.webp`), { imageOrientation: 'flipY', colorSpaceConversion: 'none' }), t = this.textur(bild); t.flipY = false; const e = this.bildTafel(t, x + Math.sin(w) * .26, y - Math.cos(w) * .26, z, B, Ho, w, { leucht: 1.0 }); e.material.uniforms.uAn = this.uTa ||= { value: 0 }; this.tafel[i] = { x, y, z: z + Ho / 2, w };
    }));
    const m = teilMat(this.o, false); m.uniforms.uAn = this.uTa; m.uniforms.uKraft.value = 1.6; this._netz(T.geo(), m, 0, true);
  }
  preismast(zeilen, kopf = 'BrandWerkX', grund = FARBE.blau) {
    const c = Object.assign(document.createElement('canvas'), { width: 768, height: 1536 }), g = c.getContext('2d'), R = zeilen.length; g.lang = SPRACHE;
    g.fillStyle = grund; g.fillRect(0, 0, 768, 1536); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 118px "Sofia Sans"'; g.fillText(kopf, 384, 152);
    const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g' }, zi = (t, X, Y, h) => { const b = h * .52, d = h * .105, l = 0; let u = X; for (const z of [...t].reverse()) { if (z === '.' || z === ',') { g.fillStyle = '#ffd84a'; g.fillRect(u - d * .2, Y + h - d, d * 1.05, d * 1.05); if (z === ',') { g.beginPath(); g.moveTo(u + d * .3, Y + h - d * .1); g.lineTo(u + d * .85, Y + h - d * .1); g.lineTo(u + d * .25, Y + h + d * .85); g.lineTo(u - d * .2, Y + h + d * .85); g.closePath(); g.fill(); } u -= d * .6; continue; } u -= b; const S = { a: [d * .5, 0, b - d, d], b: [b - d, d * .5, d, h / 2 - d * .6], c: [b - d, h / 2 + d * .1, d, h / 2 - d * .6], d: [d * .5, h - d, b - d, d], e: [0, h / 2 + d * .1, d, h / 2 - d * .6], f: [0, d * .5, d, h / 2 - d * .6], g: [d * .5, h / 2 - d / 2, b - d, d] }; for (const k of 'abcdefg') { g.fillStyle = (SEG[z] || '').includes(k) ? '#ffd84a' : '#1b1f22'; const q = S[k]; g.beginPath(); g.roundRect(u + q[0], Y + q[1], q[2], q[3], d * .35); g.fill(); } u -= h * .13; } };
    zeilen.forEach(([t, p, e], i) => { const h = (1536 - 290) / R, Y = 270 + i * h; g.fillStyle = '#0c0e10'; g.beginPath(); g.roundRect(40, Y, 688, h - 26, 22); g.fill(); g.font = '600 46px "Sofia Sans"'; g.fillStyle = 'rgba(255,255,255,.72)'; g.textAlign = 'right'; g.fillText(e, 690, Y + 74); const frei = 612 - g.measureText(e).width - 26; g.fillStyle = '#fff'; g.textAlign = 'left'; let s = 76; do { s -= 2; g.font = `700 ${s}px "Sofia Sans"`; } while (g.measureText(t).width > frei && s > 34); g.fillText(t, 78, Y + 72); zi(p, 690, Y + 126, h - 196); });
    const T = new Teile(), B = 7.4, Ho = 14.8, z = 1.6; T.quader(0, z - .3, 0, B + .6, Ho + .6, .9, '#e9ebec'); for (const q of [-2.9, 2.9]) T.quader(q, 0, 0, .5, 2, .7, '#565c61', 7); const G = this.mastG = new Group(), k = new Mesh(T.geo(), teilMat(this.o, false)); k.frustumCulled = false; G.add(k); this.o.welt.add(G);
    const e = this.bildTafel(this.textur(c), 0, 0, z, B, Ho, 0, { leucht: 1.1 }); this.o.welt.remove(e); e.position.z = .5; G.add(e); e.material.uniforms.uAn = this.uTa ||= { value: 0 }; this._mastStellen();
  }
  _mastStellen() { if (!this.mastG) return; const s0 = this.sMast = this.sKurve - 46, [x, y, a] = this.rechtsVon(s0, 13.5), w = a - Math.PI / 2 + .20; this.mastG.position.set(x, 0, -y); this.mastG.rotation.y = w; this.mast = { x, y, z: 9 }; }
  // ---------- weitere Strassen: jede steht fuer eine eigene Seite
  _netzStrassen() {
    if (this.netzEigen) return this.netzEigen(this);
    const S = [
      { P: [[-196, 360], [-168, 352], [-140, 330], [-118, 300], [-88, 286], [-52, 278], [-38, 268]] },
      { P: [[118, 372], [100, 356], [78, 352], [58, 330], [46, 302], [23, 281]] },
      { P: [[96, 252], [85, 260], [72, 268], [56, 262], [40, 262], [24, 262]] },
      { P: [[64, 470], [54, 440], [58, 412], [46, 382], [36, 352], [28, 320], [23, 296]] },
      { P: [[66, 196], [56, 208], [40, 212], [26, 222], [16, 236], [8, 250]] },
    ]; this.netzS = []; const o = this.o;
    const TEXT = suche('maler'), gross = o.handy ? 1.28 : 1.08; for (const [nr, { P }] of S.entries()) { const t = TEXT[nr]; const w = new Weg(catmull(P.map((q) => ausBlick(...q)), 10)), b = 7.5, uB = { value: 0 }; const m = this.asphalt.clone(); m.uniforms = { ...this.asphalt.uniforms, uBau: uB, uT: { value: new Vector3(-999, 1, 1) } }; m.fragmentShader = this.asphalt.fragmentShader.replace(/R = [\d.]+ \+ .*?;/, `R = ${(b / 2).toFixed(2)};`); this._netz(bandGeo(band(w.p, b + 4, .03)), m, -13);
      const [x, y] = w.bei(10), T = new Teile(), hz = 5.0, sb = 34, sh = 7.4, sw = this.hof.w; const c = this.schrift(t, '', { b: 1280, h: 280, grund: FARBE.gelb, farbe: '#17181a' }); const g = new Group(); const tex = this.textur(c), e = this.bildTafel(tex, 0, 0, 0, sb, sh, 0, { leucht: .5 }); o.welt.remove(e); e.position.set(0, hz + sh / 2, .3); g.add(e); T.quader(0, hz - .2, 0, sb + .4, sh + .4, .4, '#dfe3e6'); for (const q of [-11, 11]) T.quader(q, 0, -.1, .5, hz + sh, .5, '#7b8186', 7); const k = new Mesh(T.geo(), teilMat(o, false)); k.frustumCulled = false; g.add(k); g.position.set(x, 0, -y); g.rotation.y = sw; g.userData.gr = gross * Math.min(1.75, Math.max(1, Math.hypot(P[0][0], P[0][1] + 40) / 285)); o.welt.add(g); this.netzS.push({ w, uB, g, c, tex }); }
  }
  /** Schilder an den Nebenstrassen neu beschriften, sobald das Gewerbe bekannt ist */
  netzNamen(liste) { this.netzS.forEach((s, i) => { this.schrift(liste[i], '', { b: 1280, h: 280, grund: FARBE.gelb, farbe: '#17181a', c: s.c }); s.tex.needsUpdate = true; }); }
  netzStand(p, oben = 1) { this.netzS.forEach((s, i) => { const q = weich(i * .11, i * .11 + .52, p); s.uB.value = q * (s.w.lang + 1) - .5 * (1 - q); const h = weich(i * .11 - .02, i * .11 + .12, p); s.g.visible = h > .002; if (this.netzWall) this.netzWall[i].visible = s.uB.value > 2; s.g.scale.setScalar(Math.max(.001, h + Math.sin(h * Math.PI) * .08) * (.27 + (s.g.userData.gr * (this.schildK || 1) - .27) * oben)); }); }
  schritt(zeit, dt) {
    const L = this.weg.lang, o = this.o; o.uBau.value = this.bau; const los = this.bau > (this.vorab || 0); if (los) this.plan = Math.min(L + 40, Math.max(this.plan, 1) + dt * (L + 40) * 1.5); o.uPlan.value = this.plan; o.uHin.value += ((los || this.plan > 0 ? 0 : this.hinweis) - o.uHin.value) * Math.min(1, dt * 6); const wp = Math.min(this.bau, L - 26), ne = weich(L - 74, L - 26, this.bau); let [x, y, a] = this.weg.bei(wp); x -= Math.sin(a) * 14 * ne; y += Math.cos(a) * 14 * ne; a += .5 * Math.sin(ne * Math.PI); this.walze.position.set(x, 0, -y); this.walze.rotation.y = a; this.wSchatten.position.set(x + 4.4, .06, -y - 1.8); this.wSchatten.rotation.y = .39;
    this.fertig = this.bau > L - .5; this.an += ((this.fertig ? 1 : 0) - this.an) * Math.min(1, dt * 1.8); o.uAn.value = o.winter ? .62 + .38 * this.an : this.an; if (this.spray) { const v = dt > 0 ? (this.bau - (this.bauAlt ?? 0)) / dt : 0; this.bauAlt = this.bau; const u = this.spray.material.uniforms.uKraft2; u.value += (klemm(v / 40) - u.value) * Math.min(1, dt * 6); } this.walze.visible = this.wSchatten.visible = !(this.fertig && this.o.kamera.position.y < 30); this._fahren(zeit, dt);
  }
}
