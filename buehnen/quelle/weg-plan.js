// Richtung A: Abschnitte der Seite und die Kamera dazu. Jeder Abschnitt hat eine Kamerafahrt (p 0..1), zwischen zwei Abschnitten liegt ein Uebergang.
export const klemm = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, t) => a + (b - a) * t;
export const weich = (t) => { t = klemm(t); return t * t * t * (t * (t * 6 - 15) + 10); };
/** Wie weich, aber gleichmaessiger: in der Mitte nicht so schnell */
export const sacht = (t) => { t = klemm(t); return t * t * (3 - 2 * t); };
/** sanfter Anlauf und Auslauf zwischen a und b */
export const rampe = (a, b, v) => weich((v - a) / (b - a));
/** Gleichmaessige Fahrt mit Anlauf (Anteil a) und Auslauf (Anteil b): in der Mitte kaum schneller als im Schnitt */
export const gleiten = (t, a = .3, b = .3) => { t = klemm(t); const v = 1 / (1 - (a + b) / 2); return t < a ? v * t * t / 2 / a : t > 1 - b ? 1 - v * (1 - t) ** 2 / 2 / b : v * (t - a / 2); };
/** Schiene durch Stuetzstellen: V an den Rollhoehen Y. Sie schwingt nie ueber (Fritsch und Carlson), an den Halten ist sie nur k-mal so schnell wie im Schnitt, an beiden Enden steht sie. Dieselbe Rechnung wie in regie.js */
export function schiene(Y, V, k) {
  const n = Y.length - 1, h = [], s = [], m = V.map(() => 0); for (let i = 0; i < n; i++) { h[i] = Y[i + 1] - Y[i] || 1; s[i] = (V[i + 1] - V[i]) / h[i]; }
  for (let i = 1; i < n; i++) if (s[i - 1] * s[i] > 0) { const a = 2 * h[i] + h[i - 1], b = h[i] + 2 * h[i - 1]; m[i] = k * (a + b) / (a / s[i - 1] + b / s[i]); }
  return (y) => { y = klemm(y, Y[0], Y[n]); let j = 0; while (j < n - 1 && y > Y[j + 1]) j++; const t = (y - Y[j]) / h[j], q = 1 - t; return V[j] * (1 + 2 * t) * q * q + m[j] * t * q * q * h[j] + V[j + 1] * t * t * (3 - 2 * t) - m[j + 1] * t * t * q * h[j]; };
}

/** Zwei Kamerablicke mischen: Ort gerade, Blickrichtung ueber den Winkel. So schwenkt die Kamera, statt durch das Ziel zu kippen */
export function mische(a, b, t, bogen = 0) {
  const r = {}; for (const k in b) r[k] = mix(a[k], b[k], t);
  const richt = (v) => { const x = v.zx - v.x, y = v.zy - v.y, z = v.zz - v.z; return [Math.atan2(x, z), Math.atan2(y, Math.hypot(x, z)), Math.hypot(x, y, z)]; };
  const [ga, na, la] = richt(a), [gb, nb, lb] = richt(b); const d = Math.atan2(Math.sin(gb - ga), Math.cos(gb - ga)), g = ga + d * t, n = mix(na, nb, t), l = mix(la, lb, t);
  r.y += Math.sin(klemm(t) * Math.PI) * bogen;
  r.zx = r.x + Math.sin(g) * Math.cos(n) * l; r.zy = r.y + Math.sin(n) * l; r.zz = r.z + Math.cos(g) * Math.cos(n) * l; return r;
}

