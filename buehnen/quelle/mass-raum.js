// Der Ort: eine gelb gestrichene Wand, davor eine Werkbank aus verleimter Buche, darauf ein großer Bogen Zeichenpapier (für Preis und Ablauf).
// Eine Einheit ist ein Glied des Zollstocks (20 cm). Die Werkbank liegt auf y = 0 und reicht von der Wand nach vorn.
import { BufferAttribute, BufferGeometry, Color, Matrix4, Mesh, ShaderMaterial, Vector3, Vector4 } from 'three';
import { GEM, KORN, LICHT } from './mass-licht.js';
import { HOLZ } from './mass-stoffe.js';

export const MB = '1.9', MH = '2.956';      // Zaurs freigestelltes Bild
export const RISS = { uZa: { value: null }, uZm: { value: new Matrix4() }, uZd: { value: 0 } }, TON = { hell: new Color(), dunkel: new Color(), tief: new Color() };
export const ORT = { uWz: { value: 0 }, uBogen: { value: new Vector4() }, uStrich: { value: new Vector4(0, 0, 0, 0) }, uMarken: { value: [new Vector3(), new Vector3(), new Vector3(), new Vector3()] }, uFl: { value: new Vector4(1, .76, 0, 0) }, uAuge: { value: new Vector3() }, uFlach: { value: 0 }, uRau: { value: 1 } };

const KOPF = /* glsl */ `varying vec3 vP; uniform vec3 uHell, uDunkel, uTief, uAuge; uniform sampler2D uZa; uniform mat4 uZm; uniform float uZd, uWz, uFlach, uRau; uniform vec4 uFl; ${LICHT} ${KORN}
  float riss(vec3 P){ if (uZd < .01) return 1.; vec3 p = (uZm * vec4(P, 1.)).xyz, l = mat3(uZm) * uL; float t = -p.z / l.z; if (t < 0.) return 1.; vec2 u = (p.xy + l.xy * t) / vec2(${MB}, ${MH}) + .5; if (u.x < 0. || u.x > 1. || u.y > 1.) return 1.; return 1. - uZd * textureLod(uZa, vec2(u.x, max(u.y, .02)), log2(2. + t * 22.)).a; }`;
const FUSS = `c = mix(c, uFl.rgb, uFl.a); gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb += korn(gl_FragCoord.xy) / 170.;`;
const VS = 'varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';

const flaeche = (ecken) => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(ecken.flat()), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };

