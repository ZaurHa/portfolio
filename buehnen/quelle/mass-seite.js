// Bedienung der Seite: Firmenname, Ort, Gewerbe, Nachrichten an Zaur. Läuft auch ohne 3D. Die Bühne (mass-buehne.js) und das Suchfeld (mass-suche.js) hören nur zu.
import { GEWERBE, erkenne, genau } from './entwurf.js';
import { kuerzen, lesbar, ortAus, schreibe } from './orte.js';
import { WORT } from '#sprache';
import { MASS } from '#mass';
import { gerahmt, karte, schriften, tonBereit } from './mass-skizze.js';
export const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)], W = document.documentElement;
const q = new URLSearchParams(location.search), sparsam = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const ruhig = sparsam || q.has('ruhig'), handy = matchMedia('(max-width:600px),(max-width:860px) and (orientation:portrait)'), film = () => W.classList.contains('film');
const finger = matchMedia('(pointer:coarse)').matches, bildschirmtastatur = () => finger || handy.matches;

/** Was der Besucher eingegeben hat. zeigt: Die Skizze steht im Rahmen. frei: Er schreibt sein Gewerbe selbst. hoerer bekommen 'vorher', 'zeigt', 'name', 'skizze' */
export const S = { name: '', ort: WORT.ort, art: 'anderes', beruf: '', erkannt: undefined, wahl: undefined, frei: false, zeigt: false, anschlag: -1e9, imFeld: false, hoerer: new Set() };
const melde = (was) => { for (const f of S.hoerer) f(was); };
export const feld = $('#name'), ortsfeld = $('#ortsfeld'), auswahl = $('#gewerbe'), berufsfeld = $('#beruf'), arten = $('#arten .liste'), ansage = $('#ansage'), form = $('#nameform');
let ortFest = false, uhr = 0, sagt = 0; const sauber = (e) => e.value.trim().replace(/\s+/g, ' ').replaceAll('|', '/');      // der Strich trennt die Teile im Link

/** Alles, was wir über den Betrieb wissen. bekannt: Sein Gewerbe stand im Namen, oder der Besucher hat es gesagt */
export const betrieb = () => genau(S.art, S.name, S.beruf), bekannt = () => !!S.name && (S.art !== 'anderes' || !!betrieb().fein);

// Nachricht an Zaur: überall dieselbe, mit der Skizze auch Gewerbe und Ort. Der Betrieb wandert in die anderen Sprachen und Bühnen mit (#laden=Name|Ort|Gewerbe|Beruf) und ins Anfrageformular (kern.js)
const waLinks = $$('a[href^="https://wa.me/"]'), post = $$('a[href^="mailto:"]'), mit = $$('[data-sprache],.k-gesichter a'), c = encodeURIComponent, WA = 'https://wa.me/491728471641?text=';
const paket = () => 'laden=' + c([S.name, S.ort === WORT.ort ? '' : S.ort, S.beruf ? 'anderes' : S.wahl || '', S.beruf].join('|')), sagAn = () => document.dispatchEvent(new CustomEvent('betrieb', { detail: { name: S.name, ort: S.ort } }));
function links() {
  const n = S.name, text = !n ? MASS.gruss : S.zeigt ? MASS.grussSkizze(n, bekannt() ? MASS.wasWo(betrieb().art, S.ort) : '') : MASS.grussName(n);
  for (const a of waLinks) a.href = WA + c(text); for (const a of post) a.href = `mailto:zaur@brandwerkx.de?subject=${c(n ? MASS.betreffName(n) : MASS.betreff)}&body=${c(text)}`; for (const a of mit) a.hash = n ? paket() : ''; sagAn();
}

// Gewerbe: aus dem Namen gelesen, sonst zum Antippen, sonst selbst geschrieben
for (const g of GEWERBE) { const b = document.createElement('button'); b.type = 'button'; b.dataset.art = g.id === 'anderes' ? 'frei' : g.id; b.textContent = g.kurz; arten.append(b); }
let optionenAlt = ''; function optionen(fragt) {
  const g = betrieb(), l = GEWERBE.filter((x) => x.id !== 'anderes').map((x) => [x.id === S.art && g.fein && g.art.length < 19 ? g.art : handy.matches || (innerWidth < 1800 && x.art.length > 14) ? x.kurz : x.art, x.id]);
  if (fragt) l.unshift([MASS.waehlen, '']); if (S.art === 'anderes' && g.fein) l.push([g.art, 'anderes']); l.push([MASS.anderes, 'frei']);
  const k = l.join('|'); if (k !== optionenAlt) { optionenAlt = k; auswahl.replaceChildren(...l.map(([t, w]) => new Option(t, w))); } auswahl.value = S.frei ? 'frei' : fragt ? '' : S.art;
}
function lies() {
  S.name = sauber(feld); const alt = S.erkannt; S.erkannt = S.name ? erkenne(S.name) : undefined; if (S.erkannt !== alt && S.erkannt) { S.wahl = undefined; S.frei = false; }
  S.beruf = S.frei ? sauber(berufsfeld) : ''; S.art = S.frei ? (S.beruf && erkenne(S.beruf)) || 'anderes' : S.wahl ?? S.erkannt ?? 'anderes';
  if (!ortFest) { S.ort = ortAus(S.name).ort || WORT.ort; ortsfeld.value = S.ort; }
  const fragt = !!S.name && !S.erkannt && !S.wahl && !S.frei; W.classList.toggle('fragt', fragt); W.classList.toggle('eigen', S.frei); optionen(fragt); links();
}
function sagen() { clearTimeout(sagt); sagt = setTimeout(() => { if (S.zeigt) ansage.textContent = MASS.da(S.name, betrieb().titel(S.ort)); }, ruhig ? 300 : 2400); }

