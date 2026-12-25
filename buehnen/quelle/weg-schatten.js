// Schatten, die mitwandern: vom Raeumfahrzeug, von den Schneestangen und den Laternen. Die grosse Schattenkarte rechnet nur einmal, deshalb hier genau und billig.
import { BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute, Mesh, CustomBlending, AddEquation, DstColorFactor, ZeroFactor, Vector4 } from 'three';

const MAL = { transparent: true, depthTest: false, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: DstColorFactor, blendDst: ZeroFactor };
/** Um so viel dunkler wird Schnee, wenn die Sonne fehlt. Wo schon Schatten liegt, kommt nichts dazu */
const FARBE = /* glsl */ `vec3 dunkler(float a, float ao){ vec3 N = vec3(0., 1., 0.), W = WEISS * .9; float s = schatten(vW, N), d = distance(vW, cameraPosition); vec3 hell = licht(W, N, s, 1.), dun = licht(W, N, s * (1. - a), 1.) * ao; return mix(vec3(1.), dun / hell, exp(-d / 2600.)); }`;

/** Weicher Schatten des Raeumfahrzeugs aus wenigen Kaesten, dazu der dunkle Streifen unter dem Wagen */
export function wagenschatten(o, h) {
  if (h.wagenS) return; const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 0, 1, -1, 0, 1]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const m = o.mat({ ...MAL, side: 2, uniforms: { uF: { value: new Vector4() }, uG: { value: 1 } }, vertexShader: /* glsl */ `uniform vec4 uF; uniform float uG; uniform vec3 uSonne; varying vec3 vW; void main(){ vec2 S = normalize(uSonne.xz), T = vec2(-S.y, S.x); vec2 p = uF.xy + (T * position.x * 7.5 + S * mix(7., -22., position.z)) * uG; vW = vec3(p.x, .06, p.y); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,
    fragmentShader: /* glsl */ `uniform vec4 uF; uniform float uG; varying vec3 vW; ${FARBE}
      float kiste(vec3 o, vec3 d, vec3 a, vec3 b){ vec3 p = (a - o) / d, q = (b - o) / d, n = min(p, q), f = max(p, q); float t0 = max(max(n.x, n.y), max(n.z, 0.)), t1 = min(min(f.x, f.y), f.z); return smoothstep(0., .30 + .07 * t0, t1 - t0); }
      vec3 dreh(vec3 v, float c, float s){ return vec3(v.x * c - v.z * s, v.y, v.x * s + v.z * c); }
      void main(){ vec3 p = dreh(vec3(vW.x - uF.x, 0., vW.z - uF.y), uF.z, uF.w) / uG, d = dreh(uSonne, uF.z, uF.w); d += step(abs(d), vec3(1e-4)) * 1e-4;
        float a = kiste(p, d, vec3(1.03, .9, -1.12), vec3(2.78, 3.12, 1.12)); a = max(a, kiste(p, d, vec3(-2.75, 1.15, -1.12), vec3(.5, 2.62, 1.12))); a = max(a, kiste(p, d, vec3(-2.8, .5, -.9), vec3(2.8, 1.2, .9)));
        for (int i = 0; i < 2; i++) { float x = i == 0 ? 1.78 : -1.62; a = max(a, kiste(p, d, vec3(x - .55, 0., -1.18), vec3(x + .55, 1.1, 1.18))); }
        vec3 q = dreh(p - vec3(3.86, 0., 0.), .896, .444), e = dreh(d, .896, .444); a = max(a, kiste(q, e, vec3(-.2, .05, -2.3), vec3(.16, 1.32, 2.3)));
        vec2 r = max(abs(p.xz) - vec2(2.75, .95), 0.); float ao = 1. - .62 * exp(-dot(r, r) * 3.4); vec3 f = dunkler(a, ao); float str = smoothstep(4.6, 3.9, abs(p.z * uG)) * step(p.x - p.z * .495, 4.2); gl_FragColor = vec4(mix(f, vec3(dot(f, vec3(.45, .45, .10))) * vec3(.94, 1., 1.10), str * .85), 1.); }` });
  const e = h.wagenS = new Mesh(g, m); e.frustumCulled = false; e.renderOrder = -9.5; o.flach.add(e); h.wSchatten.children[0].visible = false;
}
/** ort: [x, y, Richtung], gross: Massstab des Wagens */
export function wagenschattenStellen(h, x, y, a, gross, da) { const e = h.wagenS; e.visible = da; e.material.uniforms.uF.value.set(x, -y, Math.cos(a), -Math.sin(a)); e.material.uniforms.uG.value = gross; }

/** Lange Schatten der Schneestangen und Laternen. Nach jeder neuen Strasse noch einmal aufrufen */
export function stangenschatten(o, h) {
  if (h.stangenS) { h.stangenS.parent?.remove(h.stangenS); h.stangenS.geometry.dispose(); h.stangenS.material.dispose(); } const W = h.weg, b = h.neu.breit / 2, I = [], J = [];
  for (let s = 42; s < W.lang - 4; s += 13) for (const k of [1, -1]) { const [x, y, a] = W.bei(s), q = b + 3; I.push(x - Math.sin(a) * q * k, -(y + Math.cos(a) * q * k), 2.38, .17); J.push(0, 0, s, 0); }
  for (let s = 58; s < W.lang - 6; s += 21) { const [x, y, a] = W.bei(s), q = b + 1.6, w = a + Math.PI * 1.5, X = x - Math.sin(a) * q, Z = -(y + Math.cos(a) * q); I.push(X, Z, 10.2, .26); J.push(0, 0, s, 1); I.push(X, Z, 10.2, .30); J.push(Math.cos(w) * -2.85, Math.sin(w) * 2.85, s, 2); }
  const g = new InstancedBufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 0, 1, -1, 0, 1]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('i', new InstancedBufferAttribute(new Float32Array(I), 4)); g.setAttribute('j', new InstancedBufferAttribute(new Float32Array(J), 4)); g.instanceCount = I.length / 4;
  const m = o.mat({ ...MAL, side: 2, uniforms: { uBau: o.uBau, uPlan: o.uPlan, uL: { value: W.lang } }, vertexShader: /* glsl */ `attribute vec4 i, j; uniform float uBau, uPlan, uL; uniform vec3 uSonne; varying vec3 vW; varying vec3 vQ; void main(){
      float gr = j.w < .5 ? smoothstep(0., 14., uPlan - (uL - j.z)) : smoothstep(j.z + 3., j.z + 15., uBau); vec2 D = -uSonne.xz / uSonne.y * i.z * gr, A = i.xy, B = A + D; if (j.w > 1.5) { A = B; B = A + j.xy * gr; }
      vec2 r = B - A; float l = max(length(r), .001); r /= l; vec2 T = vec2(-r.y, r.x), c = mix(A, B, position.z); float halb = i.w * .5 + .01 + .003 * (j.w > 1.5 ? length(D) : l * position.z), d = distance(vec3(c.x, 0., c.y), cameraPosition), px = d * .0011, br = max(halb, px); c += T * position.x * (br + px); vW = vec3(c.x, .06, c.y); vQ = vec3(position.x * (br + px), br, min(1., halb / px) * step(.02, gr) * smoothstep(420., 220., d)); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,
    fragmentShader: /* glsl */ `varying vec3 vW, vQ; ${FARBE} void main(){ float w = max(fwidth(vQ.x), .004); float a = smoothstep(vQ.y + w, vQ.y - w - .03, abs(vQ.x)) * vQ.z; if (a < .01) discard; gl_FragColor = vec4(dunkler(a, 1.), 1.); }` });
  const e = h.stangenS = new Mesh(g, m); e.frustumCulled = false; e.renderOrder = -9.6; o.flach.add(e);
}

