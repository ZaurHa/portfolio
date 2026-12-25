// Echtzeit-Teil der Modellstrasse. Kein DOM ausser der uebergebenen Leinwand, damit das spaeter in einem Worker laufen kann.
import {
  WebGLRenderer, PerspectiveCamera, OrthographicCamera, Scene, Group, Mesh, BufferGeometry, BufferAttribute, PlaneGeometry, CylinderGeometry,
  ShaderMaterial, DataTexture, Texture, WebGLRenderTarget, Vector2, Vector3, Vector4, Color, HalfFloatType, UnsignedByteType, RedFormat,
  LinearFilter, LinearMipmapLinearFilter, NoColorSpace, RepeatWrapping, MirroredRepeatWrapping, ClampToEdgeWrapping, DoubleSide, AdditiveBlending, NoToneMapping, LinearSRGBColorSpace,
} from 'three';
import { MeshoptDecoder } from 'meshoptimizer/decoder';
import { json, blob, gepackt } from './basis.js';

const PEGEL_N = 256, pause = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(r, { timeout: 200 }) : setTimeout(r, 30)));
const DEK = /* glsl */ `
vec3 dek(vec3 c, float m){ return pow(c, vec3(2.2)) * m; }
uniform sampler2D uPegel; uniform vec2 uPegelB;
float pegel(float x){ return texture2D(uPegel, vec2((x - uPegelB.x) * uPegelB.y, .5)).r; }
`;
const VERT = /* glsl */ `
varying vec2 vUv; varying vec3 vW;
void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
`;

export class Stadt {
  constructor(leinwand, { dpr = 1, wackel = true, handy = false } = {}) {
    this.handy = handy;
    const r = this.r = new WebGLRenderer({ canvas: leinwand, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false });
    r.toneMapping = NoToneMapping; r.outputColorSpace = LinearSRGBColorSpace; r.autoClear = false;
    r.info.autoReset = false;
    this.dpr = dpr;
    this.szene = new Scene();
    this.stadt = new Group(); this.szene.add(this.stadt);
    this.kamera = new PerspectiveCamera(30, 1, .5, 420);
    this.blick = { x: 0, y: 1.75, z: 20, fov: 30, hoch: .06, seit: 0, neig: 0, dreh: 0 };
    this.zeit = 0;
    const p = this.pegelDaten = new Uint8Array(PEGEL_N);
    this.pegelTex = new DataTexture(p, PEGEL_N, 1, RedFormat, UnsignedByteType);
    this.pegelTex.minFilter = this.pegelTex.magFilter = LinearFilter; this.pegelTex.needsUpdate = true;
    this.U = {
      uPegel: { value: this.pegelTex }, uPegelB: { value: new Vector2(-34, 1 / 68) }, uAus: { value: 1 }, uZeit: { value: 0 },
    };
    this.teile = []; this.schub = {}; this.uNaht = { value: new Vector4() };
    this._himmel(); this._post();
  }

