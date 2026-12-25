// Die Wechselwand neben dem Hof: ein Plakat aus drehenden Lamellen, wie man es von grossen Strassen kennt. Links (am Handy darunter) steht der Text, daneben die Startseite des Kunden.
// Die Wand steht immer genau vor der Kamera, also ganz, frontal und ohne Verzerrung. Beim Weiterrollen klappen die Lamellen des Bildes um, das Textfeld steht still. In der Mitte der Drehung wechselt der Text.
import { Mesh, InstancedBufferGeometry, InstancedBufferAttribute, BufferAttribute, DoubleSide } from 'three';
import { Teile, teilMat } from './hof.js';
import { klemm } from './weg-plan.js';
import { blob } from './basis.js';

/** Aufbau in Metern, Mitte unten = 0. bild und text: [links, unten, breit, hoch] */
export const AUFBAU = {
  breit: { bild: [-4.1, 3.4, 19.2, 12], text: [-15.1, 3.4, 10.5, 12], posten: [-12.6, -1.8, 5.5, 12.8] },
  hoch: { bild: [-9.6, 16.6, 19.2, 12], text: [-9.6, 2.6, 19.2, 13.5], posten: [-7.4, 7.4] },
};
const LAMELLE = .8, DREHZEIT = .28;                                                     // Sekunden: schnell genug, dass jede Website auch beim zuegigen Rollen laenger steht, als sie dreht

