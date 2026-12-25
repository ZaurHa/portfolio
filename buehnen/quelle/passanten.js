// Menschen in der Nachtstrasse. Am dunklen Laden gehen alle vorbei. Geht das Licht an, kommt jemand zur Tuer und klingelt.
import { Mesh, BufferGeometry, BufferAttribute, PlaneGeometry, ShaderMaterial, Vector3, Vector4, Color, FrontSide, CustomBlending, ZeroFactor, SrcColorFactor, AddEquation, Group } from 'three';
import { MeshoptDecoder } from 'meshoptimizer/decoder';
import { json, gepackt } from './basis.js';
const { min, max, abs, hypot, sqrt, sin, cos, PI, floor } = Math, kl = (v, a = 0, b = 1) => min(b, max(a, v)), mix = (a, b, t) => a + (b - a) * t, st = (a, b, x) => { const t = kl((x - a) / (b - a)); return t * t * (3 - 2 * t); }, G = PI / 180;
const BECKEN = 0, BRUST = 1, KOPF = 2, OAL = 3, UAL = 4, OAR = 5, UAR = 6, OSL = 7, USL = 8, FL = 9, OSR = 10, USR = 11, FR = 12, N = 13;

// ---------- Haltungen: 3 Werte Versatz des Beckens, dann je Knochen drei Winkel
export const leer = () => new Float32Array(3 + N * 3);
const L1 = .43, L2 = .4155, HY = .93, R1 = .0116, R2 = -.0602, S = 1.22, STAND = .62, Z0 = .285;
/** Knoechel eines Fusses im Schritt: Lage nach vorn, Hoehe, Fusswinkel (Spitze hoch = plus). u = 0: Ferse setzt auf */
function fuss(u) {
  u -= floor(u);
  if (u < STAND) {
    let z = Z0 - S * u, y = .085, w = 0;
    if (u < .10) { w = 20 * G * (1 - u / .10) ** 1.3; z += -.055 + .055 * cos(w) - .085 * sin(w); y = .055 * sin(w) + .085 * cos(w); } else if (u > .36) { w = -54 * G * ((u - .36) / (STAND - .36)) ** 1.7; z += .125 - .125 * cos(w) - .085 * sin(w); y = -.125 * sin(w) + .085 * cos(w); }
    return [z, y, w];
  }
  const t = (u - STAND) / (1 - STAND), a = fuss(STAND - 1e-6), b = fuss(0), m = -S * (1 - STAND), t2 = t * t, t3 = t2 * t;
  return [(2 * t3 - 3 * t2 + 1) * a[0] + (t3 - 2 * t2 + t) * m * .9 + (3 * t2 - 2 * t3) * b[0] + (t3 - t2) * m * .8, mix(a[1], b[1], st(0, 1, t)) + .030 * sin(PI * t) ** 2 - .022 * sin(PI * st(.35, 1, t)), mix(a[2], b[2], st(-.05, .86, t))];
}
/** Bein so beugen, dass der Knoechel bei (z, y) unter einer Huefte in Hoehe h steht */
function bein(P, i, z, y, w, h) {
  const dy = h - y, d = min(hypot(z, dy), (L1 + L2) * .9985), k = PI - Math.acos(kl((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1)), a = Math.atan2(z, dy) + Math.acos(kl((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), o = 3 + i * 3;
  P[o] = -(a - R1); P[o + 3] = k + R2 - R1; P[o + 6] = -w + a - k - R2;
}
const setz = (P, i, x, y = 0, z = 0) => { P[3 + i * 3] = x; P[4 + i * 3] = y; P[5 + i * 3] = z; };
/** Gehen. u = Lage im Schritt (0..1), g = Groesse des Schritts, taschen = Haende in den Taschen */
export function gehen(P, u, g = 1, taschen = 0) {
  const w = 2 * PI * u, c = cos(w), s = sin(w), hoch = -.026 * g + .017 * g * cos(2 * (w - 2 * PI * .31)), x = .016 * g * s; P[0] = x; P[1] = hoch; P[2] = 0;
  const gier = -5.5 * G * c * g, roll = 2.6 * G * s * g; setz(P, BECKEN, 0, gier, roll); setz(P, BRUST, 3.5 * G * g, -gier + 4.5 * G * c * g, -roll * 1.3); setz(P, KOPF, -2 * G + 1.2 * G * cos(2 * w) * g, -4.5 * G * c * g, roll * .3);
  for (const [i, v] of [[OSL, u], [OSR, u + .5]]) { const [z, y, f] = fuss(v); bein(P, i, z * g, mix(.085, y, g), f * g, HY + hoch); P[4 + i * 3] = -gier + (i === OSL ? 3 : -3) * G; P[5 + i * 3] = -roll - x / .845; }
  for (const [o, q, k] of [[OAL, -1, 1], [OAR, 1, -1]]) { const v = q * c, a = 17 * v * g + 2, b = 15 + 10 * max(0, v) * g; setz(P, o, mix(-a, 9 - 3 * v * g, taschen) * G, mix(-6 * k, -34 * k, taschen) * G, mix(-8.5 * k, -1 * k, taschen) * G); setz(P, o + 1, mix(-b, -44, taschen) * G, 0, mix(0, -10 * k, taschen) * G); }
  return P;
}
/** Stehen, das Gewicht wandert langsam von einem Bein aufs andere */
export function stehen(P, t, art = 0) {
  const x = .020 * sin(t * .42 + art), a = .5 + .5 * sin(t * .42 + art), hoch = -.0065 + .002 * sin(t * 1.5); P[0] = x; P[1] = hoch; P[2] = 0; const roll = -1.8 * G * sin(t * .42 + art);
  setz(P, BECKEN, 0, 0, roll); setz(P, BRUST, (1.2 + .7 * sin(t * 1.5)) * G, 2 * G * sin(t * .31), -roll); setz(P, KOPF, 1 * G, 3 * G * sin(t * .23 + art), 0);
  bein(P, OSL, .026, .085, 0, HY + hoch); bein(P, OSR, -.020, .085, 0, HY + hoch); for (const i of [OSL, OSR]) { const k = i === OSL ? 1 : -1; P[4 + i * 3] = 9 * k * G; P[5 + i * 3] = -roll - x / .845 + 1.2 * k * G; }
  for (const [o, k] of [[OAL, 1], [OAR, -1]]) { setz(P, o, (-3 - 1.2 * sin(t * .5 + k)) * G, -8 * k * G, -8 * k * G); setz(P, o + 1, -14 * G, 0, 0); } return P;
}
export const mische = (A, B, t, P = A) => { for (let i = 0; i < P.length; i++) P[i] = A[i] + (B[i] - A[i]) * t; return P; };
/** Rechte Hand haelt das Handy vor die Brust, der Kopf schaut hinunter */
export function handy(P, k, t = 0) { const z = (o, x, y, r) => { P[3 + o * 3] = mix(P[3 + o * 3], x * G, k); P[4 + o * 3] = mix(P[4 + o * 3], y * G, k); P[5 + o * 3] = mix(P[5 + o * 3], r * G, k); }; z(OAR, -27, 38, 4); z(UAR, -104 + 1.5 * sin(t * 1.1), 0, 0); z(KOPF, 25 + 1.5 * sin(t * .6), -7, 0); z(OAL, -18, -46, -6); z(UAL, -78, 0, 0); z(BRUST, 6, 0, 0); return P; }
/** Rechten Arm zur Klingel heben, d = Druck */
export function klingeln(P, k, d = 0) { const z = (o, x, y, r) => { P[3 + o * 3] = mix(P[3 + o * 3], x * G, k); P[4 + o * 3] = mix(P[4 + o * 3], y * G, k); P[5 + o * 3] = mix(P[5 + o * 3], r * G, k); }; z(OAR, -70 - 5 * d, 4, -27); z(UAR, -30 + 17 * d, 0, 0); z(BRUST, 3, -9, 0); return P; }

// ---------- Eine Figur
const VERT = /* glsl */ `
attribute vec4 aP, aN, aK, aG; uniform vec4 uB[${N * 3}]; uniform vec3 uQo, uQs; varying vec3 vR, vP, vN, vV; varying vec2 vA;
void main(){
  vec4 p = vec4(aP.xyz * uQs + uQo, 1.); vR = p.xyz; vA = vec2(aN.w, floor(aP.w * 65535. + .5)); ivec4 k = ivec4(aK + .5) * 3;
  vec4 a = uB[k.x] * aG.x + uB[k.y] * aG.y + uB[k.z] * aG.z + uB[k.w] * aG.w, b = uB[k.x + 1] * aG.x + uB[k.y + 1] * aG.y + uB[k.z + 1] * aG.z + uB[k.w + 1] * aG.w, c = uB[k.x + 2] * aG.x + uB[k.y + 2] * aG.y + uB[k.z + 2] * aG.z + uB[k.w + 2] * aG.w;
  vP = vec3(dot(a, p), dot(b, p), dot(c, p)); vN = vec3(dot(a.xyz, aN.xyz), dot(b.xyz, aN.xyz), dot(c.xyz, aN.xyz)); vec3 o = cameraPosition; if (modelMatrix[1][1] < 0.) o.y = modelMatrix[3][1] - o.y; vV = o - vP;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(vP, 1.);
}`;
const FRAG = /* glsl */ `
varying vec3 vR, vP, vN, vV; varying vec2 vA; uniform vec3 uF[11], uW[7]; uniform vec4 uL[2], uTel; uniform float uWx[7], uAus, uGlanz, uNah; uniform int uArt;
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float lin(float x, float w){ return 1. - smoothstep(w * .5, w * 1.6, abs(x)); }
void main(){
  vec3 n = normalize(vN), v = normalize(vV), r = vR; int t = int(vA.y + .5); vec3 f = uF[t]; float gl = 0., ao = vA.x, w = atan(r.x, r.z);
  if (t == 1) {                                                                                                          // Jacke: Knopfleiste, Saum, Taschen
    float vorn = step(0., r.z) * step(abs(r.x), .17);
    if (uArt == 0) { gl = uGlanz; f *= 1. - .34 * lin(r.x - .030, .0035) * vorn * step(r.y, 1.47); f *= 1. - .55 * vorn * step(r.y, 1.45) * (1. - smoothstep(.0065, .0095, length(vec2(r.x - .012, mod(r.y + .02, .14) - .07)))); f *= 1. - .25 * lin(r.y - .632, .004) * step(r.y, .8); }
    if (uArt == 1) { f *= .90 + .10 * h1(floor(r.xy * 240.)); f *= 1. - .30 * lin(r.x + .038, .0035) * vorn * step(r.y, 1.42); f *= 1. - .6 * vorn * step(r.y, 1.36) * step(.62, r.y) * (1. - smoothstep(.011, .014, length(vec2(abs(r.x + .006) - .022, mod(r.y, .15) - .075)))); }
    if (uArt == 2) { f *= 1. - .5 * lin(r.x, .006) * vorn; gl = .25; }
  }
  if (t == 2) { f *= .82 + .30 * smoothstep(.22, .0, abs(r.y - .62)) * step(0., r.z) + .10 * h1(floor(r.xy * vec2(420., 130.))); f *= 1. - .25 * lin(abs(r.x) - .160, .004); }
  if (t == 5 || t == 6) { float q = t == 5 && r.y > 1.735 ? sin(w * 34.) : t == 5 ? sin(w * 46.) : sin(r.y * 330. + sin(w * 30.) * 1.5); f *= .80 + .20 * q; }
  if (t == 4) f *= .85 + .25 * sin(w * 60. + r.y * 30.);
  if (t == 3 && uArt != 2) gl = .35;
  if (t == 0 && r.y > 1.5) {                                                                                             // Gesicht nur angedeutet: Brauen, Augen, Mund, Wangen
    float g = step(0., r.z); vec2 a = vec2(abs(r.x) - .031, r.y - 1.652); f = mix(f, f * vec3(.95, .62, .55), .35 * g * (1. - smoothstep(.010, .034, length(vec2(abs(r.x) - .040, r.y - 1.618))))); f *= 1. - .82 * g * (1. - smoothstep(.0065, .0095, length(a * vec2(.62, 1.15)))); f *= 1. - .6 * g * lin(r.y - 1.675 + abs(a.x) * .15, .0045) * step(abs(a.x), .017); f = mix(f, f * vec3(.70, .36, .34), g * (1. - smoothstep(.0045, .0075, length(vec2(r.x * .27, r.y - 1.586)))));
  }
  if (t == 8) { gl_FragColor = vec4(vR.z > .0675 && abs(vR.x + .262) < .033 ? vec3(1.5, 2.1, 3.0) * uTel.w : vec3(.004), uNah); return; }
  float o = n.y * .5 + .5; vec3 l = mix(vec3(.030, .032, .042), vec3(.095, .135, .270), o) * uAus * (.25 + .75 * ao), sp = vec3(0.);
  for (int i = 0; i < 2; i++) { vec3 d = vec3(uL[i].x, 3.48, 2.55) - vP; float q = dot(d, d); d *= inversesqrt(q); vec3 e = vec3(1., .479, .141) * uL[i].y / (q + .3); l += e * clamp((dot(n, d) + .22) / 1.22, 0., 1.) * (.45 + .55 * ao); sp += e * pow(max(dot(n, normalize(d + v)), 0.), 38.); }
  float kante = pow(1. - clamp(dot(n, v), 0., 1.), 3.); vec3 hinten = vec3(0.);
  for (int i = 0; i < 7; i++) { vec3 d = vec3(uWx[i], 1.5, -.35) - vP; float q = dot(d, d); d *= inversesqrt(q); vec3 e = uW[i] / (q + .55); l += e * clamp((dot(n, d) + .30) / 1.30, 0., 1.) * (.55 + .45 * ao); hinten += e * clamp(-dot(d, v), 0., 1.); sp += e * pow(max(dot(n, normalize(d + v)), 0.), 14.) * .7; }
  if (uTel.w > 0.) { vec3 d = uTel.xyz - vP; float q = dot(d, d); d *= inversesqrt(q); l += vec3(.62, .82, 1.25) * uTel.w * .055 * clamp((dot(n, d) + .15) / 1.15, 0., 1.) / (q + .012); }
  vec3 c = f * l + hinten * kante * (.10 + f * .55) * ao + sp * gl * ao + vec3(.10, .15, .30) * kante * .10 * uAus;
  gl_FragColor = vec4(c, uNah);
}`;
const SCHATTEN = /* glsl */ `
varying vec3 vP; uniform vec4 uL[2], uOrt; uniform float uAus;
float weg(vec2 p, vec2 a, vec2 b, float ra, float rb){ vec2 d = b - a; float t = clamp(dot(p - a, d) / max(dot(d, d), 1e-4), 0., 1.), r = mix(ra, rb, t); return (1. - smoothstep(.15 * r, r, length(p - a - d * t))) * mix(1., .28, t); }
void main(){
  vec2 p = vP.xz, m = uOrt.xy; float s = 0., g = .10; float k = 1. - smoothstep(.08, .56, length((p - m) * vec2(1., 1.15)));
  for (int i = 0; i < 2; i++) { vec2 l = vec2(uL[i].x, 2.55), d = m - l; float e = length(d); if (e < .05) continue; float q = uL[i].y / (dot(p - l, p - l) + 12.); g += q; s += q * weg(p, m, m + d / e * min(1.55 * e / 1.9, 3.), .20, .42); }
  float a = clamp(s / g, 0., 1.) * .72; a = 1. - (1. - a) * (1. - k * .82); if (vP.z > 3.34) a = 0.; gl_FragColor = vec4(vec3(1. - a * uOrt.z), 1.);
}`;
const v3 = (f) => { const c = new Color(f); return new Vector3(c.r, c.g, c.b); };                                                 // three rechnet die Hexfarbe schon linear
export const FARBEN = { haut: '#c98f6b', jacke: '#7a5a3a', hose: '#26324a', schuh: '#1c1a19', haar: '#3a2417', muetze: '#5b2f2a', schal: '#8a8274', tasche: '#3b2a20', telefon: '#050505', sohle: '#141414', handschuh: '#2b2622' };

export class Mensch {
  constructor(vorrat, art, farben = {}, { mass = 1, breite = 1, glanz = 0 } = {}) {
    this.art = art; this.mass = mass; this.breite = breite; this.K = vorrat.knochen; this.P = leer(); this.Q = leer(); this.B = new Float32Array(N * 12); this.W = Array.from({ length: N }, () => new Float32Array(12)); this.ort = { x: 0, y: 0, z: 0, w: 0 }; this.u = 0;
    const F = { ...FARBEN, ...farben }, U = this.U = { uB: { value: this.B }, uQo: { value: new Vector3(...vorrat.q.o) }, uQs: { value: new Vector3(...vorrat.q.s) }, uF: { value: Object.keys(vorrat.teil).map((n) => v3(F[n])) }, uL: { value: [new Vector4(), new Vector4()] }, uW: { value: Array.from({ length: 7 }, () => new Vector3()) }, uWx: { value: new Float32Array(7) }, uTel: { value: new Vector4() }, uAus: { value: 1 }, uGlanz: { value: glanz }, uArt: { value: ['mantel', 'wolle', 'jacke'].indexOf(art) }, uNah: { value: 1 }, uOrt: { value: new Vector4(0, 0, 1, 0) } };
    this.m = new ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, side: FrontSide }); this.gruppe = new Group(); this.koerper = new Mesh(vorrat.netze[art], this.m); this.koerper.frustumCulled = false; this.gruppe.add(this.koerper);
    this.tiefe = new Mesh(vorrat.netze[art], new ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: 'void main(){ gl_FragColor = vec4(0.); }', side: FrontSide, colorWrite: false, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 4 })); this.tiefe.frustumCulled = false; this.tiefe.renderOrder = 6; this.gruppe.add(this.tiefe); this.neu = 2; this.deckt(1);
  }
  /** Weich ein- und ausblenden, n = 0..1: erst nur die Tiefe, dann die Farbe. Die ersten Bilder laufen so mit, damit das Programm fertig ist, bevor es gebraucht wird */
  deckt(n) { const k = n < .999 || this.neu-- > 0; this.U.uNah.value = n; if (this.m.transparent !== k) { this.m.transparent = this.tiefe.visible = k; this.koerper.renderOrder = k ? 7 : 0; if (this.telefon) this.telefon.renderOrder = k ? 7 : 0; } }
  mitHandy(vorrat) { this.telefon = new Mesh(vorrat.netze.telefon, this.m); this.telefon.frustumCulled = false; this.gruppe.add(this.telefon); return this; }
  /** Knochen aus der Haltung P und dem Ort berechnen */
  stellen(P = this.P) {
    const K = this.K, W = this.W, { x, y, z, w } = this.ort, m = this.mass, b = m * this.breite;
    for (let i = 0; i < N; i++) {
      const [, v, px, py, pz] = K[i], o = 3 + i * 3, a = P[o], g = P[o + 1], r = P[o + 2], ca = cos(a), sa = sin(a), cg = cos(g), sg = sin(g), cr = cos(r), sr = sin(r); let R;
      if (i >= OAL && i <= UAR) R = [cr * cg, -sr, cr * sg, ca * sr * cg + sa * sg, ca * cr, ca * sr * sg - sa * cg, sa * sr * cg - ca * sg, sa * cr, sa * sr * sg + ca * cg];             // Arme: erst um die eigene Achse, dann seitlich, dann vor
      else R = [cg * cr + sg * sa * sr, -cg * sr + sg * sa * cr, sg * ca, ca * sr, ca * cr, -sa, -sg * cr + cg * sa * sr, sg * sr + cg * sa * cr, cg * ca];
      let E, tx, ty, tz; if (v < 0) { const c = cos(w), s = sin(w); E = [c * b, 0, s * b, 0, m, 0, -s * b, 0, c * b]; const X = px + P[0], Y = py + P[1], Z = pz + P[2]; tx = x + E[0] * X + E[2] * Z; ty = y + m * Y; tz = z + E[6] * X + E[8] * Z; }
      else { const q = W[v], [, , vx, vy, vz] = K[v], X = px - vx, Y = py - vy, Z = pz - vz; E = [q[0], q[1], q[2], q[4], q[5], q[6], q[8], q[9], q[10]]; tx = q[0] * X + q[1] * Y + q[2] * Z + q[3]; ty = q[4] * X + q[5] * Y + q[6] * Z + q[7]; tz = q[8] * X + q[9] * Y + q[10] * Z + q[11]; }
      const M = W[i]; for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) M[k * 4 + j] = E[k * 3] * R[j] + E[k * 3 + 1] * R[3 + j] + E[k * 3 + 2] * R[6 + j]; M[3] = tx; M[7] = ty; M[11] = tz;
      const D = this.B, d = i * 12; for (let k = 0; k < 3; k++) { D[d + k * 4] = M[k * 4]; D[d + k * 4 + 1] = M[k * 4 + 1]; D[d + k * 4 + 2] = M[k * 4 + 2]; D[d + k * 4 + 3] = M[k * 4 + 3] - M[k * 4] * px - M[k * 4 + 1] * py - M[k * 4 + 2] * pz; }
    }
    this.U.uOrt.value.set(x, z, 1, 0);
  }
  /** Punkt der Ruhehaltung an Knochen i in der Welt */
  punkt(i, x, y, z) { const D = this.B, d = i * 12; return [0, 1, 2].map((k) => D[d + k * 4] * x + D[d + k * 4 + 1] * y + D[d + k * 4 + 2] * z + D[d + k * 4 + 3]); }
}
export async function vorratLaden(pfad) {
  await MeshoptDecoder.ready; const [d, b] = await Promise.all([json(`${pfad}/leute.json`), gepackt(`${pfad}/leute.binz`)]), u = new Uint8Array(b), netze = {};
  for (const f of d.figuren) {
    const h = (a, n, g) => { const z = new Uint8Array(n * g); MeshoptDecoder.decodeVertexBuffer(z, n, g, u.subarray(a[0], a[0] + a[1])); return z; }, ix = new Uint8Array(f.i * 2); MeshoptDecoder.decodeIndexBuffer(ix, f.i, 2, u.subarray(f.d[0], f.d[0] + f.d[1]));
    const g = new BufferGeometry(); g.setAttribute('aP', new BufferAttribute(new Uint16Array(h(f.p, f.n, 8).buffer), 4, true)); g.setAttribute('aN', new BufferAttribute(new Int8Array(h(f.o, f.n, 4).buffer), 4, true)); g.setAttribute('aK', new BufferAttribute(h(f.k, f.n, 4), 4)); g.setAttribute('aG', new BufferAttribute(h(f.g, f.n, 4), 4, true)); g.setIndex(new BufferAttribute(new Uint16Array(ix.buffer), 1)); netze[f.name] = g;
  }
  return { ...d, netze };
}

