// Licht der Richtung „Nach Maß“. Jeder Bildpunkt fragt selbst: Liegt etwas zwischen mir und dem Fenster (Schlagschatten), wie nah ist etwas (Kontaktschatten),
// wo steht das Fensterkreuz? Alles im Bild ist aus Kästen zusammengesetzt, deshalb geht das ohne Schattenkarte: scharf am Gegenstand, weich weiter weg, auf jedem Gerät gleich.
// Eine Einheit der Welt ist ein Glied des Zollstocks (20 cm).
import { Matrix4, ShaderChunk, Vector2, Vector3, Vector4 } from 'three';

export const N = 10, K = 10, BR = .172, DI = .042, UE = .07, G = Math.PI / 180, TAU = Math.PI * 2;
export const klemm = (t, a = 0, b = 1) => Math.min(b, Math.max(a, t)), misch = (a, b, t) => a + (b - a) * t;
export const stufe = (t) => t * t * (3 - 2 * t), weich = (t) => t * t * t * (t * (t * 6 - 15) + 10);
export const f4 = (x) => x.toFixed(4);

/** Gemeinsame Werte aller Werkstoffe: Lage des Zollstocks (uZ, uG, uH), der übrigen Dinge (uK…), Richtung zum Licht, Größe der Lichtquelle, Fensterkreuz */
export const GEM = {
  uZ: { value: new Matrix4() }, uG: { value: Array.from({ length: N }, () => new Vector4()) }, uH: { value: new Float32Array(N) }, uHu: { value: new Vector4(0, 0, 0, 9) },
  uK: { value: Array.from({ length: K }, () => new Matrix4()) }, uKb: { value: Array.from({ length: K }, () => new Vector3()) }, uKh: { value: Array.from({ length: K }, () => new Vector4()) }, uKn: { value: 0 },
  uL: { value: new Vector3(0, 1, 0) }, uPen: { value: .05 }, uFen: { value: new Vector4(0, 0, 0, 1) }, uAnk: { value: new Vector3() }, uWarm: { value: 0 },
};
export const keins = () => ({ value: new Vector2(-1, -1) });

