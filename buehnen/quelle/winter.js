// Winterteile fuer Richtung A: Raeumfahrzeug, Schneestaub, Schneewaelle, Rauch aus den Kaminen, Name im Schnee
import { Mesh, BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute, PlaneGeometry, CanvasTexture, DoubleSide, NoColorSpace, LinearFilter, LinearMipmapLinearFilter } from 'three';
import { blob } from './basis.js';
const zufall = (z) => () => (z = (z * 16807) % 2147483647) / 2147483647;

/** Orangefarbener Raeumer mit schraegem Schild, Streuer und Rundumlicht. Vorn ist +x */
export function pflug(b) {
  const O = '#f0560f', S = '#1b1e22';
  for (const x of [1.75, -1.75]) for (const z of [1.05, -1.05]) { b.walze(x, .72, z, .72, .52, '#131517', 0, 16); b.walze(x, .72, z * 1.01, .36, .54, '#d9dcdf', 7, 10); }
  b.quader(0, .78, 0, 5.4, .42, 1.5, S); b.stumpf(1.95, 1.18, 0, 1.9, 2.3, 1.75, 2.2, .95, O); b.stumpf(1.62, 2.12, 0, 1.75, 2.22, 1.35, 1.95, 1.05, S, 5, -.1); b.quader(1.50, 3.16, 0, 1.45, .14, 2.0, O);
  for (const z of [1.04, -1.04]) { b.quader(1.0, 2.12, z * .98, .16, 1.06, .12, O); b.quader(2.45, 2.45, z * 1.32, .12, .55, .28, S); }
  for (const z of [.78, -.78]) { b.quader(2.90, 1.35, z, .08, .30, .42, '#ffffff', 2); b.quader(2.15, 3.30, z * .9, .10, .20, .34, '#ffffff', 2); b.quader(-2.92, 1.25, z, .06, .26, .34, '#aa1111', 3); }
  b.quader(1.35, 3.30, 0, .40, .34, 1.1, '#ff8800', 6);
  b.stumpf(-1.25, 1.22, 0, 1.9, 1.5, 3.0, 2.25, 1.35, O); b.quader(-1.25, 2.57, 0, 3.05, .16, 2.3, '#8d949a', 7); b.quader(-1.25, 2.66, 0, 2.7, .14, 1.95, '#eef3f8'); b.quader(-2.98, .75, 0, .4, .8, .7, '#9aa1a7', 7);
  for (let i = 0; i < 5; i++) b.quader(-2.86, 1.62 + i * .16, 0, .05, .16, 2.1, i % 2 ? '#ffffff' : '#c4231c');
  // Schild: vier gekruemmte Lagen, schraeg nach rechts gestellt, gelb und schwarz gestreift
  const w = .46, C = Math.cos(w), Q = Math.sin(w), L = 4.3, n = 10; for (let i = 0; i < n; i++) { const q = -L / 2 + (i + .5) * L / n, f = i % 2 ? '#17191c' : '#ffc400'; for (const [y, d, h] of [[.12, .10, .34], [.44, -.10, .34], [.76, -.12, .34], [1.08, .06, .30]]) b.quader(3.75 + d + q * Q, y, q * C, .13, h, L / n * 1.04, i === 0 || i === n - 1 ? '#e8e8e2' : f, 0, w); }
  b.quader(3.15, .55, 0, 1.0, .22, .9, S); return b;
}

const QUAD = () => { const q = new PlaneGeometry(1, 1), g = new InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv); return g; };