// ---------- Wege: Punkte [x, z], dazwischen weich, gleichmaessig abgelaufen
const hoehe = (z) => -.135 * st(3.28, 3.46, z), S0 = S;
class Weg {
  constructor(p, zu = false) {
    const n = p.length, o = (i) => (zu ? p[(i + n) % n] : p[kl(i, 0, n - 1)]), X = [], Z = [], T = []; let l = 0;
    for (let i = 0; i < (zu ? n : n - 1); i++) { const [a, b, c, d] = [o(i - 1), o(i), o(i + 1), o(i + 2)], m = max(2, Math.ceil(hypot(c[0] - b[0], c[1] - b[1]) / .08)), f = (k, t) => { const u = min(1, hypot(c[0] - b[0], c[1] - b[1]) / (hypot(c[0] - a[0], c[1] - a[1]) || 1)), v = min(1, hypot(c[0] - b[0], c[1] - b[1]) / (hypot(d[0] - b[0], d[1] - b[1]) || 1)), m1 = (c[k] - a[k]) * u * .9, m2 = (d[k] - b[k]) * v * .9, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * b[k] + (t3 - 2 * t2 + t) * m1 + (3 * t2 - 2 * t3) * c[k] + (t3 - t2) * m2; };
      for (let j = 0; j < m; j++) { const x = f(0, j / m), z = f(1, j / m); if (X.length) l += hypot(x - X.at(-1), z - Z.at(-1)); X.push(x); Z.push(z); T.push(l); } }
    const e = zu ? p[0] : p.at(-1); l += hypot(e[0] - X.at(-1), e[1] - Z.at(-1)); X.push(e[0]); Z.push(e[1]); T.push(l); Object.assign(this, { X, Z, T, l, zu, m: 0 });
  }
  /** Ort und Laufrichtung nach s Metern */
  bei(s) { const { T, X, Z, l, zu } = this; s = zu ? ((s % l) + l) % l : kl(s, 0, l); let a = 0, b = T.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (T[m] <= s) a = m; else b = m; } const t = (s - T[a]) / (T[b] - T[a] || 1); return [mix(X[a], X[b], t), mix(Z[a], Z[b], t), Math.atan2(X[b] - X[a], Z[b] - Z[a])]; }
}
const dreh = (a, b) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; }, wurf = (i, j = 0) => { const v = sin(i * 127.1 + j * 311.7 + 3.3) * 43758.5; return v - floor(v); };

