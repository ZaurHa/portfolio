// Unterer Teil: die Strasse „Sichtbar“ mit den echten Kunden, dem dunklen Laden des Besuchers und der Werkstatt daneben
import { CanvasTexture, NoColorSpace, LinearFilter, LinearMipmapLinearFilter, Color, Vector3, Mesh, PlaneGeometry } from 'three';
import { Stadt } from './stadt.js';
import { GEWERBE, finde, genau, schild, seite } from './entwurf.js';
import { TAFEL, preistafel } from './tafel.js';
import { Passanten } from './passanten.js';
import { WORT } from '#sprache';
/** Material verdoppeln, ohne die Werte mitzukopieren: Die kommen gleich danach ohnehin neu, und three warnt sonst bei Bildern aus der Grafikkarte */
const ohneWerte = (m) => { const u = m.uniforms; m.uniforms = {}; const k = m.clone(); m.uniforms = u; return k; };
const DACH = 'frei~dach' + WORT.dach;      // SICHTBAR oder ВИДНО
/** So kommt man an den Haeusern vorbei, so werden sie auch geladen */
const FOLGE = ['garten', 'zaira', 'dpfkat', 'tankardar', 'flott', 'flott~lift', 'logistik', 'logistik~stapler', 'n-gruen', 'n-sand'];
/** Zwei Haeuser ohne Kunden aus dem Modell der Strasse. Sie bleiben weg, sonst rollt man lange an nichts vorbei. Ihre Dateien liegen nur noch im Arbeitsordner */
const LEER = ['n-ocker', 'n-grau'];
export const klemm = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, weich = (t) => { t = klemm(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const zuf = (i) => { const s = Math.sin(i * 91.7) * 43758.5; return s - Math.floor(s); };
export function flacker(t, k = 1) { if (t < 0) return 0; if (t > .62) return 1; return [0, 1, .08, .08, .8, .15, .15, 1, .45, 1][Math.min(9, Math.floor(t / .062))] * (.85 + .15 * zuf(k)); }

export class Strasse {
  constructor(leinwand, { dpr, handy, ruhig }) { Object.assign(this, { el: leinwand, handy, ruhig }); this.s = new Stadt(leinwand, { dpr, handy }); this.s.waende = { dpfkat: [-25.5, 8.3, 1.1] };      // Brandwand am rechten Rand von DPF & Kat: ab x und ab Hoehe so viel niedriger, weil das hohe Haus daneben fehlt
    this.pegel = new Map(); this.an = false; this.anSeit = 0; this.farbeSeit = 0; this.wort = 0; this.wortZiel = 0; this.mx = 0; this.zx = 0; this.dach = 0; this.kommt = new Map(); this.geht = new Map(); this.bilder = []; }
  /** zuerst: Namen der Stuecke fuer das erste Bild. Alles andere holt danach rest() */
  async laden(pfad, { zuerst = null } = {}) {
    const s = this.s, sperre = (n) => n.startsWith('schalter') || n.includes('~e-') || (n.startsWith('frei~dach') && n !== DACH); this.zuerst = zuerst && new Set(zuerst); await s.laden(pfad, zuerst ? { nur: (n) => this.zuerst.has(n) } : { sanft: true, nur: (n) => !sperre(n) && !LEER.includes(n) }); s.ruecken(LEER);
    this.rest = async () => { if (this.zuerst) { const z = this.zuerst; await s.laden(pfad, { sanft: true, kulisse: false, nur: (n) => !z.has(n) && !sperre(n) && !LEER.includes(n), wahl: (l) => this._wahl(l), nach: (n) => this._steht(n) }); this.zuerst = null; } await Promise.all(this.bilder); this.ganz = true; };
    this.lage = Object.fromEntries(s.plan.map(([n, a, b]) => [n, { a, b, c: (a + b) / 2, br: b - a }])); for (const [n] of s.plan) this.pegel.set(n, n === 'frei' || (this.zuerst && !this.zuerst.has(n)) ? 0 : 1);
    s.anfang = this.lage.zaira.c; if (s.ebenen?.daecher) s.ebenen.daecher.m.uniforms.uAb.value = this.lage.garten.b + 11.5; this.regler = s.regler; this.regler.frei.uE.value = 0; if (this.regler[DACH]) this.regler[DACH].uX.value = -1e4;
    { const d = s.ebenen?.daecher; if (d) { const g = new PlaneGeometry(66, 18), uv = g.attributes.uv, m = ohneWerte(d.m); for (let i = 0; i < uv.count; i++) uv.setX(i, .52 + uv.getX(i) * .3); m.uniforms = { ...d.m.uniforms, uAb: { value: -999 }, uD: { value: .3 } }; const e = this.quer = new Mesh(g, m); e.position.set(s.plan.at(-1)[2] + 9, 7, 16); e.rotation.y = -Math.PI / 2; e.renderOrder = -7; e.visible = false; s.stadt.add(e); } }      // Haeuser quer am Ende der Strasse, nur beim Blick die Strasse entlang
    const T = (b, h, fern) => { const c = Object.assign(document.createElement('canvas'), { width: b, height: h, lang: 'ru' }), t = new CanvasTexture(c); t.colorSpace = NoColorSpace; t.minFilter = fern ? LinearMipmapLinearFilter : LinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = !!fern; if (fern) t.anisotropy = this.handy ? 2 : 8; return [c, t]; }; [this.cS, this.tS] = T(1480, 200); [this.cW, this.tW] = T(1280, 830, true); [this.cM, this.tM] = T(TAFEL.b, TAFEL.h, true);
    this._eigene(); this.tafel(this.ruhig ? 9 : 0);
    this.groesse(); this.leute = new Passanten(this); this._seiten(); await this.leute.laden(pfad).catch((e) => console.warn('ohne Passanten', e)); if (!zuerst) { await Promise.all(this.bilder); this.ganz = true; } this.bereit = true; return this;
  }
  /** Das naechste Haus: der Reihe nach, angefangen dort, wo der Besucher gerade ist */
  _wahl(l) { const von = Math.max(0, FOLGE.indexOf(this.fokus)), weit = (n) => { const k = FOLGE.indexOf(n); return k < 0 ? 99 : (k - von + FOLGE.length) % FOLGE.length; }; return l.reduce((a, b) => (weit(b) < weit(a) ? b : a)); }
  /** 0..1: So sehr fehlt das Haus, um das es an dieser Station geht. Solange bleibt das Bild dunkel */
  fehlt(id) { const n = { preis: 'garten', ankunft: 'dpfkat' }[id] || id; return this.zuerst && FOLGE.includes(n) ? 1 - this.pegel.get(n) : 0; }
  /** Ein Haus steht: Das Licht geht an, und seine Website kommt ins Fenster */
  _steht(n) { if (n.includes('~')) return; this._eigene(); if (this.pegel.has(n)) this.kommt.set(n, performance.now()); this._seiten(); this.neu?.(n); }
  /** Drei Bilder malt der Browser selbst: Ladenschild, Website-Skizze und Preistafel */
  _eigene() { const m = this.s.schirme || {}; for (const [n, t, k] of [['frei-schild', this.tS, 2.1], ['frei', this.tW, 1.275], ['mast', this.tM, 1.275]]) if (m[n]) { m[n].uniforms.tS.value = t; m[n].uniforms.uK.value = k; m[n].uniforms.uKlar.value = n === 'frei-schild' ? 0 : 1; } }
  /** n: so viele Anzeigen der Preistafel leuchten */
  tafel(n) { if (n === this.tafelN || !this.preise || !this.cM) return; this.tafelN = n; preistafel(this.cM, this.preise, { an: n }); this.tM.needsUpdate = true; }
  /** Die echten Kundenseiten auf ihre Bildschirme holen, jede nur einmal. Der Massagesalon nebenan ist kein Kunde: In seinem Fenster haengt nur ein Bild */
  _seiten() { const m = this.s.schirme || {}; this.geholt ||= new Set(); for (const n of Object.keys(m)) if (!n.startsWith('frei') && n !== 'mast' && !this.geholt.has(n)) { this.geholt.add(n); m[n].uniforms.uK.value = .45; this.bilder.push(this.s.schirm(n, `seiten/${n === 'salon' ? 'foto-beauty' : (this.handy ? 'klein/' : '') + n}${n === 'werkstatt' ? WORT.bild : ''}.webp`).then(() => { this.geht.set(m[n], performance.now()); }, () => {})); } }
  /** Einrichtung des Gewerbes holen und zeigen. Getauscht wird im Flackern, damit niemand den Wechsel sieht */
  async einrichten(art) {
    const s = this.s, n = 'frei~e-' + art, st = s.daten?.stuecke.find((q) => q.name === n); if (this.satz === n || !st) return; this.satz = n;
    if (!s.bewegt?.[n]) { this.holt ||= {}; try { await (this.holt[n] ||= s._stueck(s.pfad, st)); } catch (e) { console.warn('ohne Einrichtung', e); if (this.satz === n) this.satz = null; return; } finally { delete this.holt[n]; } if (!s.bewegt[n]) return; s.bewegt[n].visible = false; this.regler[n].uE.value = 0; this._faerben(); }
    if (this.satz === n) { this.tausch = n; if (this.an) this.farbeSeit = performance.now(); }
  }
  _tauschen() { const s = this.s, n = this.tausch; this.tausch = null; for (const k of Object.keys(s.bewegt || {})) if (k.startsWith('frei~e-')) { if (k === n) s.bewegt[k].visible = true; else if (s.bewegt[k].visible) s.entfernen(k); } }
  _faerben() { const f = this.farbe; if (f) for (const [n, m] of Object.entries(this.s.faerber || {})) if (n.split('~')[0] === 'frei') m.uniforms.uT.value.set(f.r, f.g, f.b).multiplyScalar(1.25); }
  /** Kamera so stellen, dass der Bildschirm eines Betriebs den Anteil „breit“ der Bildbreite fuellt und bei u, v steht (0..1). w: Winkel in Grad */
  schirmBlick(name, { breit = .5, u = .5, v = .4, w = 0, f = 30, y = null, dx = 0, dy = 0, ...r } = {}) {
    const q = this.s.schirme[name].userData, as = this.B / this.H, t = Math.tan(f * Math.PI / 360), [mx, my, mz] = [q.mitte[0] + dx, q.mitte[1] + dy, q.mitte[2]], d = q.breite / (breit * 2 * t * as), a = w * Math.PI / 180, ky = y ?? mix(1.75, my, .55), ab = d * Math.cos(a);
    return { x: mx + d * Math.sin(a), y: ky, z: mz + ab, fov: f, hoch: ((my - ky) / (d * t) - (1 - 2 * v)) / 2, rechts: 2 * u - 1, dreh: a, neig: 0, unten: 0, seite: 0, von: .02, bis: .6, flut: 0, oben: 0, tief: 0, steil: 0, klar: 1, leer: 0, ...r };
  }
  /** Kamera so stellen, dass ein Stueck Hausfront [x0, x1, y0, y1] in Metern in ein Fenster [links, rechts, oben, unten] in Pixeln passt. am: 0 oben, 1 unten im Fenster */
  passend([x0, x1, y0, y1], [u0, u1, v0, v1], { f = 30, w = 0, ky = 1.75, am = 1, z0 = 0, nah = 14, fern = 60, ...r } = {}) {
    const t = Math.tan(f * Math.PI / 360), H = this.H, d = klemm(H / (2 * t * Math.max(1, Math.min((u1 - u0) / (x1 - x0), (v1 - v0) / (y1 - y0)))), nah, fern), s = H / (2 * d * t), a = w * Math.PI / 180, unten = v0 + (y1 - y0) * s + ((v1 - v0) - (y1 - y0) * s) * am;
    return { x: (x0 + x1) / 2 + d * Math.sin(a), y: ky, z: z0 + d * Math.cos(a), fov: f, hoch: (unten - H / 2 + (y0 - ky) * s) / H, rechts: (u0 + u1) / this.B - 1, dreh: a, neig: 0, unten: 0, seite: 0, von: .02, bis: .6, flut: 0, oben: 0, tief: 0, steil: 0, klar: .6, leer: 0, ...r };
  }
  groesse() { const r = this.el.getBoundingClientRect(); this.B = r.width; this.H = r.height; this.s.groesse(r.width, r.height); }

  /** Punkt der Szene im Bild einer beliebigen Kamera k, in Pixeln. Liegt er hinter ihr, gibt es keinen */
  wurf(k, x, y, z) { const f = this.H / 2 / Math.tan(k.fov * Math.PI / 360), c = Math.cos(k.dreh), s = Math.sin(k.dreh), dx = x - k.x, dz = z - k.z, t = -(dx * s + dz * c); return t < .3 ? null : [this.B / 2 * (1 + (k.rechts || 0)) + (dx * c - dz * s) / t * f, this.H * (.5 + (k.hoch || 0)) - (y - k.y) / t * f]; }
  /** Punkt der Szene auf dem Bildschirm */
  punkt(x, y, z) { const v = this.v ||= new Vector3(); v.set(x, y, z).project(this.s.kamera); return [(v.x + 1) / 2 * this.B, (1 - v.y) / 2 * this.H]; }
  einschalten() { if (this.an) return false; this.an = true; this.anSeit = performance.now(); return true; }
  ausschalten() { this.an = false; }
  /** Schild, Website und Farbe des eigenen Ladens malen */
  malen({ name, ort, art, beruf }) {
    const g = genau(art, name, beruf), auf = () => { this.tS.needsUpdate = this.tW.needsUpdate = true; }, male = () => seite(this.cW, { name: name || WORT.betrieb, ort: ort || WORT.ort, art, beruf }, () => { if (this.letzte === male) { male(); auf(); } }); this.letzte = male; schild(this.cS, name || WORT.schild, g.farbe); male(); auf();
    this.farbe = new Color(g.farbe).convertSRGBToLinear(); this._faerben(); const moebel = this._moebel(g), neu = moebel + g.farbe; if (this.an && this.artAlt !== neu) this.farbeSeit = performance.now(); this.artAlt = neu; const m = this.s.schirme?.['frei-schild']; if (m) m.uniforms.uGl.value = name ? .16 : .03;                                  // auch ohne Strom liest man den eigenen Namen schon schwach
    this.einrichten(moebel);
  }
  /** Einrichtung zum Gewerbe. Gibt es sie noch nicht als Modell, steht die naechstliegende im Laden */
  _moebel(g) { const da = (n) => this.s.daten?.stuecke.some((q) => q.name === 'frei~e-' + n), n = g.auslage || g.id; return da(n) ? n : { empfang: 'anderes', theke: 'essen', blumenladen: 'garten' }[n] || g.id; }

  /** Ein Bild: k = gemischter Blick, fokus = Station, roll = Fortschritt der Kundenseite */
  bild(k, { fokus, jetzt }, dt) {
    this.fokus = fokus; for (const [n, t] of this.kommt) { const q = klemm((jetzt - t) / 600); this.pegel.set(n, q * q * (3 - 2 * q)); if (q === 1) this.kommt.delete(n); } for (const [m, t] of this.geht) { const q = klemm((jetzt - t) / 500); m.uniforms.uK.value = mix(.45, 1.275, q * (2 - q)); if (q === 1) this.geht.delete(m); }
    const s = this.s, zeit = jetzt / 1000; this.zx += (this.mx - this.zx) * (1 - Math.exp(-dt * 4)); this.wort = this.ruhig ? this.wortZiel : klemm(this.wort + Math.sign(this.wortZiel - this.wort) * dt / .6); { const u = s.mEnde.uniforms; u.uText.value = this.wort; u.uFrei.value.set(this.frei?.[0] || 0, this.frei?.[1] || 0); u.uFlut.value = k.flut || 0; u.uOben.value = k.oben || 0; u.uTief.value = k.tief || 0; u.uSteil.value = k.steil || 0; u.uKlar.value = k.klar ?? .6; } this.leer = k.leer;
    if (this.quer) this.quer.visible = k.dreh < -.45; Object.assign(s.blick, k, { seit: this.ruhig ? 0 : this.zx * .9 * klemm(k.z / 26, .12, 1), neig: k.neig || 0 }); s.licht(k.seite, k.unten, k.von, k.bis);
    const sek = this.an ? (jetzt - this.anSeit) / 1000 : -1; this.pegel.set('frei', !this.an ? 0 : this.ruhig ? 1 : flacker(sek - .12, 3)); const P = s.plan; let extra = 1; if (this.farbeSeit) { const q = (jetzt - this.farbeSeit) / 1000; if (q < .5) extra = flacker(q * 1.2, 3); }
    if (this.tausch && (!this.an || extra < .2 || jetzt - this.farbeSeit > 420)) this._tauschen(); const strom = this.pegel.get('frei') > .001 ? 1 : 0; for (const n in this.regler) if (n.split('~')[0] === 'frei') this.regler[n].uE.value = strom * (n === 'frei' ? 1 : extra);
    s.pegel((x) => { let v = 0, g = 0; for (const [n, a, b] of P) { const m = (a + b) / 2, r = (b - a) / 2, w = klemm((r + .5 - Math.abs(x - m)) / 1); v += this.pegel.get(n) * w; g += w; } return g ? v / g : 1; }); if (s.schirme['frei-schild']) s.schirme['frei-schild'].uniforms.uK.value = 2.1 * extra;
    // Dachbuchstaben: einer nach dem anderen, sobald die Kamera das Dach im Bild hat (zug in licht.js)
    const D = this.regler[DACH]; if (D) { s.bewegt[DACH].visible = this.an; const n = this.ruhig ? 9 : (sek - 1.5) / .115; D.uX.value = !this.an ? -1e4 : n >= WORT.buchstaben[0] ? 1e4 : this.lage.frei.a + WORT.buchstaben[1] + Math.max(0, Math.floor(n)) * WORT.buchstaben[2]; D.uE.value = this.an ? (sek > 4 && !this.ruhig && zuf(Math.floor(zeit * 9)) > .988 ? .6 : 1) : 0; }
    // Moebellift und Stapler leben
    const li = s.bewegt?.['flott~lift']; if (li && !this.ruhig) { const t = zeit % 20, u = t < 9 ? weich(t / 9) : t < 11 ? 1 : t < 18 ? 1 - weich((t - 11) / 7) : 0; li.position.set(s.schub.flott + mix(.092, -.068, u), mix(-1.84, 1.36, u), mix(1.191, -.881, u)); }
    const st = s.bewegt?.['logistik~stapler']; if (st && !this.ruhig) { const u = Math.sin(zeit * .55) * .5 + .5; st.position.set(s.schub.logistik + Math.cos(.122) * -.24 * weich(u), 0, Math.sin(.122) * -.24 * weich(u)); }
    for (const n of Object.keys(s.schirme)) if (!n.startsWith('frei')) { const f = n === fokus || (fokus === 'logistik' && ['iplogistik', 'mhlogistik', 'mrg', 'olymp'].includes(n)); const u = (this.lauf ||= {})[n] ??= 0; this.lauf[n] = f && !this.ruhig ? u + dt : Math.max(0, u - dt * 3); const q = this.lauf[n] - 1.2; s.schirmRollen(n, .5 * (1 - Math.cos(klemm(q / 14) * Math.PI)) * .62); }
    if (!this.ruhig) { if (!['kopf', 'skizze', 'preis'].includes(fokus)) this.tafelSeit ??= -1e9; if (this.tafelSeit !== undefined || fokus === 'preis') { this.tafelSeit ??= jetzt; this.tafel(klemm(Math.floor((jetzt - this.tafelSeit - 120) / 330), 0, 3)); } }      // die Preise springen einer nach dem anderen an
    this.leute?.bild(dt, sek); s.zeichnen(zeit);
  }
}
export { GEWERBE, finde };