/** Schnee, den der Schild nach rechts wirft. Alles rechnet die Grafikkarte aus einer Zufallszahl je Flocke */
export function spray(o) {
  const r = zufall(11), n = o.handy ? 150 : 260, g = QUAD(); g.setAttribute('i', new InstancedBufferAttribute(new Float32Array(Array.from({ length: n * 4 }, r)), 4)); g.instanceCount = n;
  const m = o.mat({ transparent: true, depthWrite: false, side: DoubleSide, uniforms: { uKraft2: { value: 0 } }, vertexShader: /* glsl */ `attribute vec4 i; uniform float uZeit, uKraft2; varying vec2 vUv; varying float vA; varying vec3 vW;
    void main(){ float t = fract(uZeit * (1.05 + .4 * i.w) + i.x), T = t * 1.15; vec3 p = vec3(3.9 - (i.z - .5) * 1.9, .35 + i.y * 1.0, (i.z - .15) * 3.0); vec3 v = vec3(-6. + 4. * i.w, 3.2 + 4.2 * i.y, 4.5 + 6.5 * i.w); vec3 q = p + v * T + vec3(0., -4.9, 0.) * T * T; q.y = max(q.y, .1);
      vec4 w = modelMatrix * vec4(q * 2.15, 1.); vW = w.xyz; vUv = uv - .5; vA = (1. - t) * smoothstep(0., .08, t) * uKraft2; vec4 a = viewMatrix * w; float gr = mix(1.1, 6.2, t) * (.6 + .8 * i.y); a.xy += position.xy * gr; gl_Position = projectionMatrix * a; }`,
    fragmentShader: /* glsl */ `varying vec2 vUv; varying float vA; varying vec3 vW; void main(){ float d = length(vUv) * 2.; float f = n2(vUv * 7. + vA * 9.); float a = smoothstep(1., .15, d + (f - .5) * .8) * vA * .52; if (a < .004) discard; vec3 c = licht(WEISS, normalize(vec3(vUv.x, .8, vUv.y) + uSonne * .7), 1., 1.); gl_FragColor = vec4(dunst(c, vW), a); }` });
  const e = new Mesh(g, m); e.frustumCulled = false; e.renderOrder = 5; return e;
}

