// Der Zollstock und die Dinge auf der Werkbank. Alles aus Geometrie und Zeichenflächen, kein geladenes Modell.
import { BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, Euler, ExtrudeGeometry, Group, LinearMipmapLinearFilter, Matrix4, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, Path, PlaneGeometry, CylinderGeometry, ShaderMaterial, Shape, SphereGeometry, SRGBColorSpace, Texture, TorusGeometry, Vector2, Vector3 } from 'three';
import { BR, DI, G, GEM, LICHT, N, TAU, UE, besonnt, f4, keins } from './mass-licht.js';
import { MB, MH } from './mass-raum.js';
import { MASS } from '#mass';

export const NB = .84, NH = BR * .60, DRUCK = { uNa: { value: null }, uNk: { value: null }, uNz: { value: new Vector2() }, uNg: { value: new Vector3(1, 0, 0) }, uNf: { value: new Color('#c4140c') }, uGelb: { value: 0 }, uLack: { value: new Color('#ffc21a') } };      // Name des Besuchers, Namen der Kunden, Zeilen, Gewichte, Farbe, Farbe des Lacks
export const FLACH = (grad) => new Euler().setFromRotationMatrix(new Matrix4().makeRotationY(grad * G).multiply(new Matrix4().makeRotationX(-Math.PI / 2)));
const bogen = (b, h, farbe) => { const l = Object.assign(document.createElement('canvas'), { width: b, height: h }), t = new CanvasTexture(l); if (farbe) t.colorSpace = SRGBColorSpace; t.anisotropy = 16; t.minFilter = LinearMipmapLinearFilter; return { l, t, c: l.getContext('2d') }; };
const FEDER = `float ho_ = 0.;`;
// Drehend geschliffenes Metall: feine Kreise um die Niete, das Licht läuft als Fächer darüber
const SCHLIFF = `{ vec2 o_ = vLo.xy; float ra_ = length(o_), fw_ = fwidth(ra_); vec2 ri_ = o_ / max(ra_, 1e-4); vec3 T_ = normalize(vTa), B_ = normalize(vBi), H_ = normalize((viewMatrix * vec4(uL, 0.)).xyz + normalize(vViewPosition)); vec2 h_ = vec2(dot(H_, T_), dot(H_, B_)); normal = normalize(normal + (T_ * ri_.x + B_ * ri_.y) * (ra_ * 1.5 + sin(ra_ * 1500.) * .030 * (1. - smoothstep(.0009, .0017, fw_)) + sin(ra_ * 640. + ri_.x * 1.7) * .018 * (1. - smoothstep(.0021, .0040, fw_)))); ho_ = pow(abs(dot(ri_, normalize(h_ + 1e-4))), 12.) * smoothstep(.004, .03, ra_); }`;

