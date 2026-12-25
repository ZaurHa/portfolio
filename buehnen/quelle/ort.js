// Echtzeit-Landschaft: das echte Geretsried mit Abendsonne, Bergen und Verkehr. Einheiten: Meter. x = Osten, y = hoch, z = Sueden.
import {
  WebGLRenderer, PerspectiveCamera, OrthographicCamera, Scene, Group, Mesh, InstancedBufferGeometry, InstancedBufferAttribute, BufferGeometry, BufferAttribute, PlaneGeometry, IcosahedronGeometry, ConeGeometry,
  ShaderMaterial, WebGLRenderTarget, DepthTexture, CanvasTexture, Vector2, Vector3, Vector4, Matrix4, Color, HalfFloatType, UnsignedIntType, LessEqualCompare, LinearFilter, LinearMipmapLinearFilter,
  NoColorSpace, NoToneMapping, LinearSRGBColorSpace, DoubleSide, AdditiveBlending, CustomBlending, DstColorFactor, OneFactor, AddEquation, ShapeUtils, ClampToEdgeWrapping,
} from 'three';
import { json, gepackt } from './basis.js';

const RAUSCH = /* glsl */ `
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<4;i++){ s += a*n2(p); p = p*2.03 + 7.1; a *= .5; } return s; }
`;
const SCHNEE = /* glsl */ `
#ifdef WINTER
const vec3 WEISS = vec3(.80, .855, .93);
/** eigenes Rauschen fuer die Schneehuegel: das schnelle h1 wiederholt sich auf ganzen Zahlen und zeichnete feine Streifen */
float hw(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float nw(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); return mix(mix(hw(i), hw(i+vec2(1,0)), f.x), mix(hw(i+vec2(0,1)), hw(i+vec2(1,1)), f.x), f.y); }
float huegel(vec2 p){ p = mat2(.8, .6, -.6, .8) * p; return nw(p * .017) * 4.2 + nw(p * .061 + 7.) * 1.15 + nw(p * .29 + 3.) * .20; }
vec3 schneeN(vec2 p, float d){ float e = .5 + d * .0026, h = huegel(p); return normalize(vec3(h - huegel(p + vec2(e, 0.)), e, h - huegel(p + vec2(0., e)))); }
/** Eiskristalle: jede Zelle ist etwa zwei Pixel gross und blitzt nur, wenn sie die Sonne genau spiegelt */
float funkeln(vec2 p, vec3 n, vec3 v, float d){ float g = exp2(floor(log2(max(d, 3.) * .0021))); vec2 q = p / g, c = mod(floor(q), 1021.), f = fract(q) - .5; vec3 m = normalize(n + (vec3(h1(c), h1(c + 5.1), h1(c + 17.3)) - .5) * 1.5); return pow(max(dot(reflect(v, m), uSonne), 0.), 420.) * smoothstep(.5, .12, length(f)) * (.35 + 1.3 * h1(c + 31.7)); }
#endif
`;
export const LUFT = /* glsl */ `
precision highp sampler2DShadow;
uniform vec3 uSonne, uSF, uHO, uHM, uHH, uHG, uGlut, uBod; uniform float uNacht, uZeit; uniform vec2 uDunst;
uniform mat4 mS0, mS1; uniform float uWeich; uniform sampler2D tLam, tSpur; uniform vec4 uLam, uSpur;
#ifdef HAND
#define KARTE highp sampler2D
uniform highp sampler2D tS0, tS1;
float vgl(highp sampler2D t, vec3 p){ return step(p.z, texture(t, p.xy).r); }
#else
#define KARTE highp sampler2DShadow
uniform highp sampler2DShadow tS0, tS1;
float vgl(highp sampler2DShadow t, vec3 p){ return texture(t, p); }
#endif
${RAUSCH}${SCHNEE}
vec3 himmel(vec3 d){
  vec2 a = normalize(d.xz + 1e-5), b = normalize(uSonne.xz); float s0 = dot(a, b), s = max(s0, 0.);
  float h = max(d.y, 0.); vec3 c = mix(mix(uHG, uHH, smoothstep(-.9, .7, s0)), uHM, smoothstep(0., .115, h)); c = mix(c, uHO, smoothstep(.05, .46, h));
  return c + uGlut * (pow(s, 5.) * .30 + pow(max(dot(d, uSonne), 0.), 90.) * .9) * exp(-h * 3.6);
}
vec3 dunst(vec3 c, vec3 w){
  vec3 v = w - cameraPosition; float d = length(v); vec3 r = v / d; float dy = max(abs(v.y), .5);
  float boden = 46. * abs(exp(-max(min(w.y, cameraPosition.y), 0.) / 46.) - exp(-max(w.y, cameraPosition.y) / 46.)) / dy * d;      // Bodendunst
  float f = 1. - exp(-(d * uDunst.x + boden * uDunst.y));
  return mix(c, himmel(vec3(r.x, .015, r.z)) * .92, min(f, .96));
}
float tief(KARTE t, vec4 p, float r, float w){
  float s = 0.; for (int i = 0; i < 8; i++) { float a = w + float(i) * 2.399963; float q = sqrt((float(i) + .5) / 8.) * r; s += vgl(t, vec3(p.xy + vec2(cos(a), sin(a)) * q, p.z)); } return s * .125;
}
float spurbei(vec3 w, vec3 n){ if (uSpur.w < .001) return 0.; vec2 u = (w.xz + n.xz * 3. - uSpur.xy) * vec2(uSpur.z, -uSpur.z) + .5; if (min(min(u.x, u.y), min(1. - u.x, 1. - u.y)) < .002) return 0.; return texture2D(tSpur, u).r * uSpur.w; }
/** Laternen und Lichtspuren: xy Mitte der Karte, z 1/Breite, w Staerke. Waende bekommen das Licht vom Boden davor, Daecher fast keins */
vec3 lampen(vec3 w, vec3 n){ if (uLam.w < .001) return vec3(0.); vec2 u = (w.xz + n.xz * 3. - uLam.xy) * vec2(uLam.z, -uLam.z) + .5; vec3 l = vec3(0.); if (min(min(u.x, u.y), min(1. - u.x, 1. - u.y)) > .001) { vec4 t = texture2D(tLam, u); l = vec3(1., .56, .22) * t.r + vec3(.86, .84, .80) * t.g; }
  float auf = max(n.y, 0.), h = max(w.y, 0.); return (l * uLam.w * exp(-max(h - 3., 0.) * .22) + vec3(1., .62, .20) * spurbei(w, n) * exp(-h * .12)) * mix(1., .10, smoothstep(2.5, 5., h) * smoothstep(.2, .7, auf)); }
float schatten(vec3 w, vec3 n){
#ifdef NACHT
  return 1.;
#else
#ifdef WINTER
  vec3 q = w + n * 1.15;                                                                                                    // tiefe Sonne: sonst zeichnet die Schattenkarte feine Streifen in den Schnee
#else
  vec3 q = w + n * .35;
#endif
  vec4 a = mS0 * vec4(q, 1.); float z = h1(gl_FragCoord.xy) * 6.283;
  vec2 e = min(a.xy, 1. - a.xy); float k = min(e.x, e.y);
  if (k > .004) return tief(tS0, vec4(a.xy, a.z - .0004, 1.), .00042 * uWeich, z);
  vec4 b = mS1 * vec4(q + n * .8, 1.); e = min(b.xy, 1. - b.xy); if (min(e.x, e.y) < .002) return 1.;
  return tief(tS1, vec4(b.xy, b.z - .0008, 1.), .00045 * uWeich, z);
#endif
}
vec3 licht(vec3 alb, vec3 n, float sch, float ao){
  float d = max(dot(n, uSonne), 0.);
#ifdef WINTER
  d *= 1.16 / (1. + 1.1 * d);                                                                                              // tiefe Sonne: Waende sollen nicht ausbrennen
#endif
  vec3 um = mix(uBod, mix(uHM, uHO, .45), n.y * .5 + .5);
  um += uGlut * .16 * max(dot(n.xz, normalize(uSonne.xz)), 0.);
  return alb * (uSF * d * sch + um * ao);
}
`;
const V_WELT = /* glsl */ `varying vec3 vW; varying vec2 vUv; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const lin = (h) => { const c = new Color(h); return [c.r, c.g, c.b]; };                                                // Color rechnet sRGB -> linear um
const glsl = (h) => `vec3(${lin(h).map((v) => v.toFixed(4)).join(',')})`;

/** Tageszeiten: 0 = Abendsonne, 1 = blaue Stunde */
const ZEITEN = [
  { sf: [6.6, 4.05, 2.05], ho: '#1f5fa6', hm: '#86bce2', hh: '#ffd49a', hg: '#e8c6b6', glut: [1.25, .58, .20], bod: '#5d6338', d: [1 / 46000, 1 / 11000], um: 1.04, bel: 1.0 },
  { sf: [1.9, .74, .30], ho: '#23447f', hm: '#7f86b4', hh: '#ff9a58', hg: '#cf8f9c', glut: [1.55, .56, .17], bod: '#34382c', d: [1 / 40000, 1 / 8000], um: .80, bel: 1.22 },
  { sf: [.05, .025, .02], ho: '#0b1838', hm: '#223c74', hh: '#d9805a', hg: '#56598a', glut: [.55, .20, .08], bod: '#101622', d: [1 / 32000, 1 / 5600], um: .46, bel: 1.7 },
];

/** Wintermorgen: 0 = kalt und dunstig, bevor der Weg frei ist, 1 = klare Sonne */
export const WINTERMORGEN = [
  { sf: [.26, .17, .15], ho: '#4f86cf', hm: '#a9c6ea', hh: '#ffcdb0', hg: '#e7c6dc', glut: [.60, .24, .14], bod: '#8ba3cc', d: [1 / 34000, 1 / 7000], um: 1.36, bel: 1.16, gip: [4.6, 1.75, 1.15, 420] },
  { sf: [5.0, 3.30, 1.95], ho: '#4a93e0', hm: '#b4d6f4', hh: '#ffe2ba', hg: '#dcebf8', glut: [.62, .36, .16], bod: '#a6b8d6', d: [1 / 46000, 1 / 11000], um: 1.14, bel: 1.14, gip: [1.9, .95, .55, 0] },
  { sf: [6.3, 5.20, 3.95], ho: '#3f8fe4', hm: '#a9d2f6', hh: '#fbefdc', hg: '#e2eefa', glut: [.34, .26, .16], bod: '#b2c4de', d: [1 / 60000, 1 / 17000], um: 1.10, bel: 1.14, gip: [0, 0, 0, 0] },
];
let DICK = .24; export const dachdicke = (d) => { DICK = d; };                                                          // im Winter liegt Schnee auf dem Dachrand

class Netz {                                                                                                              // sammelt Flaechen fuer Haeuser
  constructor(n) { this.n = 0; this.i = 0; this.groesse(n); }
  groesse(n) { const k = (a, T, s) => { const b = new T(n * s); if (a) b.set(a); return b; }; this.max = n; this.p = k(this.p, Float32Array, 3); this.no = k(this.no, Int8Array, 4); this.uv = k(this.uv, Float32Array, 2); this.a = k(this.a, Uint8Array, 4); this.x = k(this.x, Uint32Array, 2.2); }
  v(p, n, u, w, a, b, c, d) { const i = this.n++; this.p.set(p, i * 3); this.no[i * 4] = n[0] * 127; this.no[i * 4 + 1] = n[1] * 127; this.no[i * 4 + 2] = n[2] * 127; this.uv[i * 2] = u; this.uv[i * 2 + 1] = w; this.a[i * 4] = a; this.a[i * 4 + 1] = b; this.a[i * 4 + 2] = c; this.a[i * 4 + 3] = d; return i; }
  f(...e) { if (this.n + 64 > this.max || this.i + 200 > this.x.length) this.groesse(this.max * 2); for (let k = 2; k < e.length; k++) { this.x[this.i++] = e[0]; this.x[this.i++] = e[k - 1]; this.x[this.i++] = e[k]; } }
  geo() { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(this.p.slice(0, this.n * 3), 3)); g.setAttribute('normal', new BufferAttribute(this.no.slice(0, this.n * 4), 4, true)); g.setAttribute('uv', new BufferAttribute(this.uv.slice(0, this.n * 2), 2)); g.setAttribute('a', new BufferAttribute(this.a.slice(0, this.n * 4), 4)); g.setIndex(new BufferAttribute(this.x.slice(0, this.i), 1)); return g; }
}
// Kennzahlen im Attribut a.x: 0 Wand, 1 Dachziegel, 2 Flachdach, 3 Holz/Traufe, 4 Schornstein, 5 Balkon
export function haus(N, x, y, b, t, w, h, flach, s, nah = true) {
  const c = Math.cos(w), q = Math.sin(w), P = (u, v, k) => [x + u * c - v * q, k, -(y + u * q + v * c)], R = (u, v, k) => [u * c - v * q, k, -(u * q + v * c)];
  const U = b / 2, V = t / 2, H = Math.min(255, h * 5);
  const wand = (u0, v0, u1, v1, nu, nv, hh = h, giebel = 0, art = 0) => {
    const L = Math.hypot(u1 - u0, v1 - v0), n = R(nu, nv, 0), l = Math.min(255, L * 2);
    const a = [N.v(P(u0, v0, 0), n, 0, 0, art, s, l, H), N.v(P(u1, v1, 0), n, L, 0, art, s, l, H), N.v(P(u1, v1, hh), n, L, hh, art, s, l, H)];
    if (giebel) a.push(N.v(P((u0 + u1) / 2, (v0 + v1) / 2, hh + giebel), n, L / 2, hh + giebel, art, s, l, H)); a.push(N.v(P(u0, v0, hh), n, 0, hh, art, s, l, H)); N.f(...a);
  };
  const platte = (e, n, art, uv) => N.f(...e.map((p, i) => N.v(P(...p), n, uv[i][0], uv[i][1], art, s, Math.min(255, b * 2), H)));
  if (flach) {
    const k = h + .35; wand(-U, -V, U, -V, 0, -1, k); wand(U, -V, U, V, 1, 0, k); wand(U, V, -U, V, 0, 1, k); wand(-U, V, -U, -V, -1, 0, k);
    platte([[-U, -V, k], [U, -V, k], [U, V, k], [-U, V, k]], [0, 1, 0], 2, [[-U, -V], [U, -V], [U, V], [-U, V]]); return;
  }
  const ng = (21 + (s % 7) * 1.7) * Math.PI / 180, tn = Math.tan(ng), g = V * tn, o = Math.min(1, t * .10), d = DICK, z = U + o * .9, e = V + o, he = h - o * tn, sn = Math.sin(ng), cn = Math.cos(ng), sl = e / cn;
  wand(-U, -V, U, -V, 0, -1); wand(U, -V, U, V, 1, 0, h, g); wand(U, V, -U, V, 0, 1); wand(-U, V, -U, -V, -1, 0, h, g);
  platte([[-z, -e, he + d], [z, -e, he + d], [z, 0, h + g + d], [-z, 0, h + g + d]], R(0, -sn, cn), 1, [[-z, 0], [z, 0], [z, sl], [-z, sl]]);
  platte([[z, e, he + d], [-z, e, he + d], [-z, 0, h + g + d], [z, 0, h + g + d]], R(0, sn, cn), 1, [[z, 0], [-z, 0], [-z, sl], [z, sl]]);
  if (nah) {
    platte([[-z, 0, h + g], [z, 0, h + g], [z, -e, he], [-z, -e, he]], R(0, sn, -cn), 3, [[0, 0], [1, 0], [1, 1], [0, 1]]); platte([[z, 0, h + g], [-z, 0, h + g], [-z, e, he], [z, e, he]], R(0, -sn, -cn), 3, [[0, 0], [1, 0], [1, 1], [0, 1]]);
    platte([[-z, -e, he], [z, -e, he], [z, -e, he + d], [-z, -e, he + d]], R(0, -1, 0), 3, [[0, 0], [1, 0], [1, 1], [0, 1]]); platte([[z, e, he], [-z, e, he], [-z, e, he + d], [z, e, he + d]], R(0, 1, 0), 3, [[0, 0], [1, 0], [1, 1], [0, 1]]);
    for (const m of [-1, 1]) for (const k of [-1, 1]) { const f = [[m * z, k * e, he], [m * z, 0, h + g], [m * z, 0, h + g + d], [m * z, k * e, he + d]]; platte(m * k > 0 ? f.reverse() : f, R(m, 0, 0), 3, [[0, 0], [1, 0], [1, 1], [0, 1]]); }
    if (s % 3 !== 2 && t > 7) {                                                                                           // Schornstein
      const u = U * (.2 + (s % 5) * .1) * (s % 2 ? 1 : -1), v = V * .22, r = .42, k0 = h + g * .6, k1 = h + g + 1.0;
      for (const [a0, b0, a1, b1, n0, n1] of [[-r, -r, r, -r, 0, -1], [r, -r, r, r, 1, 0], [r, r, -r, r, 0, 1], [-r, r, -r, -r, -1, 0]]) platte([[u + a0, v + b0, k0], [u + a1, v + b1, k0], [u + a1, v + b1, k1], [u + a0, v + b0, k1]], R(n0, n1, 0), 4, [[0, 0], [1, 0], [1, 1], [0, 1]]);
      platte([[u - r, v - r, k1], [u + r, v - r, k1], [u + r, v + r, k1], [u - r, v + r, k1]], [0, 1, 0], 4, [[0, 0], [1, 0], [1, 1], [0, 1]]);
    }
    if (h > 5 && h < 7.5 && s % 4 < 2 && b > 9) {                                                                         // Balkon am Giebel
      const m = s % 2 ? 1 : -1, u0 = U, u1 = U + 1.25, v = V * .72, k0 = 2.75, k1 = 3.75;
      const Q = (a, n) => platte(a.map(([p, r, k]) => [m * p, m * r, k]), R(m * n[0], m * n[1], n[2]), 5, [[0, 0], [v * 2, 0], [v * 2, 1], [0, 1]]);
      Q([[u1, -v, k0], [u1, v, k0], [u1, v, k1], [u1, -v, k1]], [1, 0, 0]); Q([[u0, -v, k0], [u1, -v, k0], [u1, -v, k1], [u0, -v, k1]], [0, -1, 0]); Q([[u1, v, k0], [u0, v, k0], [u0, v, k1], [u1, v, k1]], [0, 1, 0]); Q([[u0, -v, k0 + .1], [u1, -v, k0 + .1], [u1, v, k0 + .1], [u0, v, k0 + .1]], [0, 0, 1]); Q([[u0, v, k0], [u1, v, k0], [u1, -v, k0], [u0, -v, k0]], [0, 0, -1]);
    }
  }
}
export const catmull = (P, je = 24) => { const Q = [P[0], ...P, P.at(-1)], r = []; for (let i = 1; i < Q.length - 2; i++) for (let j = 0; j < je; j++) { const t = j / je, [a, b, c, d] = Q.slice(i - 1, i + 3); r.push([0, 1].map((k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3))); } r.push(Q.at(-1)); return r; };
/** Weg mit Laengenmass: bei(s) -> [x, y, Richtung] in Kartenmetern */
export class Weg {
  constructor(p) { this.p = p; this.l = [0]; for (let i = 1; i < p.length; i++) this.l.push(this.l[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); this.lang = this.l.at(-1); }
  bei(s) { const l = this.l; s = Math.min(this.lang, Math.max(0, s)); let a = 0, b = l.length - 1; while (b - a > 1) { const m = (a + b) >> 1; l[m] <= s ? (a = m) : (b = m); } const t = (s - l[a]) / (l[b] - l[a] || 1), P = this.p[a], Q = this.p[b]; return [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t, Math.atan2(Q[1] - P[1], Q[0] - P[0])]; }
}
/** Band aus einer Linie: Attribute u = quer (m), v = laengs (m) */
export function band(P, breite, y = .03, art = 0, sammler = null) {
  const o = sammler || { p: [], u: [], k: [], x: [] }; let l = 0; const n0 = o.p.length / 3;
  for (let i = 0; i < P.length; i++) {
    const a = P[Math.max(0, i - 1)], b = P[i], c = P[Math.min(P.length - 1, i + 1)];
    let d1 = [b[0] - a[0], b[1] - a[1]], d2 = [c[0] - b[0], c[1] - b[1]]; const l1 = Math.hypot(...d1), l2 = Math.hypot(...d2); d1 = l1 ? [d1[0] / l1, d1[1] / l1] : [d2[0] / l2, d2[1] / l2]; d2 = l2 ? [d2[0] / l2, d2[1] / l2] : d1;
    let nx = -(d1[1] + d2[1]), ny = d1[0] + d2[0]; const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl; const k = Math.min(1.8, 1 / Math.max(.4, nx * -d1[1] + ny * d1[0]));
    if (i) l += l1; for (const s of [-1, 1]) { const q = s * breite / 2 * k; o.p.push(b[0] + nx * q, y, -(b[1] + ny * q)); o.u.push(s * breite / 2, l); o.k.push(art); }
    if (i) { const m = n0 + i * 2; o.x.push(m - 2, m, m - 1, m - 1, m, m + 1); }
  }
  return o;
}
export const bandGeo = (o) => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(o.p), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(o.u), 2)); g.setAttribute('k', new BufferAttribute(new Float32Array(o.k), 1)); g.setIndex(new BufferAttribute(new Uint32Array(o.x), 1)); return g; };

export class Ort {
  constructor(leinwand, { dpr = 1, handy = false, zeiten = ZEITEN, nurNacht = false, winter = false, fein = false, sonne = [249, 13.5] } = {}) {
    this.winter = winter;
    this.handy = handy; this.zeiten = zeiten; this.nurNacht = nurNacht; this.fein = fein; this.dpr = dpr; this.Netz = Netz;
    const r = this.r = new WebGLRenderer({ canvas: leinwand, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false });
    r.toneMapping = NoToneMapping; r.outputColorSpace = LinearSRGBColorSpace; r.autoClear = false; r.info.autoReset = false; r.setPixelRatio(1);
    this.szene = new Scene(); this.welt = new Group(); this.szene.add(this.welt); this.grund = new Scene(); this.flach = new Group(); this.grund.add(this.flach);
    this.kamera = new PerspectiveCamera(30, 1, 3, 95000); this.kamera.rotation.order = 'YXZ';
    this.blick = { x: 0, y: 80, z: 0, zx: 0, zy: 0, zz: 0, fov: 30, hoch: 0, rechts: 0 };
    const az = sonne[0] * Math.PI / 180, el = sonne[1] * Math.PI / 180;
    this.U = { uSonne: { value: new Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)) }, uSF: { value: new Vector3() }, uHO: { value: new Vector3() }, uHM: { value: new Vector3() }, uHH: { value: new Vector3() }, uHG: { value: new Vector3() }, uGlut: { value: new Vector3() }, uBod: { value: new Vector3() }, uNacht: { value: 0 }, uZeit: { value: 0 }, uDunst: { value: new Vector2() }, tLam: { value: null }, tSpur: { value: null }, uLam: { value: new Vector4(0, 0, 1, 0) }, uSpur: { value: new Vector4(0, 0, 1, 0) }, uGip: { value: new Vector4(0, 0, 0, 0) }, tS0: { value: null }, tS1: { value: null }, mS0: { value: new Matrix4() }, mS1: { value: new Matrix4() }, uWeich: { value: 1 } };
    this.werfer = []; this._post(); this.hand = !this._vergleichGeht() || location.search.includes('hand'); this.tageszeit(0);
  }
  tageszeit(t) {
    const Z = this.zeiten, T0 = Math.min(1, Math.max(0, t)) * 2, [a, b] = T0 < 1 ? [Z[0], Z[1]] : [Z[1], Z[2]], voll = t; t = T0 < 1 ? T0 : T0 - 1; const k = (p, q, m = 1) => p.map((v, i) => (v + (q[i] - v) * t) * m), um = a.um + (b.um - a.um) * t;
    this.U.uSF.value.set(...k(a.sf, b.sf)); this.U.uHO.value.set(...k(lin(a.ho), lin(b.ho), um)); this.U.uHM.value.set(...k(lin(a.hm), lin(b.hm), um)); this.U.uHH.value.set(...k(lin(a.hh), lin(b.hh), um)); this.U.uHG.value.set(...k(lin(a.hg), lin(b.hg), um)); this.U.uGlut.value.set(...k(a.glut, b.glut)); this.U.uBod.value.set(...k(lin(a.bod), lin(b.bod), um)); this.U.uDunst.value.set(a.d[0] + (b.d[0] - a.d[0]) * t, a.d[1] + (b.d[1] - a.d[1]) * t);
    this.U.uNacht.value = this.winter ? .74 * (1 - Math.min(1, voll * 2)) : voll; if (a.gip) this.U.uGip.value.set(...k(a.gip, b.gip)); this.mEnde.uniforms.uBel.value = a.bel + (b.bel - a.bel) * t; this.nacht = voll;
  }
  /** Manche Geraete (iPhone-Simulator, sehr alte Handys) koennen Tiefenbilder nicht selbst vergleichen. Dann rechnet der Shader von Hand */
  _vergleichGeht() {
    const r = this.r, z = new WebGLRenderTarget(4, 4, { depthTexture: new DepthTexture(4, 4, UnsignedIntType) }); z.depthTexture.compareFunction = LessEqualCompare; z.depthTexture.minFilter = z.depthTexture.magFilter = LinearFilter; r.setRenderTarget(z); r.clear();
    const a = new WebGLRenderTarget(1, 1), m = new ShaderMaterial({ uniforms: { t: { value: z.depthTexture } }, depthTest: false, depthWrite: false, vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'uniform highp sampler2DShadow t; void main(){ gl_FragColor = vec4(texture(t, vec3(.5, .5, .5))); }' }), q = new Mesh(new PlaneGeometry(2, 2), m), s = new Scene(), b = new Uint8Array(4); q.frustumCulled = false; s.add(q);
    r.setRenderTarget(a); r.render(s, this.qk); r.readRenderTargetPixels(a, 0, 0, 1, 1, b); r.setRenderTarget(null); z.dispose(); a.dispose(); m.dispose(); return b[0] > 128;
  }
  mat(o) { return new ShaderMaterial({ ...o, defines: { ...(o.defines || {}), ...(this.hand ? { HAND: 1 } : {}), ...(this.nurNacht ? { NACHT: 1 } : {}), ...(this.winter ? { WINTER: 1 } : {}), ...(this.fein ? { FEIN: 1 } : {}) }, uniforms: { ...this.U, ...(o.uniforms || {}) }, fragmentShader: LUFT + o.fragmentShader }); }

  async laden(pfad) {
    const [d, alp] = await Promise.all([json(`${pfad}/ort.json`), gepackt(`${pfad}/alpen.binz`)]);
    this.d = d; const t0 = performance.now();
    this._himmel(); this._berge(alp); this._boden(d); this._strassen(d); this._haeuser(d);
    this.bauzeit = performance.now() - t0;
  }
  _himmel() {
    const m = this.mat({ depthWrite: false, depthTest: false, vertexShader: `varying vec3 vR; void main(){ vR = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }`,
      fragmentShader: /* glsl */ `varying vec3 vR; uniform float uWolken;
        void main(){ vec3 d = normalize(vR); vec3 c = himmel(vec3(d.x, max(d.y, .0), d.z)); float h = max(d.y, .012);
          vec2 p = d.xz / (h + .10); float w = fbm(p * vec2(1.1, 1.1) + vec2(uZeit * .0016, 3.1)), f = fbm(p * vec2(.55, 2.6) * 2.2 + 11.7 + vec2(uZeit * .003, 0.));
          float a = smoothstep(.50, .86, w * .62 + f * .50) * smoothstep(.015, .10, d.y);
          float son = pow(max(dot(normalize(d.xz), normalize(uSonne.xz)), 0.), 2.); vec3 wf = mix(uHM * 1.25 + .05 * uSF, uHH * 1.02 + uGlut * .5, .35 + .5 * son);
          
          #ifdef NACHT
          wf = mix(uHM * .62, uHH * .30, .25 * son); a *= .62;
          #endif
          c = mix(c, wf, a * mix(.62, .5, uNacht));
          #ifndef WINTER
          if (uNacht > .3 && d.y > .1) { vec2 q = floor(d.xz / (d.y + .4) * 190.), g = fract(d.xz / (d.y + .4) * 190.) - .5; float s = h1(q); c += vec3(.8,.9,1.) * step(.985, s) * smoothstep(.16, .0, length(g)) * (uNacht - .3) * .5 * (1. - a); }
          #endif
          gl_FragColor = vec4(c, 1.); }` });
    const e = new Mesh(new IcosahedronGeometry(1, 3), m); m.side = DoubleSide; e.renderOrder = -20; e.frustumCulled = false; this.flach.add(e);
  }
  _berge(b) {
    const v = new DataView(b), nw = v.getUint16(4, true), nr = v.getUint16(6, true), W = new Float32Array(b.slice(8, 8 + nw * 4)), R = new Float32Array(b.slice(8 + nw * 4, 8 + (nw + nr) * 4)), H = new Int16Array(b.slice(8 + (nw + nr) * 4));
    const n = nw * nr, p = new Float32Array(n * 3), no = new Float32Array(n * 3), UE = 1.75;                              // Berge etwas ueberhoeht wie auf Panoramakarten
    for (let i = 0; i < nr; i++) for (let j = 0; j < nw; j++) { const a = W[j] * Math.PI / 180, r = R[i], k = (i * nw + j) * 3; const nah = Math.min(1, i / 9); p[k] = Math.sin(a) * r; const ue = 1.05 + (UE - 1.05) * Math.min(1, Math.max(0, (r - 7000) / 9000)); p[k + 1] = Math.max(-40, H[i * nw + j]) * nah * ue - 1.5; p[k + 2] = -Math.cos(a) * r; }
    for (let i = 0; i < nr; i++) for (let j = 0; j < nw; j++) { const a = (i * nw + j) * 3, l = (i * nw + (j + nw - 1) % nw) * 3, r = (i * nw + (j + 1) % nw) * 3, u = (Math.max(0, i - 1) * nw + j) * 3, o = (Math.min(nr - 1, i + 1) * nw + j) * 3;
      const ax = p[r] - p[l], ay = p[r + 1] - p[l + 1], az = p[r + 2] - p[l + 2], bx = p[o] - p[u], by = p[o + 1] - p[u + 1], bz = p[o + 2] - p[u + 2]; let x = by * az - bz * ay, y = bz * ax - bx * az, z = bx * ay - by * ax; const q = Math.hypot(x, y, z) || 1; if (y < 0) { x = -x; y = -y; z = -z; } no[a] = x / q; no[a + 1] = y / q; no[a + 2] = z / q; }
    const x = []; for (let i = nr - 2; i >= 0; i--) for (let j = 0; j < nw; j++) { const a = i * nw + j, c = i * nw + (j + 1) % nw, d = a + nw, e = c + nw; x.push(a, c, d, c, e, d); }     // von hinten nach vorn
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('normal', new BufferAttribute(no, 3)); g.setIndex(new BufferAttribute(new Uint32Array(x), 1));
    const m = this.mat({ depthWrite: false, depthTest: false, side: DoubleSide, vertexShader: `varying vec3 vW, vN; void main(){ vW = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,
      fragmentShader: /* glsl */ `varying vec3 vW, vN; uniform vec4 uGip; void main(){ float f_ = 1.02, glu = 0.; vec3 n = normalize(vN); float d = length(vW.xz), h = vW.y / ${UE.toFixed(2)}; float r = fbm(vW.xz * .0042), k = n2(vW.xz * .021);
        float wald = smoothstep(.40, .52, r + (1. - n.y) * 1.3 - smoothstep(1050., 1250., h) * .9 + (k - .5) * .16);
        vec3 a = mix(mix(${glsl('#8a9c50')}, ${glsl('#a89f5c')}, n2(vW.xz * .0031 + 9.)), ${glsl('#2f4a2e')}, wald);
        a = mix(a, mix(${glsl('#8f8a80')}, ${glsl('#b8ab98')}, k), smoothstep(1000., 1350., h + (k - .5) * 260.) * smoothstep(.99, .90, n.y));
        #ifdef WINTER
        float st = 1. - n.y; wald = smoothstep(.40, .54, r + st * 1.25 - smoothstep(1150., 1500., h) * .9 + (k - .5) * .20);
        a = WEISS * (.94 + .1 * k); a = mix(a, mix(${glsl('#22343a')}, ${glsl('#6f828d')}, k * k), wald * .88); a = mix(a, mix(${glsl('#5c6068')}, ${glsl('#8e8f95')}, k), smoothstep(.26, .50, st + (k - .5) * .30) * smoothstep(950., 1300., h) * .85);
        f_ = .70; glu = smoothstep(uGip.w - 260., uGip.w + 420., h + (k - .5) * 220.) * step(.01, uGip.r);
        #endif
        n = normalize(n + vec3(n2(vW.xz * .011) - .5, 0., n2(vW.zx * .011 + 5.) - .5) * .5);
        vec3 c = licht(a, n, 1., .9);
        #ifdef WINTER
        c += a * uGip.rgb * glu * (max(dot(n, normalize(vec3(.90, .26, -.36))), 0.) + .10); f_ -= .22 * glu * min(uGip.r * .3, 1.);          // Alpengluehen: Die Gipfel haben schon Sonne
        #endif
        vec3 rr = normalize(vW - cameraPosition); float f = 1. - exp(-d / 21000.); f = clamp(f * f_, 0., .86) ;
        vec3 l = mix(himmel(vec3(rr.x, .02, rr.z)), uHM, .42) * vec3(.80, .88, 1.) ; c = mix(c, l, f); gl_FragColor = vec4(c, 1.); }` });
    const e = new Mesh(g, m); e.renderOrder = -19; e.frustumCulled = false; this.flach.add(e);
  }
  _boden(d) {
    // Karte der Felder als Bild, feine Struktur rechnet die Grafikkarte dazu
    const N = this.handy ? 2048 : 4096, S = 5400, L = document.createElement('canvas'); L.width = L.height = N; const c = L.getContext('2d'), K = (x) => (x + S / 2) / S * N, Y = (y) => (S / 2 - y) / S * N;
    c.fillStyle = '#8b9a55'; c.fillRect(0, 0, N, N); let z = 7; const zu = () => (z = (z * 16807) % 2147483647) / 2147483647;
    const weg = (f, a = 1) => { c.beginPath(); for (let i = a; i < f.length; i += 2) c.lineTo(K(f[i]), Y(f[i + 1])); c.closePath(); };
    // Flickenteppich ausserhalb der bekannten Felder
    c.save(); c.translate(N / 2, N / 2); c.rotate(-.32); for (let i = 0; i < 520; i++) { const x = (zu() - .5) * N * 1.5, y = (zu() - .5) * N * 1.5, b = (60 + zu() * 170) / S * N, h = (40 + zu() * 90) / S * N; c.fillStyle = ['#7f9450', '#93a45a', '#86984f', '#9aa560', '#b6a566', '#76894a', '#8fa057'][Math.floor(zu() * 7)]; c.globalAlpha = .75; c.fillRect(x, y, b, h); } c.restore(); c.globalAlpha = 1;
    const FA = [['#8da455', '#84994c', '#97a95c', '#7d9148'], ['#c9ab5a', '#b99a50', '#a48f55', '#8c7a4c', '#c4b06a', '#9aa352']];
    for (const f of d.f) { if (f[0] > 1) continue; weg(f); c.fillStyle = FA[f[0]][Math.floor(zu() * FA[f[0]].length)]; c.fill(); }
    for (const f of d.f) if (f[0] === 2) { weg(f); c.fillStyle = '#3c4a2a'; c.fill(); c.strokeStyle = 'rgba(70,84,44,.55)'; c.lineWidth = 6 / S * N; c.stroke(); }
    for (const f of d.f) if (f[0] === 3) { weg(f); c.fillStyle = '#5f7f8c'; c.fill(); c.strokeStyle = '#b9ae90'; c.lineWidth = 3 / S * N; c.stroke(); }
    // Gaerten und Dunkelheit am Fuss der Haeuser
    c.strokeStyle = 'rgba(110,132,66,.55)'; c.fillStyle = 'rgba(110,132,66,.55)';
    for (let i = 0; i < d.h.length; i += 8) { const [x, y, b, t, w] = [d.h[i] / 10, d.h[i + 1] / 10, d.h[i + 2] / 10, d.h[i + 3] / 10, d.h[i + 4] / 1000]; c.save(); c.translate(K(x), Y(y)); c.rotate(-w); c.scale(N / S, N / S); c.fillStyle = b * t > 700 ? 'rgba(128,126,116,.8)' : 'rgba(112,134,70,.42)'; c.fillRect(-b / 2 - 7, -t / 2 - 7, b + 14, t + 14); c.restore(); }
    for (const [r, a] of [[3.4, .10], [2.2, .13], [1.1, .16]]) { c.fillStyle = `rgba(24,26,18,${a})`; for (let i = 0; i < d.h.length; i += 8) { const [x, y, b, t, w] = [d.h[i] / 10, d.h[i + 1] / 10, d.h[i + 2] / 10, d.h[i + 3] / 10, d.h[i + 4] / 1000]; c.save(); c.translate(K(x), Y(y)); c.rotate(-w); c.scale(N / S, N / S); c.fillRect(-b / 2 - r, -t / 2 - r, b + r * 2, t + r * 2); c.restore(); } }
    c.fillStyle = 'rgba(30,38,20,.30)'; for (let i = 0; i < d.b.length; i += 4) { const g = d.b[i + 2] / 10; c.beginPath(); c.arc(K(d.b[i]), Y(d.b[i + 1]), 3.1 * g / S * N, 0, 7); c.fill(); }
    const t = this.karte = new CanvasTexture(L); t.colorSpace = NoColorSpace; t.anisotropy = this.handy ? 4 : 12; t.minFilter = LinearMipmapLinearFilter; t.wrapS = t.wrapT = ClampToEdgeWrapping;
    const m = this.bodenM = this.mat({ uniforms: { tK: { value: t }, uHof: { value: new Vector2(d.hof[0], -d.hof[1]) }, ...(this.winter ? this.nameU = { tName: { value: null }, uNaO: { value: new Vector4(0, 0, 1, 0) }, uNaG: { value: new Vector2(1, 1) }, uNaK: { value: 0 } } : {}) }, vertexShader: V_WELT, fragmentShader: /* glsl */ `varying vec3 vW; varying vec2 vUv; uniform sampler2D tK; uniform vec2 uHof;
      #ifdef WINTER
      uniform sampler2D tName; uniform vec4 uNaO; uniform vec2 uNaG; uniform float uNaK; vec2 gX, gY;
      float spurN(vec2 p){ vec2 q = p - uNaO.xy, u = vec2(dot(q, uNaO.zw), dot(q, vec2(uNaO.w, -uNaO.z))) / uNaG + .5; if (min(min(u.x, u.y), min(1. - u.x, 1. - u.y)) < .004) return 0.; return textureGrad(tName, u, gX, gY).r; }
      void main(){ vec2 p = vW.xz; { vec2 a = dFdx(p), b = dFdy(p); gX = vec2(dot(a, uNaO.zw), dot(a, vec2(uNaO.w, -uNaO.z))) / uNaG; gY = vec2(dot(b, uNaO.zw), dot(b, vec2(uNaO.w, -uNaO.z))) / uNaG; } vec2 u = vec2(p.x + ${S / 2}., ${S / 2}. - p.y) / ${S}.; vec3 k = pow(texture2D(tK, u).rgb, vec3(2.2)); float lu = dot(k, vec3(.30, .59, .11)), l2 = dot(pow(texture2D(tK, u + vec2(.00042, .00031)).rgb, vec3(2.2)), vec3(.30, .59, .11)), q = length(p); vec3 v = vW - cameraPosition; float d = length(v); v /= d;
        float innen = smoothstep(2650., 2300., q), wald = smoothstep(.105, .045, lu) * innen, wasser = smoothstep(.0, .06, k.b - k.r) * innen, g = fbm(p * .021), nah = exp(-d / 260.);
        vec3 n = schneeN(p, d); vec3 a = WEISS * (.90 + .20 * g); { float nk = exp(-d / 70.); vec2 r = mat2(.94, .34, -.34, .94) * p; vec2 w1 = r * vec2(.55, 1.7), w2 = r * vec2(2.6, 6.1); n = normalize(n + (vec3(nw(w1 + vec2(.35, 0.)) - nw(w1), 0., nw(w1 + vec2(0., .35)) - nw(w1)) * .46 + (vec3(n2(w2), 0., n2(w2 + 7.)) - vec3(.5, 0., .5)) * .12) * nk); a *= 1. + (nw(w1 * .5 + 3.) - .5) * .10 * nk; }                       // Windrippen in der Naehe
        #ifdef FEIN
        if (d < 60.) { float nf = exp(-d / 17.), wf = max(fwidth(p.x), fwidth(p.y)), e = .05; vec2 r = mat2(.8, .6, -.6, .8) * p; vec3 b = vec3(nw(r * 3.4), nw((r + vec2(e, 0.)) * 3.4), nw((r + vec2(0., e)) * 3.4)); b = smoothstep(.50, .95, b); float st = smoothstep(.42, .70, nw(p * .33 + 21.));      // zweite, feinere Koernung: lose Klumpen in Flecken, dazu Griesel und Koerner
          n = normalize(n + vec3(b.x - b.y, 0., b.x - b.z) * 2.3 * nf * st + (vec3(nw(r * 8.3), 0., nw(r.yx * 8.3 + 3.)) - vec3(.5, 0., .5)) * .46 * nf + (vec3(nw(r * 27.), 0., nw(r.yx * 27. + 8.)) - vec3(.5, 0., .5)) * .60 * nf * clamp(1. - wf * 15., 0., 1.)); a *= 1. + (nw(r * 21. + 5.) - .5) * .16 * nf * clamp(1. - wf * 12., 0., 1.); }
        #endif
        // Furchen schimmern nur an verwehten Stellen durch (ueberall gleich stark saehe es nach Bildfehler aus), an den Feldraendern steht altes Gras
        float korn = smoothstep(.02, .12, k.r - k.g * .98) * innen; vec2 rp = mat2(.985, -.174, .174, .985) * p; float w = max(fwidth(rp.x), .001); float rei = (sin(rp.x * 2.1) * .5 + .5) * clamp(1. - w * .55, 0., 1.);
        a *= 1. - korn * rei * .15 * smoothstep(.56, .74, fbm(p * .013 + 11.)) * smoothstep(.30, .62, nw(p * .09 + 5.)); float rand = smoothstep(.010, .045, abs(lu - l2)) * innen * (1. - wald) * smoothstep(170., 260., length(p - uNaO.xy)); a = mix(a, ${glsl('#8d8267')}, rand * smoothstep(.25, .75, n2(p * .55)) * .55);
        a = mix(a, ${glsl('#77838a')} * (.8 + .4 * n2(p * .8)), wald * .62); a = mix(a, ${glsl('#28454f')}, wasser * smoothstep(.75, .35, n2(p * .06)));
        float sch = schatten(vW, vec3(0., 1., 0.)), tr = 0.;
        if (uNaK > .001) { float t0 = spurN(p); vec2 so = normalize(uSonne.xz); float e = .55; vec2 gr = vec2(spurN(p + vec2(e, 0.)) - spurN(p - vec2(e, 0.)), spurN(p + vec2(0., e)) - spurN(p - vec2(0., e))); n = normalize(n + vec3(gr.x, 0., gr.y) * 1.15 * uNaK);
          tr = t0 * uNaK; sch *= 1. - .97 * tr; a *= 1. - (.48 + .16 * (n2(p * 1.1) - .5)) * tr;   // die Sonne steht so tief, dass der Boden der Spur ganz im Schatten liegt
          a *= 1. + .20 * uNaK * smoothstep(.04, .3, max(spurN(p + so * 1.6), spurN(p - so * 1.6))) * (1. - t0); n = normalize(n + (vec3(n2(p * 1.4), 0., n2(p.yx * 1.4 + 4.)) - vec3(.5, 0., .5)) * .34 * tr); }
        vec3 c = licht(a, n, sch, 1. - .34 * tr); c += uSF * (funkeln(p, n, v, d) * .85 * exp(-d / 420.) + pow(max(dot(reflect(v, n), uSonne), 0.), 12.) * .012) * sch * (1. - wald);
        gl_FragColor = vec4(dunst(c, vW), 1.); }
      #else
      void main(){ vec2 p = vW.xz; vec2 u = vec2(p.x + ${S / 2}., ${S / 2}. - p.y) / ${S}.; vec3 a = pow(texture2D(tK, u).rgb, vec3(2.2)); float d = length(vW - cameraPosition), q = length(p);
        a = mix(a, ${glsl('#8a9850')}, smoothstep(2300., 2700., q));
        float g = fbm(p * .035), f = n2(p * 1.3) * .5 + n2(p * 3.7) * .5, nah = exp(-d / 420.);
        float korn = smoothstep(.02, .12, a.r - a.g * .98); vec2 rp = mat2(.985, -.174, .174, .985) * p; float w = max(fwidth(rp.x), .001), rei = (sin(rp.x * 4.2) * .5 + .5) * clamp(1. - w * 1.1, 0., 1.), ga = abs(fract(rp.x / 21.) - .5) * 21.; float gasse = clamp((.42 - abs(ga - 1.05)) / max(w, .05) + .5, 0., 1.) * min(1., .84 / w);
        a *= .80 + .42 * g; float fk = clamp(1. - fwidth(p.x) * 1.6, 0., 1.); a *= mix(1. + (f - .5) * .18 * nah * fk, (1. - .16 * rei * nah) * (1. - .30 * gasse) * (1. + (n2(p * 2.3) - .5) * .12 * fk), korn); a = mix(a, a * vec3(1.16, 1.02, .74), smoothstep(.45, .75, fbm(p * .012 + 3.)) * .55);
        vec3 n = normalize(vec3((n2(p * 1.6) - .5) * .5 * nah, 1., (n2(p.yx * 1.6 + 4.) - .5) * .5 * nah));
        vec3 c = licht(a, n, schatten(vW, vec3(0., 1., 0.)), 1.) + mix(a, vec3(dot(a, vec3(.35, .5, .15))), .62) * lampen(vW, vec3(0., 1., 0.)); gl_FragColor = vec4(dunst(c, vW), 1.); }
      #endif` });
    const g = new BufferGeometry(), P = [], X = []; const K2 = 96, RI = [0, 700, 1500, 2300, 3000, 4200]; for (const r of RI) for (let i = 0; i < K2; i++) { const a = i / K2 * Math.PI * 2; P.push(Math.sin(a) * r, 0, -Math.cos(a) * r); }
    for (let k = 0; k < RI.length - 1; k++) for (let i = 0; i < K2; i++) { const a = k * K2 + i, b = k * K2 + (i + 1) % K2; X.push(a, a + K2, b, b, a + K2, b + K2); }
    g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(X); m.side = DoubleSide;
    const e = new Mesh(g, m); e.renderOrder = -18; e.frustumCulled = false; this.flach.add(e);
  }
  _strassen(d) {
    const B = [9.2, 7.6, 6.8, 5.6, 4.8, 3.6, 2.6, 26], rand = { p: [], u: [], k: [], x: [] }, o = { p: [], u: [], k: [], x: [] }; this.linien = [];
    const scheibe = (q, r, art, s) => { const n = s.p.length / 3; s.p.push(q[0], .03, -q[1]); s.u.push(0, 0); s.k.push(art + 20); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832; s.p.push(q[0] + Math.cos(a) * r, .03, -(q[1] + Math.sin(a) * r)); s.u.push(0, 0); s.k.push(art + 20); s.x.push(n, n + 1 + i, n + 1 + (i + 1) % 10); } };
    const W = d.w.map((w) => { const p = []; for (let i = 1; i < w.length; i += 2) p.push([w[i] / 10, w[i + 1] / 10]); return { a: w[0], p }; });
    for (const { a, p } of W) if (a >= 2 && a <= 4) { band(p, B[a] + 3.4, .03, 9, rand); scheibe(p[0], B[a] / 2 + 1.7, 9, rand); scheibe(p.at(-1), B[a] / 2 + 1.7, 9, rand); }
    for (const k of [7, 6, 5, 4, 3, 2, 1, 0]) for (const { a, p } of W) if (a === k) { band(p, B[a], .03, a, o); if (a !== 7) { scheibe(p[0], B[a] / 2 - (a === 0 ? .6 : 0), a, o); scheibe(p.at(-1), B[a] / 2 - (a === 0 ? .6 : 0), a, o); } if (a < 4) this.linien.push({ a, p }); }
    const m = this.strM = this.mat({ side: DoubleSide, depthTest: false, depthWrite: false, vertexShader: `attribute float k; varying vec3 vW; varying vec2 vUv; varying float vK; void main(){ vUv = uv; vK = k; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,
      fragmentShader: /* glsl */ `varying vec3 vW; varying vec2 vUv; varying float vK;
        float strich(float x, float m, float b){ float w = max(fwidth(x), .001); return clamp((b * .5 - abs(x - m)) / w + .5, 0., 1.) * min(1., b / w * 1.6); }
        void main(){ float k = mod(vK, 20.); bool rund = vK > 19.5; vec2 p = vW.xz; float g = fbm(p * .11), f = n2(p * 3.1);
          vec3 a = mix(${glsl('#5b5c5e')}, ${glsl('#6c6b69')}, g); if (k < 1.5) a = mix(${glsl('#4a4c50')}, ${glsl('#5a5b5d')}, g);
          if (k > 5.5) a = mix(${glsl('#a69a78')}, ${glsl('#8f8a62')}, g); if (k > 6.5) a = mix(${glsl('#4f7480')}, ${glsl('#6b8f94')}, g); if (k > 8.5) a = mix(${glsl('#9a968b')}, ${glsl('#a7a294')}, g);
          a *= .9 + .2 * f;
          if (!rund && k < .5) { float w = 0.; w += strich(abs(vUv.x), 4.1, .24); float t = fract(vUv.y / 12.); w += strich(vUv.x, 0., .20) * step(t, .5); a = mix(a, ${glsl('#e9e6dc')}, min(w, 1.) * .9); }
          else if (!rund && k < 1.5) { float t = fract(vUv.y / 9.); a = mix(a, ${glsl('#e9e6dc')}, (strich(vUv.x, 0., .18) * step(t, .5) + strich(abs(vUv.x), 3.45, .16)) * .85); }
          else if (!rund && k < 2.5) { float t = fract(vUv.y / 9.); a = mix(a, ${glsl('#e9e6dc')}, strich(vUv.x, 0., .16) * step(t, .4) * .8); }
          float al = 1.; if (k > 5.5 && k < 6.5) al = .85;
          #ifdef WINTER
          const float HB[10] = float[10](4.6, 3.8, 3.4, 2.8, 2.4, 1.8, 1.3, 13., 13., 9.); float hb = HB[int(min(k + .5, 9.))], qx = abs(vUv.x), ra = n2(p * .8) * .6 + n2(p * .21) * .4;
          vec3 na = mix(${glsl('#24282d')}, ${glsl('#3a4047')}, g) * (.9 + .2 * f); a = k < 5.5 ? mix(na, a * .8, .30) : a; if (k > 6.5 && k < 8.5) a = mix(${glsl('#17313c')}, ${glsl('#2d4f5a')}, g);
          float bl = k < 1.5 ? .0 : k < 2.5 ? .30 : k < 4.5 ? .55 : .92, spur = rund ? .4 : exp(-pow((qx - hb * .44) / .42, 2.)) * step(1.5, k), sn = smoothstep(.40, .62, bl * .62 + (fbm(p * .33) - .5) * .8 + .20 - spur * .42) * step(1.5, k); sn = mix(sn, bl * .9, smoothstep(.10, .45, fwidth(vUv.x)) * step(2.5, k)); if (!rund && k < 8.5) sn = max(sn, smoothstep(hb - 1.0 - ra * 1.1, hb - .25 - ra * .5, qx)); if (k > 6.5 && k < 8.5) sn = rund ? 0. : smoothstep(hb - 4. - ra * 5., hb - 3. - ra * 5., qx) * .9; if (k > 8.5) sn = 1.;
          a = mix(a, WEISS * (.90 + .14 * ra), sn); vec3 nw = normalize(mix(vec3(0., 1., 0.), schneeN(p, 40.), sn)); al = 1.;
          vec3 vv = normalize(vW - cameraPosition); float sc = schatten(vW, vec3(0., 1., 0.)); vec3 cw = licht(a, nw, sc, 1.); if (k < 8.5) cw = mix(cw, himmel(reflect(vv, vec3(0., 1., 0.))), pow(1. - max(-vv.y, 0.), 5.) * .55 * (1. - sn)); gl_FragColor = vec4(dunst(cw, vW), al); return;
          #endif
          vec3 c = licht(a, vec3(0., 1., 0.), schatten(vW, vec3(0., 1., 0.)), 1.) + a * lampen(vW, vec3(0., 1., 0.));
          vec3 v = normalize(vW - cameraPosition); float fr = pow(1. - max(-v.y, 0.), 5.); if (k < 5.5) c = mix(c, himmel(reflect(v, vec3(0., 1., 0.))), fr * .35);
          gl_FragColor = vec4(dunst(c, vW), al); }`, transparent: true });
    for (const [i, s] of [rand, o].entries()) { const e = new Mesh(bandGeo(s), m); e.renderOrder = -17 + i; e.frustumCulled = false; this.flach.add(e); }
  }
  _haeuser(d) {
    const N = new Netz(90000), [hx, hy] = d.hof; for (let i = 0; i < d.h.length; i += 8) { const x = d.h[i] / 10, y = d.h[i + 1] / 10; haus(N, x, y, d.h[i + 2] / 10, d.h[i + 3] / 10, d.h[i + 4] / 1000, d.h[i + 5] / 10, d.h[i + 6], d.h[i + 7], Math.hypot(x - hx, y - hy) < (this.handy ? 900 : 1700)); }
    for (const [i, q] of d.p.entries()) { const h = q[0] / 10, P = []; for (let k = 1; k < q.length; k += 2) P.push([q[k] / 10, q[k + 1] / 10]); const s = (i * 37) % 256;
      P.forEach((a, k) => { const b = P[(k + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .2) return; const n = [(b[1] - a[1]) / L, 0, (b[0] - a[0]) / L], l = Math.min(255, L * 2), H = h * 5; N.f(N.v([a[0], 0, -a[1]], n, 0, 0, 0, s, l, H), N.v([b[0], 0, -b[1]], n, L, 0, 0, s, l, H), N.v([b[0], h, -b[1]], n, L, h, 0, s, l, H), N.v([a[0], h, -a[1]], n, 0, h, 0, s, l, H)); });
      for (const [a, b, c] of ShapeUtils.triangulateShape(P.map(([x, y]) => new Vector2(x, y)), [])) N.f(...[a, b, c].map((k) => N.v([P[k][0], h, -P[k][1]], [0, 1, 0], P[k][0], P[k][1], 2, s, 80, h * 5))); }
    this.hausM = this._hausMaterial(); const e = new Mesh(N.geo(), this.hausM); e.frustumCulled = false; this.welt.add(e); this.werfer.push(e); this.ecken = N.n; this.dreiecke = N.i / 3;
  }
  _hausMaterial() {
    return this.mat({ side: DoubleSide, vertexShader: `attribute vec4 a; varying vec3 vW, vN; varying vec2 vUv; varying vec4 vA; void main(){ vUv = uv; vA = a; vN = normal.xyz; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `varying vec3 vW, vN; varying vec2 vUv; varying vec4 vA;
        const vec3 WAND[8] = vec3[8](${['#efeade', '#f3efe6', '#ece0c4', '#e8dcc0', '#f1ece2', '#e4d4b4', '#dfd8cc', '#ead9c6'].map(glsl)}); const vec3 DACH[6] = vec3[6](${['#a4553c', '#93492f', '#7d4534', '#5d4438', '#4c4a4a', '#8c5140'].map(glsl)}); const vec3 LAD[4] = vec3[4](${['#5a3a24', '#3f5a40', '#6a4a30', '#4a5560'].map(glsl)});
        float feld(float x, float m, float b, float w){ return clamp((b * .5 - abs(x - m)) / w + .5, 0., 1.); }
        void main(){ vec3 n = normalize(vN); float s = floor(vA.y + .5), L = vA.z * .5, H = vA.w * .2; int art = int(vA.x + .5); float d = length(vW - cameraPosition); vec3 v = (vW - cameraPosition) / d; vec3 a; float ao = 1., gl = 0.; vec3 lt = vec3(0.);
          if (art == 0) { a = WAND[int(mod(s, 8.))]; bool halle = L > 26. && H < 10.5 && H > 6.6; if (halle) a = mix(a, vec3(.55,.57,.58), .45);
            a *= .94 + .10 * fbm(vUv * .7 + s); ao = .42 + .58 * smoothstep(-.2, 3.4, vUv.y); ao *= mix(.62, 1., smoothstep(0., 1.3, H + .35 - vUv.y));
            float st = max(1., floor((H + .4) / 2.75)), sh = H / st, nf = max(1., floor(L / (halle ? 4.6 : 3.1))), fb = L / nf, w = max(fwidth(vUv.x), fwidth(vUv.y)); vec2 id = floor(vec2(vUv.x / fb, vUv.y / sh)), g = vec2(fract(vUv.x / fb) * fb, fract(vUv.y / sh) * sh); float z = h1(id + s * 1.7 + floor(L * 3.));
            float br = halle ? 3.2 : (z > .8 ? 1.7 : 1.15), ho = halle ? .9 : 1.25; bool da = vUv.y < H && L > 3.4 && H > 2.7 && (z > .13);
            if (da) { float my = sh * .56, nah = 1. - smoothstep(.35, 1.1, w); float f = feld(g.x, fb * .5, br, w) * feld(g.y, my, ho, w), r = feld(g.x, fb * .5, br + .26, w) * feld(g.y, my, ho + .26, w);
              if (!halle && mod(s, 3.) < 1.5) { float la = (feld(g.x, fb * .5 - br * .5 - .36, .56, w) + feld(g.x, fb * .5 + br * .5 + .36, .56, w)) * feld(g.y, my, ho + .1, w); a = mix(a, LAD[int(mod(s, 4.))], la * .85); }
              a = mix(a, vec3(.80, .79, .76), r * .8); float kr = feld(g.x, fb * .5, .09, w); f *= 1. - kr * nah;
              vec3 re = himmel(reflect(v, normalize(n + vec3(0., (z - .5) * .06, 0.)))); float fr = .06 + .6 * pow(1. - abs(dot(n, v)), 4.); a = mix(a, vec3(.018, .024, .030), f); lt += re * f * (fr + .10);
              float an = step(1. - .50 * smoothstep(.12, .8, uNacht) - min(spurbei(vW, n), .4), fract(z * 7.13)); lt += f * an * mix(vec3(2.6, 1.35, .48), vec3(1.9, 1.5, 1.0), step(.72, fract(z * 3.7))) * (.55 + .6 * fract(z * 11.)) * smoothstep(.12, .7, uNacht); gl = f; } }
          else if (art == 1) { a = DACH[int(mod(s * 1.7, 6.))]; float w = fwidth(vUv.y); float zi = smoothstep(.0, .16, fract(vUv.y / .38)) ; a *= mix(1., .62 + .46 * zi, clamp(1. - w * 3.2, 0., 1.)); a *= .74 + .5 * fbm(vUv * vec2(.5, .28) + s);
            if (mod(s, 5.) < 1.5 && dot(n.xz, vec2(0., 1.)) > .12) { vec2 q = vec2(vUv.x + L * .30, vUv.y - 1.1); float bl = L * .55; if (q.x > 0. && q.x < bl && q.y > 0. && q.y < 3.3) { vec2 c = fract(q / vec2(1.08, 1.65)); float r = max(fwidth(q.x), .02); a = mix(vec3(.012,.018,.040), vec3(.10,.12,.15), (1. - smoothstep(.02, .02 + r, min(c.x, 1. - c.x)))); float fr = .05 + .8 * pow(1. - abs(dot(n, v)), 4.); lt += himmel(reflect(v, n)) * fr; } } }
          else if (art == 2) { a = mix(vec3(.30,.29,.27), vec3(.40,.39,.36), fbm(vUv * .22 + s)); if (mod(s, 4.) < 1.) a = mix(vec3(.13,.17,.07), vec3(.22,.24,.10), fbm(vUv * .5)); if (mod(s, 7.) < 2.) { vec2 c = fract(vUv / vec2(2.2, 3.4)); a = mix(a, vec3(.014,.020,.045), step(.12, c.x) * step(.35, c.y)); } }
          else if (art == 3) { a = vec3(.10, .062, .036); ao = .6; } else if (art == 4) a = vec3(.34, .20, .15); else { a = vec3(.17, .095, .048) * (.7 + .5 * step(.22, fract(vUv.x / .30))); }
          #ifdef WINTER
          { float z2 = fbm(vUv * vec2(.42, .55) + s * 1.7), de = 0.; if (art == 1) { de = smoothstep(.22, .34, z2 + .10) * smoothstep(.02, .22 + .5 * n2(vec2(vUv.x * 1.3, s)), vUv.y); lt *= 1. - de; n = normalize(n + (vec3(n2(vUv * 1.4), 0., n2(vUv.yx * 1.4 + 3.)) - vec3(.5, 0., .5)) * .22); } else if (art == 2) { de = .96; lt *= .1; } else if (art == 3) de = n.y < -.3 ? 0. : smoothstep(.18, .30, vUv.y + (n2(vW.xz * 2.) - .5) * .2); else if (art == 4) de = step(.5, n.y); else if (art == 5) de = step(.5, n.y); else de = smoothstep(.55, .25, vUv.y + n2(vW.xz * .9) * .5) * .95;
            a = mix(a, WEISS * .98, de); ao = mix(ao, 1., de * .8); }
          #endif
          vec3 c = licht(a, n, schatten(vW, n), ao) + a * lampen(vW, n) * ao + lt; gl_FragColor = vec4(dunst(c, vW), 1.); }` });
  }
  _baeume(d, nurSchatten = false) {
    const [hx, hy] = d.hof, nah = this.handy ? 260 : 520, G = [[], [], [], []]; for (let i = 0; i < d.b.length; i += 4) { const q = Math.hypot(d.b[i] - hx, d.b[i + 1] - hy); if (this.handy && q > 1500 && i % 8) continue; G[d.b[i + 3] * 2 + (q < nah ? 0 : 1)].push(d.b[i], -d.b[i + 1], d.b[i + 2] / 10, (i * .61803) % 1); }
    const buckel = (g, k, f) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), s = 1 + k * (Math.sin(x * f + 1.3) * Math.cos(y * f * 1.1 + z * 2.1) + .6 * Math.sin(z * f * 1.7 + y * 3.1)); p.setXYZ(i, x * s, y * s, z * s); } g.computeVertexNormals(); return g; };
    const tanne = (seiten, st) => { const P = [], NO = [], X = []; for (let k = 0; k < st; k++) { const y0 = 1.2 + k * (13 / st) * .86, r = 3.0 * (1 - k / st * .82), y1 = y0 + 13 / st * 1.75, n = P.length / 3; for (let i = 0; i < seiten; i++) { const a = i / seiten * 6.2832 + k * 1.1, j = 1 + .22 * Math.sin(i * 5.1 + k * 2.3); P.push(Math.cos(a) * r * j, y0 - .5 * (j - 1) * 3, Math.sin(a) * r * j); NO.push(Math.cos(a) * .86, .5, Math.sin(a) * .86); } P.push(0, y1, 0); NO.push(0, 1, 0); for (let i = 0; i < seiten; i++) X.push(n + i, n + seiten, n + (i + 1) % seiten); } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(NO), 3)); g.setIndex(X); return g; };
    const laub = (det, ballen) => { const P = [], NO = [], X = [], v = new Vector3(); for (const [bx, by, bz, r] of ballen) { const g = buckel(new IcosahedronGeometry(1, det), .16, 3.1 + bx * .2), p = g.attributes.position, n0 = P.length / 3; for (let i = 0; i < p.count; i++) { P.push(bx + p.getX(i) * r, by + p.getY(i) * r * .92, bz + p.getZ(i) * r); v.set(P.at(-3), (P.at(-2) - 6.2) * .9, P.at(-1)).normalize().lerp(new Vector3(p.getX(i), p.getY(i), p.getZ(i)).normalize(), .55).normalize(); NO.push(v.x, v.y, v.z); X.push(n0 + i); } } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(NO), 3)); g.setIndex(X); return g; };
    const BA = [[0, 8.4, 0, 3.0], [2.3, 6.0, .6, 2.5], [-1.9, 5.7, 1.6, 2.6], [-.7, 5.9, -2.3, 2.5], [1.2, 4.2, 2.0, 2.0], [-2.1, 3.9, -.9, 1.9]];
    const geos = [tanne(9, 5), tanne(5, 2), laub(1, this.handy ? BA.slice(0, 4) : BA), laub(0, this.handy ? [[0, 6.5, 0, 4.0]] : BA.slice(0, 3))];
    const vk = /* glsl */ `attribute vec4 i; varying vec3 vW, vN, vL; varying float vS; void main(){ float a = i.w * 6.283, c = cos(a), s = sin(a); mat3 R = mat3(c, 0., -s, 0., 1., 0., s, 0., c); vec3 q = R * position * vec3(i.z, i.z * (.86 + .3 * fract(i.w * 7.)), i.z); vec3 w = q + vec3(i.x, 0., i.y); vN = R * normal; vL = q; vS = i.w; vW = w; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`;
    this.baumM = [0, 1].map((k) => this.mat({ side: DoubleSide, defines: k ? { LAUB: 1 } : {}, vertexShader: vk, fragmentShader: /* glsl */ `varying vec3 vW, vN, vL; varying float vS;
      void main(){ vec3 v = normalize(vW - cameraPosition), n = normalize(vN); float d = length(vW - cameraPosition), nah = exp(-d / 500.);
        vec3 q = vL * 1.25; float f = n2(q.xz + q.y * .7) * .5 + n2(q.xy * 1.9 + vS * 31.) * .5;
        #ifdef LAUB
        float ra = abs(dot(n, v)); if (ra < .34 * f + .02 && nah > .25) discard; vec3 a = mix(${glsl('#38521f')}, ${glsl('#6b7c33')}, f * .6 + .4 * fract(vS * 5.)); a = mix(a, ${glsl('#8f8438')}, step(.93, fract(vS * 13.)) * .4); float un = smoothstep(2.5, 9.5, vL.y);
        #else
        vec3 a = mix(${glsl('#25392a')}, ${glsl('#465c34')}, f * .6 + .3 * fract(vS * 5.)); float un = smoothstep(.5, 11., vL.y);
        #endif
        #ifdef WINTER
        #ifdef LAUB
        if (ra < .60 * f + .10 && nah > .12) discard; a = mix(${glsl('#5f636b')}, ${glsl('#d9e4f0')}, smoothstep(.22, .72, f + .18 * un));
        #else
        a = mix(${glsl('#1b2c2a')}, ${glsl('#3f5548')}, f); a = mix(a, WEISS, smoothstep(.56, .92, n.y * .56 + f * .62 + .10 * fract(vS * 5.)) * mix(.62, .90, nah));
        #endif
        #endif
        n = normalize(n + (vec3(f, n2(q.yz * 1.7), n2(q.zx * 1.7 + 8.)) - .5) * 1.1); float ao = .30 + .70 * un; a *= .62 + .66 * f;
        float sch = schatten(vW, n); vec3 c = licht(a, n, sch, ao) + mix(a, vec3(dot(a, vec3(.35, .5, .15))), .5) * lampen(vW, vec3(n.x, 0., n.z)) * .8; float durch = pow(max(dot(v, uSonne), 0.), 3.); 
        #ifdef WINTER
        c += a * uSF * sch * (.05 + durch * .35);
        #else
        c += a * uSF * sch * (.12 + durch * .55) * vec3(1.05, 1.1, .55);
        #endif

        gl_FragColor = vec4(dunst(c, vW), 1.); }` }));
    this.tiefBaum = new ShaderMaterial({ side: DoubleSide, vertexShader: vk, fragmentShader: 'void main(){ gl_FragColor = vec4(1.); }' });
    G.forEach((l, k) => { if (!l.length) return; const g = new InstancedBufferGeometry(); g.index = geos[k].index; g.setAttribute('position', geos[k].attributes.position); g.setAttribute('normal', geos[k].attributes.normal); g.setAttribute('i', new InstancedBufferAttribute(new Float32Array(l), 4)); g.instanceCount = l.length / 4; const e = new Mesh(g, this.baumM[k >> 1]); e.frustumCulled = false; e.userData.tief = this.tiefBaum; if (!nurSchatten) this.welt.add(e); this.werfer.push(e); });
  }
  /** Schatten einmal rechnen (die Sonne steht still) */
  schatten(mitte = this.d.hof, w0 = 380, w1 = 1500) {
    const r = this.r, tief = new ShaderMaterial({ side: DoubleSide, vertexShader: 'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'void main(){ gl_FragColor = vec4(1.); }' });
    const s = new Scene(), alt = this.werfer.map((e) => [e.material, e.parent]); this.werfer.forEach((e) => { e.updateMatrixWorld(); e.material = e.userData.tief || tief; s.add(e); });
    [[w0, 'tS0', 'mS0', mitte], [w1, 'tS1', 'mS1', [mitte[0] + 500, mitte[1] - 500]]].forEach(([w, t, m, c]) => {
      const g = this.handy ? 2048 : 4096, k = new OrthographicCamera(-w, w, w, -w, 10, w * 8); k.position.set(c[0], 0, -c[1]).addScaledVector(this.U.uSonne.value, w * 4); k.up.set(0, 1, 0); k.lookAt(c[0], 0, -c[1]); k.updateMatrixWorld(); k.updateProjectionMatrix();
      let z = this['_' + t]; if (!z) { z = this['_' + t] = new WebGLRenderTarget(g, g, { depthTexture: new DepthTexture(g, g, UnsignedIntType), generateMipmaps: false }); if (!this.hand) { z.depthTexture.compareFunction = LessEqualCompare; z.depthTexture.minFilter = z.depthTexture.magFilter = LinearFilter; } }
      r.setRenderTarget(z); r.clear(); r.render(s, k); this.U[t].value = z.depthTexture; this.U[m].value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(k.projectionMatrix).multiply(k.matrixWorldInverse);
    });
    this.werfer.forEach((e, i) => { e.material = alt[i][0]; if (alt[i][1]) alt[i][1].add(e); else s.remove(e); }); r.setRenderTarget(null); this.U.uWeich.value = this.handy ? 1.7 : 1;
  }

  // ---------- Nachbearbeitung
  _post() {
    this.quad = new Mesh(new PlaneGeometry(2, 2)); this.qs = new Scene(); this.qs.add(this.quad); this.qk = new OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad.frustumCulled = false;
    const v = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`, M = (u, f, o = {}) => new ShaderMaterial({ uniforms: { t: { value: null }, p: { value: new Vector2() }, ...u }, vertexShader: v, depthTest: false, depthWrite: false, fragmentShader: 'varying vec2 vUv; uniform sampler2D t; uniform vec2 p;' + f, ...o });
    this.mHell = M({}, /* glsl */ `vec3 s(vec2 o){ vec3 c = min(texture2D(t, vUv + o * p).rgb, vec3(16.)); float l = max(c.r, max(c.g, c.b)); return c * smoothstep(1.5, 4.2, l); } void main(){ gl_FragColor = vec4((s(vec2(0.)) * 4. + s(vec2(1.,1.)) + s(vec2(-1.,1.)) + s(vec2(1.,-1.)) + s(vec2(-1.,-1.))) / 8., 1.); }`);
    this.mRunter = M({}, `void main(){ vec3 c = texture2D(t, vUv).rgb * 4.; c += texture2D(t, vUv + p).rgb + texture2D(t, vUv - p).rgb + texture2D(t, vUv + vec2(p.x, -p.y)).rgb + texture2D(t, vUv - vec2(p.x, -p.y)).rgb; gl_FragColor = vec4(c / 8., 1.); }`);
    this.mHoch = M({}, `void main(){ vec3 c = texture2D(t, vUv + vec2(-p.x * 2., 0.)).rgb + texture2D(t, vUv + vec2(p.x * 2., 0.)).rgb + texture2D(t, vUv + vec2(0., p.y * 2.)).rgb + texture2D(t, vUv - vec2(0., p.y * 2.)).rgb; c += 2. * (texture2D(t, vUv + p).rgb + texture2D(t, vUv - p).rgb + texture2D(t, vUv + vec2(p.x, -p.y)).rgb + texture2D(t, vUv - vec2(p.x, -p.y)).rgb); gl_FragColor = vec4(c / 12., 1.); }`, { transparent: true, blending: AdditiveBlending });
    this.mEnde = M({ b: { value: null }, uZeit: { value: 0 }, uBel: { value: 1 }, uGlanz: { value: .10 }, uSchaerfe: { value: new Vector4(.5, .22, 0, 1) }, uOben: { value: 0 }, uSeite: { value: 0 }, uFuss: { value: 0 }, uKuehl: { value: 0 }, uFlut: { value: 0 }, uTafel: { value: 0 }, uWeiss: { value: 0 } }, /* glsl */ `
      uniform sampler2D b; uniform float uZeit, uBel, uGlanz, uOben, uSeite, uFuss, uKuehl, uFlut, uTafel, uWeiss; uniform vec4 uSchaerfe;
      vec3 kurve(vec3 x){ vec3 x2 = x*x, x4 = x2*x2; return 15.5*x4*x2 - 40.14*x4*x + 31.96*x4 - 6.868*x2*x + .4298*x2 + .1191*x - .00232; }
      vec3 agx(vec3 c){ const mat3 A = mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956), Z = mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
        const mat3 E = mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859), R = mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);
        c = E * (A * c); c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.5, 0., 1.); c = kurve(c); c = pow(max(c, 0.), vec3(1.30)); c = mix(vec3(dot(c, vec3(.2126,.7152,.0722))), c, 1.30); c = R * c; c = pow(max(c, 0.), vec3(2.2)); return clamp(Z * c, 0., 1.); }
      float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      void main(){ float co = max(0., abs(vUv.y - uSchaerfe.x) - uSchaerfe.y) * uSchaerfe.z; vec3 c = texture2D(t, vUv).rgb;
        if (co > .25) { float w = h(gl_FragCoord.xy) * 6.283, g = 1.; for (int i = 0; i < PROBEN; i++) { float a = w + float(i) * 2.399963, r = sqrt((float(i) + .5) / float(PROBEN)) * co; vec3 q = min(texture2D(t, vUv + vec2(cos(a), sin(a)) * r * p).rgb, vec3(9.)); c += q; g += 1.; } c /= g; }
        c += texture2D(b, vUv).rgb * uGlanz; vec2 q = vUv - .5; c *= 1. - dot(q, q) * .42; c *= uBel; c *= 1. - uOben * smoothstep(.55, 1., vUv.y); c *= mix(1., mix(.30, 1., smoothstep(.0, .62, vUv.x)), uSeite); c *= mix(1., mix(.26, 1., smoothstep(.12, .62, vUv.y)), uFuss);
        if (uKuehl > .001) { float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(c, l * vec3(.58, .84, 1.62), uKuehl * (1. - smoothstep(.02, .34, l))); }   // im Dunkeln sieht das Auge blau
        c = mix(c, vec3(7., 4.6, 2.3), uFlut * uFlut);
        c = agx(c); float korn = .020; if (uTafel > .5) { vec4 ta = texture2D(t, vUv); float m = 1. - clamp(ta.a, 0., 1.); c = mix(c, clamp(ta.rgb, 0., 1.), m); korn *= 1. - .8 * m; }      // Bildtafeln: Farben wie auf dem Bildschirm
        c = pow(c, vec3(1. / 2.2)); c += (h(gl_FragCoord.xy + fract(uZeit) * 61.) - .5) * korn; if (uWeiss > .001) c = mix(c, vec3(.953, .969, .988), uWeiss); gl_FragColor = vec4(c, 1.); }`, { defines: { PROBEN: this.handy ? 12 : 26 } });
  }
  groesse(b, h) {
    const B = Math.round(b * this.dpr), H = Math.round(h * this.dpr); this.r.setSize(B, H, false); this.B = B; this.H = H; this.rt?.dispose(); this.rb?.forEach((x) => x.dispose());
    const o = { type: HalfFloatType, depthBuffer: true, minFilter: LinearFilter, magFilter: LinearFilter, generateMipmaps: false }; this.rt = new WebGLRenderTarget(B, H, { ...o, samples: this.handy ? 2 : 4 });
    this.rb = []; let x = B >> 1, y = H >> 1; for (let i = 0; i < 6 && Math.min(x, y) > 6; i++) { this.rb.push(new WebGLRenderTarget(x, y, { ...o, depthBuffer: false })); x >>= 1; y >>= 1; }
    this.kamera.aspect = B / H;
  }
  _pass(m, ziel) { this.quad.material = m; this.r.setRenderTarget(ziel); this.r.render(this.qs, this.qk); }
  kameraSetzen() {
    const k = this.kamera, b = this.blick; k.position.set(b.x, b.y, b.z); k.lookAt(b.zx, b.zy, b.zz); k.fov = b.fov; k.updateMatrixWorld(); k.updateProjectionMatrix(); k.projectionMatrix.elements[9] = b.hoch * 2; k.projectionMatrix.elements[8] = -b.rechts * 2; k.projectionMatrixInverse.copy(k.projectionMatrix).invert();
  }
  /** boden: Bildschirm (0..1) -> Kartenpunkt am Boden, null ueber dem Horizont. zeigen: Kartenpunkt -> Bildschirm (0..1), z > 1 heisst hinter der Kamera */
  boden(u, v) { const k = this.kamera, p = new Vector3(u * 2 - 1, 1 - v * 2, .5).unproject(k).sub(k.position); if (p.y > -1e-4) return null; const t = -k.position.y / p.y; return [k.position.x + p.x * t, -(k.position.z + p.z * t)]; }
  zeigen(x, y, h = 0) { const v = new Vector3(x, h, -y).project(this.kamera); return [v.x * .5 + .5, .5 - v.y * .5, v.z]; }
  zeichnen(zeit) {
    this.U.uZeit.value = zeit; this.mEnde.uniforms.uZeit.value = zeit; this.kameraSetzen(); const r = this.r; r.info.reset(); r.setRenderTarget(this.rt); r.clear(); r.render(this.grund, this.kamera); r.render(this.szene, this.kamera);
    const rb = this.rb; this.mHell.uniforms.t.value = this.rt.texture; this.mHell.uniforms.p.value.set(1 / this.B, 1 / this.H); this._pass(this.mHell, rb[0]);
    for (let i = 1; i < rb.length; i++) { this.mRunter.uniforms.t.value = rb[i - 1].texture; this.mRunter.uniforms.p.value.set(1 / rb[i - 1].width, 1 / rb[i - 1].height); this._pass(this.mRunter, rb[i]); }
    for (let i = rb.length - 1; i > 0; i--) { this.mHoch.uniforms.t.value = rb[i].texture; this.mHoch.uniforms.p.value.set(.5 / rb[i].width, .5 / rb[i].height); this._pass(this.mHoch, rb[i - 1]); }
    this.mEnde.uniforms.t.value = this.rt.texture; this.mEnde.uniforms.b.value = rb[0].texture; this.mEnde.uniforms.p.value.set(1 / this.B, 1 / this.H); this._pass(this.mEnde, null);
  }
}
export { lin, glsl, V_WELT, RAUSCH };
