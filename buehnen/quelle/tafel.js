// Die Preistafel am Strassenrand, wie an der Tankstelle: blaues Leuchtfeld, drei Anzeigen mit Ziffern aus sieben Strichen. Reine Zeichenflaeche.
export const TAFEL = { b: 1000, h: 1960 };
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g', ' ': '' };
/** Ziffern von rechts nach links. an: leuchtet die Anzeige schon? Dunkle Striche bleiben schwach sichtbar, wie bei einer echten Anzeige */
function ziffern(g, t, rechts, oben, h, an) {
  const b = h * .54, d = h * .118, l = h * .16; let u = rechts;
  g.save(); g.transform(1, 0, -.07, 1, .07 * (oben + h), 0);
  for (const z of [...t].reverse()) {
    if (z === '.' || z === ',') { u += l * .5; g.fillStyle = an ? '#ffd84a' : '#171b21'; g.beginPath(); g.roundRect(u - d * 1.02, oben + h - d, d, d, d * .3); g.fill(); if (z === ',') { g.beginPath(); g.moveTo(u - d * .62, oben + h - d * .2); g.lineTo(u - d * .02, oben + h - d * .2); g.lineTo(u - d * .66, oben + h + d * .92); g.lineTo(u - d * 1.06, oben + h + d * .92); g.closePath(); g.fill(); } u -= d * 1.18; continue; }
    u -= b; const S = { a: [d * .55, 0, b - d * 1.1, d], b: [b - d, d * .55, d, h / 2 - d * .65], c: [b - d, h / 2 + d * .1, d, h / 2 - d * .65], d: [d * .55, h - d, b - d * 1.1, d], e: [0, h / 2 + d * .1, d, h / 2 - d * .65], f: [0, d * .55, d, h / 2 - d * .65], g: [d * .55, h / 2 - d / 2, b - d * 1.1, d] };
    for (const hell of [false, true]) for (const k of 'abcdefg') { const leuchtet = an && (SEG[z] || '').includes(k); if (leuchtet !== hell) continue; g.shadowColor = hell ? 'rgba(255,186,40,.55)' : 'transparent'; g.shadowBlur = hell ? h * .10 : 0; g.fillStyle = hell ? '#ffdc55' : '#171b21'; const q = S[k]; g.beginPath(); g.roundRect(u + q[0], oben + q[1], q[2], q[3], d * .34); g.fill(); }
    u -= l;
  }
  g.restore();
}
/** zeilen: [Name, Zahl, Einheit]. an: so viele Anzeigen leuchten schon */
export function preistafel(c, zeilen, { kopf = 'BrandWerkX', an = 99 } = {}) {
  const g = c.getContext('2d'), W = c.width, H = c.height, k = W / 1000, R = zeilen.length, rand = 50, oben = 262, luft = 34, h = (H / k - oben - rand - luft * (R - 1)) / R; g.save(); g.scale(k, k);
  const v = g.createRadialGradient(500, 700, 60, 500, 900, 1300); v.addColorStop(0, '#1c63c4'); v.addColorStop(.6, '#154fa6'); v.addColorStop(1, '#0f3a80'); g.fillStyle = v; g.fillRect(0, 0, 1000, H / k);      // von hinten beleuchtet: in der Mitte heller
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; let f = 176; do { g.font = `800 ${f}px "Sofia Sans"`; f -= 3; } while (g.measureText(kopf).width > 870); g.fillText(kopf, 500, 186);
  zeilen.forEach(([t, p, e], i) => {
    const Y = oben + i * (h + luft); g.fillStyle = '#07090c'; g.beginPath(); g.roundRect(rand, Y, 1000 - rand * 2, h, 26); g.fill(); g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 3; g.beginPath(); g.roundRect(rand + 1.5, Y + 1.5, 997 - rand * 2, h - 3, 25); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.80)'; g.textAlign = 'right'; g.font = '650 58px "Sofia Sans"'; g.fillText(e, 912, Y + 108); const frei = 912 - g.measureText(e).width - 40 - 92;
    g.fillStyle = '#fff'; g.textAlign = 'left'; let s = 98; do { g.font = `750 ${s}px "Sofia Sans"`; s -= 2; } while (g.measureText(t).width > frei && s > 40); g.fillText(t, 92, Y + 108);
    ziffern(g, p, 900, Y + 166, h - 166 - 56, i < an);
  }); g.restore();
}