// Ohne 3D steht dieselbe Skizze als Zeichnung auf der Seite
const blatt = $('#skizze'); let blattNr = 0; export function zeichnen() { blatt.setAttribute('aria-label', MASS.skizzeVon(S.name, betrieb().titel(S.ort))); if (film() || (!S.zeigt && handy.matches)) return; const nr = ++blattNr, m = () => { if (nr === blattNr) gerahmt(blatt, handy.matches, blatt.parentElement.clientWidth || 700, S.zeigt ? S : { name: feld.placeholder, ort: WORT.ort, art: 'anderes' }, m); }; schriften(S.name + S.ort).then(m); m(); }

// Rot ist der nächste Schritt, und davon gibt es immer nur einen: Steht schon ein roter Knopf im Bild, bleibt die Leiste am Daumen hell
const imBild = { nameform: true }, leise = () => W.classList.toggle('leise', (imBild.nameform && !S.zeigt) || imBild.anfrage || imBild.wege);
const waechter = new IntersectionObserver((l) => { for (const e of l) imBild[e.target.id || (e.target.matches('form') ? 'anfrage' : 'wege')] = e.isIntersecting; leise(); }, { rootMargin: '-60px 0px -60px 0px' }); waechter.observe(form); for (const e of $$('[data-anfrage],.rede .reihe')) waechter.observe(e);

