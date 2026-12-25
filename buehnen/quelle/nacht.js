// Nachtbild fuer „Licht an“: das echte Geretsried bei Nacht. Laternen stehen an den echten Strassen, fuenf Lichtspuren laufen zum Laden des Besuchers.
import { InstancedBufferGeometry, InstancedBufferAttribute, PlaneGeometry, Mesh, Scene, Group, OrthographicCamera, WebGLRenderTarget, HalfFloatType, AdditiveBlending, ShaderMaterial, Vector2, Vector3, DoubleSide, DynamicDrawUsage, LinearFilter, Color } from 'three';
import { Ort, Weg, band, bandGeo, haus, V_WELT } from './ort.js';
import { Hof, Teile, teilMat } from './hof.js';
import { WORT } from '#sprache';
import { json, gepackt } from './basis.js';
export const klemm = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, weich = (t) => { t = klemm(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const ruhe = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(r, { timeout: 120 }) : setTimeout(r, 16)));

/** Farben der Nacht: Mondlicht aus dem Sueden, am Horizont ein Rest Abendrot */
const N = { sf: [.11, .17, .32], ho: '#0a1738', hm: '#1d3672', hh: '#b46c60', hg: '#35488a', glut: [.30, .11, .06], bod: '#0b1322', d: [1 / 30000, 1 / 5200], um: .56, bel: 1.75 };
/** Welche Wege laufen zum Laden: in dieser Reihenfolge leuchten sie auf. ab: wo die Spur im Bild beginnt (Meter vor dem Ziel), breit und hoch */
export const SPUREN = [{ weg: 'nordost', ab: [300, 262] }, { weg: 'nordwest', ab: [345, 262] }, { weg: 'sued', ab: [430, 430] }, { weg: 'nord', ab: [330, 300] }, { weg: 'west', ab: [400, 240] }];

/** Ecken abrunden, Enden bleiben */
const rund = (P, n = 3) => { for (let k = 0; k < n; k++) { const Q = [P[0]]; for (let i = 0; i < P.length - 1; i++) { const [a, b] = [P[i], P[i + 1]]; if (i) Q.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25]); if (i < P.length - 2) Q.push([a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } Q.push(P.at(-1)); P = Q; } return P; };
const paare = (l) => { const p = []; for (let i = 0; i < l.length; i += 2) p.push([l[i], l[i + 1]]); return p; };

export class Nacht {
  constructor(leinwand, { dpr, handy, ruhig }) { Object.assign(this, { el: leinwand, handy, ruhig }); this.o = new Ort(leinwand, { dpr, handy, zeiten: [N, N, N], nurNacht: true }); this.zeit = 40; this.stand = [0, 0, 0, 0, 0]; this.an = 0; this.spurK = 1; leinwand.addEventListener('webglcontextrestored', () => { this._karte?.(); this.spDa = false; }); }      // hat das System die Grafik weggenommen und wiedergegeben, sind die einmal gerechneten Karten leer
  async laden(pfad, preise = null) {
    const o = this.o, [d, n, alp] = await Promise.all([json(`${pfad}/ort.json`), json(`${pfad}/nacht.json`), gepackt(`${pfad}/alpen.binz`)]); this.n = n; const [lx, ly] = this.platz = [-354, 1283]; o.d = d; d.hof = [lx, ly];
    for (const f of [() => o._himmel(), () => o._berge(alp), () => o._boden(d), () => o._strassen(d), () => o._haeuser(d), () => o._baeume({ hof: d.hof, b: d.b }), () => this._laternen(n.lampen), () => this._spuren(n.wege), () => this._verkehr(n.verkehr), () => this._laden(), () => preise && this._mast(preise)]) { f(); await ruhe(); }
    o.tageszeit(1); o.U.uSonne.value.set(.42, .52, .74).normalize(); o.U.uNacht.value = .86; const m = o.mEnde.uniforms; m.uKuehl.value = .62; m.uGlanz.value = .12; this.groesse(); this.bereit = true; return this;
  }
  groesse() { const r = this.el.getBoundingClientRect(); this.B = r.width; this.H = r.height; this.o.groesse(r.width, r.height); }
  get hk() { return this.B / this.H < .95; }

