// Der dunkle Laden des Besuchers: Name, Gewerbe, Ort, Lichtschalter, Klang und die erste Beispielanfrage. Nichts verlaesst den Browser.
import { GEWERBE, genau, erkenne } from './entwurf.js';
import { WORT } from '#sprache';
import { ortAus, schreibe } from './orte.js';
import { ohneDoppelt, nachschrift } from './basis.js';
import { kurzName, ohneStrich } from './weg-name.js';
export const KURZ = Object.fromEntries(GEWERBE.map((g) => [g.id, g.kurz]));
let ton = null; export const leise = { an: false };
export function klang(art, wann = 0) {
  if (leise.an) return;
  try { ton ||= new AudioContext(); ton.resume(); } catch { return; } const c = ton, t = c.currentTime + wann, g = c.createGain(); g.connect(c.destination);
  if (art === 'klack') { const n = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * .12, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * .009)); n.buffer = b; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1900; n.connect(f).connect(g); g.gain.setValueAtTime(.5, t); n.start(t); }
  if (art === 'roehre') { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 100; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1150; f.Q.value = 3; o.connect(f).connect(g); g.gain.setValueAtTime(0, t); for (let i = 0; i < 5; i++) { g.gain.setValueAtTime(.05, t + i * .07); g.gain.setValueAtTime(.004, t + i * .07 + .03); } g.gain.linearRampToValueAtTime(0, t + .55); o.start(t); o.stop(t + .57); }
  if (art === 'glocke') for (const [f, v, l] of [[1318, .11, 1.5], [2637, .048, .9], [3951, .024, .55], [5480, .012, .32]]) for (const [m, s] of [[1, 0], [.794, .34]]) { const o = c.createOscillator(), q = c.createGain(); o.frequency.value = f * m; q.gain.setValueAtTime(0, t + s); q.gain.linearRampToValueAtTime(v, t + s + .004); q.gain.exponentialRampToValueAtTime(.0004, t + s + l); o.connect(q).connect(c.destination); o.start(t + s); o.stop(t + s + l + .05); }
}