// Umbau der ersten Ansicht. Überschrift und Feld gleiten an ihren neuen Platz, statt zu springen
const spruch = $('.spruch'), knopf = $('.knopf', form); function umbau(an) {
  const e = [spruch, form], a = e.map((x) => x.getBoundingClientRect()); melde('vorher'); W.classList.toggle('zeigt', an); S.zeigt = an; leise(); links(); zeichnen(); melde('zeigt'); if (ruhig) return;
  e.forEach((x, i) => { const b = x.getBoundingClientRect(), v = a[i]; if (b.width < 2 || v.width < 2 || handy.matches) return; const s = x === spruch ? v.width / b.width : 1; x.animate([{ transformOrigin: '0 0', transform: `translate(${v.left - b.left}px,${v.top - b.top}px) scale(${s})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.6,0,.15,1)' }); });
}
const fehler = $('#fehler'); function fehlt(ja) { form.classList.toggle('fehlt', ja); fehler.textContent = ja ? MASS.fehlt : ''; if (ja) feld.setAttribute('aria-invalid', 'true'); else feld.removeAttribute('aria-invalid'); }
export function zeigen() {
  clearTimeout(uhr); lies(); if (!S.name) { fehlt(true); feld.focus(); return; } const taste = knopf.matches(':focus-visible'); if (bildschirmtastatur()) feld.blur(); if (S.zeigt) { melde('skizze'); return; }
  schriften(S.name + S.ort); if (handy.matches && scrollY > 4) scrollTo({ top: 0, behavior: 'instant' }); umbau(true); sagen(); if (taste && !bildschirmtastatur()) feld.focus();
}
function zu() { if (S.zeigt) { umbau(false); ansage.textContent = ''; } }

// Am Rechner kommt die Skizze von selbst, wenn du kurz nicht mehr tippst. Mit Bildschirmtastatur nie, solange du im Feld bist: Sonst geht die Tastatur zu, und die letzten Buchstaben fehlen
const los = () => { tonBereit(); schriften(); }; let woanders = -1e9; addEventListener('pointerdown', (e) => { if (e.target.closest?.('a,button,select,input:not(#name),textarea') && !form.contains(e.target)) woanders = performance.now(); }, true);
feld.addEventListener('input', () => { los(); fehlt(false); S.anschlag = performance.now(); lies(); melde('name'); clearTimeout(uhr); if (S.zeigt) { if (S.name) { zeichnen(); sagen(); } else if (!bildschirmtastatur()) uhr = setTimeout(zu, 900); } else if (S.name.length > 2 && !bildschirmtastatur()) uhr = setTimeout(zeigen, 1500); });
feld.addEventListener('focus', () => { S.imFeld = true; S.anschlag = performance.now(); melde('name'); });
feld.addEventListener('blur', () => { S.imFeld = false; S.anschlag = -1e9; melde('name'); if (!bildschirmtastatur()) return; clearTimeout(uhr); uhr = setTimeout(() => { if (document.hidden || document.activeElement === feld) return; if (S.zeigt) { if (!S.name) zu(); } else if (S.name.length > 2 && scrollY < innerHeight * .3 && performance.now() - woanders > 900) zeigen(); }, 350); });
form.addEventListener('submit', (e) => { e.preventDefault(); los(); zeigen(); });
ortsfeld.addEventListener('input', () => { ortFest = !!ortsfeld.value.trim(); S.ort = schreibe(sauber(ortsfeld)) || WORT.ort; links(); zeichnen(); sagen(); melde('skizze'); }); ortsfeld.addEventListener('blur', () => { ortsfeld.value = S.ort; }); ortsfeld.addEventListener('focus', () => { if (!ortFest) setTimeout(() => ortsfeld.select()); });
const neu = () => { lies(); zeichnen(); sagen(); melde('skizze'); };
function waehle(id) { if (!id) return; S.frei = id === 'frei'; S.wahl = S.frei || id === S.erkannt ? undefined : id; neu(); if (S.frei) berufsfeld.focus({ preventScroll: true }); }
auswahl.addEventListener('change', () => waehle(auswahl.value)); arten.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; waehle(b.dataset.art); if (!e.detail && !S.frei) auswahl.focus(); });
berufsfeld.addEventListener('input', neu); berufsfeld.addEventListener('blur', () => { if (S.frei && !sauber(berufsfeld)) { S.frei = false; neu(); } });
for (const f of [ortsfeld, berufsfeld]) f.addEventListener('keydown', (e) => { if (e.key === 'Enter') f.blur(); });
// Skizze weitergeben: am Handy über das Teilen-Menü, am Rechner als Bilddatei. Das Bild entsteht im Browser, nichts wird hochgeladen
let bild = null; const vorbereiten = () => { bild = schriften(S.name + S.ort).then(() => new Promise((f) => (S.aufnahme?.() || karte(handy.matches, S)).toBlob(f, 'image/jpeg', .9))); };
for (const b of $$('.teilen')) { b.addEventListener('pointerdown', vorbereiten); b.addEventListener('click', async () => {
  if (!bild) vorbereiten(); const bilddatei = new File([await bild], `${MASS.datei}-${S.name.toLowerCase().replace(/[^\p{L}\d]+/gu, '-').replace(/^-|-$/g, '')}.jpg`, { type: 'image/jpeg' }); bild = null;
  if (handy.matches && navigator.canShare?.({ files: [bilddatei] })) { try { await navigator.share({ files: [bilddatei], text: MASS.teilen }); } catch {} return; }
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(bilddatei), download: bilddatei.name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }); }
addEventListener('resize', () => { if (!film()) zeichnen(); });
const klappe = $('#klappe'); klappe.addEventListener('click', (e) => { if (e.target.closest('a')) { klappe.hidePopover?.(); klappe.removeAttribute('data-auf'); } }); if (!('popover' in HTMLElement.prototype)) $('.mehr').addEventListener('click', () => klappe.toggleAttribute('data-auf'));
if (q.has('ruhig')) for (const a of mit) a.search = 'ruhig=1';
for (const b of $$('.bewegung')) { b.hidden = sparsam; b.textContent = WORT.bewegung[+ruhig]; b.addEventListener('click', () => { if (ruhig) q.delete('ruhig'); else q.set('ruhig', 1); for (const k of ['name', 'ort', 'art']) q.delete(k); history.replaceState(null, '', location.pathname + (String(q) ? '?' + q : '') + (S.name ? '#' + paket() : '')); location.reload(); }); }      // neu laden statt hingehen: So bleibt der Besucher an seiner Stelle
// Kommt der Besucher aus einer anderen Sprache oder Bühne, bringt er seinen Betrieb mit
{ const m = location.hash.match(/^#(?:laden|skizze)=(.+)/); const t = m ? lesbar(m[1]).split('|') : [q.get('name') || '', q.get('ort') || '', q.get('art') || ''];
  if (t[0]) { feld.value = kuerzen(t[0], 60); if (t[1]) { ortsfeld.value = kuerzen(t[1], 30); S.ort = sauber(ortsfeld); ortFest = true; } if (t[3]) { S.frei = true; berufsfeld.value = kuerzen(t[3], 28); } S.erkannt = erkenne(sauber(feld)); if (!S.frei && t[2] && t[2] !== 'anderes' && GEWERBE.some((g) => g.id === t[2])) S.wahl = t[2]; }
  if (m) history.replaceState(null, '', location.pathname + location.search); lies(); if (S.name) umbau(true); }
addEventListener('DOMContentLoaded', sagAn);      // kern.js startet nach diesem Programm und hört erst jetzt zu
if (ruhig) W.classList.add('ruhig'); lies(); zeichnen(); leise(); S.lies = lies; S.umbau = umbau; S.karte = () => S.aufnahme?.() || karte(handy.matches, S);