/** Der Zollstock: zehn Glieder aus Buche, lackiert und bedruckt, mit Gelenken aus Messing */
export function zollstock(stoff, klein, sz) {
  const KOPF = new Set(klein ? [1, 3, 4, 5] : [3, 4, 5]), NAME = new Set([0, 2, 3, 5, 7, 9]), RICHTUNG = [];
  const blatt = Array.from({ length: N }, (_, i) => { const b = !klein && i < 2 ? 4096 : 2048; return bogen(b, Math.round(b * BR / (1 + 2 * UE)), true); });
  function skalen(nur) {
    for (let i = 0; i < N; i++) { if (nur !== undefined && nur !== i) continue;
      const { l, t, c } = blatt[i], B = l.width, H = l.height, px = B / (1 + 2 * UE), X = UE * px, z = px / 20, dm = Math.max(1.5, px * .0013);
      c.fillStyle = '#fffaf0'; c.fillRect(0, 0, B, H);
      for (let m = i ? -13 : 0; m <= (i === 9 ? 200 : 213); m++) { const x = X + m * z / 10; if (x < 0 || x > B) continue; const a = m % 10 === 0 ? .25 : m % 5 === 0 ? .19 : .125, d = m % 10 ? dm : dm * 1.5; c.fillStyle = '#15120b'; c.fillRect(x - d / 2, 0, d, H * a); const u = i === 9 && Math.abs(x - B / 2) < H * .98 ? .06 : a * .62; c.fillRect(x - d / 2, H * (1 - u), d, H * u); }      // unter der Telefonnummer nur kurze Striche
      c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      for (let m = 1; m < 20; m++) { if ((i && m < 3) || (i < 9 && m > 17)) continue; const n = i * 20 + m, q = n % 10 === 0, w = n > 99; c.fillStyle = q ? '#c4140c' : '#15120b'; c.font = `${q ? 900 : 700} ${H * (q ? w ? .155 : .2 : w ? .118 : .155)}px Mass`; c.fillText(n, X + m * z, H * (q ? w ? .425 : .44 : .42)); }
      c.save(); c.translate(B / 2, H * .68); if (KOPF.has(i)) c.rotate(Math.PI);
      const text = (t, g, y, s = 900) => { let k = g * H; c.font = `${s} ${k}px Mass`; const b = c.measureText(t).width, W = px * .8; if (b > W) { k *= W / b; c.font = `${s} ${k}px Mass`; } c.fillStyle = '#15120b'; c.letterSpacing = -k * .03 + 'px'; c.fillText(t, 0, y * H + k * .35); c.letterSpacing = '0px'; };
      if (i === 9) text(MASS.ruf, .185, .142, 800); else if (!NAME.has(i)) text(i % 4 ? 'BrandWerkX' : MASS.druck, .33, 0);
      c.restore(); t.needsUpdate = true;
    }
  }
  /** Welche Glieder ihren Aufdruck auf dem Kopf tragen. Das hängt davon ab, wie herum die Form sie legt */
  function kopf(liste) { for (let i = 0; i < N; i++) { const b = liste.includes(i); if (KOPF.has(i) === b) continue; KOPF[b ? 'add' : 'delete'](i); if (NAME.has(i)) RICHTUNG[i].z = b ? -1 : 1; else skalen(i); } }
  const eigen = bogen(klein ? 2048 : 4096, Math.round((klein ? 2048 : 4096) * NH / NB)), fremd = bogen(2048, Math.round(2048 * NH / NB) * 9); DRUCK.uNa.value = eigen.t; DRUCK.uNk.value = fremd.t;
  function zeile({ l, c, t }, name, nr = 0, von = 1) { const b = l.width, h = l.height / von, px = b / NB; let k = .44 * px * BR; const schrift = () => { c.font = `900 ${k}px Mass`; c.letterSpacing = -k * .03 + 'px'; }; c.fillStyle = '#000'; c.fillRect(0, nr * h, b, h); schrift(); const w = c.measureText(name).width; if (w > px * .76) { k *= px * .76 / w; schrift(); } c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(name, b / 2, (nr + .5) * h + k * .35); t.needsUpdate = true; }

  const FA = .0045, leiste = (li, re) => { const s = new Shape(), l = -.5 - li + FA, a = .5 + re - FA, b = BR / 2 - FA, k = b * .5, kl = li ? k : k * .5, kr = re ? k : k * .5; s.moveTo(l + kl, -b); s.lineTo(a - kr, -b); s.quadraticCurveTo(a, -b, a, -b + kr); s.lineTo(a, b - kr); s.quadraticCurveTo(a, b, a - kr, b); s.lineTo(l + kl, b); s.quadraticCurveTo(l, b, l, b - kl); s.lineTo(l, -b + kl); s.quadraticCurveTo(l, -b, l + kl, -b);
    const g = new ExtrudeGeometry(s, { depth: DI - 2 * FA, bevelEnabled: true, bevelSize: FA, bevelThickness: FA, bevelSegments: 4, curveSegments: 10 }); g.translate(0, 0, FA - DI / 2); const p = g.attributes.position, uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, (p.getX(k) + .5 + UE) / (1 + 2 * UE), p.getY(k) / BR + .5); return g; }, LEISTEN = [leiste(0, UE), leiste(UE, UE), leiste(UE, 0)];
  const lasche = (() => { const s = new Shape(), b = BR / 2 - .012, a = UE - .012, k = .03; s.moveTo(-a + k, -b); s.lineTo(.03, -b); s.absarc(.03, 0, b, -Math.PI / 2, Math.PI / 2, false); s.lineTo(-a + k, b); s.quadraticCurveTo(-a, b, -a, b - k); s.lineTo(-a, -b + k); s.quadraticCurveTo(-a, -b, -a + k, -b); return new ExtrudeGeometry(s, { depth: .0012, bevelEnabled: true, bevelSize: .0026, bevelThickness: .0024, bevelSegments: 4, curveSegments: 28 }); })();
  const ring = new TorusGeometry(.045, .0034, 10, 56); ring.scale(1, 1, .7); const niet = new SphereGeometry(.0215, 36, 14, 0, TAU, 0, Math.PI / 2); niet.rotateX(Math.PI / 2); niet.scale(1, 1, .46); const kerbe = new TorusGeometry(.0245, .0022, 8, 40); kerbe.scale(1, 1, .5);
  // Lack: Druck, darunter ein Hauch Holzmaserung, an den Kanten dünner. Die Schnittkanten zeigen das blanke Holz
  const LACK = `uniform sampler2D uHolz, uNa, uNk, uPutz; uniform vec2 uNz; uniform vec3 uNg, uNf, uNo, uLack; uniform float uGelb; ${FEDER}
    vec4 holz_(vec3 p, float nr){ return texture2D(uHolz, vec2(p.x * .25 + nr * .373, p.y * .5 + p.z * 1.6 + nr * .217)); }`;
  const zoll = new Group(); zoll.matrixAutoUpdate = false; sz.add(zoll); const glied = blatt.map(({ t }, i) => {
    const o = new Group(), W = { uHolz: { value: stoff.holz }, uPutz: { value: stoff.putz }, ...DRUCK, uNo: { value: NAME.has(i) ? new Vector3(BR * (i === 9 ? -.078 : -.18), i === 9 ? .53 : 1, KOPF.has(i) ? -1 : 1) : new Vector3(0, 0, 0) } }; RICHTUNG[i] = W.uNo.value;
    const lack = besonnt(new MeshPhysicalMaterial({ map: t, roughness: .46, clearcoat: .55, clearcoatRoughness: .24 }), { nr: i, werte: W, name: 'lack', kopf: LACK,
      // Erst der Lack, dann deckend der Druck: Blau bleibt auch auf Gelb blau
      farbe: `diffuseColor.rgb *= mix(vec3(1.), uLack, uGelb); { if (uNo.y > 0.) { vec2 q_ = (vec2(vMapUv.x * ${f4(1 + 2 * UE)} - ${f4(.5 + UE)}, (vMapUv.y - .5) * ${f4(BR)}) - vec2(0., uNo.x)) * uNo.z / uNo.y, t_ = vec2(q_.x / ${f4(NB)}, q_.y / ${f4(NH)}) + .5, i_ = step(abs(t_ - .5), vec2(.5)); float a_ = texture2D(uNa, t_).g * uNg.x, b_ = texture2D(uNk, vec2(t_.x, (t_.y + 8. - uNz.x) / 9.)).g * uNg.y + texture2D(uNk, vec2(t_.x, (t_.y + 8. - uNz.y) / 9.)).g * uNg.z; diffuseColor.rgb = mix(diffuseColor.rgb, a_ > b_ ? uNf : vec3(.552, .0070, .0037), clamp(a_ + b_, 0., 1.) * i_.x * i_.y); }
        vec4 h_ = holz_(vLo, float(uNr)); diffuseColor.rgb *= .975 + (h_.a - .55) * .11; float r_ = ${f4(BR / 2)} - abs(vLo.y), z_ = texture2D(uPutz, vLo.xy * vec2(2.1, 3.7) + float(uNr) * .31).b; diffuseColor.rgb = mix(diffuseColor.rgb, h_.rgb * .92, smoothstep(.0085, .003, r_ + (z_ - .35) * .012) * .55); }`,
      ober: `normal = normalize(normal + (normalize(vTa) * (texture2D(uPutz, vLo.xy * 1.7 + float(uNr) * .19).r - .5) + normalize(vBi) * (texture2D(uPutz, vLo.xy * 1.7 + float(uNr) * .19).g - .5)) * .035); nonPerturbedNormal = normal;` });
    const kante = besonnt(new MeshStandardMaterial({ roughness: .62 }), { nr: i, werte: W, name: 'kante', kopf: LACK, farbe: `{ vec4 h_ = holz_(vLo, float(uNr)); vec3 l_ = mix(vec3(.955, .915, .82), uLack, uGelb); float e_ = smoothstep(${f4(DI / 2 - .0068)}, ${f4(DI / 2 - .0045)}, abs(vLo.z) + (h_.a - .5) * .003); diffuseColor.rgb = mix(h_.rgb * vec3(.97, .92, .84), l_ * .96, e_); }` });
    const messing = besonnt(new MeshStandardMaterial({ color: '#edc067', metalness: 1, roughness: .34, envMapIntensity: 1.6 }), { nr: i, name: 'messing', kopf: FEDER, ober: SCHLIFF, nachher: 'outgoingLight += vec3(1., .86, .56) * ho_ * (.05 + .36 * fr_);' });
    o.add(new Mesh(LEISTEN[i === 0 ? 0 : i === 9 ? 2 : 1], [lack, kante]));
    for (const x of [-.5, .5]) for (const u of [1, -1]) { if ((!i && x < 0) || (i === 9 && x > 0)) continue; const g = new Group(); g.position.set(x, 0, u * DI / 2); g.rotation.set(u < 0 ? Math.PI : 0, 0, x > 0 ? Math.PI : 0); g.add(new Mesh(lasche, messing)); for (const [f, h] of [[niet, .003], [ring, .0034], [kerbe, .0034]]) { const n = new Mesh(f, messing); n.position.z = h; g.add(n); } o.add(g); }
    zoll.add(o); return o;
  });
  return { zoll, glied, blatt, eigen, fremd, skalen, kopf, zeile, drucken: (name) => zeile(eigen, name) };
}

