// Der Hof des Besuchers in Richtung A: Haus mit Schaufenster, Ladenschild mit seinem Namen und auf dem Dach die grosse Tafel mit der ersten Skizze seiner Website.
// Gebaut in Hofkoordinaten: u = rechts, v = nach hinten, z = hoch (Meter). Die Tafel schaut nach vorn (-v).
import { Mesh, PlaneGeometry, BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute, DoubleSide } from 'three';
import { Teile } from './hof.js';
import { seite, schild, genau } from './entwurf.js';
import { WORT } from '#sprache';
import { WEG } from '#weg';

const zufall = (z) => () => (z = (z * 16807) % 2147483647) / 2147483647;
const klemm = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Masse der Tafel. Mitte u, Vorderseite v, Unterkante z */
export const TAFEL = { u: -10, v: 5.2, z: 6.75, b: 21, h: 21 * 830 / 1280 };
const LADEN = { z: 4.02, h: 2.15, b: 21 };
const SKALA = 1.5;                                                                     // Skizze mit 1920 x 1245 Punkten malen, damit sie auch gross scharf ist

/** Balken zwischen zwei Punkten [x, y, z] */
function balken(T, a, b, d, farbe, code = 7) {
  const r = b.map((v, i) => v - a[i]), l = Math.hypot(...r), n = r.map((v) => v / l), q = Math.abs(n[1]) > .9 ? [1, 0, 0] : [0, 1, 0];
  const kreuz = (p, s) => [p[1] * s[2] - p[2] * s[1], p[2] * s[0] - p[0] * s[2], p[0] * s[1] - p[1] * s[0]], norm = (p) => { const m = Math.hypot(...p); return p.map((v) => v / m); };
  const s = norm(kreuz(n, q)), t = kreuz(n, s), c = [1, 3, 5].map((i) => parseInt(farbe.slice(i, i + 2), 16)), E = (p, i, j) => p.map((v, k) => v + (s[k] * i + t[k] * j) * d / 2);
  for (const [i0, j0, i1, j1, nn] of [[-1, -1, 1, -1, t.map((v) => -v)], [1, -1, 1, 1, s], [1, 1, -1, 1, t], [-1, 1, -1, -1, s.map((v) => -v)]]) T.flaeche([E(a, i0, j0), E(a, i1, j1), E(b, i1, j1), E(b, i0, j0)], nn, c, code);
}