export class Laden {
  /** w: Artikel mit Formular; ruhig: weniger Bewegung; wenn('an' | 'klingelt') meldet, was passiert */
  constructor(w, { ruhig, wenn = () => {} }) {
    const $ = (s) => w.querySelector(s); Object.assign(this, { w, ruhig, wenn, $, name: $('[name=name]'), ort: $('[name=ort]'), beruf: $('[name=beruf]'), arten: $('.arten'), anfrage: document.querySelector('#anfrage'), an: false, erkannt: '', gewaehlt: false });
    this.arten.innerHTML = `<b class="artfrage" aria-hidden="true">${$('legend').dataset.kurz || $('legend').textContent}</b>` + GEWERBE.map((g, i) => `<label${i > 7 ? ' class="rest"' : ''}><input type="radio" name="art" value="${g.id}"><span>${g.kurz}</span></label>`).join('') + `<button type="button" class="mehr">${WORT.mehr}</button><button type="button" class="aendern">${WORT.aendern}</button>`;
    $('.mehr').addEventListener('click', () => { this.arten.classList.add('alle'); this._still(); }); $('.aendern').addEventListener('click', () => { this.arten.classList.remove('kurz'); this.arten.querySelector('input:checked')?.focus({ preventScroll: true }); });
    w.addEventListener('input', (e) => { const n = e.target.name; if (n === 'art') { this.gewaehlt = true; this._kurz(); } if (n === 'ort') this.ort.removeAttribute('data-auto'); if (n === 'name') this.erkennen(); this._frei(n === 'art' && e.target.value === 'anderes'); this.malen(); });
    for (const e of [this.name, this.ort]) e.addEventListener('blur', () => { e.scrollLeft = 0; }); this.knopf = $('.schalter'); this.knopf?.addEventListener('click', (e) => { if (!this.an || this.knopf.type !== 'button') return; e.preventDefault(); this.dunkel(); });
    const zu = () => { if (innerWidth < 761 || matchMedia('(pointer:coarse)').matches) document.activeElement?.blur(); };      // „Fertig“ auf dem Handy: Tastatur zu, auch wenn das Licht schon an ist
    w.addEventListener('click', (e) => { if (e.target.name === 'art' && e.detail) this._kurz(true); }); w.addEventListener('keydown', (e) => { if (e.key === 'Enter' && this.an && e.target.matches('input:not([type=radio])')) zu(); });
    $('form').addEventListener('submit', (e) => { e.preventDefault(); zu(); this.licht(); }); this.erkennen(); this.malen();
  }
  get werte() { const f = new FormData(this.$('form')); return { name: ohneStrich(f.get('name')), ort: schreibe(ohneStrich(f.get('ort'))), art: f.get('art') || 'anderes', beruf: f.get('art') === 'anderes' && this.gewaehlt ? ohneStrich(f.get('beruf')) : '' }; }
  /** Wissen wir, was der Betrieb macht? Sonst zeigt die Seite unten einen Maler als Beispiel */
  get bekannt() { const v = this.werte; return !!(this.erkannt || (this.gewaehlt && (v.art !== 'anderes' || v.beruf))); }
  /** Die Beispielanfrage macht Platz */
  _still() { if (document.documentElement.dataset.klingel === 'ja') { clearTimeout(this.zv); document.documentElement.dataset.klingel = 'vorbei'; } }
  /** Sobald das Gewerbe klar ist, bleibt nur noch dieses eine Feld stehen */
  _kurz(an = true) { const e = this.arten.querySelector('input:checked'); if (e?.closest('.rest')) this.arten.classList.add('alle'); this.arten.classList.toggle('kurz', an && !!e); }
  /** Solange der Besucher selbst nichts angetippt hat, liest die Seite das Gewerbe aus dem Namen. Ohne Treffer bleibt die Frage offen */
  erkennen() {
    const n = this.name.value, a = erkenne(n) || ''; this.erkannt = a; this._frage();
    if (!this.ort.value || this.ort.hasAttribute('data-auto')) { const o = ortAus(n), v = o.ort && !o.fern ? o.ort : ''; if (v !== this.ort.value) this.ort.value = v; this.ort.toggleAttribute('data-auto', !!v); }      // „Malerei Huber Bad Tölz“: der Ort steht schon da
    if (this.gewaehlt) return; for (const r of this.arten.querySelectorAll('input')) r.checked = r.value === a; this._kurz(!!a);
  }
  /** Der Name verraet nichts („Schulz & Partner“)? Dann fragt die Seite nach einer kurzen Pause, noch bevor das Licht angeht */
  _frage() { clearTimeout(this.zf); if (this.erkannt || this.name.value.trim().length < 3) { if (!this.gewaehlt && this.w.dataset.frage) { delete this.w.dataset.frage; this.wenn(this.an ? 'an' : 'still'); } } else if (!this.gewaehlt && !this.w.dataset.frage) this.zf = setTimeout(() => { this.w.dataset.frage = 'ja'; this.wenn('frage'); }, this.ruhig ? 0 : 700); }
  /** „Etwas anderes“ angetippt und auch im Namen steht kein Beruf: dann schreibt ihn der Besucher selbst hin */
  _frei(hin) { const an = this.gewaehlt && this.werte.art === 'anderes' && !this.erkannt; this.w.toggleAttribute('data-frei', an); if (an) this.w.dataset.frei = 'ja'; if (an && hin) this.beruf?.focus({ preventScroll: true }); }
  setzen(name) { this.name.value = name; this.erkennen(); this.malen(); }
  /** bereit: ab jetzt schaltet der Knopf wirklich. Wer vorher gedrueckt hat, bekommt sein Licht jetzt */
  verbinden(s) { this.s = s; this.malen(); if (this.an) s.einschalten(); }
  bereit() { this.fertig = true; delete document.documentElement.dataset.strom; if (this.will) { const w = this.will; this.will = false; this.licht(w === 'laut'); } }
  /** Link zu WhatsApp: nur mit dem, was der Besucher wirklich eingetippt hat */
  get nachricht() { const v = this.werte, g = genau(v.art, v.name, v.beruf), was = (this.erkannt || this.gewaehlt) && (v.art !== 'anderes' || g.fein) ? g.art : ''; return 'https://wa.me/491728471641?text=' + encodeURIComponent(v.name ? WORT.grussName(v.name, ...ohneDoppelt(v.name, was, v.ort)) : WORT.gruss); }
  malen() {
    const v = this.werte, ru = /[\u0400-\u04ff]/.test(v.name + v.ort) ? 'ru' : ''; nachschrift(v.name + v.ort + (v.beruf || ''), () => { this.alt = null; this.malen(); }); if (this.name.lang !== ru) this.name.lang = this.ort.lang = ru;      // russische statt bulgarische Buchstabenformen
    const g = genau(v.art, v.name, v.beruf), ort = v.ort || WORT.ort, name = v.name || WORT.betrieb; this.s?.malen({ ...v, name: kurzName(v.name) }); const k = v.art + '|' + ort + '|' + v.name + '|' + v.beruf; if (k !== this.alt) { this.alt = k; this.neu?.({ ...v, ort, g }); }
    for (const r of this.arten.querySelectorAll('input')) { const s = r.nextElementSibling, k = r.checked && g.fein ? g.art : KURZ[r.value]; if (s.textContent !== k) s.textContent = k; }      // „Bau“ wird zu „Schreinerei“, sobald der Name es verraet
    for (const e of document.querySelectorAll('.wa')) e.href = this.nachricht; for (const e of document.querySelectorAll('[data-wa] span')) e.textContent = v.name ? WORT.waName : WORT.wa; for (const e of document.querySelectorAll('[data-karte]')) e.textContent = ort === WORT.ort ? WORT.karte : WORT.beispiel; document.documentElement.style.setProperty('--farbe', g.farbe);
    if (this.anfrage) this.anfrage.querySelector('p').textContent = g.frage.replace('{ort}', ort);
    this.passt();
    const kennt = this.bekannt, m = kennt || v.name ? g : genau('maler', '', ''); document.documentElement.toggleAttribute('data-bekannt', kennt || !!v.name);
    for (const [n, t] of [['titel', v.name ? (kennt ? `${g.titel(ort)}\u00a0| ${name}` : WORT.fremd(name, ort)) : m.titel(ort)], ['kopf', g.titel(ort)], ['satz', m.text(ort)], ['wer', kennt ? g.wer : WORT.etwa], ['name', name], ['marke', (name.match(/[\p{L}\p{N}]/u) || [...name])[0].toUpperCase()]]) for (const e of document.querySelectorAll('[data-' + n + ']')) { e.textContent = t; if (n === 'titel' || n === 'name') e.lang = ru; }
  }
  /** Lange Namen und Orte passen ganz ins Feld. Mit dem Licht aendert sich die Breite der Felder, dann wird neu gemessen */
  passt() { requestAnimationFrame(() => { for (const e of [this.name, this.ort]) { e.style.fontSize = ''; if (e.value && e.clientWidth && e.scrollWidth > e.clientWidth + 1) e.style.fontSize = Math.max(16, Math.floor(parseFloat(getComputedStyle(e).fontSize) * (e.clientWidth - 30) / (e.scrollWidth - 30))) + 'px'; } }); }
  licht(mitTon = true) {
    if (this.an) return; const W = document.documentElement; if (this.wartet && !this.fertig) { this.will = mitTon || this.will === 'laut' ? 'laut' : 'leise'; W.dataset.strom = 'kommt'; this.vorab?.(); return; }
    this.an = true; this.w.dataset.licht = 'an'; this.passt(); this.s?.einschalten(); if (mitTon) { klang('klack'); klang('roehre', .12); navigator.vibrate?.(12); } if (this.knopf) this.knopf.type = 'button';
    this.wenn('an'); clearTimeout(this.zk); clearTimeout(this.zv); if (this.geklingelt && !mitTon) return; this.geklingelt = true;
    const laeutet = () => { if (!this.an || !this.zk) return; clearTimeout(this.zk); this.zk = 0; this.w.dataset.klingel = W.dataset.klingel = 'ja'; if (mitTon && !document.hidden) klang('glocke'); this.wenn('klingelt'); this.zv = setTimeout(() => { W.dataset.klingel = 'vorbei'; }, 9000); }, leute = this.s?.leute?.bereit && !this.ruhig;
    if (leute) this.s.leute.wenn = laeutet; this.zk = setTimeout(laeutet, this.ruhig ? 300 : leute ? 5200 : 3300);                            // es klingelt, wenn die Hand am Knopf ist; sonst nach der Uhr
  }
  /** Schalter noch einmal gedrueckt: alles wieder dunkel */
  dunkel() { if (!this.an) return; clearTimeout(this.zk); this.zk = 0; clearTimeout(this.zv); this.an = false; this.w.dataset.licht = 'aus'; this.passt(); document.documentElement.dataset.klingel = 'vorbei'; this.s?.ausschalten(); klang('klack'); if (this.knopf) this.knopf.type = 'submit'; this.wenn('aus'); }
}