/** Zimmermannsbleistift: flacher Achtkant, rot lackiert, mit dem Messer gespitzt */
export function stift(stoff) {
  const o = new Group(), ki = keins(); o.userData.ki = ki; const L = 1.25, q = [[-.062, -.018], [-.034, -.036], [.034, -.036], [.062, -.018], [.062, .018], [.034, .036], [-.034, .036], [-.062, .018]];
  const teil = (ringe, mat) => { const p = [], ix = []; for (let s = 0; s < ringe.length - 1; s++) for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, [x0, a0, b0] = ringe[s], [x1, a1, b1] = ringe[s + 1], v = (x, a, b, k) => [x + .06, q[k][0] * a, q[k][1] * b], n = p.length / 3; p.push(...v(x0, a0, b0, i), ...v(x0, a0, b0, j), ...v(x1, a1, b1, j), ...v(x1, a1, b1, i)); ix.push(n, n + 2, n + 1, n, n + 3, n + 2); } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.setIndex(ix); g.computeVertexNormals(); mat.side = 2; o.add(new Mesh(g, mat)); };
  const holz = besonnt(new MeshStandardMaterial({ color: '#ffffff', roughness: .72 }), { ki, name: 'spitze', werte: { uHolz: { value: stoff.holz } }, kopf: 'uniform sampler2D uHolz;', farbe: 'diffuseColor.rgb = texture2D(uHolz, vec2(vLo.x * .3, vLo.y * .9 + vLo.z * .6 + .4)).rgb * vec3(1.10, 1.02, .90);' });
  teil([[-L / 2, 1, 1], [L / 2 - .24, 1, 1]], besonnt(new MeshPhysicalMaterial({ color: '#b8150d', roughness: .42, clearcoat: .6, clearcoatRoughness: .22 }), { ki, name: 'rot' }));
  teil([[-L / 2, 0, 0], [-L / 2, .985, .985]], holz); teil([[L / 2 - .24, .985, .985], [L / 2 - .05, .34, .42]], holz); teil([[L / 2 - .05, .34, .42], [L / 2, .16, .2], [L / 2, 0, 0]], besonnt(new MeshStandardMaterial({ color: '#2b2a2b', roughness: .42, metalness: .35 }), { ki, name: 'mine' }));
  o.halb = [.505, .062, .036]; o.mitte = [-.12, 0, 0]; o.stufen = [[.433, .048, .050, .030], [.527, .046, .032, .021], [.596, .023, .013, .010]]; return o;      // Schatten: Schaft und drei Stufen für die Spitze
}
/** Schreinerwinkel: Anschlag aus Buche mit Messingnieten, Zunge aus Stahl mit geätzter Skala */
export function winkel(stoff) {
  const l = Object.assign(document.createElement('canvas'), { width: 128, height: 1024 }), c = l.getContext('2d'); c.fillStyle = '#c9cac8'; c.fillRect(0, 0, 128, 1024); for (let i = 0; i < 220; i++) { c.fillStyle = `rgba(${i % 2 ? '255,255,255' : '90,92,94'},${.05 + (i * 37 % 11) / 130})`; c.fillRect((i * 61) % 128, 0, 1, 1024); } c.fillStyle = '#26282a'; c.font = '700 30px Mass'; c.textAlign = 'center'; for (let m = 0; m <= 170; m++) { const y = 1024 - m * 6; c.fillRect(0, y, m % 10 ? m % 5 ? 20 : 30 : 40, 1.6); if (m % 10 === 0 && m) c.fillText(m / 10, 68, y + 11); }
  const t = new CanvasTexture(l); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; const ki1 = keins(), ki2 = keins();
  const a = new Group(), ab = new Mesh(new BoxGeometry(1.1, .22, .11), besonnt(new MeshPhysicalMaterial({ roughness: .5, clearcoat: .35, clearcoatRoughness: .3 }), { ki: ki1, name: 'anschlag', werte: { uHolz: { value: stoff.holz } }, kopf: 'uniform sampler2D uHolz;', farbe: 'diffuseColor.rgb = texture2D(uHolz, vec2(vLo.x * .25, vLo.y + vLo.z + .7)).rgb * vec3(.62, .40, .26);' })), z = new Mesh(new BoxGeometry(.21, 1.7, .02), besonnt(new MeshStandardMaterial({ map: t, metalness: .55, roughness: .42 }), { ki: ki2, name: 'zunge' })); a.add(ab);
  const messing = besonnt(new MeshStandardMaterial({ color: '#edc067', metalness: 1, roughness: .32, envMapIntensity: 1.5 }), { ki: ki1, name: 'messing', kopf: FEDER, ober: SCHLIFF, nachher: 'outgoingLight += vec3(1., .86, .56) * ho_ * (.05 + .36 * fr_);' }), kopf = new SphereGeometry(.0215, 28, 12, 0, TAU, 0, Math.PI / 2); kopf.rotateX(Math.PI / 2); kopf.scale(1, 1, .5); for (const x of [-.44, -.32]) { const n = new Mesh(kopf, messing); n.position.set(x, 0, .055); a.add(n); } a.userData.ki = ki1; z.userData.ki = ki2; return [a, z];
}
/** Sechskantmutter: der Punkt unter dem Fragezeichen */
export function mutter() { const s = new Shape(), R = .27, loch = new Path(); for (let i = 0; i < 6; i++) s[i ? 'lineTo' : 'moveTo'](Math.cos(i * Math.PI / 3) * R, Math.sin(i * Math.PI / 3) * R); s.closePath(); loch.absarc(0, 0, .145, 0, TAU, true); s.holes.push(loch); const ki = keins(), m = new Mesh(new ExtrudeGeometry(s, { depth: .15, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelOffset: -.02, bevelSegments: 4, curveSegments: 40 }).translate(0, 0, -.075), besonnt(new MeshStandardMaterial({ color: '#edc067', metalness: 1, roughness: .34, envMapIntensity: 1.5 }), { ki, name: 'mutter' })); m.userData.ki = ki; return m; }