export class Wand {
  constructor(o, h, anzahl) { Object.assign(this, { o, h, anzahl, tex: [], ist: 0, soll: 0, t: 1, dreh: { value: 0 } }); const leer = Object.assign(document.createElement('canvas'), { width: 4, height: 4 }), g = leer.getContext('2d'); g.fillStyle = '#e9eef3'; g.fillRect(0, 0, 4, 4); this.leer = h.textur(leer); this.uA = { value: this.leer }; this.uB = { value: this.leer }; this.teile = {}; for (const k of ['breit', 'hoch']) this.teile[k] = this._bauen(AUFBAU[k]); }
  _stelle(e) { e.frustumCulled = false; e.visible = false; this.o.welt.add(e); return e; }
  /** ort: { x, y, w }. hub 0..1: So weit ist die Wand schon aufgestellt */
  stellen(ort) { this.ort = ort; for (const k of ['breit', 'hoch']) for (const e of this.teile[k]) { e.position.set(ort.x, 0, -ort.y); e.rotation.y = ort.w; } }
  hub(v) { for (const k of ['breit', 'hoch']) for (const e of this.teile[k]) e.scale.y = Math.max(.001, v); }
  _bauen(A) {
    const o = this.o, T = new Teile(), DU = '#1d2228', SCHNEE = '#f1f5fa'; for (const [x, y, b, ho] of [A.bild, A.text]) { T.quader(x + b / 2, y - .34, -.42, b + .68, ho + .68, .36, DU); for (const [cx, cb, cy, ch] of [[x - .17, .34, y - .34, ho + .68], [x + b + .17, .34, y - .34, ho + .68]]) T.quader(cx, cy, 0, cb, ch, .74, DU); for (const cy of [y - .34, y + ho]) T.quader(x + b / 2, cy, 0, b + .68, .34, .74, DU); }
    const oben = Math.max(A.bild[1] + A.bild[3], A.text[1] + A.text[3]) + .34, links = Math.min(A.bild[0], A.text[0]), rechts = Math.max(A.bild[0] + A.bild[2], A.text[0] + A.text[2]), M = (links + rechts) / 2, B = rechts - links; T.stumpf(M, oben, -.05, B + .7, .95, B + .2, .45, .34, SCHNEE); for (const x of A.posten) { T.quader(x, 0, -1.0, .55, oben - .4, .62, '#59616a', 7); T.stumpf(x, 0, -1.0, 2.6, 2.4, .9, 1.0, .55, SCHNEE); }
    const g = new InstancedBufferGeometry(), p = [], k = [], x = []; for (let f = 0; f < 3; f++) { const n = p.length / 3; for (const [u, v] of [[-.5, 0], [.5, 0], [.5, 1], [-.5, 1]]) { p.push(u, v, 0); k.push(f); } x.push(n, n + 1, n + 2, n, n + 2, n + 3); } g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('k', new BufferAttribute(new Float32Array(k), 1)); g.setIndex(x);
    const i = [], j = []; for (const [art, [l, u, b, ho]] of [[0, A.bild], [1, A.text]]) { const n = Math.round(b / LAMELLE), w = b / n; for (let q = 0; q < n; q++) { i.push(l + (q + .5) * w, u, w, ho); j.push(q / n, (q + 1) / n, art, (l + (q + .5) * w - links) / B); } } g.setAttribute('i', new InstancedBufferAttribute(new Float32Array(i), 4)); g.setAttribute('j', new InstancedBufferAttribute(new Float32Array(j), 4)); g.instanceCount = i.length / 4;
    const m = o.mat({ side: DoubleSide, uniforms: { tA: this.uA, tB: this.uB, uDreh: this.dreh }, vertexShader: /* glsl */ `attribute vec4 i, j; attribute float k; uniform float uDreh; varying vec2 vUv; varying vec3 vN, vW; varying float vK, vArt, vX;
      void main(){ float t = j.z > .5 ? 0. : clamp(uDreh * 1.6 - j.x * .6, 0., 1.); t = t * t * (3. - 2. * t); float a = (t - k) * 2.0943951, c = cos(a), s = sin(a), r = i.z * .288675; vec2 q = vec2(position.x * i.z * (uDreh > 0. && j.z < .5 ? .992 : k < .5 ? 1.004 : .9), r); vec3 p = vec3(i.x + q.x * c + q.y * s, i.y + position.y * i.w, -q.x * s + q.y * c - r); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = mat3(modelMatrix) * vec3(s, 0., c); vUv = vec2(mix(j.x, j.y, position.x + .5), position.y); vX = position.x; vK = k; vArt = j.z; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `varying vec2 vUv; varying vec3 vN, vW; varying float vK, vArt, vX; uniform sampler2D tA, tB; uniform float uDreh;
      void main(){ vec3 v = normalize(cameraPosition - vW), n = normalize(vN); float vorn = max(dot(n, v), 0.), w = max(fwidth(vX), .002); vec3 c = vec3(.012, .016, .022); if (vArt > .5) c = vec3(.925, .945, .965); else if (vK < .5) c = pow(texture2D(tA, vUv).rgb, vec3(2.2)); else if (vK < 1.5) c = pow(texture2D(tB, vUv).rgb, vec3(2.2)); if (vK > 1.5) c *= .5;
        c *= mix(.22, 1., smoothstep(.55, .985, vorn)); c *= 1. - (vArt > .5 ? .03 : .12) * (uDreh > 0. ? 1. : .4) * smoothstep(.5 - w * 1.2, .5, abs(vX)); gl_FragColor = vec4(c, 0.); }` });
    return [this._stelle(new Mesh(T.geo(), teilMat(o, false))), this._stelle(new Mesh(g, m))];
  }
  /** Startseite des Kunden i laden */
  async bild(i, url) { const b = await createImageBitmap(await blob(url), { imageOrientation: 'flipY', colorSpaceConversion: 'none' }), t = this.h.textur(b); t.flipY = false; t.anisotropy = 12; this.o.r.initTexture(t); this.tex[i] = t; if (i === this.ist) this.uA.value = t; if (i === this.soll) this.uB.value = t; }
  zeigen(hoch, an) { for (const k of ['breit', 'hoch']) for (const e of this.teile[k]) e.visible = an && k === (hoch ? 'hoch' : 'breit'); }
  /** Zu Kunde i drehen. Laeuft gerade eine Drehung, folgt die naechste direkt danach */
  auf(i, sofort) { if (sofort) { this.t = 1; this.naechst = undefined; this.ist = this.soll = i; this.uA.value = this.uB.value = this.tex[i] || this.leer; this.dreh.value = 0; return; } if (this.t < 1 || i === this.ist) { this.naechst = i === this.soll ? undefined : i; return; } this.soll = i; this.uB.value = this.tex[i] || this.leer; this.t = 0; this.naechst = undefined; }
  schritt(dt) { if (this.t >= 1) return; this.t = klemm(this.t + dt / DREHZEIT); this.dreh.value = this.t; if (this.t >= 1) { this.ist = this.soll; this.uA.value = this.uB.value; this.dreh.value = 0; if (this.naechst !== undefined && this.naechst !== this.ist) this.auf(this.naechst); } }
  /** halb umgeklappt: ab hier zeigt die Wand das neue Bild */
  get zeigt() { return this.t < .5 ? this.ist : this.soll; }
  mass(hoch) { return AUFBAU[hoch ? 'hoch' : 'breit']; }
}