export class Plan {
  /** Uebergang nach einem Abschnitt: [bis hierhin steht der alte Text, ab hier der neue, ab hier zaehlt die neue Station]. Dazwischen gehoert das Bild der Kamera, damit kein Text vor seinem Motiv da ist.
   *  Haelt dort jemand an, kommt der Text der naeheren Station trotzdem (weg.js, halt).
   *  Die Zeiten sind so gewaehlt, dass eine Textkarte nie auf einem Motiv liegt. Hochkant liegt sie woanders, deshalb gibt es dort eigene Zeiten.
   *  Der Text der Kunden ist auf die Wand gedruckt und faehrt mit ihr aus dem Bild */
  zeiten(hoch) { this.wechsel = { start: [.12, .60, .30], netz: [.14, .46, .24], ...(hoch ? { kunden: [.80, .84, .80], preis: [.14, .84, .55], fahrt: [.40, .88, .62] } : { kunden: [.82, .84, .82], preis: [.14, .62, .22], fahrt: [.50, .92, .84] }) }; }
  /** sel: Abschnitte mit data-blick. blick(name, p, y) liefert die Kamera, zwischen(a, b, t, y) die Kamera in einem Uebergang */
  constructor(sel, blick, zwischen, ruhig = false) {
    this.ab = [...document.querySelectorAll(sel)].map((e) => ({ e, name: e.dataset.blick })); this.blick = blick; this.zwischen = zwischen; this.ruhig = ruhig; this.jetzt = { name: this.ab[0].name, p: 0, i: 0, t: 0 }; this.zeiten(false); this.messen();
    // Tastatur: Kommt der Fokus in einen Abschnitt, der gerade nicht zu sehen ist, faehrt die Seite dorthin
    for (const a of this.ab) a.e.addEventListener('focusin', (ev) => { if ((!a.e.hasAttribute('data-jetzt') || scrollY > a.bis + innerHeight * .3) && ev.target.matches(':focus-visible')) scrollTo({ top: a.von + (a.bis - a.von) * .3, behavior: 'instant' }); });
  }
  /** von und bis: Hier steht die Kamera vor dieser Station. Der Innenabstand oben und unten (--vor und --nach in weg.css) gehoert schon zum Uebergang.
   *  hoehe ist 100svh, gemessen am ersten Textfeld. innerHeight taugt nicht: Klappt am Handy die Adressleiste ein, spraenge das Bild */
  messen() { this.hoehe = this.ab[0].e.querySelector('.fest')?.offsetHeight || innerHeight; for (const a of this.ab) { const r = a.e.getBoundingClientRect(), s = getComputedStyle(a.e); a.von = r.top + scrollY + (parseFloat(s.paddingTop) || 0); a.bis = Math.max(a.von, r.bottom + scrollY - (parseFloat(s.paddingBottom) || 0) - this.hoehe); } }
  /** Was liegt auf der Rollhoehe y? name und i: die naehere Station, p: Anteil darin, t: Anteil des Uebergangs (0 heisst: Station steht), stumm: Hier gehoert das Bild der Kamera allein */
  ort(y) {
    const ab = this.ab;
    for (let i = 0; i < ab.length; i++) {
      const a = ab[i], n = ab[i + 1]; if (y <= a.bis || !n) return { name: a.name, p: klemm((y - a.von) / (a.bis - a.von || 1)), i, t: 0 };
      if (y < n.von) { const t = (y - a.bis) / (n.von - a.bis), [weg, da, mitte] = this.wechsel[a.name]; return t < mitte ? { name: a.name, p: 1, i, t, stumm: t > weg } : { name: n.name, p: 0, i: i + 1, t, stumm: t < da }; }
    }
  }
  /** Gegenstueck zu ort(): Rollhoehe einer gemerkten Stelle, auch wenn die Abschnitte inzwischen anders hoch sind */
  hin({ name, p, t }) { const i = this.ab.findIndex((a) => a.name === name), a = this.ab[i]; return !t ? mix(a.von, a.bis, p) : p ? mix(a.bis, this.ab[i + 1].von, t) : mix(this.ab[i - 1].bis, a.von, t); }
  bei(y) { const j = this.jetzt = this.ort(y); if (!j.t || this.ruhig) return this.blick(j.name, j.p, y); const v = j.p ? j.i : j.i - 1; return this.zwischen(this.ab[v].name, this.ab[v + 1].name, j.t, y); }
  /** Der Text der aktuellen Station steht fest im Bild. Unterwegs ist er ausgeblendet, damit Bild und Text zusammenpassen. da: trotzdem zeigen, weil jemand hier anhaelt */
  texte(da) { const n = da || !this.jetzt.stumm ? this.jetzt.i : -1; if (n === this.text) return; this.text = n; this.ab.forEach((a, i) => a.e.toggleAttribute('data-jetzt', i === n)); }
}