/** Schatten der grossen Tafeln auf dem Schnee. Jede Tafel ist eine senkrechte Flaeche aus hoechstens sechs Rechtecken [links, rechts, unten, oben] in Metern. Gerechnet wird auf der Tafel selbst: Am Fuss ist die Kante scharf, weit weg weich.
 *  Der Schatten geht mit der Tafel an und aus und waechst mit ihr. In der grossen Schattenkarte laege er auch dann im Schnee, wenn die Tafel gar nicht dasteht */
export function tafelschatten(o) {
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const uR = { value: Array.from({ length: 6 }, () => new Vector4()) }, uF = { value: new Vector4() }, uM = { value: new Vector4(0, 0, 0, 1) };
  const m = o.mat({ ...MAL, side: 2, uniforms: { uR, uF, uM }, vertexShader: /* glsl */ `uniform vec4 uF, uM; uniform vec3 uSonne; varying vec3 vW; varying vec2 vB; void main(){ vB = vec2(mix(uM.x, uM.y, position.x), uM.z * position.y); vec2 p = uF.xy + uF.zw * vB.x - uSonne.xz / uSonne.y * vB.y * uM.w; vW = vec3(p.x, .06, p.y); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,
    fragmentShader: /* glsl */ `uniform vec4 uR[6], uM; varying vec3 vW; varying vec2 vB; ${FARBE}
      void main(){ vec2 w = fwidth(vB) + .03 + vB.y * uM.w / uSonne.y * .010; float a = 0.; for (int i = 0; i < 6; i++) { vec4 r = uR[i]; vec2 q = clamp((vB - r.xz) / w + .5, 0., 1.) - clamp((vB - r.yw) / w + .5, 0., 1.); a += q.x * q.y; } a = min(a, 1.); if (a < .004) discard; gl_FragColor = vec4(dunkler(a, 1.), 1.); }` });
  const e = new Mesh(g, m); e.frustumCulled = false; e.renderOrder = -9.55; e.visible = false; o.flach.add(e);
  /** x, y, w: Fusspunkt auf der Karte und Drehung der Tafel */
  e.stellen = (x, y, w, R) => { uF.value.set(x, -y, Math.cos(w), -Math.sin(w)); uR.value.forEach((v, i) => v.set(...(R[i] || [0, 0, 0, 0]))); uM.value.set(Math.min(...R.map((r) => r[0])) - 1.5, Math.max(...R.map((r) => r[1])) + 1.5, Math.max(...R.map((r) => r[3])) + 1, uM.value.w); };
  e.hub = (v) => { uM.value.w = Math.max(.001, v); }; return e;
}

/** Der geraeumte Streifen endet genau am schraegen Schild, nicht quer unter dem Wagen */
export function kante(h) {
  const m = h.asphalt; if (m.userData.schraeg) return; const k = m.fragmentShader.lastIndexOf('void main(){'), B = '(uBau + vUv.x * .495)';
  m.fragmentShader = m.fragmentShader.slice(0, k) + m.fragmentShader.slice(k).replaceAll('uBau', B).replace(`if (s > ${B} + 4. + n * 2.) discard;`, `if (s > ${B} + .3) discard;`); m.needsUpdate = true; m.userData.schraeg = true;
}