// ---------- Licht der Schaufenster: Farbe und Staerke je Haus
const FENSTER = { garten: [.10, .07, .05], zaira: [1.05, .62, .44], dpfkat: [.95, .66, .42], tankardar: [.98, .66, .38], flott: [.95, .78, .52], logistik: [.80, .86, .95], salon: [1.10, .54, .22], frei: [1.15, .90, .62], werkstatt: [1.05, .66, .36], 'n-gruen': [.14, .09, .05], 'n-sand': [.14, .09, .05] };
const HELL = '#e3ae8b', MITTEL = '#c48a62', DUNKEL = '#8a573a', TIEF = '#5e3a27';
/** Leute auf den beiden Gehwegrunden: Figur, Startmeter, Farben, Hände in den Taschen, Groesse */
const OST = [['wolle', 37.6, { jacke: '#a8743f', schal: '#8c2f2b', muetze: '#e9dfcf', haar: '#5b3a22', haut: HELL, tasche: '#4a2d1c' }, 0, .965], ['jacke', 8.5, { jacke: '#27424c', muetze: '#b8502a', hose: '#2c3a57', schuh: '#ddd9d0', sohle: '#ece9e2', haut: MITTEL, tasche: '#23262b' }, 1, 1.03], ['wolle', 21.5, { jacke: '#3f4a55', schal: '#c9a64a', muetze: '#2b3038', haar: '#1d1512', haut: DUNKEL, tasche: '#6a4326' }, 0, .98], ['jacke', 57, { jacke: '#4b2f2c', muetze: '#23272c', hose: '#1f232b', schuh: '#2a2a2c', sohle: '#d8d4cb', haut: TIEF, tasche: '#39413a' }, 1, 1.05], ['jacke', 80.5, { jacke: '#5d6a4a', muetze: '#d8cbb0', hose: '#30415f', schuh: '#e4e1da', sohle: '#efece5', haut: HELL, tasche: '#2b2d30' }, 0, 1.0], ['wolle', 97, { jacke: '#5e2433', schal: '#cfc6b6', muetze: '#5e2433', haar: '#a7773f', haut: HELL, tasche: '#231b18' }, 0, .95], ['mantel', 113, { jacke: '#2d4a5c', hose: '#23252b', schuh: '#1c1c1f', haut: MITTEL }, 1, .99]];
const WEST = [['jacke', 9, { jacke: '#1f4b52', muetze: '#c8c0ae', hose: '#2a3854', schuh: '#e4e1da', haut: HELL }, 1, 1.02], ['wolle', 25, { jacke: '#b08a5a', schal: '#3c5568', muetze: '#3c5568', haar: '#33211a', haut: MITTEL }, 0, .96], ['mantel', 41, { jacke: '#7a2d2a', hose: '#1f222a', schuh: '#1d1c1c', haut: HELL }, 1, 1.0], ['jacke', 60, { jacke: '#3a3d42', muetze: '#8f3026', hose: '#23304a', schuh: '#3a3a3c', haut: DUNKEL }, 0, 1.04], ['wolle', 81, { jacke: '#4a5a4a', schal: '#d8b25a', muetze: '#ece3d2', haar: '#6b4526', haut: HELL }, 0, .97]];
const VS = /* glsl */ `varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;

/** Zwei Websites haengen direkt am Gehweg im Fenster: ihre Mitte in Metern ab der linken Hauswand, wie SCHIRM in licht.js */
const WEBSITE = { zaira: 2.04, dpfkat: 6.77 };
/** So stehen die fuenf der westlichen Runde, wenn die Kamera am Anfang der Strasse ankommt: so viele Meter hinter welcher Website, in welcher Richtung. Alle gehen von ihr weg, dann ist die Strasse belebt, und trotzdem steht keiner davor */
const START = [['zaira', 1, 1.7], ['zaira', -1, 1.7], ['zaira', 1, 5.4], ['zaira', -1, 5], ['dpfkat', 1, 4]];

export class Passanten {
  constructor(strasse) { this.S = strasse; this.t = 0; this.alle = []; }
  async laden(pfad) {
    const S = this.S, V = this.V = await vorratLaden(pfad), neu = (art, farben, o) => { const m = new Mensch(V, art, farben, { glanz: art === 'mantel' ? .34 : 0, ...o }); m.id = this.alle.length; m.haus = 0; m.kopf = m.nick = m.g = 0; this.alle.push(m); S.s.stadt.add(m.gruppe); m.schatten = new Mesh(this.sg ||= new PlaneGeometry(6.6, 3.36).rotateX(-PI / 2), new ShaderMaterial({ uniforms: { uL: m.U.uL, uOrt: m.U.uOrt, uAus: m.U.uAus }, vertexShader: VS, fragmentShader: SCHATTEN, transparent: true, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: ZeroFactor, blendDst: SrcColorFactor, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })); m.schatten.frustumCulled = false; m.schatten.renderOrder = 3; m.gruppe.add(m.schatten); m.gruppe.visible = false; return m; };
    this.geher = [...OST.map((q, i) => [q, i]), ...WEST.map((q, i) => [q, i + 20])].map(([[art, s, farben, taschen, mass], i]) => Object.assign(neu(art, farben, { mass, breite: 1 + (wurf(i, 1) - .5) * .06 }), { s0: s, v: i < 20 ? 1.20 : 1.23, taschen, u0: wurf(i, 2), i }));
    // Drei, die zu dir kommen, sobald das Licht brennt. Der erste klingelt
    const gast = (art, farben, w0, w1, ab, v, o) => { const m = neu(art, farben, o); return Object.assign(m, { w0, w1, ab, v, s: 0, vv: 0, hd: o?.handy ? 1 : 0, seit: -1, u0: 0, mitH: !!o?.handy, bremse: o?.bremse || 2.5 }); };
    this.gast = gast('mantel', { jacke: '#f5b000', hose: '#2b3a57', schuh: '#20383a', sohle: '#0f1010', haut: '#d79c76' }, -.32, PI - .20, .76, 1.56, { handy: true, mass: .985, bremse: 3.6 }).mitHandy(V);
    this.zwei = gast('wolle', { jacke: '#c7bfb0', schal: '#2f6f73', muetze: '#2f6f73', haar: '#2a1a13', haut: MITTEL, tasche: '#7a4a2a' }, PI - .15, PI - .78, 4.2, 1.28, { mass: .955 });
    this.drei = gast('jacke', { jacke: '#a33b22', muetze: '#22303f', hose: '#2f3f60', schuh: '#e6e3db', sohle: '#f2efe8', haut: DUNKEL, haar: '#120d0b', tasche: '#2a2d33' }, 2.6, PI - .55, 7.5, 1.25, { mass: 1.035 });
    // Klingelschild aus Messing am Tuerrahmen, der Knopf leuchtet
    const K = this.klingel = new Mesh(new PlaneGeometry(.10, .19), new ShaderMaterial({ uniforms: { uE: { value: 0 }, uD: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 vUv; uniform float uE, uD; void main(){ vec2 p = (vUv - vec2(.5, .36)) * vec2(1., 1.9); float r = length(p), k = 1. - smoothstep(.20, .24, r), o = (1. - smoothstep(.015, .035, abs(r - .32))); vec3 c = mix(vec3(.030, .024, .014) + vec3(.50, .33, .12) * uE * .55, vec3(.02, .025, .04) + vec3(3.4, 2.7, 1.7) * uE * (1. + uD * 2.2), k); c *= 1. - .45 * o; c *= 1. - .5 * step(.66, vUv.y) * step(vUv.y, .84) * step(.2, vUv.x) * step(vUv.x, .8); gl_FragColor = vec4(c, 1.); }' })); K.position.set(0, 1.33, .175); S.s.stadt.add(K);
    this.gaeste = [this.gast, this.zwei, this.drei]; this.wege(); this.bereit = true; return this;
  }
  /** Laternen, Schaufenster und Wege richten sich nach den Haeusern */
  wege() {
    if (!this.gaeste) return; const L = this.S.lage, P = this.S.s.plan, f = L.frei, g = L.tankardar, T = f.a + 6.45, s0 = L.logistik.a + 8.3, s1 = L.logistik.b - 2.1, a = L.flott.b - 3.4, e = P.at(-1)[2] - 5, w0 = P[0][1] + 9, w1 = g.b - 1.1;
    this.lampen = P.slice(1).map((q) => q[1] + .1); this.farben = P.map(([n, a, b]) => [a, b, FENSTER[n] || [.1, .07, .05]]);
    const ost = new Weg([[a, 2.10], [s0 - 2, 2.05], [s0, 2.74], [s1, 2.74], [s1 + 2, 2.05], [e, 2.05], [e + .55, 2.5], [e, 3.0], [s1 + 2, 2.98], [s1, 3.16], [s0, 3.16], [s0 - 2, 2.98], [a, 2.98], [a - .5, 2.5]], true);
    const west = new Weg([[w0, 2.08], [g.a + 3.2, 2.08], [g.a + 5, 2.42], [g.a + 7.8, 2.42], [w1 - .4, 2.08], [w1 + .25, 2.5], [w1 - .4, 2.98], [w0, 2.98], [w0 - .5, 2.5]], true);
    for (const m of this.geher) {
      m.weg = m.i < 20 ? ost : west; if (m.i < 20) continue; const [n, r, weiter] = START[m.i - 20], x = L[n].a + WEBSITE[n], vorn = (s) => (west.bei(s)[0] - x) * r > 0; let s = 0; while (s < west.l && (vorn(s) || !vorn(s + .2))) s += .2; m.start = s + weiter;
    }
    this.gast.weg = new Weg([[T + 1.40, 1.36], [T + .60, 1.18], [T + .10, .80]]); this.zwei.weg = new Weg([[L.salon.a + 3.4, 1.62], [L.salon.a + 5.2, 1.98], [f.a - 1.2, 2.02], [f.a + .42, 1.42]]);
    this.drei.weg = new Weg([[L['n-gruen'].a + 2.2, 1.35], [L.werkstatt.b - 1.6, 1.95], [f.b + 1.9, 1.92], [T + 1.12, 1.52]]); this.klingel.position.x = T + .74;
  }
  stufe(x) { const s = this.S.s, [x0, k] = [s.U.uPegelB.value.x, s.U.uPegelB.value.y], u = (x - x0) * k * 256; return s.pegelDaten[kl(floor(u), 0, 255)] / 255; }
  _licht(m) {
    const { x, z } = m.ort, L = this.lampen, U = m.U; let a = 0, b = 1; for (let i = 0; i < L.length; i++) if (abs(L[i] - x) < abs(L[a] - x)) { b = a; a = i; } else if (i !== a && (b === a || abs(L[i] - x) < abs(L[b] - x))) b = i;
    U.uL.value[0].set(L[a], this.stufe(L[a]) * 5.3, 0, 0); U.uL.value[1].set(L[b], this.stufe(L[b]) * 5.3, 0, 0);
    for (let i = 0; i < 7; i++) { const X = x + [-6.2, -3.6, -1.6, 0, 1.6, 3.6, 6.2][i], q = this.farben.find((f) => X >= f[0] && X < f[1]), h = this.stufe(X) * 1.35; U.uWx.value[i] = X; if (q) U.uW.value[i].set(q[2][0] * h, q[2][1] * h, q[2][2] * h); else U.uW.value[i].set(0, 0, 0); }
    U.uAus.value = this.S.s.U.uAus.value; U.uOrt.value.z = st(3.4, 3.1, z) * U.uNah.value; m.schatten.position.set(x, .012, 1.68);
  }
  /** Kommt er in den naechsten elf Sekunden an einer der beiden Websites vorbei? Solange man ihn nicht sieht, bleibt er dann weg, sonst steht er genau davor, wenn die Kamera sie zeigt */
  _quer(m, s) {
    const f = this.S.fokus; if (!WEBSITE[f]) return false;
    return Object.entries(WEBSITE).some(([n, d]) => { const x = this.S.lage[n].a + d, rechts = (k) => m.weg.bei(s + k)[0] > x, jetzt = rechts(-1.5); for (let k = 1; k < 15; k += 2.5) if (rechts(k) !== jetzt) return true; return false; });
  }
  /** Ist die Stelle im Bild, und wie nah ist sie an der Kamera? */
  _sicht(m) { const v = this.v ||= new Vector3(), k = this.S.s.kamera, { x, z } = m.ort; v.set(x, .9, z).applyMatrix4(k.matrixWorldInverse); if (v.z > -1) return 0; const w = -v.z, d = v.length(); v.applyMatrix4(k.projectionMatrix); return abs(v.x) < 1 + 2.6 * k.projectionMatrix.elements[0] / w ? st(4.6, 6.4, d) * (this.nah || 0) : 0; }
  bild(dt, sek) {
    if (!this.bereit) return; const S = this.S, ruhig = S.ruhig, still = S.still; dt = min(dt, .1); if (!still) this.t += dt; const t = this.t, an = sek >= 0; { const da = +((S.leer || 0) < .12), n = this.nah ?? da; this.nah = still ? da : n + max(-dt / .4, min(dt / .4, da - n)); }            // nach der Uhr, nie auf halbem Weg: vor der eigenen Skizze und der Preistafel geht niemand durchs Bild
    for (const m of this.geher) {
      if (ruhig) { m.gruppe.visible = false; continue; } if (m.start && (!this.nah || S.fokus === 'kopf')) m.s0 = m.start - m.v * t; const s = m.s0 + m.v * t, [x, z, w] = m.weg.bei(s); Object.assign(m.ort, { x, z, y: hoehe(z), w }); const n = this._sicht(m); if (n <= .02) m.weg_ = m.i < 20 ? an && m.i % 2 === 1 : this._quer(m, s);                      // brennt dein Licht, gehen weniger vor deinem Bildschirm vorbei
      m.gruppe.visible = n > .02 && !m.weg_; if (m.gruppe.visible) m.deckt(n); if (!m.gruppe.visible) { m.kopf = 0; continue; }
      const r = sin(w) > 0 ? 1 : -1, i = this.farben.findIndex((f) => x >= f[0] && x < f[1]), q = this.farben[i]; let blick = 0; if (q && q[2][0] > .5 && wurf(m.i, i) > .35) { const M = (q[0] + q[1]) / 2, h = (q[1] - q[0]) / 2; blick = st(h, h * .35, abs(x - M + r * .9)) * this.stufe(x); }
      m.kopf += (r * blick * 46 * G - m.kopf) * (1 - Math.exp(-dt * 5)); gehen(m.P, m.u0 + s / (S0 * m.mass), 1, m.taschen); m.P[4 + KOPF * 3] += m.kopf; m.P[4 + BRUST * 3] += m.kopf * .22; m.stellen(); this._licht(m);
    }
    if (!an) this.hat = false; else if (this.gast.seit > .27 && !this.hat) { this.hat = true; this.wenn?.(); }                              // der Finger ist auf dem Knopf
    { const u = this.klingel.material.uniforms, a = this.gast.seit; u.uE.value = this.stufe(S.lage.frei.c); u.uD.value = a > 0 ? st(.26, .34, a) * st(.54, .44, a) + st(.62, .70, a) * st(.94, .82, a) : 0; }
    for (const m of this.gaeste) {
      const L = m.weg.l; if (an && sek > 8.5 && !m.da || ruhig || still) { const z = an ? (still || ruhig ? 9 : sek) : 0; m.s = an ? kl((z - m.ab) * m.v, 0, L) : 0; if (ruhig && an) m.s = L; m.seit = m.s >= L - .01 ? 9 : -1; m.vv = m.s > 0 && m.s < L ? m.v : 0; m.g = m.vv ? 1 : 0; m.hd = m.mitH && !an ? 1 : 0; m.w = undefined; } m.da = an;
      const los = an && sek > m.ab, zu = !an && m.s > 0 && (m.warte = (m.warte ?? 1.1) - dt) < 0; if (an) m.warte = 1.1;
      const ziel = los ? (m.s < L - .005 ? min(m.v, .40 + (L - m.s) * m.bremse) : 0) : zu ? -min(1.1, .3 + m.s * 1.8) : 0; if (!still && !ruhig) { m.vv += kl(ziel - m.vv, -dt * 5, dt * 3.4); m.s = kl(m.s + m.vv * dt, 0, L); if (m.s >= L - .006 && los) { m.vv = 0; m.seit = m.seit < 0 ? 0 : m.seit + dt; } else m.seit = -1; if (m.s <= 0 && !los) m.vv = 0; }
      const [x, z, w] = m.weg.bei(m.s), geht = abs(m.vv) > .04, wZ = geht ? (m.vv < 0 ? w + PI : m.s > L - .42 ? m.w1 : w) : m.s > L * .5 ? m.w1 : m.w0; if (m.w === undefined) m.w = wZ; m.w += kl(dreh(m.w, wZ), -dt * 5, dt * 5) * (still ? 0 : 1); Object.assign(m.ort, { x, z, y: 0, w: m.w });
      m.u0 += abs(m.vv) * dt / (S0 * m.mass); m.g += kl(kl(abs(m.vv) / 1.1) - m.g, -dt * 4, dt * 4); if (m.mitH) m.hd += kl(+(!an || sek < .34) * +(m.s < .01) - m.hd, -dt * 3.2, dt * 1.6);
      const n = this._sicht(m); m.gruppe.visible = n > .02; if (!m.gruppe.visible) continue; m.deckt(n);
      const P = m.P, Q = m.Q; stehen(P, t, m.id); if (m.g > .001) mische(P, gehen(Q, m.u0 + .12, 1, m === this.drei ? 1 : 0), m.g); let gier = 0, nick = 0; if (m === this.gast) { gier = an && sek < 1.1 ? -.95 * st(.28, .55, sek) : 0; if (m.seit > 2.1) nick = -.34 * st(2.1, 2.7, m.seit) * st(5.2, 4.4, m.seit) - .06; } else if (m.s <= 0) gier = .25 * sin(t * .35 + m.id); else if (m.seit >= 0) { gier = (m === this.zwei ? .30 : .35) * sin(t * .4 + m.id * 2); nick = -.16 * st(1, 1.8, m.seit) * (.5 + .5 * sin(t * .3)); }
      if (m.hd > .001) handy(P, st(0, 1, m.hd), t); if (m === this.gast && m.seit >= 0 && m.seit < 2) klingeln(P, st(0, .30, m.seit) * st(1.75, 1.15, m.seit), st(.24, .34, m.seit) * st(.52, .42, m.seit) + st(.60, .70, m.seit) * st(.92, .80, m.seit));
      m.kopf += (gier - m.kopf) * (still ? 1 : 1 - Math.exp(-dt * 6)); m.nick += (nick - m.nick) * (still ? 1 : 1 - Math.exp(-dt * 5)); P[3 + KOPF * 3] += m.nick; P[4 + KOPF * 3] += m.kopf * .8; P[4 + BRUST * 3] += m.kopf * .25; m.stellen(); this._licht(m);
      if (m.telefon) { m.telefon.visible = m.hd > .03; const p = m.punkt(UAR, -.262, .80, .085); m.U.uTel.value.set(...p, m.hd > .03 ? st(.1, .6, m.hd) : 0); }
    }
  }
}