export const LICHT = /* glsl */ `
uniform mat4 uZ; uniform vec4 uG[${N}]; uniform float uH[${N}]; uniform vec4 uHu; uniform mat4 uK[${K}]; uniform vec3 uKb[${K}]; uniform vec4 uKh[${K}]; uniform int uKn;
uniform vec3 uL; uniform float uPen; uniform vec4 uFen; uniform vec3 uAnk; uniform float uWarm;
void kasten(vec2 a, float dz, vec3 b, vec2 e, float z, float pen, inout float m, inout float nah){
  vec3 d = abs(vec3(a, dz)) - b; nah = min(nah, length(max(d, 0.)));
  float s0 = -dz / b.z, lo = z > 0. ? max(-1., s0) : -1., hi = z > 0. ? 1. : min(1., s0); if (lo >= hi) return;
  vec2 q = a + e * dz, w = e * b.z, c = q + w * (lo + hi) * .5, r = abs(c) - b.xy - abs(w) * (hi - lo) * .5; float l = length(w), k = max(r.x, r.y);
  if (l > 1e-5) { vec2 n = vec2(-w.y, w.x) / l; k = max(k, abs(dot(q, n)) - dot(abs(n), b.xy)); }
  float t = max((dz + clamp(-dot(q, w) / max(l * l, 1e-7), lo, hi) * b.z) / z, 0.); m = min(m, k / (.0016 + t * pen)); }
bool fern(vec4 h, vec3 P, vec3 L, float pen, inout float nah){ vec3 d = h.xyz - P; float t = dot(d, L), q = dot(d, d), a = sqrt(q) - h.w, r = h.w + max(t, 0.) * pen; if (a < 1.2 || (t > 0. && q - t * t < r * r)) return false; nah = min(nah, a); return true; }
float schief(float z){ return abs(z) < .04 ? (z < 0. ? -.04 : .04) : z; }
/** x: wie viel vom Licht kommt an (0 bis 1), y: Abstand zum nächsten Gegenstand */
vec2 strahl(vec3 P, vec3 L, float pen, int ohne, ivec2 ohneK){
  float m = 1., nah = 9.; vec3 p = (uZ * vec4(P, 1.)).xyz, l = mat3(uZ) * L; float z = schief(l.z); vec2 e = l.xy / z;
  if (!fern(uHu, P, L, pen, nah)) for (int k = 0; k < ${N}; k++) { if (k == ohne) continue; vec2 a = p.xy - uG[k].xy, c = uG[k].zw, n = vec2(-c.y, c.x); kasten(vec2(dot(a, c), dot(a, n)), uH[k] - p.z, vec3(k == 0 || k == 9 ? ${f4(.5 + UE / 2)} : ${f4(.5 + UE)}, ${f4(BR / 2)}, ${f4(DI / 2)}), vec2(dot(e, c), dot(e, n)), z, pen, m, nah); }
  for (int k = 0; k < uKn; k++) { if ((k >= ohneK.x && k <= ohneK.y) || fern(uKh[k], P, L, pen, nah)) continue; vec3 q = (uK[k] * vec4(P, 1.)).xyz; l = mat3(uK[k]) * L; z = schief(l.z); kasten(q.xy, -q.z, uKb[k], l.xy / z, z, pen, m, nah); }
  return vec2(smoothstep(-1., 1., m), nah); }
vec2 licht(vec3 P, int ohne, ivec2 ohneK){ return strahl(P, uL, uPen, ohne, ohneK); }
float scheibe(float x, float a, float w){ return smoothstep(-w, w, a - abs(x)); }
/** Das Fensterkreuz, das die Sonne auf Wand und Werkbank wirft. w: wie weich der Rand ist */
float kreuz(vec3 P, float w){ if (uFen.x < .001) return 1.; vec3 U = normalize(vec3(uL.z, 0., -uL.x)), V = cross(uL, U), d = P - uAnk; vec2 q = (vec2(dot(d, U), dot(d, V)) - uFen.yz) / uFen.w;
  float f = scheibe(q.x, 2.6, w * 1.6) * scheibe(q.y, 1.75, w * 1.6); f *= 1. - .92 * scheibe(abs(q.x) - .87, .052, w * .8); f *= 1. - .92 * scheibe(q.y - .2, .052, w * .8); return mix(1., f, uFen.x); }
float fenster(vec3 P){ return kreuz(P, .034); }`;

/** Rauschen gegen Farbstufen, wie Filmkorn */
export const KORN = 'float korn(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))) - .5; }';

/** Gibt einem Werkstoff von three.js dieselbe Sonne wie der Wand. art: eigener Farbauftrag (map) und Oberfläche (nor) als GLSL, dazu eigene Werte */
export function besonnt(m, { nr = -1, ki = keins(), werte = {}, kopf = '', farbe = '', ober = '', nachher = '', name = '' } = {}) {
  m.customProgramCacheKey = () => 'mass-' + name;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, GEM, { uNr: { value: nr }, uKi: ki }, werte);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp, vLo, vTa, vBi;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.)).xyz; vLo = position; vTa = mat3(modelViewMatrix) * vec3(1., 0., 0.); vBi = mat3(modelViewMatrix) * vec3(0., 1., 0.);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWp, vLo, vTa, vBi; uniform int uNr; uniform ivec2 uKi; ${LICHT}\n${kopf}`)
      .replace('#include <map_fragment>', '#include <map_fragment>\n' + farbe)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + ober)
      .replace('#include <lights_fragment_begin>', 'vec2 li_ = licht(vWp, uNr, uKi); float fr_ = li_.x * fenster(vWp);\n' + ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= fr_;'))
      .replace('#include <opaque_fragment>', nachher + 'outgoingLight *= 1. - .42 * exp(-li_.y * 30.) - .10 * exp(-li_.y * 6.); { vec3 u_ = max(outgoingLight - .74, 0.); outgoingLight = min(outgoingLight, vec3(.74)) + .24 * (1. - exp(-u_ / .3)); }\n#include <opaque_fragment>');
  };
  return m;
}