const FRAG = /* glsl */ `varying vec3 vW, vN, vO, vL, vK; varying vec4 vF; uniform float uAn, uLaden; uniform vec3 uFarbe;
  float eck(vec2 p, vec2 b){ vec2 q = abs(p) - b; return max(q.x, q.y); }
  /** Rueckwand je Gewerbe. 1 Werkstatt: Lochwand mit Werkzeug und Werkbank. 2 Salon: runde Spiegel mit Licht. 3 Gaststube: Flaschen vor warmem Licht. 4 Lager: Kartons */
  vec3 einrichtung(vec2 f){ vec3 c;
    if (uLaden < 1.5) { c = mix(vec3(.80, .74, .66), uFarbe * .45 + .05, step(abs(f.y - 2.0), .74)); float n = floor(f.x / .42), z = h1(vec2(n, 3.)), y = f.y - 2. - (z - .5) * .3, x = fract(f.x / .42) * .42 - .21, s = min(eck(vec2(x, y), vec2(.026, .30)), eck(vec2(x, y - .30 * sign(z - .4)), vec2(.05 + .10 * fract(z * 7.), .06))); c = mix(c, mix(vec3(.92), vec3(.74, .44, .20), step(.5, fract(z * 13.))), step(s, 0.));
      float k = h1(vec2(floor(f.x / .27), 9.)); c = mix(c, mix(vec3(.92, .90, .86), mix(uFarbe * 1.7, vec3(.16, .36, .66), step(.7, k)), step(abs(f.y - 1.11), .07)), step(abs(fract(f.x / .27) - .5), .37) * step(.3, k) * step(abs(f.y - 1.11), .125)); c = mix(c, vec3(.70, .48, .28), step(abs(f.y - .945), .045)); if (f.y < .9) c = vec3(.13, .14, .16) + vec3(.13, .135, .14) * step(.05, fract(f.x / .9)) * step(.10, fract(f.y / .30)); }
    else if (uLaden < 2.5) { c = mix(vec3(.98, .90, .82), uFarbe * 1.2 + .25, .24); vec2 q = vec2((fract(f.x / 1.55) - .5) * 1.55, f.y - 1.80); float r = length(q), b = floor(f.x / .11), z = h1(vec2(b, 5.)); c += vec3(2.6, 2.0, 1.4) * smoothstep(.07, .02, abs(r - .53)) + vec3(.42, .30, .18) * exp(-max(r - .53, 0.) * 5.); c = mix(c, vec3(.42, .50, .56) * (.9 + .7 * q.y), step(r, .48)); c = mix(c, vec3(.30, .19, .13), step(abs(f.y - .98), .035) * step(abs(q.x), .62)); c = mix(c, mix(uFarbe * 1.6 + .08, vec3(.95), z), step(1.015, f.y) * step(f.y, 1.08 + .16 * z) * step(.22, fract(f.x / .11)) * step(abs(q.x), .55) * step(.4, z)); }
    else if (uLaden < 3.5) { c = mix(vec3(.62, .34, .17), uFarbe + .04, .45); if (f.y < 1.12) c = vec3(.27, .15, .08) * (.7 + .5 * step(.06, fract(f.x / .55))); float n = step(1.92, f.y), y = f.y - 1.42 - n * .52, z = h1(vec2(floor(f.x / .14), n + 2.)); c = mix(c, vec3(2.0, 1.22, .56), step(0., y) * step(y, .46) * .62); c = mix(c, mix(vec3(.07, .16, .06), vec3(.30, .10, .03), z), step(0., y) * step(y, .20 + .16 * z) * step(abs(fract(f.x / .14) - .5), .36 - .20 * step(.17, y)) * step(.18, z)); c = mix(c, vec3(.13, .07, .04), step(abs(y + .02), .025)); }
    else { float n = floor(f.y / .92), y = f.y - n * .92, br = .62 + .5 * h1(vec2(n, 4.)), b = floor(f.x / br), x = f.x - b * br, z = h1(vec2(b, n + 1.)), da = step(y, .48 + .34 * z) * step(.03, x) * step(x, br - .03) * step(.14, z); c = vec3(.26, .23, .20); c = mix(c, vec3(.70, .47, .27) * (.75 + .5 * h1(vec2(b, n + 6.))), da); c = mix(c, vec3(.90, .76, .54), da * step(abs(x - br * .5), .04)); c = mix(c, uFarbe * 1.4 + .02, step(y, .075)); c = mix(c, uFarbe + .01, step(abs(fract(f.x / 2.4) - .5), .02)); }
    return c; }
  /** Was mitten im Raum steht: Leiter, Stuehle, Tische mit Haengelampen, Palette */
  vec4 mitte(vec2 f){
    if (uLaden < 1.5) { float x = mod(f.x, 3.35) - 1.9, y = f.y; float s = min(abs(x - .30 + y * .15), abs(x + .30 - y * .15)) - .03; s = max(s, y - 1.9); float t = max(abs(fract(y / .30) - .5) * .30 - .022, abs(x) - .30 + y * .15); return vec4(vec3(.86, .72, .30), step(min(s, max(t, y - 1.9)), 0.)); }
    if (uLaden < 2.5) { float x = (fract(f.x / 1.55) - .5) * 1.55; float s = min(eck(vec2(x, f.y - 1.0), vec2(.25 - .05 * step(1.22, f.y), .32)), min(eck(vec2(x, f.y - .56), vec2(.31, .10)), min(eck(vec2(x, f.y - .28), vec2(.035, .22)), eck(vec2(x, f.y - .03), vec2(.24, .03))))); return vec4(uFarbe * .9 + .02, step(s, 0.)); }
    if (uLaden < 3.5) { float x = (fract(f.x / 1.68) - .5) * 1.68, a = abs(x); vec2 q = vec2(x, f.y - 2.12); float l = step(length(q * vec2(1., 1.25)), .21) * step(0., q.y); if (l > 0.) return vec4(4.2, 2.7, 1.2, 1.); float s = min(eck(vec2(x, f.y - .75), vec2(.42, .028)), min(eck(vec2(x, f.y - .37), vec2(.03, .37)), min(eck(vec2(a - .66, f.y - .70), vec2(.025, .28)), eck(vec2(a - .56, f.y - .45), vec2(.12, .025))))); s = min(s, eck(vec2(a - .64, f.y - .22), vec2(.02, .22))); return vec4(vec3(.045, .022, .012), max(step(s, 0.), step(eck(vec2(x, f.y - 2.8), vec2(.010, .60)), 0.))); }
    float x = mod(f.x, 3.35) - 1.2, y = f.y - .14, i = floor(x / .52), j = floor(y / .44), z = h1(vec2(i, j + 3.)); float da = step(abs(x - .26), .77) * step(0., y) * step(j, 1. + step(.5, h1(vec2(i, 8.)))) * step(.03, fract(x / .52)) * step(.04, fract(y / .44)); if (y < 0.) return vec4(vec3(.46, .32, .19), step(abs(x - .26), .80) * step(.3, fract(x / .4))); return vec4(mix(vec3(.74, .50, .29) * (.8 + .4 * z), vec3(.92, .78, .56), step(abs(fract(x / .52) - .5), .07)), da); }
  /** Blick in den Laden: Rueckwand, Decke mit Lampen, Boden. So bekommt das Schaufenster Tiefe, ohne dass dahinter etwas steht */
  vec3 laden(vec3 p, vec3 d){
    float zelle = floor((p.x + 60.) / 6.7), x0 = zelle * 6.7 - 60., tiefe = 5.2; vec3 t = vec3(d.x > 0. ? (x0 + 6.7 - p.x) / d.x : (x0 - p.x) / min(d.x, -1e-4), d.y > 0. ? (3.35 - p.y) / max(d.y, 1e-4) : (0. - p.y) / min(d.y, -1e-4), (-6.4 - tiefe - p.z) / min(d.z, -1e-4));
    float k = min(t.x, min(t.y, t.z)); vec3 q = p + d * k; float ab = mix(1., .55, clamp((-6.4 - q.z) / tiefe, 0., 1.)); vec3 c;
    if (k == t.y) { if (d.y > 0.) { vec2 g = abs(fract(vec2(q.x / 1.9, q.z / 1.7)) - .5); c = vec3(1.05, .86, .62) + vec3(4.2, 3.2, 2.0) * step(max(g.x, g.y * 1.4), .13); } else c = vec3(.40, .26, .15) * (.75 + .5 * n2(q.xz * vec2(1.2, 7.))); }
    else { vec2 f = vec2(k == t.x ? q.z : q.x, q.y); vec3 wand = mix(vec3(.98, .74, .48), uFarbe * 1.5 + .10, k == t.x ? .45 : .12) * (.62 + .5 * smoothstep(3.3, 1.2, f.y)); float brett = f.y / .74 - .15, r = fract(brett), n = floor(brett), breit = mix(.55, .17, h1(vec2(floor(f.x / 1.1), n + 3.))), id = floor(f.x / breit), z = h1(vec2(id, n * 7. + zelle)), im = step(.06, fract(f.x / breit)) * step(fract(f.x / breit), .94), ho = .28 + .50 * h1(vec2(id + 7., n)), da = smoothstep(ho + .03, ho, r) * step(.26, z) * step(0., n) * step(n, 2.6) * im;
      vec3 ding = mix(mix(vec3(.34, .20, .11), vec3(.86, .74, .56), h1(vec2(id + 3., n))), uFarbe * 1.3 + .02, step(.74, h1(vec2(id + 9., n)))) * (.70 + .45 * (1. - r)); c = mix(wand, ding, da * .8); c = mix(c, vec3(.22, .13, .07), smoothstep(.93, .95, r) * step(-.5, n) * step(n, 2.6) * .85); c *= .74 + .5 * exp(-pow(fract(f.x / 1.9) - .5, 2.) * 7.) * smoothstep(.6, 3.2, f.y); if (uLaden > .5) c = einrichtung(f) * (.80 + .45 * exp(-pow(fract(f.x / 1.9) - .5, 2.) * 7.) * smoothstep(.4, 3.0, f.y)); }
    if (uLaden > .5) { float tm = (-8.9 - p.z) / min(d.z, -1e-4); if (tm > 0. && tm < k) { vec4 m = mitte((p + d * tm).xy); if (m.a > .5) { c = m.rgb; ab = .85; } } }
    return c * ab * 1.45; }
  void main(){
    vec3 n = normalize(vN), v = normalize(vW - cameraPosition); if (dot(n, v) > 0.) n = -n; int k = int(vF.a + .5); vec3 a = pow(vF.rgb, vec3(2.2)), lt = vec3(0.); float ao = .50 + .50 * smoothstep(-.2, 3.0, vW.y);
    vec2 w = abs(vO.x) > .5 ? vL.zy : vL.xy;                                                             // Wand laengs oder quer
    if (k == 1) lt = vec3(3.6, 2.2, 1.05) * uAn;
    else if (k == 10) { a *= .90 + .10 * fbm(w * .55) + .10 * n2(w * 7.); a *= mix(.74, 1., smoothstep(.1, 1.5, vL.y + n2(w * 1.7) * .8)); a *= mix(1., .80, smoothstep(6.0, 6.6, vL.y)); a = mix(a, WEISS * .95, smoothstep(.34, .16, vL.y + n2(w * 1.3) * .34 - .14)); }
    else if (k == 11) { float b = fract(w.x / .22); a *= (.72 + .5 * n2(vec2(floor(w.x / .22) * 3.1, w.y * .5))) * mix(.45, 1., smoothstep(.0, .10, b)); }
    else if (k == 12) { a = WEISS * (.93 + .12 * n2(vL.xz * 1.1)); n = normalize(n + (vec3(n2(vL.xz * 1.9), n2(vL.xy * 1.9 + 4.), n2(vL.zx * 1.9 + 9.)) - .5) * .42); ao = 1.; }
    else if (k == 13) { vec3 d = normalize(vL - vK); lt = laden(vL, d) * mix(.10, 1., uAn); float fr = .04 + .55 * pow(1. - abs(dot(n, v)), 4.); lt += himmel(reflect(v, n)) * fr * .55; a = vec3(.01); }
    else if (k == 14) { float s = fract(vL.y / .62); a *= .90 + .10 * n2(w * 3.); a *= mix(.52, 1., smoothstep(0., .055, s)); a *= mix(1., .86, step(.5, fract(w.x / .28)) * .5); }
    else if (k == 15) a = uFarbe * (vF.r > .5 ? 1. : .6);
    float sch = schatten(vW, n); vec3 c = licht(a, n, sch, ao);
    if (k == 5 || k == 7) { float fr = (k == 5 ? .10 : .06) + .6 * pow(1. - abs(dot(n, v)), 4.); c = mix(c, himmel(reflect(v, n)), fr); }
    if (k == 10 || k == 11 || k == 14 || k == 0 || k == 15) c += a * vec3(1.9, 1.16, .56) * uAn * (exp(-pow((vL.x + 10.) / 12., 4.)) * smoothstep(6.6, 2.6, vL.y) * .42 + exp(-dot(vL.xy - vec2(12.4, 4.1), vL.xy - vec2(12.4, 4.1)) / 5.) * 1.2) * step(-8., vL.z);        // Schein der Lampen
    gl_FragColor = vec4(dunst(c + lt, vW), 1.); }`;
