// Regie fuer „Licht an“: Abschnitte, zwei Buehnen (s = Strasse, n = Nachtbild) und die Wege dazwischen.
// Die Strasse ist EINE Fahrt auf Schienen: Blickpunkt auf der Hausfront, Abstand und Winkel laufen glatt durch alle Stationen, ohne Halt, ohne Vor und Zurueck. Die Seite rollt nie von selbst.
import { klemm, mix, weich } from './strasse.js';
export const mische = (a, b, t) => { const r = {}; for (const k in a) r[k] = mix(a[k], b[k] ?? a[k], t); return r; };
const sacht = (t) => { t = klemm(t); return t * t * (3 - 2 * t); };
/** Heranfahren in gleichen Verhaeltnissen statt in gleichen Metern: Sonst rast das Bild am Ende, je naeher das Haus kommt. Der Blickpunkt wandert im selben Mass mit */
const heran = (a, b, e) => {
  const da = a.z / Math.cos(a.dreh), db = b.z / Math.cos(b.dreh), d = da * (db / da) ** e, q = Math.abs(da - db) < .05 ? 1 - e : (d - db) / (da - db), r = mische(a, b, e), px = mix(b.x - b.z * Math.tan(b.dreh), a.x - a.z * Math.tan(a.dreh), q);
  r.x = px + d * Math.sin(r.dreh); r.z = d * Math.cos(r.dreh); r.y = mix(b.y, a.y, q); return r;
};
/** Vor einem Laden faehrt die Kamera langsamer als im Schnitt (Anteil), bleibt aber nie stehen */
const BREMSE = .5;
/** Am hohen Bildschirm gleitet sie langsam vorbei, solange die Website des Ladens ganz im Bild steht (gleitet in licht.js), und faehrt dann zuegig zum naechsten. ANLAUF: Anteil dieser Fahrt zum Beschleunigen und noch einmal zum Bremsen, dazwischen laeuft das Bild gleichmaessig */
export const ANLAUF = .28;
/** Zuegige Fahrt von 0 nach 1. v0 und v1: Tempo an beiden Enden, 1 ist das Tempo im Schnitt */
const zuegig = (t, v0, v1, r = ANLAUF) => { const V = (1 - r * (v0 + v1) / 2) / (1 - r), q = 1 - t; return t < r ? t * (v0 + (V - v0) * t / (2 * r)) : q < r ? 1 - q * (v1 + (V - v1) * q / (2 * r)) : r * (v0 + V) / 2 + V * (t - r); };
/** An dieser Stelle des Wegs wird aus der Strasse die Stadt von oben. Die Ueberblendung selbst laeuft nach der Uhr (licht.js): Haengt sie am Rollen, stehen beim Anhalten zwei Bilder uebereinander */
const NACHT = .33;
/** Steigungen an den Stuetzstellen, damit nichts ueberschwingt und nirgends ein Ruck entsteht (Fritsch und Carlson). An beiden Enden steht die Kamera */
function steigungen(Y, V, k) {
  const h = [], s = [], m = V.map(() => 0); for (let i = 0; i < Y.length - 1; i++) { h[i] = Y[i + 1] - Y[i]; s[i] = (V[i + 1] - V[i]) / h[i]; }
  for (let i = 1; i < h.length; i++) if (s[i - 1] * s[i] > 0) { const a = 2 * h[i] + h[i - 1], b = h[i] + 2 * h[i - 1]; m[i] = k * (a + b) / (a / s[i - 1] + b / s[i]); }
  return m;
}
/** Wert der Kurve im Stueck j bei t (Hermite) */
const kurve = (V, m, j, h, t) => { const q = 1 - t; return V[j] * (1 + 2 * t) * q * q + m[j] * t * q * q * h + V[j + 1] * t * t * (3 - 2 * t) - m[j + 1] * t * t * q * h; };
export class Regie {
  /** blick(name, p) liefert die Kamera eines Abschnitts, himmel() den Nachtblick in den Himmel. schiene: Abschnitt -> Anteile, an denen eine Stuetzstelle liegt.
   *  gleitet(Abschnitt, Rollweg bis zum naechsten) sagt, wie viel davon die Kamera langsam an ihm vorbeigleitet, 0 heisst: gar nicht.
   *  wechsel(von, nach) sagt, wo der Text wechselt: eine Frage an die Kamera, die unterwegs von ja auf nein springt. Bei zwei Fragen geht der alte Text mit der ersten, und der neue kommt mit der zweiten */
  constructor(sel, { blick, himmel, schiene, gleitet, wechsel, ruhig }) {
    Object.assign(this, { blick, himmel, schiene, gleitet, wechsel, ruhig }); this.ab = [...document.querySelectorAll(sel)].map((e) => ({ e, name: e.dataset.szene, b: e.dataset.buehne || 's', schnitt: e.hasAttribute('data-schnitt') })); this.name = this.ab[0].name; this.p = 0; this.text = null; this.messen();
    for (const a of this.ab) a.e.addEventListener('focusin', (ev) => { if (!a.e.hasAttribute('data-jetzt') && ev.target.matches(':focus-visible') && !document.documentElement.classList.contains('ohne3d')) scrollTo({ top: a.von + (a.bis - a.von) * .3, behavior: 'instant' }); });
  }
  /** hoehe ist 100svh, gemessen am ersten Textfeld. innerHeight taugt hier nicht: Klappt am Handy die Adressleiste ein, wird es groesser, und die Kamera spraenge mitten im Rollen */
  messen() { this.hoehe = this.ab[0].e.querySelector('.fest')?.getBoundingClientRect().height || innerHeight; for (const a of this.ab) { const r = a.e.getBoundingClientRect(); a.von = r.top + scrollY; a.bis = Math.max(a.von, a.von + r.height - this.hoehe); } this.gleis = null; }
  /** y -> { s, n: Kameras der sichtbaren Buehnen, blende: 0 Strasse oder 1 Nacht, zeigt: Nummer des Textes oder -1 } */
  bei(y) {
    const ab = this.ab, G = this.gleis ||= this._gleis(); if (y >= G.Y[0] && y <= G.Y.at(-1)) return this._faehrt(y, G); if (y < ab[1].von && !this.ruhig) return this._anfang(Math.max(0, y));
    for (let i = 0; i < ab.length; i++) {
      const a = ab[i], n = ab[i + 1]; if (y <= a.bis || !n) { this.name = a.name; this.p = klemm((y - a.von) / (a.bis - a.von || 1)); return this._eine(a, this.p, i); } if (y >= n.von) continue;
      if (n.schnitt) { const vor = y < (a.bis + n.von) / 2; this.name = vor ? a.name : n.name; this.p = +vor; return vor ? this._eine(a, 1, i) : this._eine(n, 0, i + 1); }      // dazwischen liegt das helle Blatt: dahinter wird umgebaut
      const w = n.von - a.bis, t = (y - a.bis) / w, vor = a.b === n.b ? t < .5 : t < NACHT + (this.nachts ? -14 : 14) / w; this.nachts = a.b === n.b ? a.b === 'n' : !vor; this.name = vor ? a.name : n.name; this.p = +vor; if (this.ruhig) return vor ? this._eine(a, 1, i) : this._eine(n, 0, i + 1);
      const A = this.blick(a.name, this._ort(a, 1)), Z = this.blick(n.name, this._ort(n, 0));
      if (n.name === 'preis') { const r = vor ? A : Z; return { s: { ...r, z: r.z + (vor ? -1.1 * sacht(t * 2) : 1.4 * (1 - sacht(t * 2 - 1))) }, blende: 0, zeigt: vor ? i : i + 1 }; }      // vom eigenen Laden zum Anfang der Strasse: ein Schnitt wie im Film, keine Fahrt an allen Haeusern vorbei
      if (a.b === n.b) { const e = sacht(t), r = a.b === 'n' ? mische(A, Z, e) : heran(A, Z, e); if (a.b === 'n') r.y += Math.sin(Math.PI * e) * 10; return { [a.b]: r, blende: +(a.b === 'n'), zeigt: vor ? i : i + 1 }; }
      const u = sacht(t / .7), H = { ...this.himmel(), hoch: Z.hoch }, v = weich((t - .2) / .8);      // ein Stueck zurueck, dabei wird aus der Strasse die Stadt von oben. Hoch geht es dabei nicht: Beim Steigen laeuft das Bild gegen den Finger
      return { s: { ...A, z: A.z * (1 + .16 * u), unten: A.unten * (1 - u), seite: A.seite * (1 - u), rechts: A.rechts * (1 - u) }, n: mische(H, Z, v), blende: +!vor, zeigt: vor ? i : i + 1 };
    }
  }
  /** Vom Kopf zur eigenen Skizze. Die Fahrt beginnt mit dem ersten Pixel: Bewegt sich beim ersten Rollen nichts, wirkt die Seite, als haenge sie */
  _anfang(y) {
    const [a, n] = this.ab, t = y / n.von, e = .6 * t * (1 - t) ** 2 + t * t * (3 - 2 * t), vor = t < .45; this.name = vor ? a.name : n.name; this.p = vor ? klemm(y / (a.bis || 1)) : 0; this.nachts = false;
    return { [a.b]: heran(this.blick(a.name, 0), this.blick(n.name, this._ort(n, 0)), e), blende: 0, zeigt: +!vor };
  }
  /** Stuetzstellen der Fahrt: px = Blickpunkt auf der Hausfront (m), d = Abstand, w = Winkel. T: je Stueck, bis wohin der alte Text steht und ab wo der neue */
  _gleis() {
    const P = []; this.ab.forEach((a, i) => {
      const S = this.schiene[a.name], l = a.bis - a.von; if (!S) return; const g = a.gleitet = this.gleitet(a, (this.ab[i + 1]?.von ?? a.bis) - a.von);
      for (const [y, p] of g ? [[0, 0], [g, 1]] : (l > 2 ? S : S.slice(-1)).map((p) => [p * l, p])) { const K = { ...this.blick(a.name, p) }; K.w = K.dreh; K.d = K.z / Math.cos(K.w); K.px = K.x - K.z * Math.tan(K.w); P.push({ y: a.von + y, a, i, K }); }
    });
    const Y = P.map((q) => q.y), B = {}; for (const k in P[0].K) { const V = P.map((q) => q.K[k] ?? 0), m = steigungen(Y, V, k === 'px' ? BREMSE : 1); B[k] = [V, m]; P.forEach((A, j) => { if (A.a.gleitet && P[j + 1]?.i === A.i) { m[j] = (V[j + 1] - V[j]) / (Y[j + 1] - Y[j]); m[j + 1] = P[j + 2] ? m[j] : 0; } }); }
    const F = P.slice(1).map((Z, j) => { const A = P[j], [V, m] = B.px, q = (Y[j + 1] - Y[j]) / (V[j + 1] - V[j]); return A.a.gleitet && A.i !== Z.i ? [klemm(m[j] * q), klemm(m[j + 1] * q)] : null; }), G = { P, Y, B, F };
    const T = P.slice(1).map((Z, j) => {
      const A = P[j]; if (A.i === Z.i) return [2, 2]; const bis = (noch) => { let u = 0, o = 1; for (let n = 0; n < 20; n++) { const t = (u + o) / 2; noch(this._kamera(G, j, t), t) ? u = t : o = t; } return Math.min(u, .94); }, w = this.wechsel(A.a.name, Z.a.name).map(bis); return [w[0], Math.max(...w)];
    });
    G.T = T; return G;
  }
  _kamera({ Y, B, F }, j, t) { const K = {}, h = Y[j + 1] - Y[j], e = F[j] && zuegig(t, ...F[j]); for (const k in B) K[k] = F[j] ? mix(B[k][0][j], B[k][0][j + 1], e) : kurve(...B[k], j, h, t); K.dreh = K.w; K.x = K.px + K.d * Math.sin(K.w); K.z = K.d * Math.cos(K.w); return K; }
  /** Der Text eines Ladens steht, bis der des naechsten kommt: Dazwischen wird das Bild nie leer. 7 Pixel Spiel, damit er genau auf der Grenze nicht hin und her springt */
  _faehrt(y, G) {
    const { P, Y, T } = G; let j = 0; while (j < Y.length - 2 && y >= Y[j + 1]) j++; const A = P[j], Z = P[j + 1], h = Y[j + 1] - Y[j], t = klemm((y - Y[j]) / h), s = 7 / h * (this.text === A.i ? 1 : this.text === Z.i ? -1 : 0), aus = T[j][0] + s, neu = T[j][1] + s, vor = t < (aus + neu) / 2, N = vor ? A : Z;
    this.name = N.a.name; this.p = klemm((y - N.a.von) / (N.a.bis - N.a.von || 1)); if (this.ruhig) return this._eine(N.a, this.schiene[N.a.name].length > 1 ? Math.round(this.p) : N.a.gleitet ? .5 : 0, N.i);
    return { s: this._kamera(G, j, t), blende: 0, zeigt: t < aus ? A.i : t >= neu ? Z.i : -1 };
  }
  /** An welcher Stelle seiner Fahrt ein Abschnitt steht. Ist er so kurz, dass man ihn in einem Pixel durchrollt, gilt nur das Ende, sonst spraenge das Bild. In der ruhigen Ansicht steht die Kamera still */
  _ort(a, p) { return this.schiene[a.name] ? p : a.bis - a.von < 2 ? 1 : this.ruhig ? (a === this.ab[0] ? 0 : .5) : p; }
  _eine(a, p, i) { this.nachts = a.b === 'n'; return { [a.b]: this.blick(a.name, this._ort(a, p)), blende: +(a.b === 'n'), zeigt: i }; }
  /** Von wo bis wo reicht ein Abschnitt, und ab wo ist man auf dem Weg zum naechsten? Quer haelt die Fahrt vor einem Laden nicht, dort zaehlt die ganze Strecke */
  _strecke(i) { this.gleis ||= this._gleis(); const a = this.ab[i], n = this.ab[i + 1]; return [a.von, a.gleitet ? a.von + a.gleitet : this.schiene[a.name]?.length === 1 ? a.von : a.bis, n ? n.von : a.bis]; }
  /** Rollhoehe -> Stelle im Ablauf und zurueck. Die Abschnitte sind je nach Fenster verschieden lang, die Stelle bleibt dieselbe */
  stelle(y) { let i = 0; while (this.ab[i + 1] && y >= this.ab[i + 1].von) i++; const [v, m, z] = this._strecke(i); return y <= m ? [i, 0, (y - v) / (m - v || 1)] : [i, 1, (y - m) / (z - m || 1)]; }
  rollhoehe([i, weg, t]) { const [v, m, z] = this._strecke(i); return weg ? m + t * (z - m) : v + t * (m - v); }
  texte(n) { if (n === this.text) return; this.text = n; document.documentElement.dataset.text = n < 0 ? 'weg' : 'da'; this.ab.forEach((a, i) => a.e.toggleAttribute('data-jetzt', i === n)); }
}