  // ---------- Laternen: Lichtkarte (einmal gerechnet) und Lichtpunkte
  _laternen(l) {
    const o = this.o, S = 2100, M = [-330, 1330], g = this.handy ? 1024 : 2048, z = new WebGLRenderTarget(g, g, { type: HalfFloatType, depthBuffer: false, generateMipmaps: false, minFilter: LinearFilter, magFilter: LinearFilter }), k = new OrthographicCamera(-S / 2, S / 2, S / 2, -S / 2, 1, 100); k.position.set(M[0], 50, -M[1]); k.rotation.x = -Math.PI / 2; k.updateMatrixWorld();
    const q = new PlaneGeometry(1, 1); q.rotateX(-Math.PI / 2); const G = new InstancedBufferGeometry(); G.index = q.index; G.setAttribute('position', q.attributes.position); G.setAttribute('uv', q.attributes.uv); const L = new Float32Array(l.length); for (let i = 0; i < l.length; i += 3) { L[i] = l[i]; L[i + 1] = -l[i + 1]; L[i + 2] = l[i + 2]; } G.setAttribute('i', new InstancedBufferAttribute(L, 3)); G.instanceCount = l.length / 3;
    const m = new ShaderMaterial({ transparent: true, blending: AdditiveBlending, depthTest: false, depthWrite: false, side: DoubleSide, vertexShader: 'attribute vec3 i; varying vec2 vP; varying float vA; void main(){ vP = position.xz * 64.; vA = i.z; gl_Position = projectionMatrix * viewMatrix * vec4(vP.x + i.x, 0., vP.y + i.y, 1.); }',
      fragmentShader: 'varying vec2 vP; varying float vA; void main(){ float d = length(vP) / 7.5, e = pow(1. + d * d, -1.5) * smoothstep(32., 16., length(vP)); gl_FragColor = vec4(e * (1. - vA), e * vA, 0., 1.); }' });
    const s = new Scene(), e = new Mesh(G, m); e.frustumCulled = false; s.add(e); this._karte = () => { o.r.setRenderTarget(z); o.r.setClearColor(0, 0); o.r.clear(); o.r.render(s, k); o.r.setRenderTarget(null); }; this._karte(); o.U.tLam.value = z.texture; o.U.uLam.value.set(M[0], -M[1], 1 / S, 1.15);
    this._punkte(G);
  }
  _punkte(G) {
    const m = this.o.mat({ transparent: true, blending: AdditiveBlending, depthWrite: false, side: DoubleSide, uniforms: { uPx: this.uPx = { value: 1 } }, vertexShader: /* glsl */ `attribute vec3 i; uniform float uPx; varying vec2 vP; varying vec3 vF; varying float vW; void main(){ vec4 p = viewMatrix * vec4(i.x, 6.2, i.y, 1.); float d = -p.z, r = max(.42, d * uPx * 1.7); vW = min(1., .42 * .42 * 9. / (r * r)); vP = position.xz * 2.; p.xy += vP * r; gl_Position = projectionMatrix * p; vF = mix(vec3(1., .60, .25), vec3(.96, .92, .86), i.z); }`,
      fragmentShader: `varying vec2 vP; varying vec3 vF; varying float vW; void main(){ float r = dot(vP, vP); if (r > 1.) discard; gl_FragColor = vec4(vF * 9. * exp(-r * 2.6) * (.25 + .75 * vW), 1.); }` });
    const e = new Mesh(G, m); e.frustumCulled = false; e.renderOrder = 6; this.o.welt.add(e);
  }