export function raum(stoff, sz) {
  const U = { ...GEM, ...RISS, ...ORT, uHell: { value: TON.hell }, uDunkel: { value: TON.dunkel }, uTief: { value: TON.tief }, uPutz: { value: stoff.putz }, uHolz: { value: stoff.holz }, uPapier: { value: stoff.papier } };
  // Wand: mit der Rolle gestrichen, das Licht fällt vom Fenster links flach darüber
  const mauer = new Mesh(flaeche([[-90, -.02, 0], [90, -.02, 0], [90, 90, 0], [-90, 90, 0]]), new ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: `${KOPF} uniform sampler2D uPutz;
  void main(){ vec2 li = licht(vP, -1, ivec2(-1)); vec4 p = texture2D(uPutz, vP.xy * .5), g = texture2D(uPutz, vP.xy * .043 + .3); vec2 n = p.rg - .5; float s = li.x * riss(vP) * fenster(vP);
    float quer = clamp(1. + dot(n, normalize(uL.xy + 1e-4)) * .95 * uRau, .78, 1.2), oben = 1. + n.y * .30 * uRau + (g.a - .5) * .07;
    vec3 c = mix(uDunkel * oben, uHell * quer * (1. + (g.a - .5) * .05), s);
    c = mix(c, uTief, .55 * exp(-li.y * 11.) + .15 * exp(-li.y * 2.4)); c = mix(c, uTief, .42 * exp(-vP.y * 7.) + .13 * exp(-vP.y * 1.3)); c += uHell * vec3(1., .55, .2) * .07 * exp(-vP.y * 1.7) * (1. - .5 * s);
    vec2 w = (vP.xy - uAnk.xy) * vec2(.13, .15) + vec2(.10, -.08); c *= 1.03 - .13 * smoothstep(.05, 1.1, length(w));
    ${FUSS} }` }));
  // Werkbank und Zeichenpapier
  const bank = new Mesh(flaeche([[-90, 0, 90], [90, 0, 90], [90, 0, 0], [-90, 0, 0]]), new ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: `${KOPF} ${HOLZ} uniform sampler2D uPapier; uniform vec4 uBogen, uStrich; uniform vec3 uMarken[4];
  float strich(vec2 a, vec2 b, vec2 p, float d){ vec2 q = b - a; float l = length(q); if (l < .002) return 0.; q /= l; float t = dot(p - a, q), s = abs(dot(p - a, vec2(-q.y, q.x))); return (1. - smoothstep(d * .30, d, s)) * smoothstep(-.003, .010, t) * smoothstep(-.003, .014, l - t); }
  void main(){ vec2 q = vP.xz, dx = dFdx(q), dy = dFdy(q), li = licht(vP, -1, ivec2(-1)); float s = li.x * riss(vP) * fenster(vP), wand = max(vP.z - uWz, 0.), tag = mix(1., .93, uWarm);
    vec2 ra = min(q - uBogen.xy, uBogen.zw - q); float innen = min(ra.x, ra.y), pa = smoothstep(-fwidth(innen) * .5 - .0008, fwidth(innen) * .5 + .0008, innen); vec3 V = normalize(uAuge - vP), sonne = mix(vec3(1.16, 1.11, 1.03), vec3(1.20, 1.02, .80), uWarm), c = vec3(0.);
    if (pa < .999) { vec4 h = brett(q + vec2(0., .06), dx, dy, .235); vec3 himmel = mix(vec3(.60, .575, .54), uDunkel * .80, .62 * exp(-wand * .75)); c = h.rgb * mix(himmel, sonne, s);
      float f = pow(1. - max(V.y, 0.), 4.), gl = pow(max(dot(reflect(-uL, vec3(0., 1., 0.)), V), 0.), 26.) * s; c += (uHell * f * .30 + vec3(1., .96, .88) * gl * .15) * (.35 + .8 * h.a);
      c *= 1. - .34 * exp(max(-innen, 0.) * -38.) * step(innen, 0.); }
    if (pa > .001) { vec4 t = texture2D(uPapier, q * .52), t2 = texture2D(uPapier, q.yx * 2.13 + .37); float k = clamp(1. + dot(t.rg - .5 + (t2.gr - .5) * .55, normalize(uL.xz)) * .50, .9, 1.08); vec3 b = vec3(.905, .868, .784) * mix(vec3(.66, .635, .60), vec3(1.05, 1.03, .995), s) * k * (1. - .07 * t.a);
      float g = 0., korn_ = .34 + .86 * smoothstep(.36, .60, t2.b * .62 + t.b * .38); if (uStrich.w > .01) { g = strich(uStrich.xz, uStrich.yz, q, .0050) * .85; for (int i = 0; i < 4; i++) g = max(g, strich(vec2(uMarken[i].x, uStrich.z - .055), vec2(uMarken[i].x + .002, uStrich.z + .075), q, .0056) * uMarken[i].y); }
      b = mix(b, vec3(.075, .072, .08), clamp(g * korn_, 0., .92) * uStrich.w); c = mix(c, b, pa); }
    c *= 1. - mix(.50, .44, uFlach) * exp(-li.y * mix(13., 27., uFlach)) - mix(.17, .06, uFlach) * exp(-li.y * mix(2.8, 6.5, uFlach)); c *= 1. - .40 * exp(-wand * 6.) - .10 * exp(-wand * 1.4); c *= tag;
    ${FUSS} }` }));
  for (const m of [mauer, bank]) { m.frustumCulled = false; sz.add(m); }
  return { mauer, bank, stelle(wz) { ORT.uWz.value = wz; mauer.position.z = bank.position.z = wz; } };
}
