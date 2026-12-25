// Schilder kurz vor dem Hof: Hier steht, was im Preis drin ist. Je Mast zwei Tafeln uebereinander, alle in einer Reihe und genau von vorn, damit die Kamera nur seitlich vorbeifaehrt.
import { Mesh, Group } from 'three';
import { Teile, teilMat, FARBE } from './hof.js';
import { SPRACHE } from '#sprache';
export const SCHILD = { b: 11.4, h: 4.7, z: 2.2, luecke: .42 };

/** Schrift auf blauem Grund, weisser Rand mit runden Ecken wie auf der Autobahn */
function malen(c, gross, klein) {
  const x = c.getContext('2d'), B = c.width, H = c.height; x.lang = SPRACHE; x.fillStyle = '#eef1f3'; x.fillRect(0, 0, B, H); x.fillStyle = FARBE.blau; x.beginPath(); x.roundRect(H * .035, H * .035, B - H * .07, H * .93, H * .09); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  let g = H * .46; do { x.font = `850 ${g}px Schild`; g *= .97; } while (x.measureText(gross).width > B * .88); x.fillText(gross, B / 2, H * .55); let k = H * .20; do { x.font = `700 ${k}px "Sofia Sans"`; k *= .97; } while (x.measureText(klein).width > B * .88); x.fillText(klein, B / 2, H * .82);
}
export class Schilder {
  /** punkte: [[gross, klein], ...] in Lesereihenfolge, je zwei kommen an einen Mast, der erste oben */
  constructor(o, h, punkte) {
    this.o = o; this.h = h; const { b, h: ho, z, luecke } = SCHILD, paare = []; for (let i = 0; i < punkte.length; i += 2) paare.push(punkte.slice(i, i + 2));
    this.s = paare.map((paar) => {
      const T = new Teile(), G = new Group(), n = paar.length, oben = z + n * ho + (n - 1) * luecke; for (const q of [-b * .34, b * .34]) { T.quader(q, 0, -.26, .2, oben - .2, .2, '#7d848a', 7); T.stumpf(q, 0, -.26, 1.5, 1.4, .45, .45, .4, '#f3f7fc'); } T.stumpf(0, oben + .06, -.06, b + .1, .36, b - .3, .16, .18, '#f3f7fc');
      paar.forEach(([gross, klein], i) => { const u = z + (n - 1 - i) * (ho + luecke), c = Object.assign(document.createElement('canvas'), { width: 1024, height: Math.round(1024 * ho / b) }); malen(c, gross, klein); T.quader(0, u - .06, -.10, b + .12, ho + .12, .12, '#8d949a', 7); T.stumpf(0, u + ho + .06, -.06, b * .9, .26, b * .8, .12, .1, '#f3f7fc');
        const e = h.bildTafel(h.textur(c), 0, 0, 0, b, ho, 0, { leucht: 0 }); o.welt.remove(e); e.position.set(0, u + ho / 2, 0); e.material.fragmentShader = e.material.fragmentShader.replace('gl_FragColor = vec4(dunst(c, vW), 1.);', 'gl_FragColor = vec4(a * mix(.80, 1., schatten(vW, n)), 0.);'); G.add(e); });
      const k = new Mesh(T.geo(), teilMat(o, false)); k.frustumCulled = false; G.add(k); G.visible = false; o.welt.add(G); return { G };
    });
  }
  /** Nebeneinander in einer Reihe. orte: [[x, y], ...] auf der Karte, w Drehung, k Massstab */
  stellen(orte, w, k) { this.s.forEach((s, i) => { [s.x, s.y] = orte[i]; s.G.position.set(s.x, 0, -s.y); s.G.rotation.y = w; s.G.scale.setScalar(k); }); }
  zeigen(an) { for (const s of this.s) s.G.visible = an; }
}