/** Aufgeworfener Schnee links und rechts: an der Bundesstrasse steht er schon, an der eigenen Strasse waechst er mit dem Raeumer */
export function waelle(h) {
  const o = h.o; h.wall?.forEach((e) => { e.parent?.remove(e); e.geometry.dispose(); }); const M = h.wallM ||= o.mat({ side: DoubleSide, uniforms: { uBau: o.uBau }, vertexShader: /* glsl */ `attribute vec2 s; uniform float uBau; varying vec3 vW, vN; varying float vH; void main(){ float g = s.x < 0. ? 1. : smoothstep(s.x - 2., s.x + 5., uBau); vec3 p = position; p.y *= g; vN = normalize(mix(vec3(0., 1., 0.), normal, g)); vW = p; vH = g; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: /* glsl */ `varying vec3 vW, vN; varying float vH; void main(){ if (vH < .02) discard; vec3 v = vW - cameraPosition; float d = length(v), nah = exp(-d / 160.); v /= d; vec2 q = vW.xz + vW.y * 1.7; vec3 n = normalize(vN + (vec3(n2(q * 2.1), n2(q * 2.3 + 5.), n2(q.yx * 2.1 + 9.)) - .5) * (.40 + .16 * nah) + (vec3(n2(q * 7.), n2(q * 7. + 3.), n2(q.yx * 7. + 9.)) - .5) * .24 * nah); vec3 a = WEISS * (.90 + .14 * n2(q * 1.3)); a = mix(a, vec3(.44, .43, .42), smoothstep(.55, .85, n2(q * .9)) * smoothstep(.7, .1, vW.y) * .35); float sch = schatten(vW, vec3(0., 1., 0.)); vec3 c = licht(a, n, sch, .72 + .28 * smoothstep(-.1, .7, vW.y)); c += uSF * funkeln(q, n, v, d) * .7 * exp(-d / 90.) * sch; gl_FragColor = vec4(dunst(c, vW), 1.); }` });
  const P = [[0, -.05], [.45, .62], [1.15, .98], [1.95, .80], [2.9, .34], [4.0, -.06]], bau = (W, von, bis, ab, eigen, hh, zu = 1) => { const r = zufall(41), n = Math.floor((bis - von) / 1.7), R = P.length, p = [], s = [], x = []; const ra = Array.from({ length: n + 8 }, () => r());
    for (const k of [1, -1]) { const n0 = p.length / 3; for (let i = 0; i <= n; i++) { const q = von + i * 1.7, [a, b, w] = W.bei(q), e = Math.min(1, i / 5, (n - i) / 5), f = (.62 + .55 * (ra[i] + ra[i + 1]) / 2 + .28 * Math.sin(i * .37 + k)) * hh * e, g = (.85 + .4 * ra[i + 3]) * zu; for (const [u, y] of P) { const d = (ab + u * g) * k; p.push(a + Math.sin(w) * d, y * f, -(b - Math.cos(w) * d)); s.push(eigen ? q : -1, 0); } if (i) for (let j = 0; j < R - 1; j++) { const m = n0 + (i - 1) * R + j; x.push(m, m + R, m + 1, m + 1, m + R, m + R + 1); } } }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setAttribute('s', new BufferAttribute(new Float32Array(s), 2)); g.setIndex(x); g.computeVertexNormals(); const N = g.attributes.normal; for (let i = 0; i < N.count; i++) if (N.getY(i) < 0) N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i)); const e = new Mesh(g, M); e.frustumCulled = false; o.welt.add(e); return e; };
  if (h.netzS && !h.netzWall) { h.netzWall = h.netzS.map((s) => { const e = bau(s.w, 7, s.w.lang - 9, 4.0, true, .74, .8); e.material = M.clone(); e.material.uniforms = { ...M.uniforms, uBau: s.uB }; e.visible = false; return e; }); }
  const ns = h.linien.NS.w, j = h.sAb, b = h.neu.breit / 2; h.wall = [bau(h.weg, 19, h.weg.lang - 15, b + .3, true, 1.25), bau(ns, Math.max(0, j - 760), j - 17, 5.0, false, .95), bau(ns, j + 17, Math.min(ns.lang, j + 520), 5.0, false, .95)];
}

/** Rauch steigt an kalten Tagen fast senkrecht auf */
export function rauch(h) {
  const o = h.o, d = o.d.h, [hx, hy] = [h.hof.x, h.hof.y], l = [], r = zufall(5), max = o.handy ? 22 : 40; { const H = h.hof, c = Math.cos(H.w), s = Math.sin(H.w); l.push(H.x + -5 * c - 12.5 * s, 9.6, -(H.y + -5 * s + 12.5 * c), r()); }
  for (let i = 0; i < d.length && l.length / 4 < max; i += 8) { const x = d[i] / 10, y = d[i + 1] / 10, q = Math.hypot(x - hx, y - hy), t = d[i + 3] / 10; if (d[i + 6] || q < 160 || q > 1500 || t > 14 || r() > .12) continue; l.push(x, d[i + 5] / 10 + 3.2, -y, r()); }
  const g = QUAD(); g.setAttribute('i', new InstancedBufferAttribute(new Float32Array(l), 4)); g.instanceCount = l.length / 4;
  const m = o.mat({ transparent: true, depthWrite: false, side: DoubleSide, vertexShader: /* glsl */ `attribute vec4 i; uniform float uZeit; varying vec2 vUv; varying vec3 vW; varying float vS; void main(){ vUv = uv; vS = i.w; float t = uv.y, H = 26. + 16. * i.w; vec3 w = vec3(i.x, i.y, i.z); vec2 k = normalize(cameraPosition.xz - w.xz), q = vec2(-k.y, k.x); float br = mix(.9, 7.5, pow(t, .8)); w.xz += q * position.x * br * -1.; w.y += t * H; w.x += t * t * 9. + sin(uZeit * .35 + i.w * 40. + t * 3.) * t * 1.6; vW = w; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,
    fragmentShader: /* glsl */ `varying vec2 vUv; varying vec3 vW; varying float vS; void main(){ float x = (vUv.x - .5) * 2., t = vUv.y; vec2 q = vec2(x * (1.2 + t * 2.) + vS * 30., t * 7. - uZeit * .34); float f = fbm(q) + .35 * n2(q * 3.1); float a = smoothstep(1., .25, abs(x) + (f - .55) * .9) * smoothstep(.0, .05, t) * pow(max(1. - t, 0.), 1.3) * smoothstep(.30, .62, f) * .72; if (a < .004) discard; vec3 n = normalize(vec3(x * .5, .55, .1) + uSonne * .8); vec3 c = licht(vec3(.74, .76, .80), n, 1., 1.); gl_FragColor = vec4(dunst(c, vW), a); }` });
  const e = new Mesh(g, m); e.frustumCulled = false; e.renderOrder = 4; o.welt.add(e); h.rauch = e;
}

/** Zeilenumbruch in der Mitte: „Malerfachbetrieb Huber und Söhne GmbH“ wird zwei etwa gleich breite Zeilen */
function zeilen(x, text, lang) { const w = text.split(/\s+/).filter(Boolean); if (w.length < 2 || text.length <= lang) return [text]; let best = null, wert = 1e9; for (let i = 1; i < w.length; i++) { const l = [w.slice(0, i).join(' '), w.slice(i).join(' ')], b = Math.max(...l.map((t) => x.measureText(t).width)); if (b < wert) { wert = b; best = l; } } return best; }
/** Der Name des Betriebs, in den Schnee gestapft. malen(text, lang) schreibt ihn, ab mehr als lang Zeichen in zwei Zeilen. legen(x, y, Drehung, Breite, Tiefe) legt das Schriftfeld in den Schnee */
export function namensspur(h) {
  const o = h.o, B = 2048, H = 1024, c = Object.assign(document.createElement('canvas'), { width: B, height: H, lang: 'ru' }), x = c.getContext('2d', { willReadFrequently: false }), t = new CanvasTexture(c); t.colorSpace = NoColorSpace; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = 8; const U = o.nameU; U.tName.value = t;
  const malen = (text, lang = 99) => {
    x.filter = 'none'; x.fillStyle = '#000'; x.fillRect(0, 0, B, H); x.fillStyle = '#f00'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.letterSpacing = '10px'; x.font = '900 300px Schild'; const Z = zeilen(x, text, lang), hoch = Z.length > 1 ? 400 : 440; let g = 640; do { x.font = `900 ${g}px Schild`; g *= .97; } while (Math.max(...Z.map((z) => x.measureText(z).width)) > 1960);
    const k = Math.min(Z.length > 1 ? 1.5 : 1.9, hoch / (g * .70)), ho = g * .70 * k, mitte = Z.length > 1 ? [H / 2 - 30, H / 2 + ho + 46] : [H / 2 + ho / 2]; x.filter = 'blur(3px)'; Z.forEach((z, i) => { x.save(); x.translate(B / 2, mitte[i]); x.scale(1, k); x.fillText(z, 0, 0); x.restore(); }); t.needsUpdate = true; return Z.length;
  };
  return { malen, legen(px, py, w, breite, hoehe) { U.uNaO.value.set(px, -py, Math.cos(w), -Math.sin(w)); U.uNaG.value.set(breite, hoehe); }, U };
}

/** Grosse Tafeln an der Bundesstrasse. Erst die Rahmen (fuer den Schatten), die Bilder kommen nach */
export function tafeln(h, n, teile, teilMat) {
  const B = 15.4, Ho = B * .625, T = teile, U = h.uTa ||= { value: 0 }; h.tafel = []; h.tafelNetz = [];
  for (let i = 0; i < n; i++) { const [x, y, a] = h.rechtsVon(h.sTafel(i), 17.5), w = a - Math.PI / 2 + .34, c = Math.cos(w), s = Math.sin(w), z = 3.6; T.quader(x, z - .4, -y, B + .8, Ho + .8, .42, '#22272d', 0, w); for (const q of [-5.2, 5.2]) T.quader(x + q * c - s * .5, 0, -y - q * s - c * .5, .46, z + Ho, .46, '#565c61', 7, w); T.quader(x, z + Ho + .4, -y, B + .9, .30, .95, '#eef3f8', 0, w);
    const p = Object.assign(document.createElement('canvas'), { width: 4, height: 4 }), g = p.getContext('2d'); g.fillStyle = '#e9eef3'; g.fillRect(0, 0, 4, 4); const e = h.bildTafel(h.textur(p), x + s * .26, y - c * .26, z, B, Ho, w, { leucht: 1 }); e.material.uniforms.uAn = U; h.tafelNetz[i] = e; h.tafel[i] = { x: x + s * .26, y: y - c * .26, z: z + Ho / 2, w }; }
  h._netz(T.geo(), teilMat(h.o, false), 0, true);
}
export async function tafelBild(h, i, url) { const b = await createImageBitmap(await blob(url), { imageOrientation: 'flipY', colorSpaceConversion: 'none' }), t = h.textur(b); t.flipY = false; h.o.r.initTexture(t); h.tafelNetz[i].material.uniforms.t.value = t; }