const VERT = /* glsl */ `attribute vec4 f; varying vec3 vW, vN, vO, vL, vK; varying vec4 vF; void main(){ vF = vec4(f.rgb / 255., f.a); vL = position; vO = normal; vN = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vK = transpose(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz); gl_Position = projectionMatrix * viewMatrix * w; }`;
const BILD_VERT = `varying vec3 vW, vN; varying vec2 vUv; void main(){ vUv = uv; vN = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;

export class HofBau {
  constructor(o, h) {
    this.o = o; this.h = h; this.H = h.hof; this.uFarbe = { value: [.5, .07, .02] }; this.uFrei = { value: 0 }; this.uLaden = { value: 0 }; this.uAn = o.uAn; this.werte = { name: '', ort: WORT.ort, art: 'anderes' };
    this._haus(); this._tafel(); this._rand(); this._rutsch();
  }
  /** Hofpunkt -> Karte */
  K(u, v) { const { x, y, w } = this.H, c = Math.cos(w), s = Math.sin(w); return [x + u * c - v * s, y + u * s + v * c]; }
  /** Hofpunkt -> Raum (three) */
  R(u, v, z) { const [x, y] = this.K(u, v); return [x, z, -y]; }
  _stelle(e, u = 0, v = 0, z = 0, w = 0) { e.position.set(...this.R(u, v, z)); e.rotation.y = this.H.w + w; e.frustumCulled = false; this.o.welt.add(e); return e; }

  _haus() {
    const o = this.o, T = new Teile(), r = zufall(19), Q = (u, v, z, b, h, t, f, c = 0) => T.quader(u, z, -v, b, h, t, f, c), P = '#ece5d6', DU = '#23282e';
    // Haupthaus mit Satteldach
    Q(-10, 13.4, 0, 25, 6.6, 14, P, 10); const first = 9.9, tr = 6.6, d = .5, vv = 5.7, vh = 21.1, U0 = -23.2, U1 = 3.2, F = (e, n, f, c) => T.flaeche(e.map(([u, v, z]) => [u, z, -v]), n, [1, 3, 5].map((i) => parseInt(f.slice(i, i + 2), 16)), c);
    for (const u of [-22.5, 2.5]) F([[u, 6.4, tr], [u, 20.4, tr], [u, 13.4, first], [u, 13.4, first]], [u < -10 ? -1 : 1, 0, 0], '#8a6b4c', 11);
    F([[U0, vv, tr - .1], [U1, vv, tr - .1], [U1, 13.4, first], [U0, 13.4, first]], [0, -1, 0], '#6b5038', 11); F([[U0, vh, tr - .1], [U1, vh, tr - .1], [U1, 13.4, first], [U0, 13.4, first]], [0, -1, 0], '#6b5038', 11);
    this._schneedach(T, U0 - .1, U1 + .1, vv - .15, 13.4, tr, first + .05, d, r); this._schneedach(T, U0 - .1, U1 + .1, vh + .15, 13.4, tr, first + .05, d, r);
    Q(-10, 5.62, 6.40, 26.4, .17, .22, '#747c83', 7); for (const u of [-22.2, 2.2]) Q(u, 6.26, .2, .15, 6.3, .15, '#747c83', 7);
    Q(-19.6, 15.6, 7.6, 1.2, 3.4, 1.2, '#8c5a48', 10); Q(-19.6, 15.6, 11, 1.4, .28, 1.4, '#f3f7fc', 12);
    for (let i = 0; i < 64; i++) { const u = -22.8 + r() * 25.6, l = .16 + r() * r() * .85, b = .05 + r() * .05; T.stumpf(u, 6.42 - l, -5.62, .012, .012, b, b, l, '#cfe2f2', 5); }                 // Eiszapfen an der Rinne
    // Erdgeschoss: Schaufenster, Tuer, Sockel
    Q(-10, 6.36, 0, 25.1, .42, .12, '#8b8780', 10);
    for (const [u, b] of [[-17.9, 6.3], [-10.9, 6.3], [-2.5, 5.0]]) { Q(u, 6.33, .42, b + .34, 3.14, .22, DU, 7); Q(u, 6.24, .58, b, 2.82, .10, '#f3dcae', 13); const n = b > 6 ? 3 : 2; for (let i = 1; i < n; i++) Q(u - b / 2 + b * i / n, 6.17, .58, .09, 2.82, .10, DU, 7); Q(u, 6.17, 2.68, b, .08, .10, DU, 7); Q(u, 6.08, .34, b + .5, .10, .42, '#dfe4e8', 10); Q(u, 6.08, .44, b + .44, .07, .38, '#f3f7fc', 12); }
    Q(-6.4, 6.33, 0, 1.9, 3.3, .24, DU, 7); Q(-6.4, 6.24, .16, 1.56, 2.92, .10, '#f3dcae', 13); Q(-6.4, 6.17, 1.0, 1.56, .10, .10, DU, 7); Q(-5.85, 6.12, 1.0, .06, .9, .08, '#c9cdd1', 7); Q(-6.4, 5.7, 0, 2.6, .16, 1.3, '#9a968e', 10);
    // Markise in der Farbe des Gewerbes, dazu Lampen ueber dem Ladenschild
    for (let i = 0; i < 26; i++) { const u = -20.7 + (i + .5) * 21.4 / 26, b = 21.4 / 26, f = i % 2 ? '#f5f0e4' : '#ffffff', c = i % 2 ? 0 : 15, a = [[u - b / 2, 6.3, 3.98], [u + b / 2, 6.3, 3.98], [u + b / 2, 4.7, 3.42], [u - b / 2, 4.7, 3.42]]; F(a, [0, .94, .33], f, c); F([[u - b / 2, 4.7, 3.42], [u + b / 2, 4.7, 3.42], [u + b / 2, 4.7, 3.12], [u - b / 2, 4.7, 3.12]], [0, 0, 1], f, c); }
    for (const u of [-18, -14, -10, -6, -2]) { Q(u, 5.75, 6.22, .07, .07, .85, DU, 7); Q(u, 5.36, 6.10, .42, .14, .24, DU, 7); Q(u, 5.36, 6.06, .34, .05, .18, '#fff0cc', 1); }
    // Kuebel mit kleinen Tannen
    for (const u of [-21.9, -7.9, -4.9, .8]) { T.stumpf(u, 0, -5.0, .62, .62, .78, .78, .62, '#50565c', 10); T.stumpf(u, .58, -5.0, 1.0, 1.0, .5, .5, .8, '#233c30', 11); T.stumpf(u, 1.2, -5.0, .8, .8, .05, .05, 1.25, '#294538', 11); T.stumpf(u, 1.72, -5.0, .56, .56, .03, .03, .8, '#f3f7fc', 12); }
    // Anbau mit Rolltor
    Q(10.8, 13.4, 0, 16.6, 4.3, 12, '#e4ddcf', 10); Q(10.8, 13.4, 4.3, 17.0, .34, 12.4, '#3a4046', 7); T.stumpf(10.8, 4.64, -13.4, 16.9, 12.3, 16.2, 11.6, .42, '#f3f7fc', 12);
    Q(12.4, 7.33, 0, 6.5, 3.75, .2, DU, 7); Q(12.4, 7.24, .06, 6.1, 3.5, .14, '#c6cbd0', 14); for (let i = 0; i < 4; i++) Q(10.1 + i * 1.53, 7.15, 2.02, 1.2, .42, .08, '#ffe2ae', 1); Q(12.4, 6.95, 4.06, .5, .16, .8, DU, 7); Q(12.4, 6.72, 4.0, .40, .07, .3, '#fff0cc', 1);
    Q(5.6, 7.33, 0, 1.3, 2.4, .2, '#4a5158', 7); Q(5.6, 7.24, 1.35, .7, .7, .08, '#ffe2ae', 1);
    // Tafel auf dem Dach: Rahmen, Stuetzen nach hinten, Schneehaube
    const { u, v, z, b, h } = TAFEL; Q(u, v + .34, z - .34, b + .72, h + .68, .5, '#1c2127', 7); Q(u, v + .3, z + h + .34, b + .9, .06, .8, '#eef3f8', 12); T.stumpf(u, z + h + .38, -(v + .3), b + .9, .82, b + .3, .4, .30, '#f3f7fc', 12);
    for (const q of [-9.2, -4.6, 0, 4.6, 9.2]) { balken(T, [u + q, z - .3, -(v + .85)], [u + q, z + h, -(v + .85)], .26, '#5b636b'); balken(T, [u + q, z + h * .82, -(v + .9)], [u + q, 9.4, -12.6], .20, '#5b636b'); balken(T, [u + q, z + h * .40, -(v + .9)], [u + q, 8.2, -9.8], .16, '#5b636b'); } for (const y of [z + .8, z + h * .5, z + h - .8]) balken(T, [u - b / 2, y, -(v + .72)], [u + b / 2, y, -(v + .72)], .16, '#5b636b');
    // Ladenschild: Kasten hinter dem Schriftbild
    Q(TAFEL.u, 6.18, LADEN.z - .10, LADEN.b + .3, LADEN.h + .2, .40, '#191d22', 7);
    const m = this.matH = o.mat({ side: DoubleSide, uniforms: { uAn: this.uAn, uFarbe: this.uFarbe, uLaden: this.uLaden }, vertexShader: VERT, fragmentShader: FRAG }), e = this._stelle(new Mesh(T.geo(), m)); o.werfer.push(e);
  }
  /** Dachflaeche unter Schnee: weiche Dicke, runde Traufe, leicht wellig. v0 = Traufe, v1 = First */
  _schneedach(T, u0, u1, v0, v1, z0, z1, d, r) {
    const n = 44, m = 9, ho = Array.from({ length: n + 1 }, () => r()), P = [], hn = (i, t) => d * (.80 + .35 * ho[i]) * Math.sqrt(klemm(t * 9)) * (1 + .12 * Math.sin(i * .9 + t * 7));
    for (let j = 0; j <= m; j++) { const t = (j / m) ** 1.9; for (let i = 0; i <= n; i++) { const s = i / n, ra = Math.sqrt(klemm(Math.min(s, 1 - s) * 40)); P.push([u0 + (u1 - u0) * s, z0 + (z1 - z0) * t + hn(i, t) * ra + .02, -(v0 + (v1 - v0) * t - (j === 0 ? 0 : 0) + (v0 < v1 ? -1 : 1) * .10 * ho[i] * (1 - t))]); } }
    const N = (a, b, c) => { const x = b.map((q, i) => q - a[i]), y = c.map((q, i) => q - a[i]), k = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = Math.hypot(...k) || 1, g = k[1] < 0 ? -1 : 1; return k.map((q) => q / l * g); };
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = P[j * (n + 1) + i], b = P[j * (n + 1) + i + 1], c = P[(j + 1) * (n + 1) + i + 1], e = P[(j + 1) * (n + 1) + i]; T.flaeche([a, b, c, e], N(a, b, c), [243, 247, 252], 12); }
    for (let i = 0; i < n; i++) { const a = P[i], b = P[i + 1], vor = v0 < v1 ? 1 : -1; T.flaeche([[a[0], a[1] - .30, a[2]], [b[0], b[1] - .30, b[2]], b, a], [0, -.2, vor], [226, 235, 246], 12); }
  }

  /** Bildflaechen zeigen ihre Farben unveraendert (Alpha 0, siehe uTafel in ort.js). Auf der Tafel liegt anfangs Schnee, er rutscht ab, sobald der Weg frei ist */
  _bild(tex, b, h, schnee) {
    return new Mesh(new PlaneGeometry(b, h), this.o.mat({ side: DoubleSide, uniforms: { t: { value: tex }, uFrei: schnee ? this.uFrei : { value: 1.5 }, uAn: this.uAn, tF: { value: schnee ? this._finger() : tex } }, vertexShader: BILD_VERT, fragmentShader: /* glsl */ `varying vec3 vW, vN; varying vec2 vUv; uniform sampler2D t, tF; uniform float uFrei, uAn;
      void main(){ if (!gl_FrontFacing) { gl_FragColor = vec4(dunst(licht(vec3(.03), normalize(vN), 1., 1.), vW), 1.); return; }
        float welle = (n2(vec2(vUv.x * 7., 3.)) - .5) * .20 + (n2(vec2(vUv.x * 26., 8.)) - .5) * .06, kante = mix(1.25, -.25, uFrei) + welle * smoothstep(0., .12, uFrei);
        if (vUv.y > kante) { vec3 b = pow(texture2D(t, vUv).rgb, vec3(2.2)); b *= mix(.80, 1., smoothstep(-.4, .9, uAn)) * (1. - .55 * smoothstep(.030, 0., vUv.y - kante) * step(kante, 1.)); gl_FragColor = vec4(b, 0.); return; }
        vec2 q = vec2(vUv.x * 21., vUv.y * 13.6 + uFrei * 9.), uf = vec2(vUv.x, vUv.y + uFrei * .66), e = vec2(.0035, 0.); float f = texture2D(tF, uf).r, fx = texture2D(tF, uf + e.xy).r - texture2D(tF, uf - e.xy).r, fy = texture2D(tF, uf + e.yx * 1.5).r - texture2D(tF, uf - e.yx * 1.5).r;
        vec3 n = normalize(normalize(vN) + (vec3(n2(q * .55), n2(q * .55 + 7.), n2(q * .9 + 3.)) - .5) * 1.1 + (vec3(n2(q * 2.7), n2(q * 2.7 + 7.), n2(q * 2.9 + 3.)) - .5) * .35 + vec3(.743 * fx, -fy, -.669 * fx) * 1.1 + vec3(0., .45, 0.) * smoothstep(.10, 0., kante - vUv.y));
        vec3 a = WEISS * (.98 + .10 * n2(q * 2.1)); a *= 1. - .62 * f; vec3 c = licht(a, n, .75, 1. - .35 * f) * 1.18; c += a * uSF * .16 + a * vec3(1.9, 1.05, .42) * uAn * .30 * smoothstep(.62, -.05, vUv.y + .06 * n2(q * .8)); gl_FragColor = vec4(dunst(c, vW), 1.); }` }));
  }
  /** „Deine Website“, mit dem Finger in den Schnee auf der Tafel geschrieben */
  _finger() {
    const c = Object.assign(document.createElement('canvas'), { width: 1024, height: 664 }), x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 664); x.filter = 'blur(2.5px)'; x.fillStyle = x.strokeStyle = '#f00'; x.lineJoin = 'round'; x.lineWidth = 5; x.textAlign = 'center'; x.font = '760 264px Schild'; x.letterSpacing = '14px';
    for (const [t, y, w] of [[WEG.finger[0], 300, -.025], [WEG.finger[1], 552, .012]]) { x.save(); x.translate(516, y); x.rotate(w); x.fillText(t, 0, 0); x.strokeText(t, 0, 0); x.restore(); } return this.h.textur(c);
  }
  _tafel() {
    const h = this.h, L = (b, ho) => Object.assign(document.createElement('canvas'), { width: b, height: ho });
    this.cS = L(1280 * SKALA, 830 * SKALA); const x = this.cS.getContext('2d'); x.scale(SKALA, SKALA); this.malGrund = { width: 1280, height: 830, getContext: () => x };
    this.cL = L(1536, Math.round(1536 * LADEN.h / LADEN.b)); this.tS = h.textur(this.cS); this.tL = h.textur(this.cL); this.tS.anisotropy = this.tL.anisotropy = 12;
    const { u, v, z, b, h: ho } = TAFEL; this.skizzeNetz = this._stelle(this._bild(this.tS, b, ho, true), u, v, z + ho / 2); this.ladenNetz = this._stelle(this._bild(this.tL, LADEN.b, LADEN.h, false), u, 5.95, LADEN.z + LADEN.h / 2);
  }
  /** Name, Ort und Gewerbe des Besuchers: Schild sofort, Skizze sobald das Foto da ist */
  setzen({ name, ort, art }) {
    const g = genau(art, name); this.werte = { name, ort, art }; const lin = (f, i) => Math.pow(parseInt(f.slice(i, i + 2), 16) / 255, 2.2); this.uFarbe.value = [lin(g.farbe, 1), lin(g.farbe, 3), lin(g.farbe, 5)]; this.uLaden.value = /metzger|fleisch|bäcker|kondit|feinkost|lebensmittel|kiosk|getränk|мясн|пекар|кондит|продукт|киоск|напит|butcher|baker|bakery|pastry|deli\b|grocer|beverage/i.test(g.art) ? 0 : { maler: 1, bau: 1, elektro: 1, kfz: 1, sanitaer: 1, garten: 1, beauty: 2, friseur: 2, essen: 3, umzug: 4 }[g.id] || 0;
    schild(this.cL, name || WORT.betrieb, g.farbe); this.tL.needsUpdate = true; this.skizzeAlt = true;
  }
  /** Skizze malen, wenn sie veraltet ist. Holt dabei das Foto des Gewerbes */
  malen() {
    if (!this.skizzeAlt) return; this.skizzeAlt = false; const w = { ...this.werte, name: this.werte.name || WORT.betrieb }, m = () => { seite(this.malGrund, w, () => { if (this.werte.name === w.name || (!this.werte.name && w.name === WORT.betrieb)) m(); }); this.tS.needsUpdate = true; this.neu?.(); }; m();
  }

  /** Freigeschobener Schnee rund um den Hof */
  _rand() {
    const h = this.h, o = this.o, r = zufall(23), PR = [[0, -.05], [.5, .55], [1.3, .95], [2.2, .86], [3.2, .40], [4.4, -.06]], p = [], s = [], x = [];
    const wall = (P, hh) => { const Q = []; let l = 0; for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / 1.4); for (let k = i > 1 ? 1 : 0; k <= n; k++) Q.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); l += L; }
      const n0 = p.length / 3, N = PR.length, ra = Q.map(() => r()); Q.forEach(([u, v], i) => { const a = Q[Math.max(0, i - 2)], b = Q[Math.min(Q.length - 1, i + 2)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / L, ny = -(b[0] - a[0]) / L, e = Math.min(1, i / 4, (Q.length - 1 - i) / 4), f = hh * e * (.70 + .55 * (ra[i] + (ra[i + 1] ?? .5)) / 2 + .24 * Math.sin(i * .43)), g = .85 + .4 * (ra[i + 2] ?? .5);
        for (const [q, y] of PR) { const [X, Y] = this.K(u + nx * q * g, v + ny * q * g); p.push(X, y * f, -Y); s.push(-1, 0); } if (i) for (let j = 0; j < N - 1; j++) { const m = n0 + (i - 1) * N + j; x.push(m, m + N, m + 1, m + 1, m + N, m + N + 1); } }); };
    wall([[14, 23], [-31, 23], [-33, 20], [-33, -20], [-31, -23], [30, -23], [33, -20], [33, 8]], 1.35); wall([[-25.5, 21], [-25.5, 9]], .8);
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('s', new BufferAttribute(new Float32Array(s), 2)); g.setIndex(x); g.computeVertexNormals(); const N = g.attributes.normal; for (let i = 0; i < N.count; i++) if (N.getY(i) < 0) N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i));
    const e = new Mesh(g, h.wallM); e.frustumCulled = false; o.welt.add(e);
  }
  /** Brocken, die beim Abrutschen von der Tafel fallen. uT laeuft mit uFrei */
  _rutsch() {
    const o = this.o, r = zufall(7), n = o.handy ? 130 : 240, q = new PlaneGeometry(1, 1), g = new InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); g.setAttribute('i', new InstancedBufferAttribute(new Float32Array(Array.from({ length: n * 4 }, r)), 4)); g.instanceCount = n;
    const { u, v, z, b, h } = TAFEL; const m = o.mat({ transparent: true, depthWrite: false, side: DoubleSide, uniforms: { uFrei: this.uFrei }, vertexShader: /* glsl */ `attribute vec4 i; uniform float uFrei; varying vec2 vUv; varying float vA; varying vec3 vW;
      void main(){ float ab = i.y * .62, t = clamp((uFrei - ab) / .42, 0., 1.), y0 = mix(1., .0, clamp(ab * 1.45, 0., 1.)); vec3 p = vec3((i.x - .5) * ${b.toFixed(1)}, mix(${(z + h).toFixed(1)}, ${z.toFixed(1)}, 1. - y0), .5 + i.z * 1.3); p.y -= t * t * 17. * (.75 + .5 * i.w); p.z += t * (1.5 + 2.5 * i.w); p.y = max(p.y, .3); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vUv = uv - .5; vA = smoothstep(0., .06, t) * (1. - smoothstep(.62, 1., t)); vec4 a = viewMatrix * w; a.xy += position.xy * mix(.5, 3.4, i.w * i.w) * (.7 + t); gl_Position = projectionMatrix * a; }`,
      fragmentShader: /* glsl */ `varying vec2 vUv; varying float vA; varying vec3 vW; void main(){ float d = length(vUv) * 2., f = n2(vUv * 6. + vW.xz), a = smoothstep(1., .25, d + (f - .5) * .9) * vA * .85; if (a < .004) discard; vec3 c = licht(WEISS, normalize(vec3(vUv.x, .8, vUv.y) + uSonne * .7), 1., 1.); gl_FragColor = vec4(dunst(c, vW), a); }` });
    this.rutsch = this._stelle(new Mesh(g, m), u, v, 0); this.rutsch.renderOrder = 6;
  }
  /** t 0..1: wie weit der Schnee von der Tafel gerutscht ist */
  frei(t) { this.uFrei.value = t; this.rutsch.visible = t > .01 && t < .995; }
}