  // ---------- Fuenf Lichtspuren
  _spuren(wege) {
    const o = this.o, S = 1150, M = this.spM = [-330, 1360], g = this.handy ? 512 : 1024; this.spZ = new WebGLRenderTarget(g, g, { type: HalfFloatType, depthBuffer: false, generateMipmaps: false, minFilter: LinearFilter, magFilter: LinearFilter }); const k = this.spK = new OrthographicCamera(-S / 2, S / 2, S / 2, -S / 2, 1, 100); k.position.set(M[0], 50, -M[1]); k.rotation.x = -Math.PI / 2; k.updateMatrixWorld(); this.spS = new Scene(); o.U.tSpur.value = this.spZ.texture; o.U.uSpur.value.set(M[0], -M[1], 1 / S, 1);
    const v = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }', ziel = [this.platz[0] - 6, this.platz[1] + 9];
    this.spuren = SPUREN.map(({ weg, ab }) => { const P = rund([...paare(wege[weg]), ziel]), w = new Weg(P), u = { uK: { value: 0 }, uL: { value: w.lang }, uAb: { value: 0 }, uH: { value: 0 }, uZeit: o.U.uZeit };
      const hof = new Mesh(bandGeo(band(P, 76, 0)), new ShaderMaterial({ uniforms: u, transparent: true, blending: AdditiveBlending, depthTest: false, depthWrite: false, side: DoubleSide, vertexShader: v, fragmentShader: 'varying vec2 vUv; uniform float uK, uL, uAb, uH; void main(){ float d = vUv.x / 9.; float a = smoothstep(uK + 8., uK - 10., vUv.y) * smoothstep(uAb - 14., uAb + 14., vUv.y); gl_FragColor = vec4(vec3(pow(1. + d * d, -1.4) * smoothstep(38., 22., abs(vUv.x)) * a * uH * (1. - .72 * smoothstep(uL - 70., uL - 8., vUv.y)) * (.75 + 1.6 * exp(-max(uK - vUv.y, 0.) / 26.))), 1.); }' })); hof.frustumCulled = false; this.spS.add(hof);
      const kern = (y, alpha, tief) => new ShaderMaterial({ uniforms: { ...u, uA: { value: alpha } }, transparent: true, blending: AdditiveBlending, depthTest: false, depthWrite: false, side: DoubleSide, vertexShader: v, fragmentShader: /* glsl */ `varying vec2 vUv; uniform float uK, uL, uAb, uH, uZeit, uA; void main(){ float q = abs(vUv.x), a = smoothstep(uK, uK - 5., vUv.y) * smoothstep(uAb - 10., uAb + 10., vUv.y), kopf = exp(-max(uK - vUv.y, 0.) / 20.), puls = pow(.5 + .5 * sin(vUv.y * .105 - uZeit * 3.4), 7.);
        float nahL = smoothstep(uL + 4., uL - 60., vUv.y) * .84 + .16; float l = nahL * exp(-q * q * .55) * (1.5 + puls * 3.4 + kopf * 7.) + nahL * exp(-q * q * .07) * (.42 + kopf * 1.2); gl_FragColor = vec4(mix(vec3(1., .55, .13), vec3(1., .82, .48), clamp(kopf + puls * .5, 0., 1.)) * l * a * uH * uA, 1.); }` });
      const B = bandGeo(band(P, 13, .05)), e = new Mesh(B, kern(.05, 1)), x = new Mesh(B, kern(.05, .20)); e.frustumCulled = x.frustumCulled = false; e.renderOrder = -6; x.renderOrder = 8; o.flach.add(e); o.welt.add(x); return { w, u, ab }; });
  }
  /** stand[i] 0..1: wie weit die Spur ist */
  _spurStand() {
    const o = this.o; let neu = false; this.spuren.forEach((s, i) => { const L = s.w.lang, ab = Math.max(0, L - s.ab[this.hk ? 1 : 0]), t = this.stand[i]; s.u.uAb.value = ab; const k = mix(ab - 12, L + 6, t); if (k !== s.u.uK.value || this.spurAlt !== this.spurK) neu = true; s.u.uK.value = k; s.u.uH.value = klemm(t * 12) * this.spurK; });
    this.spurAlt = this.spurK; if (neu || !this.spDa) { this.spDa = true; o.r.setRenderTarget(this.spZ); o.r.setClearColor(0, 0); o.r.clear(); o.r.render(this.spS, this.spK); o.r.setRenderTarget(null); }
  }
  /** Bildschirmpunkt, an dem die Suchleiste i haengt */
  anker(i) { const s = this.spuren[i], L = s.w.lang, [x, y] = s.w.bei(L - s.ab[this.hk ? 1 : 0]); return this.o.zeigen(x, y, 4); }

  // ---------- Verkehr: Scheinwerfer und Ruecklichter auf den echten Strassen
  _verkehr(l) {
    let z = 5; const zu = () => (z = (z * 16807) % 2147483647) / 2147483647, W = l.map(([a, ...p]) => ({ a, w: new Weg(paare(p)) })).filter((x) => x.w.lang > 90), wahl = []; for (const x of W) { const [mx, my] = x.w.bei(x.w.lang / 2); if (Math.hypot(mx + 330, my - 1330) > 1500) continue; const n = Math.max(0, Math.round(x.w.lang / [70, 90, 120, 330][x.a] * (this.handy ? .7 : 1) + (zu() - .5))); for (let i = 0; i < n; i++) wahl.push({ w: x.w, r: zu() < .5 ? 1 : -1, s: zu() * x.w.lang, v: [21, 12, 11, 8][x.a] * (.85 + zu() * .3), q: x.a === 0 ? 2.2 : 1.6 }); }
    this.autos = wahl; const n = wahl.length, q = new PlaneGeometry(1, 1), G = new InstancedBufferGeometry(); q.rotateX(-Math.PI / 2); G.index = q.index; G.setAttribute('position', q.attributes.position); this.autoI = new InstancedBufferAttribute(new Float32Array(n * 3), 3).setUsage(DynamicDrawUsage); G.setAttribute('i', this.autoI); G.instanceCount = n;
    const kegel = this.o.mat({ transparent: true, depthTest: false, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, vertexShader: 'attribute vec3 i; varying vec2 vP; void main(){ float c = cos(i.z), s = sin(i.z); vec3 p = position * vec3(34., 0., 12.) + vec3(17., 0., 0.); vP = p.xz; gl_Position = projectionMatrix * viewMatrix * vec4(i.x + p.x * c + p.z * s, .06, -i.y - p.x * s + p.z * c, 1.); }', fragmentShader: 'varying vec2 vP; void main(){ float x = vP.x; float f = smoothstep(0., 3., x) * exp(-x / 10.) * exp(-pow(vP.y / (1.4 + x * .17), 2.)); gl_FragColor = vec4(vec3(1., .88, .66) * f * .22, 1.); }' });
    const e = new Mesh(G, kegel); e.frustumCulled = false; e.renderOrder = -7; this.o.flach.add(e);
    const licht = this.o.mat({ transparent: true, blending: AdditiveBlending, depthWrite: false, side: DoubleSide, uniforms: { uPx: this.uPx }, vertexShader: /* glsl */ `attribute vec3 i; uniform float uPx; varying vec2 vP; varying vec3 vF; void main(){ vec2 r = vec2(cos(i.z), -sin(i.z)), zu = normalize(cameraPosition.xz - vec2(i.x, -i.y)); float v = dot(r, zu); vec3 o = vec3(i.x, .75, -i.y) + vec3(r.x, 0., r.y) * 2.1 * sign(v); vec4 p = viewMatrix * vec4(o, 1.); float d = -p.z, g = max(.5, d * uPx * 1.35); vP = position.xz * 2.; p.x += vP.x * max(g, .95); p.y += vP.y * g; gl_Position = projectionMatrix * p; vF = v > 0. ? vec3(1., .90, .72) * mix(2., 8., smoothstep(.2, 1., v)) : vec3(1., .045, .02) * mix(1., 3., smoothstep(.1, 1., -v)); }`,
      fragmentShader: 'varying vec2 vP; varying vec3 vF; void main(){ float r = dot(vP, vP); if (r > 1.) discard; gl_FragColor = vec4(vF * exp(-r * 2.4), 1.); }' });
    const p = new Mesh(G, licht); p.frustumCulled = false; p.renderOrder = 6; this.o.welt.add(p);
  }
  _fahren(dt) { const A = this.autoI.array; this.autos.forEach((a, k) => { a.s += a.v * dt * a.r; const L = a.w.lang; if (a.s > L) a.s -= L; if (a.s < 0) a.s += L; let [x, y, r] = a.w.bei(a.s); if (a.r < 0) r += Math.PI; A[k * 3] = x + Math.sin(r) * a.q; A[k * 3 + 1] = y - Math.cos(r) * a.q; A[k * 3 + 2] = r; }); this.autoI.needsUpdate = true; }

  // ---------- Der Laden des Besuchers an der Kreuzung, mit Leuchtschrift auf dem Dach
  _laden() {
    const o = this.o, h = this.h = new Hof(o), [x, y] = this.platz, w = this.dreh = .16; o.uAn.value = 1; const n = new o.Netz(1200); haus(n, x, y, 17, 12, w, 6.4, 0, 41, true); const e = new Mesh(n.geo(), o.hausM); e.frustumCulled = false; o.welt.add(e);
    const T = new Teile(), c = Math.cos(w), s = Math.sin(w), Q = (u, v, y0, b, hh, t, f, code = 0) => T.quader(x + u * c - v * s, y0, -(y + u * s + v * c), b, hh, t, f, code, w); Q(0, 6.12, .35, 11.2, 2.3, .16, '#ffd9a0', 1); for (const u of [-5.6, -1.9, 1.9, 5.6]) Q(u, 6.2, .3, .22, 2.4, .2, '#22262b'); Q(0, 6.35, 2.75, 12.6, .22, .9, '#2a2e33'); Q(0, 6.3, 3.0, 12.4, 2.1, .18, '#14181f');
    const m = teilMat(o, false); m.uniforms.uKraft = this.uLaden = { value: 1 }; const k = new Mesh(T.geo(), m); k.frustumCulled = false; o.welt.add(k);
    this.nameC = Object.assign(document.createElement('canvas'), { width: 1536, height: 300, lang: 'ru' }); this.nameT = h.textur(this.nameC); this.nameG = new Group(); this.nameG.position.set(x, 9.6, -y); const f = new Mesh(new PlaneGeometry(1, 1), o.mat({ side: DoubleSide, transparent: true, depthWrite: false, uniforms: { t: { value: this.nameT }, uK: this.uName = { value: 1 }, uF: this.uFarbe = { value: new Vector3(1, .5, .2) } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 vUv; uniform sampler2D t; uniform float uK; uniform vec3 uF; void main(){ vec4 a = texture2D(t, vUv); if (a.a < .02) discard; float l = pow(a.r / max(a.a, .01), 2.6); gl_FragColor = vec4(mix(vec3(.006, .009, .018), vec3(1., .84, .58) * 5. * uK + vec3(.05, .07, .12) * (1. - uK), l), a.a); }' })); f.scale.set(30, 30 * 300 / 1536, 1);  this.nameF = f; f.renderOrder = 7; f.frustumCulled = false; this.nameG.add(f); o.welt.add(this.nameG); const fu = f.material.uniforms; f.material.uniforms = {}; const v = new Mesh(new PlaneGeometry(9.2, 9.2 * 300 / 1536), f.material.clone()); v.material.uniforms = f.material.uniforms = fu; v.position.set(x - 6.52 * s, 4.15, -(y + 6.52 * c)); v.rotation.y = Math.PI + w; v.frustumCulled = false; v.renderOrder = 7; o.welt.add(v); this.name({});
  }
  name({ name = '', farbe = '#c8452c' }) { const c = this.nameC, x = c.getContext('2d'), t = name || WORT.betrieb; x.clearRect(0, 0, 1536, 300); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#f00'; let g = 270; do { x.font = `800 ${g}px Schild`; g -= 4; } while (x.measureText(t).width > 1440 && g > 40); x.save(); x.shadowColor = 'rgba(0,0,0,1)'; x.shadowBlur = 34; x.fillStyle = '#000'; for (let i = 0; i < 2; i++) x.fillText(t, 768, 150 + g * .35); x.restore(); x.fillText(t, 768, 150 + g * .35); this.nameT.needsUpdate = true; const f = new Color(farbe).convertSRGBToLinear(); this.uFarbe.value.set(f.r, f.g, f.b); }

  // ---------- Preismast an der Kreuzung
  _mast(preise) { const h = this.h; h._mastStellen = () => { h.mastG.position.set(-376.5, 0, -1289); h.mastG.rotation.y = Math.PI - .10; }; h.uTa = { value: .62 }; h.preismast(preise, 'BrandWerkX', '#123f86'); }

  // ---------- Kamera
  _blick(p, z, w = {}) { return { x: p[0], y: p[2], z: -p[1], zx: z[0], zy: z[2], zz: -z[1], fov: 36, hoch: 0, rechts: 0, fuss: 0, seite: 0, oben: 0, flut: 0, spur: 1, ...w }; }
  /** Fahrt aus Stuetzpunkten [anteil, blick] mit weichen Uebergaengen */
  _fahrt(K, p) { let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++; const [a, A] = K[i], [b, Z] = K[i + 1], t = weich((p - a) / (b - a)), r = {}; for (const k in A) r[k] = mix(A[k], Z[k], t); return r; }
  /** Groesse des Namensschilds aus dieser Sicht */
  _schildGroesse(k) { return klemm(Math.hypot(k.x - this.platz[0], k.z + this.platz[1]) * Math.tan(k.fov * Math.PI / 360) / (this.hk ? 50 : 46), .8, 6.4); }
  /** Auf welcher Bildhoehe (Pixel) steht das Namensschild, solange das Bild nicht verschoben ist? */
  _namensHoehe(k) { const f = new Vector3(k.zx - k.x, k.zy - k.y, k.zz - k.z).normalize(), u = new Vector3(0, 1, 0).addScaledVector(f, -f.y).normalize(), d = new Vector3(this.platz[0] - k.x, 9.6 + this._schildGroesse(k) * (this.hk ? 5.2 : 9) - k.y, -this.platz[1] - k.z); return this.H / 2 * (1 - d.dot(u) / d.dot(f) / Math.tan(k.fov * Math.PI / 360)); }
  /** frei: [oben, unten] in Pixeln, dort steht am Handy der Preismast oder das Namensschild */
  blick(id, p = 0, frei = null) {
    const b = this._blick, hk = this.hk, quer = { hoch: .15, oben: .55, rechts: this.H < 520 ? .2 : 0 };
    if (id === 'himmel') return hk ? b([-348, 1480, 42], [-366, 1200, 62], { fov: 52, oben: .5 }) : b([-338, 1480, 38], [-372, 1205, 84], { fov: 38, oben: .2 });                         // knapp ueber den Daechern: von hier steigt der Blick auf
    if (id === 'lesen' && hk) { const k = b([-330, 1690 + 12 * p, 72 + 4 * p], [-366, 1200, 34], { fov: 52, oben: .5 }); if (frei) k.hoch = klemm(((frei[0] + frei[1]) / 2 - this._namensHoehe(k)) / this.H, -.2, .2); return k; }
    if (id === 'lesen') return b([-318, 1700 + 16 * p, 64 + 4 * p], [-372, 1205, 119], { fov: 38, oben: .2, ...(this.H < 520 ? { rechts: -.03, hoch: .06 } : {}) });      // Text im Abendhimmel, darunter die Stadt mit dem eigenen Namen
    if (id === 'netz') return hk ? this._fahrt([[0, b([-330, 1700, 185], [-366, 1212, 0], { fov: 52, hoch: .10, oben: .62 })], [1, b([-336, 1660, 170], [-366, 1212, 0], { fov: 52, hoch: .10, oben: .62 })]], p) : this._fahrt([[0, b([-318, 1690, 136], [-372, 1205, 0], quer)], [1, b([-326, 1650, 124], [-372, 1205, 0], quer)]], p);      // ueber der Stadt schwebt die Kamera nur noch langsam naeher, waehrend die Suchen auftauchen
    if (id === 'preis') { if (hk) { const [o, u] = frei || [66, this.H * .62], px = Math.min(this.B * .60 * 15.4 / 8, (u - o) * .97), d = klemm(15.4 * this.H / (px * .932), 30, 40), t = 15.4 * this.H / (2 * d * px); return b([-375.6 + d * .165 - p, 1289 + d - 3 * p, 3.1], [-375.4, 1289, 8.4], { fov: Math.atan(t) * 360 / Math.PI, hoch: ((o + u) / 2 - this.H / 2 + 7) / this.H, fuss: 1, spur: .22 }); } return b([mix(-367, -368.5, p), mix(1326, 1322, p), 3.0], [-372.5, 1289, 7.4], { fov: 44, rechts: .20, hoch: .085, seite: .85, spur: .22 }); }
    return b([-376, 1296, 8.6], [-376.5, 1289, 8.8], { fov: 40, flut: 1, spur: .22 });
  }
  /** Ein Bild. spuren: Stand der fuenf Spuren, licht: Helligkeit des Ladens */
  bild(k, { spuren = null, licht = 1 }, dt) {
    const o = this.o, m = o.mEnde.uniforms; this.zeit += dt; if (spuren) this.stand = spuren; this.spurK = k.spur; this._spurStand(); if (!this.ruhig || !this.stehen) { this._fahren(this.ruhig ? 0 : dt); this.stehen = true; } Object.assign(o.blick, k); m.uSeite.value = k.seite; m.uFuss.value = k.fuss; m.uOben.value = k.oben; m.uFlut.value = k.flut; this.uPx.value = Math.tan(k.fov * Math.PI / 360) / o.H; this.uLaden.value = mix(.25, k.spur < .99 ? .62 : 1.5, licht); this.uName.value = licht;
    const gr = this._schildGroesse(k); this.nameG.scale.setScalar(gr); this.nameG.rotation.y = Math.atan2(k.x - this.platz[0], k.z + this.platz[1]); this.nameG.visible = Math.hypot(k.x - this.platz[0], k.z + this.platz[1]) > 60; this.nameF.position.y = this.hk ? 5.2 : 9;
    o.zeichnen(this.zeit);
  }
}