const leer = new Texture(Object.assign(document.createElement('canvas'), { width: 2, height: 2 }));
const TVS = 'varying vec3 vP; varying vec2 vU; varying float vO; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vU = uv; vO = normal.z; gl_Position = projectionMatrix * viewMatrix * w; }';
/** Bedrucktes Blatt: Startseite eines Kunden. uAus: wie viel der Höhe zu sehen ist, uVon: ab wo (0 = oben) */
export function tafel(img, b, h, tiefe = .016) {
  const ki = keins(), u = { ...GEM, uKi: ki, uBild: { value: leer }, uDa: { value: 0 }, uAus: { value: 1 }, uVon: { value: 0 } }, m = new Mesh(new BoxGeometry(b, h, tiefe), new ShaderMaterial({ uniforms: u, vertexShader: TVS,
    fragmentShader: `varying vec3 vP; varying vec2 vU; varying float vO; uniform ivec2 uKi; uniform sampler2D uBild; uniform float uDa, uAus, uVon; ${LICHT}
    void main(){ vec2 li = licht(vP, -1, uKi); float s = li.x * fenster(vP), o = step(.5, vO); vec3 c = mix(vec3(.86, .82, .72), mix(vec3(.93, .91, .86), texture2D(uBild, vec2(vU.x, 1. - uVon - (1. - vU.y) * uAus)).rgb, uDa), o);
      c *= mix(vec3(.62, .57, .50), mix(vec3(1.), vec3(1., .95, .86), uWarm), s) * (1. - .26 * exp(-li.y * 18.) * o); gl_FragColor = vec4(c, 1.);
      #include <colorspace_fragment>
    }` })); m.userData = { ki, img, u }; return m;
}
/** Die Skizze des Besuchers: ein Plakat, das sich im Rahmen von oben nach unten abrollt. uAb: 0 aufgerollt, 1 ganz offen */
export function plakat(t, b, h) {
  const ki = keins(), u = { ...GEM, uKi: ki, uBild: { value: t }, uAb: { value: 0 }, uHoehe: { value: h } }, blatt = new Mesh(new PlaneGeometry(b, h), new ShaderMaterial({ uniforms: u, vertexShader: TVS,
    fragmentShader: `varying vec3 vP; varying vec2 vU; varying float vO; uniform ivec2 uKi; uniform sampler2D uBild; uniform float uAb, uHoehe; ${LICHT}
    void main(){ float r = (vU.y - (1. - uAb)) * uHoehe; if (r < 0.) discard; vec2 li = licht(vP, -1, uKi); float s = mix(.72, 1., li.x);
      vec3 c = texture2D(uBild, vU).rgb * mix(vec3(.80, .77, .72), vec3(1.), s) * (1. - .20 * exp(-li.y * 22.)); c *= 1. - .42 * exp(-r * 22.) * step(uAb, .995); gl_FragColor = vec4(c, 1.);
      #include <colorspace_fragment>
    }` }));
  const rolle = new Mesh(new CylinderGeometry(.052, .052, b, 40, 1), besonnt(new MeshStandardMaterial({ color: '#f3ead6', roughness: .8 }), { ki, name: 'rolle' })); rolle.rotation.z = Math.PI / 2; const o = new Group(); o.add(blatt, rolle); o.userData = { ki, u, blatt, rolle };
  o.stelle = (ab) => { u.uAb.value = ab; blatt.visible = ab > .001; rolle.visible = ab > .001 && ab < .999; rolle.position.set(0, h / 2 - ab * h - .01, .05); rolle.rotation.x = 0; }; return o;
}
/** Zaur steht freigestellt hinter dem Rahmen. Zu sehen ist er nur innerhalb des Zollstocks (uEck: dessen elf Ecken), so zieht ihn der Rahmen beim Aufklappen auf. Seinen Schatten rechnet die Wand aus demselben Bild */
export function mensch(img) {
  const u = { uBild: { value: leer }, uDa: { value: 0 }, uWarm: GEM.uWarm, uEck: { value: Array.from({ length: N + 1 }, () => new Vector2()) } }, m = new Mesh(new PlaneGeometry(+MB, +MH), new ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vU, vL; void main(){ vU = uv; vL = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 vU, vL; uniform sampler2D uBild; uniform float uDa, uWarm; uniform vec2 uEck[${N + 1}];
    bool innen(vec2 p){ bool i = false; for (int k = 0; k <= ${N}; k++) { vec2 a = uEck[k], b = uEck[k == 0 ? ${N} : k - 1]; if ((a.y > p.y) != (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) i = !i; } return i; }
    void main(){ if (!innen(vL)) discard; vec4 b = texture2D(uBild, vU); gl_FragColor = vec4(b.rgb * mix(vec3(1.), vec3(1.06, .97, .86), uWarm), b.a * uDa);
      #include <colorspace_fragment>
    }` })); m.userData = { img, u }; return m;
}
