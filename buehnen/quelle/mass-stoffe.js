// Werkstoffe: Buchenholz, gerollter Wandputz und Zeichenpapier. Sie werden beim Laden einmal auf der Grafikkarte gemalt, dadurch lädt die Seite kein einziges Texturbild.
import { Camera, LinearFilter, LinearMipmapLinearFilter, Mesh, NoColorSpace, PlaneGeometry, RepeatWrapping, Scene, ShaderMaterial, SRGBColorSpace, WebGLRenderTarget } from 'three';

const RAUSCHEN = /* glsl */ `precision highp float; varying vec2 u;
float h1(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p, vec2 per){ vec2 i = floor(p), f = p - i; f = f * f * f * (f * (f * 6. - 15.) + 10.); vec2 a = mod(i, per), b = mod(i + 1., per); return mix(mix(h1(a), h1(vec2(b.x, a.y)), f.x), mix(h1(vec2(a.x, b.y)), h1(b), f.x), f.y); }
vec2 g2(vec2 i, vec2 per){ float a = h1(mod(i, per) + .5) * 6.2831853; return vec2(cos(a), sin(a)); }
float gn(vec2 p, vec2 per){ vec2 i = floor(p), f = p - i, w = f * f * f * (f * (f * 6. - 15.) + 10.), x = vec2(1., 0.); return mix(mix(dot(g2(i, per), f), dot(g2(i + x, per), f - x), w.x), mix(dot(g2(i + x.yx, per), f - x.yx), dot(g2(i + 1., per), f - 1.), w.x), w.y); }
float fbm(vec2 p, vec2 per){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * vn(p, per); p *= 2.; per *= 2.; a *= .5; } return s; }
`;

// Rotbuche, tangential geschnitten: ruhige Jahrringe, feine Fasern und die kurzen braunen Striche der Markstrahlen, an denen man Buche erkennt. 4 Einheiten lang (80 cm), 1 breit (20 cm), nahtlos
const BUCHE = /* glsl */ `
float strahlen(vec2 p, vec2 zellen, float dicht){ float s = 0., yy = p.y * zellen.y, iy = floor(yy); for (int y = -1; y <= 1; y++) { float ry = mod(iy + float(y), zellen.y), qx = (p.x + h1(vec2(ry, 91.))) * zellen.x, ix = floor(qx); for (int x = -1; x <= 1; x++) { vec2 z = vec2(mod(ix + float(x), zellen.x), ry); float a = h1(z + 3.1), b = h1(z + 71.7), c = h1(z + 19.3); if (a > dicht) continue; vec2 d = abs(vec2(qx - ix - float(x) - b, yy - iy - float(y) - c)); float l = .14 + .46 * h1(z + 41.9) * h1(z + 13.), f = d.x / l; s = max(s, (1. - smoothstep(.45, 1., f)) * (1. - smoothstep(.04, .30 * (1.05 - f * .75), d.y)) * (.25 + .75 * h1(z + 7.7))); } } return s; }
void main(){
  float zug = fbm(u * vec2(3., 5.), vec2(3., 5.)) - .5, klein = fbm(u * vec2(9., 22.), vec2(9., 22.)) - .5, ring = u.y * 30. + zug * 6.5 + klein * 1.1, nr = mod(floor(ring), 30.), rf = fract(ring);
  float spaet = smoothstep(.15, .97, rf) * (1. - smoothstep(.972, 1., rf)) * (.45 + .55 * h1(vec2(nr, 5.)));
  float faser = vn(u * vec2(64., 900.), vec2(64., 900.)) - .5, faser2 = vn(u * vec2(22., 300.), vec2(22., 300.)) - .5, wolke = fbm(u * vec2(4., 7.) + 11., vec2(4., 7.)) - .5;
  float haeufig = .75 + .9 * wolke, st = max(strahlen(u, vec2(170., 240.), .60 * haeufig), .75 * strahlen(u + .37, vec2(320., 350.), .55 * haeufig));
  vec3 c = mix(vec3(.902, .757, .600), vec3(.808, .632, .462), spaet * .58 + wolke * .55);
  c *= 1. + faser * .075 + faser2 * .06; c = mix(c, vec3(.560, .375, .235), st * .62);
  gl_FragColor = vec4(pow(clamp(c, 0., 1.), vec3(2.2)), clamp(.62 + faser * .5 + faser2 * .28 - spaet * .16 - st * .34, 0., 1.)); }`;