  // ---------- Laden
  /** sanft: ein Stueck nach dem anderen, damit das Bild dabei nicht ruckelt. wahl(Namen) nennt das naechste, nach(Name) meldet, dass es steht. Fehlt eines, fehlt nur dieses */
  async laden(pfad, { nur = null, sanft = false, kulisse = true, wahl = null, nach = null } = {}) {
    await MeshoptDecoder.ready; if (this.pfad !== pfad) this.daten = null; this.pfad = pfad;
    const d = this.daten ||= await json(`${pfad}/stadt.json`), hinten = kulisse ? d.kulisse : [];
    if (d.plan.length && !this.plan) { this.plan = d.plan; const a = d.plan[0][1], b = d.plan.at(-1)[2]; this.U.uPegelB.value.set(a - 4, 1 / (b - a + 8)); }
    const l = d.stuecke.filter((s) => !nur || nur(s.name));
    if (sanft) {
      const oben = new WeakSet(this.karten || []), hoch = async () => { for (const t of this.karten || []) if (!oben.has(t)) { oben.add(t); this.r.initTexture(t); await pause(); } };
      const einer = async () => { while (l.length) { const w = wahl?.(l.map((x) => x.name)), [s] = l.splice(Math.max(0, l.findIndex((x) => x.name === w)), 1); try { const g = await (s.boden ? this._boden(pfad, s) : this._stueck(pfad, s)); if (g) g.visible = false; await hoch(); if (g) g.visible = !g.fehlt; nach?.(s.name); } catch (e) { console.warn('ohne ' + s.name, e); } } };
      await Promise.all([einer(), einer()]);                                                                              // zwei zugleich: eines laedt, waehrend das andere ausgepackt wird
      for (const k of hinten) { await this._ebene(pfad, k); await pause(); } return;
    }
    await Promise.all([...l.map((s) => (s.boden ? this._boden(pfad, s) : this._stueck(pfad, s))), ...hinten.map((k) => this._ebene(pfad, k))]);
  }
  /** Bildebene der Kulisse (Alpen, Stadt, Daecher) */
  async _ebene(pfad, k) {
    const ta = k.aus && (await this._bild(`${pfad}/k-${k.name}-aus.webp`, false, 'premultiply')), tn = k.an && (await this._bild(`${pfad}/k-${k.name}-an.webp`, false, 'premultiply'));
    const m = new ShaderMaterial({
      uniforms: { ...this.U, tA: { value: ta }, tN: { value: tn || ta }, uN: { value: tn ? 1 : 0 }, uD: { value: { berge: .80, stadt: .42, daecher: .10 }[k.name] ?? 0 }, uS: { value: { berge: .30, stadt: .75, daecher: .9 }[k.name] ?? 1 }, uAb: { value: -999 } },
      vertexShader: VERT, transparent: true, depthWrite: false,
      fragmentShader: DEK + /* glsl */ `varying vec2 vUv; varying vec3 vW; uniform sampler2D tA, tN; uniform float uAus, uN, uD, uS, uAb;
        void main(){ if (vW.x < uAb) discard; vec4 a = texture2D(tA, vUv); if (a.a < .02) discard;
          vec3 c = pow(min(a.rgb / a.a, 1.), vec3(2.2)) * uS;
          vec3 luft = mix(vec3(.170,.235,.460), vec3(.085,.135,.31), clamp((vW.y - 4.) / 24., 0., 1.));       // Dunst der blauen Stunde
          c = mix(c, luft, uD * (1. - .35 * smoothstep(0., 26., vW.y))) * uAus;
          if (uN > .5) { vec4 n = texture2D(tN, vUv); c += pow(min(n.rgb / max(n.a, .02), 1.), vec3(2.2)) * (.35 + .65 * pegel(vW.x)) * (1. - uD * .55); }
          gl_FragColor = vec4(c, a.a); }`,
    });
    // Lage je Ebene: Groesse, Hoehe und wie stark sie mit der Kamera mitlaeuft (mehr Mitlauf wirkt weiter weg)
    const l = { berge: { sx: 1.0, sy: .56, f: .90, x: -30 }, stadt: { sx: .5, sy: .5, f: .72, x: -25.4 }, daecher: { sx: 1, sy: 1, f: 0, x: 0 } }[k.name];
    const g = new PlaneGeometry(k.b * l.sx * 3, k.h * l.sy); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 3 - 1);
    for (const t of [ta, tn]) if (t) { t.wrapS = MirroredRepeatWrapping; t.needsUpdate = true; }
    const e = new Mesh(g, m); e.position.set(0, (k.y - k.h / 2) * l.sy + k.h * l.sy / 2, k.z); e.renderOrder = -9 + { berge: 0, stadt: 1, daecher: 2 }[k.name]; e.name = 'k-' + k.name;
    (this.ebenen ||= {})[k.name] = { e, l, m }; this.stadt.add(e);
  }
  async _bild(url, wieder = false, deckkraft = 'none') {
    const b = await createImageBitmap(await blob(url), { imageOrientation: 'flipY', premultiplyAlpha: deckkraft, colorSpaceConversion: 'none' });
    const t = new Texture(b);
    t.flipY = false; t.colorSpace = NoColorSpace; t.generateMipmaps = true; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter;
    t.anisotropy = this.handy ? 2 : 8; t.wrapS = t.wrapT = wieder ? RepeatWrapping : ClampToEdgeWrapping; t.needsUpdate = true; (this.karten ||= new Set()).add(t);
    return t;
  }
  async _stueck(pfad, s) {
    const [bin, ta, tn] = await Promise.all([gepackt(`${pfad}/${s.name}.binz`), this._bild(`${pfad}/${s.name}-aus.webp`), this._bild(`${pfad}/${s.name}-an.webp`)]);
    const u8 = new Uint8Array(bin);
    const g0 = new Group(), E = { uE: { value: 1 }, uX: { value: 1e4 } }; (this.regler ||= {})[s.name] = E; g0.name = s.name;
    if (s.name.includes('~')) (this.bewegt ||= {})[s.name] = g0;
    for (const t of s.teile) {
      const pos = new Uint8Array(t.n * 8), uv = new Uint8Array(t.n * 4), ix = new Uint8Array(t.i * t.k);
      MeshoptDecoder.decodeVertexBuffer(pos, t.n, 8, u8.subarray(t.p[0], t.p[0] + t.p[1]));
      MeshoptDecoder.decodeVertexBuffer(uv, t.n, 4, u8.subarray(t.u[0], t.u[0] + t.u[1]));
      MeshoptDecoder.decodeIndexBuffer(ix, t.i, t.k, u8.subarray(t.d[0], t.d[0] + t.d[1]));
      const g = new BufferGeometry();
      const p4 = new Uint16Array(pos.buffer), p3 = new Uint16Array(t.n * 3);
      for (let i = 0; i < t.n; i++) { p3[i * 3] = p4[i * 4]; p3[i * 3 + 1] = p4[i * 4 + 1]; p3[i * 3 + 2] = p4[i * 4 + 2]; }
      g.setAttribute('position', new BufferAttribute(p3, 3, true));
      g.setAttribute('uv', new BufferAttribute(new Uint16Array(uv.buffer), 2, true));
      g.setIndex(new BufferAttribute(t.k === 2 ? new Uint16Array(ix.buffer) : new Uint32Array(ix.buffer), 1));
      let m;
      if (t.art === 'fest' || t.art === 'faerb') { m = new ShaderMaterial({
        uniforms: { ...this.U, ...E, tA: { value: ta }, tN: { value: tn }, uM: { value: new Vector2(s.ma, s.mn) }, uT: { value: new Vector3(1, 1, 1) } }, vertexShader: VERT, side: DoubleSide,
        fragmentShader: DEK + /* glsl */ `
          varying vec2 vUv; varying vec3 vW; uniform sampler2D tA, tN; uniform vec2 uM; uniform vec3 uT; uniform float uAus, uE, uX;
          void main(){ gl_FragColor = vec4((dek(texture2D(tA, vUv).rgb, uM.x) * uAus + dek(texture2D(tN, vUv).rgb, uM.y) * pegel(vW.x) * uE * step(vW.x, uX)) * uT, 1.); }`,
      }); if (t.art === 'faerb') (this.faerber ||= {})[s.name] = m; }
      else if (t.mat === 'L_pilot') { m = new ShaderMaterial({ uniforms: { ...this.U, uF: { value: new Vector3(...t.farbe).multiplyScalar(t.staerke) }, uP: { value: 1 } }, vertexShader: VERT, side: DoubleSide,
        fragmentShader: /* glsl */ `varying vec3 vW; uniform vec3 uF; uniform float uZeit, uP; void main(){ float k = .55 + .45 * smoothstep(-.2, .8, sin(uZeit * 3.4)); gl_FragColor = vec4(mix(vec3(.03,.10,.05) * 9., uF * k, uP), 1.); }` }); this.pilot = m; }
      else if (t.art === 'leucht') m = new ShaderMaterial({ polygonOffset: !t.staerke, polygonOffsetFactor: 2, polygonOffsetUnits: 8,   // schwarze Rueckseiten liegen immer hinter echten Flaechen
        uniforms: { ...this.U, ...E, uF: { value: new Vector3(...t.farbe).multiplyScalar(t.mat === 'L_schrift' ? 2.4 : t.staerke) }, uWa: { value: /schrift|Buchstaben|logistik name/.test(t.mat || '') ? 1 : 0 } }, vertexShader: VERT, side: DoubleSide,   // L_schrift war mit 9 gebacken, aus der Ferne ein weisser Balken
        fragmentShader: DEK + /* glsl */ `varying vec2 vUv; varying vec3 vW; uniform vec3 uF; uniform float uE, uX, uWa;
          void main(){ float w = pegel(vW.x) * uE * step(vW.x, uX); if (uWa > .5 && abs(normalize(cross(dFdx(vW), dFdy(vW))).z) < .6) w *= .1; gl_FragColor = vec4(uF * w + vec3(.012,.018,.035) * (1. - w), 1.); }`,
      });
      else if (t.art === 'schirm') {
        m = new ShaderMaterial({
          uniforms: { ...this.U, tS: { value: this._warm() }, uL: { value: new Vector2(0, 1) }, uK: { value: t.staerke }, uGl: { value: 0 }, uKlar: { value: 1 } }, vertexShader: VERT, side: DoubleSide,
          fragmentShader: DEK + /* glsl */ `varying vec2 vUv; varying vec3 vW; uniform sampler2D tS; uniform vec2 uL; uniform float uK, uAus, uGl, uKlar;
            void main(){ float w = pegel(vW.x); vec3 c = pow(texture2D(tS, vec2(vUv.x, uL.x + vUv.y * uL.y), -.7).rgb, vec3(2.2)); gl_FragColor = vec4(c * (uK * w + uGl * (1. - w)) + vec3(.010,.014,.026) * uAus * (1. - w * uKlar), 1. - w * uKlar); }`,
        });
        let a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (let i = 0; i < p3.length; i++) { const k = i % 3, v = p3[i] / 65535 * s.sp[k]; if (v < a[k]) a[k] = v; if (v > b[k]) b[k] = v; }
        m.userData.verh = (b[1] - a[1]) / Math.hypot(b[0] - a[0], b[2] - a[2]); m.userData.mitte = a.map((v, k) => (v + b[k]) / 2 + s.min[k]); m.userData.breite = Math.hypot(b[0] - a[0], b[2] - a[2]); m.userData.schraeg = Math.atan2(b[2] - a[2], b[0] - a[0]); m.userData.haus = s.name.split('~')[0]; m.userData.x = m.userData.mitte[0]; m.userData.mitte[0] += this.schub[m.userData.haus] || 0;      // Hoehe zu Breite, gemessen am Netz
        (this.schirme ||= {})[(t.mat || '').replace('L_schirm ', '')] = m;
      } else m = new ShaderMaterial({
        uniforms: { ...this.U, uAuge: { value: new Vector3() } }, vertexShader: VERT, side: DoubleSide, transparent: true, depthWrite: false,
        fragmentShader: /* glsl */ `varying vec3 vW; uniform float uAus;
          void main(){ vec3 b = normalize(vW - cameraPosition); float c = abs(b.z); float f = .035 + .965 * pow(1. - c, 5.);
            // Spiegelbild des Himmels: nach oben heller Streifen, sonst dunkel
            float h = smoothstep(-.05, .5, b.y); vec3 s = mix(vec3(.010,.016,.034), vec3(.10,.15,.30), h);
            gl_FragColor = vec4(s * uAus, f + .05); }`,
      });
      const me = new Mesh(g, m); me.position.set(...s.min); me.scale.set(...s.sp);
      if (t.art === 'glas') me.renderOrder = 5;
      g0.add(me);
    }
    this.stadt.add(g0); this.teile.push(g0); this._ruecken(g0); return g0;
  }
  /** Haeuser weglassen und alles rechts davon aufruecken lassen. plan und schub stehen danach in den neuen Massen */
  ruecken(ohne) {
    const naht = []; let d = 0; this.plan = []; this.schub = {}; for (const [n, a, b] of this.daten.plan) { if (ohne.includes(n)) { naht.push([a, b]); d += b - a; this.schub[n] = null; } else { this.schub[n] = -d; this.plan.push([n, a - d, b - d]); } }
    this.naht = naht; for (const g of this.teile) this._ruecken(g); for (const { userData: u } of Object.values(this.schirme || {})) u.mitte[0] = u.x + (this.schub[u.haus] || 0);
    const [p, q] = naht, l = this.daten.stuecke.find((s) => s.boden).boden, k = 1 / (l[1] - l[0]); if (p) this.uNaht.value.set(p[0], q[0] - p[1] + p[0], (p[1] - p[0]) * k, (q[1] - q[0]) * k); else this.uNaht.value.set(0, 0, 0, 0);
  }
  /** Ein Haus rueckt als Ganzes. Die Laternen sind ein einziges Netz: Dort rueckt jede fuer sich, und die am Ende eines fehlenden Hauses faellt weg */
  _ruecken(g) {
    const n = g.name.split('~')[0], fehlt = this.schub[n] === null; g.position.x = this.schub[n] || 0; if (fehlt || g.fehlt) g.visible = !(g.fehlt = fehlt); const w = this.waende?.[n]; if (n !== 'laternen' && !w) return;
    for (const m of g.children) {
      const p = m.geometry.attributes.position, alt = m.userData.p ||= p.array.slice(), z = p.array, sp = m.scale.x / 65535, sy = m.scale.y / 65535; z.set(alt); p.needsUpdate = true;
      for (let i = 0; i < z.length; i += 3) {
        const x = m.position.x + alt[i] * sp; if (w) { if (this.naht?.length && x > w[0] && m.position.y + alt[i + 1] * sy > w[1]) z[i + 1] -= Math.round(w[2] / sy); continue; }
        let d = 0, weg = false; for (const [a, b] of this.naht || []) { if (x > b + 1) d += b - a; else if (x > b - 1) weg = true; } if (weg) z[i] = z[i + 1] = z[i + 2] = 0; else z[i] = alt[i] - Math.round(d / sp);
      }
    }
  }
  /** Bewegliches Stueck samt Bildern wieder freigeben */
  entfernen(name) {
    const g = this.bewegt?.[name]; if (!g) return; this.stadt.remove(g); this.teile = this.teile.filter((t) => t !== g); g.traverse((e) => { if (!e.geometry) return; e.geometry.dispose(); for (const k of ['tA', 'tN']) { const t = e.material.uniforms?.[k]?.value; if (t) { t.dispose(); t.image?.close?.(); this.karten?.delete(t); } } e.material.dispose(); });
    delete this.bewegt[name]; delete this.regler[name]; if (this.faerber) delete this.faerber[name];
  }
  /** Solange die Website noch unterwegs ist, brennt im Fenster einfach Licht */
  _warm() { if (!this.warm) { this.warm = new DataTexture(new Uint8Array([205, 168, 118, 255]), 1, 1); this.warm.needsUpdate = true; } return this.warm; }
  async schirm(name, url) {
    const m = this.schirme?.[name]; if (!m) return;
    const t = await this._bild(url); await pause(); this.r.initTexture(t); const anteil = Math.min(1, m.userData.verh * t.image.width / t.image.height); m.uniforms.tS.value = t;   // sichtbarer Teil der ganzen Seite
    m.uniforms.uL.value.set(1 - anteil, anteil); m.userData.anteil = anteil;
  }
  schirmRollen(name, t) { const m = this.schirme?.[name]; if (m?.userData.anteil) m.uniforms.uL.value.x = (1 - m.userData.anteil) * (1 - t); }

  async _boden(pfad, s) {
    const [ta, tn] = await Promise.all([this._bild(`${pfad}/${s.name}-aus.webp`), this._bild(`${pfad}/${s.name}-an.webp`)]);
    const [x0, x1, y0, y1, z] = s.boden;
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array([x0 - 40, z, 90, x1 + 40, z, 90, x1 + 40, z, -y1, x0 - 40, z, -y1]), 3));
    g.setAttribute('uv', (() => { const u0 = -40 / (x1 - x0), u1 = 1 - u0, v0 = 1 - (90 + y1) / (y1 - y0); return new BufferAttribute(new Float32Array([u0, v0, u1, v0, u1, 1, u0, 1]), 2); })()); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.bodenHoehe = z;
    this.bodenM = new ShaderMaterial({
      uniforms: { ...this.U, tA: { value: ta }, tN: { value: tn }, uM: { value: new Vector2(s.ma, s.mn) }, tR: { value: null }, uGr: { value: new Vector2(1, 1) }, uNaht: this.uNaht }, vertexShader: VERT,
      fragmentShader: DEK + /* glsl */ `
        varying vec2 vUv; varying vec3 vW; uniform sampler2D tA, tN, tR; uniform vec2 uM, uGr; uniform vec4 uNaht; uniform float uAus, uZeit;
        float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<4;i++){ s += a*n(p); p = p*2.03 + 7.1; a *= .5; } return s; }
        void main(){
          vec2 p = vW.xz;
          float pf = smoothstep(.43, .60, fbm(p * vec2(.34, .55) + 3.7));               // Pfuetzen
          float korn = n(p * 95.) * .6 + n(p * 41.) * .4;
          vec3 b = normalize(vW - cameraPosition);
          float ein = clamp(-b.y, 0., 1.);
          float fr = .02 + .98 * pow(1. - ein, 5.);
          vec2 s = gl_FragCoord.xy / uGr;
          float weg = length(vW - cameraPosition);
          float rau = mix(.052, .004, pf);
          vec2 st = vec2((n(p*vec2(9.,26.)) - .5) * .010 + (korn - .5) * .006, (korn - .5) * .02) * (1. - pf * .86);
          vec3 r = vec3(0.); float g = 0.;
          float j = h(gl_FragCoord.xy) - .5;
          for(int i = 0; i < 10; i++){ float t = (float(i) + .5 + j) / 10. - .5; float w = exp(-t*t*7.); vec2 o = vec2(st.x + t * rau * .22, st.y + t * rau * 3.2); r += texture2D(tR, s + o).rgb * w; g += w; }
          r /= g;
          float w = pegel(vW.x);
          vec3 basis; if (uNaht.z > 0.) {                                                                 // fehlen Haeuser, gehen die Lichter ihrer Nachbarn auf der Strasse weich ineinander ueber
            float q = step((uNaht.x + uNaht.y) * .5, vW.x), l = q * uNaht.z, re = l + mix(uNaht.z, uNaht.w, q), k = smoothstep(-2., 2., vW.x - mix(uNaht.x, uNaht.y, q)); vec2 gx = dFdx(vUv), gy = dFdy(vUv), A = vUv + vec2(l, 0.), Z = vUv + vec2(re, 0.);
            basis = mix(dek(textureGrad(tA, A, gx, gy).rgb, uM.x), dek(textureGrad(tA, Z, gx, gy).rgb, uM.x), k) * uAus + mix(dek(textureGrad(tN, A, gx, gy).rgb, uM.y), dek(textureGrad(tN, Z, gx, gy).rgb, uM.y), k) * w;
          } else basis = dek(texture2D(tA, vUv).rgb, uM.x) * uAus + dek(texture2D(tN, vUv).rgb, uM.y) * w;
          basis *= mix(.62 + korn * .55, .28, pf);
          float st2 = mix(.42, .86, pf) * clamp(fr * 2.6 + .16, 0., 1.);
          gl_FragColor = vec4(basis + r * st2, 1.);
        }`,
    });
    this.boden = new Mesh(g, this.bodenM); this.szene.add(this.boden);
  }

  _himmel() {
    const m = new ShaderMaterial({
      uniforms: { ...this.U, uKx: this.uKx = { value: 0 } }, vertexShader: VERT, depthWrite: false, side: DoubleSide,
      fragmentShader: /* glsl */ `varying vec3 vW; uniform float uAus, uZeit, uKx;
        float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<5;i++){ s += a*n(p); p = p*2.03 + 7.1; a *= .5; } return s; }
        void main(){
          vec2 w = vec2(atan(vW.x - uKx, -vW.z) * 90. + uKx * .25, vW.y); float t = clamp((vW.y - 6.) / 46., 0., 1.);
          vec3 c = mix(vec3(.170,.235,.460), vec3(.030,.062,.190), pow(t, .62));
          c += vec3(.20,.10,.07) * exp(-max(0., vW.y - 5.) * .16) * .45;                       // letzter Rest Tageslicht
          float wo = fbm(w * vec2(.030, .085) + vec2(uZeit * .004, 0.)); c = mix(c, c * 1.55 + vec3(.010,.012,.022), smoothstep(.50, .80, wo) * .55);
          vec2 q = floor(w * 1.7); float s = h(q); vec2 f = fract(w * 1.7) - .5 - (vec2(h(q+3.), h(q+7.)) - .5) * .6;
          c += vec3(.9,.95,1.) * step(.962, s) * smoothstep(.10, .0, length(f)) * smoothstep(.10, .45, t) * (.35 + .65 * h(q + 11.)) * (.8 + .2 * sin(uZeit * 1.7 + s * 90.));
          gl_FragColor = vec4(c * uAus, 1.); }`,
    });
    const e = this.himmel = new Mesh(new CylinderGeometry(120, 120, 420, 48, 1, true), m); e.position.set(0, 175, 0); e.renderOrder = -10; e.name = 'himmel'; e.frustumCulled = false;
    this.stadt.add(e);
  }

  // ---------- Nachbearbeitung
  _post() {
    this.quad = new Mesh(new PlaneGeometry(2, 2)); this.qs = new Scene(); this.qs.add(this.quad); this.qk = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad.frustumCulled = false;
    const v = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
    this.mHell = new ShaderMaterial({ uniforms: { t: { value: null }, p: { value: new Vector2() } }, vertexShader: v, depthTest: false, depthWrite: false,
      fragmentShader: /* glsl */ `varying vec2 vUv; uniform sampler2D t; uniform vec2 p;
        vec3 s(vec2 o){ vec3 c = min(texture2D(t, vUv + o * p).rgb, vec3(14.)); float l = max(c.r, max(c.g, c.b)); return c * smoothstep(.55, 2.2, l); }
        void main(){ gl_FragColor = vec4((s(vec2(0.)) * 4. + s(vec2(1.,1.)) + s(vec2(-1.,1.)) + s(vec2(1.,-1.)) + s(vec2(-1.,-1.))) / 8., 1.); }` });
    this.mRunter = new ShaderMaterial({ uniforms: { t: { value: null }, p: { value: new Vector2() } }, vertexShader: v, depthTest: false, depthWrite: false,
      fragmentShader: /* glsl */ `varying vec2 vUv; uniform sampler2D t; uniform vec2 p;
        void main(){ vec3 c = texture2D(t, vUv).rgb * 4.; c += texture2D(t, vUv + p).rgb + texture2D(t, vUv - p).rgb + texture2D(t, vUv + vec2(p.x, -p.y)).rgb + texture2D(t, vUv - vec2(p.x, -p.y)).rgb; gl_FragColor = vec4(c / 8., 1.); }` });
    this.mHoch = new ShaderMaterial({ uniforms: { t: { value: null }, p: { value: new Vector2() } }, vertexShader: v, depthTest: false, depthWrite: false, transparent: true, blending: AdditiveBlending,
      fragmentShader: /* glsl */ `varying vec2 vUv; uniform sampler2D t; uniform vec2 p;
        void main(){ vec3 c = texture2D(t, vUv + vec2(-p.x * 2., 0.)).rgb + texture2D(t, vUv + vec2(p.x * 2., 0.)).rgb + texture2D(t, vUv + vec2(0., p.y * 2.)).rgb + texture2D(t, vUv - vec2(0., p.y * 2.)).rgb;
          c += 2. * (texture2D(t, vUv + p).rgb + texture2D(t, vUv - p).rgb + texture2D(t, vUv + vec2(p.x, -p.y)).rgb + texture2D(t, vUv - vec2(p.x, -p.y)).rgb); gl_FragColor = vec4(c / 12., 1.); }` });
    this.mEnde = new ShaderMaterial({
      uniforms: { t: { value: null }, b: { value: null }, uZeit: this.U.uZeit, uBel: { value: 1.45 }, uGlanz: { value: .085 }, uDunkel: { value: 0 }, uSeite: { value: new Vector2(0, 0) }, uRand: { value: new Vector2(.02, .60) }, uText: { value: 0 }, uFrei: { value: new Vector2(0, 0) }, uFlut: { value: 0 }, uOben: { value: 0 }, uTief: { value: 0 }, uSteil: { value: 0 }, uKlar: { value: 1 }, p: { value: new Vector2() } }, vertexShader: v, depthTest: false, depthWrite: false,
      fragmentShader: /* glsl */ `varying vec2 vUv; uniform sampler2D t, b; uniform float uZeit, uBel, uGlanz, uDunkel, uText, uFlut, uOben, uTief, uSteil, uKlar; uniform vec2 uSeite, uRand, uFrei, p;
        vec3 kurve(vec3 x){ vec3 x2 = x*x, x4 = x2*x2; return 15.5*x4*x2 - 40.14*x4*x + 31.96*x4 - 6.868*x2*x + .4298*x2 + .1191*x - .00232; }
        vec3 agx(vec3 c){
          const mat3 A = mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956), Z = mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
          const mat3 E = mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);
          const mat3 R = mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);
          c = E * (A * c); c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.500, 0., 1.); c = kurve(c);
          float l = dot(c, vec3(.2126,.7152,.0722)); c = pow(max(c, 0.), vec3(1.22)); c = mix(vec3(dot(c, vec3(.2126,.7152,.0722))), c, 1.16);   // Look: mehr Kontrast und Farbe
          c = R * c; c = pow(max(c, 0.), vec3(2.2)); return clamp(Z * c, 0., 1.); }
        float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        void main(){ vec4 T = texture2D(t, vUv); vec3 c = T.rgb + texture2D(b, vUv).rgb * uGlanz; vec2 q = vUv - .5; c *= 1. - dot(q, q) * .62; c *= uBel;
          c *= mix(1., mix(.07, 1., smoothstep(uRand.x, uRand.y, vUv.x)), uSeite.x); c *= mix(1., mix(.13, 1., smoothstep(.10 + uTief * .30, mix(.56 + uTief * .12, .24 + uTief * .30, uSteil), vUv.y)), uSeite.y); c *= 1. - uOben * smoothstep(.50, .86, vUv.y);   // Ruhe fuer den Text. uSteil: nur ein schmaler Streifen unten statt der halben Hoehe
          c = mix(c, vec3(7., 4.6, 2.3), uFlut * uFlut);
          c = agx(c); c = pow(c, vec3(1. / 2.2)); c += (h(gl_FragCoord.xy + fract(uZeit) * 61.) - .5) * .022; float sm = (1. - clamp(T.a, 0., 1.)) * uKlar * (1. - uFlut); if (sm > .004) c = mix(c, pow(clamp(T.rgb * .784, 0., 1.), vec3(1. / 2.2)) * .985, sm); c *= 1. - uDunkel;      // Bildschirme farbecht
          float ki = smoothstep(0., .16, uText * 1.16 - vUv.x); if (ki > .001) { vec3 k = vec3(.2126, .7152, .0722); float x = dot(texture2D(t, vUv + vec2(p.x, 0.)).rgb - texture2D(t, vUv - vec2(p.x, 0.)).rgb, k), y = dot(texture2D(t, vUv + vec2(0., p.y)).rgb - texture2D(t, vUv - vec2(0., p.y)).rgb, k); float l = clamp(length(vec2(x, y)) * 5., 0., 1.); c = mix(c, vec3(.030, .040, .058) + vec3(.10, .13, .17) * l * (1. + 1.5 * step(p.x, p.y) * smoothstep(.54, .78, vUv.x) + 1.9 * uFrei.x * (1. - smoothstep(uFrei.y - .02, uFrei.y + .05, vUv.y))), ki); }
          gl_FragColor = vec4(c, 1.); }` });
  }

  groesse(b, h) {
    const B = Math.round(b * this.dpr), H = Math.round(h * this.dpr);
    this.r.setPixelRatio(1); this.r.setSize(B, H, false); this.B = B; this.H = H;
    this.rt?.dispose(); this.rr?.dispose(); this.rb?.forEach((x) => x.dispose());
    const o = { type: HalfFloatType, depthBuffer: true, minFilter: LinearFilter, magFilter: LinearFilter, generateMipmaps: false };
    this.rt = new WebGLRenderTarget(B, H, { ...o, samples: this.handy ? 2 : 4 });
    const f = this.handy ? .4 : .5;
    this.rr = new WebGLRenderTarget(Math.round(B * f), Math.round(H * f), { ...o });
    this.rb = []; let x = B >> 1, y = H >> 1; for (let i = 0; i < 6 && Math.min(x, y) > 6; i++) { this.rb.push(new WebGLRenderTarget(x, y, { ...o, depthBuffer: false })); x >>= 1; y >>= 1; }
    if (this.bodenM) this.bodenM.uniforms.uGr.value.set(B, H);
    this.kamera.aspect = B / H;
  }

  licht(seite, unten, von = .02, bis = .60) { this.mEnde.uniforms.uSeite.value.set(seite, unten); this.mEnde.uniforms.uRand.value.set(von, bis); }
  /** Lichtpegel entlang der Strasse setzen: fn(x) -> 0..1 */
  pegel(fn) { const [x0, k] = [this.U.uPegelB.value.x, 1 / this.U.uPegelB.value.y]; for (let i = 0; i < PEGEL_N; i++) this.pegelDaten[i] = Math.round(255 * Math.min(1, Math.max(0, fn(x0 + ((i + .5) / PEGEL_N) * k)))); this.pegelTex.needsUpdate = true; }

  _kam() {
    const k = this.kamera, b = this.blick;
    for (const { e, l } of Object.values(this.ebenen || {})) e.position.x = (this.anfang ?? 0) + l.x + l.f * (b.x - (this.anfang ?? 0)) + (l.f ? 0 : -(this.anfang ?? 0) - l.x);
    this.himmel.position.x = this.uKx.value = b.x; k.fov = b.fov; k.position.set(b.x + b.seit, b.y, b.z); k.rotation.set(b.neig, b.dreh, 0, 'YXZ'); k.updateMatrixWorld();
    k.updateProjectionMatrix(); k.projectionMatrix.elements[9] = b.hoch * 2; k.projectionMatrix.elements[8] = -(b.rechts || 0); k.projectionMatrixInverse.copy(k.projectionMatrix).invert();
  }
  _pass(m, ziel) { this.quad.material = m; this.r.setRenderTarget(ziel); this.r.render(this.qs, this.qk); }

  zeichnen(zeit) {
    this.U.uZeit.value = zeit; this._kam(); const r = this.r; r.info.reset();
    if (this.boden) {
      // Spiegelbild: Stadt an der Fahrbahn gespiegelt, gleiche Kamera, halbe Aufloesung
      this.boden.visible = false; this.stadt.scale.y = -1; this.stadt.position.y = 2 * this.bodenHoehe; this.stadt.updateMatrixWorld(true);
      for (const g of this.teile) if (this.ohneSpiegel?.has(g.name.split('~')[0])) g.visible = false;
      r.setRenderTarget(this.rr); r.clear(); r.render(this.szene, this.kamera);
      this.stadt.scale.y = 1; this.stadt.position.y = 0; this.stadt.updateMatrixWorld(true); this.boden.visible = true; for (const g of this.teile) if (this.ohneSpiegel?.has(g.name.split('~')[0])) g.visible = true;
      this.bodenM.uniforms.tR.value = this.rr.texture; this.bodenM.uniforms.uGr.value.set(this.B, this.H);
    }
    r.setRenderTarget(this.rt); r.clear(); r.render(this.szene, this.kamera);
    const rb = this.rb; this.mHell.uniforms.t.value = this.rt.texture; this.mHell.uniforms.p.value.set(1 / this.B, 1 / this.H); this._pass(this.mHell, rb[0]);
    for (let i = 1; i < rb.length; i++) { this.mRunter.uniforms.t.value = rb[i - 1].texture; this.mRunter.uniforms.p.value.set(1 / rb[i - 1].width, 1 / rb[i - 1].height); this._pass(this.mRunter, rb[i]); }
    for (let i = rb.length - 1; i > 0; i--) { this.mHoch.uniforms.t.value = rb[i].texture; this.mHoch.uniforms.p.value.set(.5 / rb[i].width, .5 / rb[i].height); this._pass(this.mHoch, rb[i - 1]); }
    this.mEnde.uniforms.t.value = this.rt.texture; this.mEnde.uniforms.b.value = rb[0].texture; this.mEnde.uniforms.p.value.set(1.2 / this.B, 1.2 / this.H); this._pass(this.mEnde, null);
  }
}
