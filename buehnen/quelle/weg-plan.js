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

/** So viel Spiel hat jede Naht, davor und dahinter (Anteil der Fensterhoehe, am Handy 38 Pixel): Ein Finger, der genau auf der Grenze auf und ab wackelt, loest nichts aus */
const SPIEL = .045;

export class Plan {
  /** In jedem Uebergang liegt eine Naht (Anteil). Davor steht der alte Text, dahinter der neue: Ein Text, der einmal steht, bleibt stehen, bis der naechste kommt. So verschwindet keiner, um gleich wiederzukommen, und kein Halt ist ohne Worte.
   *  Sie liegt dort, wo die Textkarte am wenigsten vom Motiv verdeckt. Hochkant liegt die Karte woanders, deshalb gibt es dort eigene Zahlen.
   *  Zwischen den eigenen Wegen und der Kundenwand ist die Naht zugleich ein Schnitt (gewechselt) */
  zeiten(hoch) { this.naht = { start: .33, netz: .4, ...(hoch ? { kunden: .62, preis: .5, fahrt: .47 } : { kunden: .82, preis: .28, fahrt: .7 }) }; }
  /** sel: Abschnitte mit data-blick. blick(name, p, y) liefert die Kamera, zwischen(a, b, t, y) die Kamera in einem Uebergang */
  constructor(sel, blick, zwischen, ruhig = false) {
    this.ab = [...document.querySelectorAll(sel)].map((e) => ({ e, name: e.dataset.blick })); this.blick = blick; this.zwischen = zwischen; this.ruhig = ruhig; this.jetzt = { name: this.ab[0].name, p: 0, i: 0, t: 0 }; this.zeiten(false); this.messen();
    // Tastatur: Kommt der Fokus in einen Abschnitt, der gerade nicht zu sehen ist, faehrt die Seite dorthin. In der flachen Fassung steht alles untereinander, da rollt der Browser selbst
    for (const a of this.ab) a.e.addEventListener('focusin', (ev) => { if (document.documentElement.classList.contains('ohne3d')) return; if ((!a.e.hasAttribute('data-jetzt') || scrollY > a.bis + innerHeight * .15) && ev.target.matches(':focus-visible')) scrollTo({ top: a.von + (a.bis - a.von) * .3, behavior: 'instant' }); });
  }
  /** von und bis: Hier steht die Kamera vor dieser Station. Der Innenabstand oben und unten (--vor und --nach in weg.css) gehoert schon zum Uebergang.
   *  hoehe ist 100svh, gemessen am ersten Textfeld. innerHeight taugt nicht: Klappt am Handy die Adressleiste ein, spraenge das Bild */
  messen() { this.hoehe = this.ab[0].e.querySelector('.fest')?.offsetHeight || innerHeight; this.spiel = SPIEL * this.hoehe; for (const a of this.ab) { const r = a.e.getBoundingClientRect(), s = getComputedStyle(a.e); a.von = r.top + scrollY + (parseFloat(s.paddingTop) || 0); a.bis = Math.max(a.von, r.bottom + scrollY - (parseFloat(s.paddingBottom) || 0) - this.hoehe); } }
  /** Ist der Finger gerade ueber den Schnitt zur Kundenwand hinueber? Es zaehlt der Finger, nicht die weich nachlaufende Kamera: Sonst wird das Bild erst weiss, wenn man laengst steht */
  gewechselt(rh) { const a = this.ab[1], neu = rh > mix(a.bis, this.ab[2].von, this.naht.netz) + (a.nach ? -this.spiel : this.spiel), war = a.nach; a.nach = neu; return war !== undefined && war !== neu; }
  /** Was liegt auf der Rollhoehe y? name und i: die Station, deren Text dort steht, p: Anteil darin, t: Anteil des Uebergangs (0 heisst: Kamera steht davor). merken: auf welcher Seite der Naht der Besucher ist */
  ort(y, merken) {
    const ab = this.ab;
    for (let i = 0; i < ab.length; i++) {
      const a = ab[i], n = ab[i + 1]; if (y <= a.bis || !n) return { name: a.name, p: klemm((y - a.von) / (a.bis - a.von || 1)), i, t: 0 };
      if (y < n.von) { const w = n.von - a.bis, t = (y - a.bis) / w, nach = i === 1 && a.nach !== undefined ? a.nach : t > this.naht[a.name] + (a.nach ? -this.spiel : this.spiel) / w; if (merken) a.nach = nach; return nach ? { name: n.name, p: 0, i: i + 1, t } : { name: a.name, p: 1, i, t }; }
    }
  }
  /** Gegenstueck zu ort(): Rollhoehe einer gemerkten Stelle, auch wenn die Abschnitte inzwischen anders hoch sind */
  hin({ name, p, t }) { const i = this.ab.findIndex((a) => a.name === name), a = this.ab[i]; return !t ? mix(a.von, a.bis, p) : p ? mix(a.bis, this.ab[i + 1].von, t) : mix(this.ab[i - 1].bis, a.von, t); }
  /** u sagt zwischen(), auf welcher Seite der Naht die Kamera ist: 0..1 davor, 1..2 dahinter. Das Spiel zaehlt mit, sonst stuende die Kamera kurz vor dem Schnitt still */
  bei(y) { const j = this.jetzt = this.ort(y, true); if (!j.t || this.ruhig) return this.blick(j.name, j.p, y); const v = j.p ? j.i : j.i - 1, a = this.ab[v], n = this.ab[v + 1], s = this.naht[a.name], d = this.spiel / (n.von - a.bis), u = j.p ? Math.min(1, j.t / (s + d)) : 1 + klemm((j.t - s + d) / (1 - s + d), 1e-6); return this.zwischen(a.name, n.name, j.t, y, u); }
  /** Der Text der aktuellen Station steht fest im Bild */
  texte() { const n = this.jetzt.i; if (n === this.text) return; this.text = n; this.ab.forEach((a, i) => a.e.toggleAttribute('data-jetzt', i === n)); }
}