// Mit der Rolle gestrichene Wand (verbogenes Rauschen, sonst sieht man das Raster): rg Neigung der Oberfläche, b Höhe. 2 Einheiten breit
const PUTZ = /* glsl */ `
float hoch(vec2 p){ vec2 q = p + .0030 * vec2(gn(p * 61., vec2(61.)), gn(p * 61. + 13., vec2(61.))); float a = gn(q * 143., vec2(143.)), b = gn(q * 251. + 5., vec2(251.)), c = gn(p * 37., vec2(37.)), d = gn(p * 9., vec2(9.)); return .5 + smoothstep(-.55, .55, a + b * .55) * .44 - .22 + c * .22 + d * .16; }
void main(){ float e = 1. / 1024., h = hoch(u); gl_FragColor = vec4(.5 + (hoch(u + vec2(e, 0.)) - h) * 1.55, .5 + (hoch(u + vec2(0., e)) - h) * 1.55, clamp(h * .7, 0., 1.), fbm(u * 5. + 3., vec2(5.))); }`;

// Zeichenpapier: Neigung, Höhe und ein paar Fasern
const PAPIER = /* glsl */ `
float hoch(vec2 p){ vec2 q = p + .004 * vec2(gn(p * 47., vec2(47.)), gn(p * 47. + 19., vec2(47.))); return .5 + gn(q * 67., vec2(67.)) * .34 + gn(q * 131. + 3., vec2(131.)) * .36 + gn(q * 239. + 7., vec2(239.)) * .24; }
float fasern(vec2 p, float n){ float s = 0.; vec2 q = p * n, i = floor(q); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 z = mod(i + vec2(x, y), n); if (h1(z + 9.) > .3) continue; float w = h1(z) * 6.283; vec2 d = q - i - vec2(x, y) - vec2(h1(z + 2.), h1(z + 5.)), r = vec2(cos(w), sin(w)); float l = dot(d, r), k = dot(d, vec2(-r.y, r.x)) + l * l * (h1(z + 8.) - .5) * 1.4; s = max(s, (1. - smoothstep(.0, .045, abs(k))) * (1. - smoothstep(.2, .42, abs(l)))); } return s; }
void main(){ float e = 1. / 1024., h = hoch(u); gl_FragColor = vec4(.5 + (hoch(u + vec2(e, 0.)) - h) * 1.2, .5 + (hoch(u + vec2(0., e)) - h) * 1.2, h, fasern(u, 26.)); }`;

/** Malt die drei Werkstoffe. Auf dem Handy halb so fein */
export function stoffe(r, klein) {
  const s = new Scene(), k = new Camera(), male = (b, h, fs, farbe) => {
    const z = new WebGLRenderTarget(b, h, { depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, wrapS: RepeatWrapping, wrapT: RepeatWrapping, colorSpace: farbe ? SRGBColorSpace : NoColorSpace });
    z.texture.anisotropy = klein ? 4 : 12; const m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: RAUSCHEN + fs }));
    m.frustumCulled = false; s.add(m); r.setRenderTarget(z); r.render(s, k); r.setRenderTarget(null); s.remove(m); m.geometry.dispose(); m.material.dispose(); return z.texture;
  };
  return { holz: male(klein ? 2048 : 4096, klein ? 512 : 1024, BUCHE, true), putz: male(1024, 1024, PUTZ), papier: male(1024, 1024, PAPIER) };
}

/** Eine Fläche aus verleimten Buchenleisten. p: längs und quer in Einheiten. Jede Leiste nimmt ein anderes Stück aus dem Stamm, deshalb wiederholt sich nichts */
export const HOLZ = /* glsl */ `uniform sampler2D uHolz;
float hz(float x){ return fract(sin(x * 91.345 + 4.7) * 47453.5453); }
vec4 brett(vec2 p, vec2 dx, vec2 dy, float br){ float r = floor(p.y / br), a = hz(r), b = hz(r + 31.), s = a > .5 ? 1. : -1.; vec4 t = textureGrad(uHolz, vec2(p.x * s / 4. + b * 3.7, p.y - r * br + a * 5.3), dx * vec2(s * .25, 1.), dy * vec2(s * .25, 1.));
  t.rgb *= mix(vec3(.86, .835, .80), vec3(1.08, 1.07, 1.05), hz(r + 7.)); float k = floor(p.y / br + .5), f = abs(p.y - k * br); t.rgb *= 1. - mix(.05, .30, hz(k + 51.)) * smoothstep(.0040, .0004, f); return t; }`;
