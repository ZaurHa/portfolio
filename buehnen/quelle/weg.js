// „Der Weg deines Kunden“: ein Wintermorgen in Geretsried. Name eintippen, Weg freiraeumen, die erste Skizze der eigenen Website auf dem Dach sehen,
// dann eigene Wege je Leistung, echte Kunden an der Wechselwand, der Preis am Mast und am Weg alles, was drin ist.
import { Luft } from './luft.js';
import { Plan, klemm, weich } from './weg-plan.js';
import { GEWERBE, suche, erkenne, genau, seite } from './entwurf.js';
import { ortAus, schreibe } from './orte.js';
import { rolle, lage } from './rolle.js';
import { kurzName, packen, auspacken, merken, erinnern } from './weg-name.js';
import { datei, sparsam, ohneDoppelt, nachschrift } from './basis.js';
import { grafikWeg, passtNoch, platz, schaerfe, tragbar } from './halt.js';
import { WORT } from '#sprache';
import { WEG } from '#weg';

const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)], q = new URLSearchParams(location.search), W = document.documentElement; window.laedt = true;
let ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches || q.has('ruhig'); const handy = Math.min(innerWidth, innerHeight) < 700, punkte = () => Math.min(devicePixelRatio, handy ? 1.6 : 1.5); let dpr = punkte();
const feld = $('#name'), spruch = $('#spruch'), ansage = $('#ansage'), griffText = $('#griff span'), griffAlt = griffText.textContent, tafel = $('#tafel'), tafelbild = $('#tafelbild'), kunden = $$('#tafel li'), ende = $('#ende'), zahlFeld = $('#nr'), karte = $('#besprechen');
const NEUTRAL = 'anderes', HEIM = WORT.ort, NIEDRIG = 278; let luft = null, A = null, gTop = 1e9, y = 0;

// ---------- Was der Besucher ueber seinen Betrieb verraet. Alles bleibt in diesem Browser
const wahl = $$('select[data-art]'), orte = $$('input[data-ort]'), namen = $$('input[data-name]'); for (const s of wahl) for (const g of GEWERBE) s.add(new Option(g.kurz, g.id)); let artHand = '', ortHand = '';
function werte() { const voll = feld.value.trim().replace(/\s+/g, ' ').replaceAll('|', '/'), o = ortAus(voll); return { voll, name: kurzName(voll), art: artHand || (voll && erkenne(voll)) || NEUTRAL, ort: ortHand || (!o.fern && o.ort) || HEIM }; }
function waText({ voll, name, art, ort }) { const g = genau(art, name); return name ? WORT.grussName(voll, ...ohneDoppelt(voll, g.id === NEUTRAL && !g.fein ? '' : g.art, ort === HEIM && !ortHand && !ortAus(voll).ort ? '' : ort)) : WORT.gruss; }
// Das Formular weiter unten uebernimmt den Namen, und die Links in eine andere Sprache oder Buehne nehmen die Skizze mit
const mit = $$('[data-sprache],.k-gesichter a');
function weitersagen(w) { document.dispatchEvent(new CustomEvent('betrieb', { detail: { name: w.voll, ort: w.ort } })); for (const a of mit) a.hash = w.voll ? packen(w, ortHand, artHand) : ''; }
addEventListener('load', () => weitersagen(werte()));
let nz = 0;
function anwenden(sofort) {
  const w = werte(), g = genau(w.art, w.name), da = w.name.length > 1, bekannt = w.art !== NEUTRAL || g.fein, muster = !bekannt && !artHand, l = muster ? suche('maler', w.ort, '') : suche(w.art, w.ort, w.name), frage = da && !bekannt && !artHand, kyr = /[\u0400-\u04ff]/.test(w.name); if (kyr) feld.lang = 'ru'; else feld.removeAttribute('lang'); nachschrift(w.name + w.ort, () => anwenden(true));
  for (const s of wahl) { s.fein ||= new Option('', ''); if (g.fein || frage) { s.fein.text = g.fein ? g.art : WEG.bitte; if (!s.fein.isConnected) s.prepend(s.fein); s.value = ''; } else { s.fein.remove(); s.value = muster && s.closest('#netz') ? 'maler' : w.art; } }   // „Metzgerei“ steht so in der Auswahl, wie der Besucher sich nennt
  for (const e of orte) if (e !== document.activeElement) e.value = w.ort; for (const e of namen) if (e !== document.activeElement) e.value = feld.value; $('#beispiel').textContent = bekannt || muster ? WEG.suchen(l, muster) : WEG.suchenOhne; passt();
  $('#satz').textContent = !da ? WEG.ohneName : frage ? WEG.frage(w.name) : WEG.skizze; $('#wer').textContent = WEG.wer(w.name || WORT.betrieb, bekannt ? g.art : '', w.ort);
  W.toggleAttribute('data-name', da); W.toggleAttribute('data-frage', frage); W.toggleAttribute('data-ohnename', !da && W.dataset.strasse === 'gebaut'); if (W.dataset.teil !== 'kontakt') W.toggleAttribute('data-kennt', da);
  for (const e of $$('.wa')) e.href = 'https://wa.me/491728471641?text=' + encodeURIComponent(waText(w)); weitersagen(w); if (W.dataset.strasse === 'gebaut') { merken(w, ortHand, artHand, y < innerHeight); if (karte.offsetHeight !== karteHoch) { karteHoch = karte.offsetHeight; messen(); } }
  clearTimeout(nz); nz = setTimeout(() => { if (!luft?.h) return skizze2d(w); luft.name(w); luft.netz.namen(l); }, sofort ? 0 : 320);
}
let karteHoch = 0;
/** Lange Namen passen ganz ins Feld: erst wird die Schrift kleiner, dann zeigt das Feld den Anfang */
function passt() { feld.style.fontSize = ''; if (feld.value && feld.clientWidth && feld.scrollWidth > feld.clientWidth + 1) feld.style.fontSize = Math.max(17, Math.floor(parseFloat(getComputedStyle(feld).fontSize) * (feld.clientWidth - 28) / (feld.scrollWidth - 28))) + 'px'; }
feld.addEventListener('blur', () => { feld.scrollLeft = 0; }); addEventListener('resize', passt);
feld.addEventListener('input', () => { artHand = ortHand = ''; anwenden(); }); for (const e of namen) { e.addEventListener('input', () => { feld.value = e.value; anwenden(); }); e.addEventListener('keydown', (k) => { if (k.key === 'Enter') e.blur(); }); }
for (const s of wahl) s.addEventListener('change', () => { artHand = s.value; anwenden(true); }); for (const e of orte) { e.addEventListener('input', () => { ortHand = schreibe(e.value.trim().slice(0, 40)); anwenden(); }); e.addEventListener('focus', () => { if (!ortHand) setTimeout(() => e.select()); }); }      // der vorausgefuellte Ort ist gleich markiert, sonst wird daraus „GeretsriedMünchen“
$('#los').addEventListener('submit', (e) => { e.preventDefault(); feld.blur(); anwenden(true); if (luft?.strich) setTimeout(() => luft.raeumen(), 0); else window.frueh = 1; });
$('#aendern').addEventListener('click', (e) => { const auf = karte.classList.toggle('auf'); e.target.textContent = auf ? WEG.auf : WEG.zu; e.target.setAttribute('aria-expanded', auf); messen(); if (luft) luft.neu = true; if (auf) $('.nam input', karte).focus({ preventScroll: true }); });
// Ein Link mit fertiger Skizze: „#laden=Name|Ort|Gewerbe“. Nach dem Neuladen steht sie auch wieder da
const alt3 = auspacken(location.hash) || erinnern(); if (alt3) { [feld.value, ortHand, artHand] = alt3; if (!GEWERBE.some((g) => g.id === artHand)) artHand = ''; } if (q.get('name')) feld.value = q.get('name').slice(0, 90); addEventListener('hashchange', () => { const n = auspacken(location.hash); if (n && n[0] !== werte().voll.slice(0, 90) && ![...document.querySelectorAll('[data-anfrage] :is(input:not([type=hidden],[name=name]),textarea)')].some((e) => e.value.trim())) location.reload(); });      // nur fuer einen anderen Betrieb, und nie, solange jemand eine Anfrage schreibt

// ---------- Menue, Hinweise, Abkuerzen, Weiterschicken
const menue = $('#menue'); $('.menueknopf').addEventListener('click', () => menue.showModal()); menue.addEventListener('click', (e) => { if (e.target.closest('a,button')) menue.close(); });
const hinweis = $('#hinweis'); let hz; const sagen = (t) => { hinweis.textContent = t; hinweis.dataset.an = ''; clearTimeout(hz); hz = setTimeout(() => hinweis.removeAttribute('data-an'), 3200); };
$('#kurz').addEventListener('click', () => luft?.fertig()); addEventListener('keydown', (e) => { if (e.key === 'Escape') luft?.fertig(); });
$('#teilen').addEventListener('click', async () => {
  const w = werte(), url = location.origin + location.pathname + packen(w, ortHand, artHand), title = WEG.titel(w.name); if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ title, url }); } catch { /* abgebrochen */ } return; }
  try { await navigator.clipboard.writeText(url); sagen(WEG.kopiert); } catch { sagen(WEG.kopierSelbst); } });
const ruhe = $$('[data-ruhe]'); function bewegung(an, laut) { ruhig = !an; if (A) A.ruhig = ruhig; if (luft) { luft.ruhig = ruhig; luft.neu = true; if (ruhig) luft.fertig(); } W.toggleAttribute('data-ruhig', ruhig); for (const b of ruhe) b.textContent = WEG.bewegung[+ruhig]; if (laut) { for (const a of mit) a.search = ruhig ? 'ruhig=1' : ''; } if (laut) sagen(WEG.bewegt[+ruhig]); } for (const b of ruhe) b.addEventListener('click', () => bewegung(ruhig, true));

// ---------- Freie Fenster zwischen den Texten: Dorthin stellt die Kamera Hof, Tafel und Preismast
function messen() {
  if (!A || !luft?.H) return; const r = (s) => lage($(s)), k = r('.kopf').height, f = luft.frei, hk = luft.hoch, offen = W.dataset.strasse === 'offen' || W.dataset.strasse === 'zieht', w = r('#waehler'); f.kopf = k; f.wandUnten = w.height > innerHeight * .4 ? innerHeight : w.top;
  if (offen) f.start = [r('.titel').bottom, hk ? r('#los').top : luft.H]; else f.ziel = hk ? [r('.titel').bottom, r('#besprechen').top] : [k, innerHeight];
  if (hk) for (const [n, s] of [['netz', '#netz .schild'], ['preis', '#preis .schild'], ['kontakt', '#kontakt .schild']]) f[n] = [k + 4, r(s).top]; else { f.kontakt = [k, innerHeight]; f.links = r('#kontakt .schild').right; delete f.netz; delete f.preis; } f.fahrt = r('.amweg').bottom;
  if (offen) luft._nameLegen(); const px = (e, t) => Object.assign(e.style, { left: `${t.x}px`, top: `${t.y}px`, width: `${t.b}px`, height: `${t.h}px` }); px(tafel, luft.textfeld()); px(tafelbild, luft.textfeld('bild')); A.zeiten(hk); A.messen(); luft.fahrplan(A.ab); gTop = ende.getBoundingClientRect().top + scrollY;
}
/** Standbild mit geraeumtem Weg, solange die Landschaft noch laedt oder wenn es sie nicht gibt */
const freiBild = () => { $('#buehne source').srcset = datei(`weg/start-breit-frei${WEG.bild}.webp`); $('#buehne img').src = datei(`weg/start-handy-frei${WEG.bild}.webp`); };
const danach = () => { spruch.innerHTML = WEG.frei; };
function melde(a) {
  if (a === 'zukurz') { griffText.textContent = WEG.zukurz; W.dataset.strasse = 'offen'; return; } W.dataset.strasse = a; griffText.textContent = griffAlt;
  if (a === 'flug') { danach(); messen(); }
  if (a === 'gebaut') { danach(); anwenden(true); messen(); ansage.textContent = WEG.freiAnsage; const f = document.activeElement; if (!alt3 && matchMedia('(pointer:fine)').matches && rolle() < innerHeight * .3 && (f === document.body || f?.closest('#start'))) $('#besprechen .knopf').focus({ preventScroll: true }); }
}

// ---------- Kundentafel: Bild und Liste lassen sich antippen, jeder Betrieb rastet ein
const N = kunden.length, liste = $('#namen'), knoepfe = kunden.map((e, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = $('h3', e).textContent; b.addEventListener('click', () => zuKunde(i)); liste.append(b); return b; }), [zurueck, weiter] = $$('.schritt'), K = () => A.ab.find((a) => a.name === 'kunden'); let gezeigt = -1, dran = 0;
// Jeder Betrieb bekommt gleich viel Rollweg (--je in weg.css), auch der erste und der letzte. Der Rastpunkt liegt in der Mitte seines Stuecks
$('#kunden').style.setProperty('--n', N); kunden.forEach((_, i) => { const r = document.createElement('i'); r.className = 'rast'; r.style.top = `calc(var(--vor,0px) + var(--je) * ${i + .5})`; $('#kunden').append(r); });
function zuKunde(i, gleich) { const k = K(); scrollTo({ top: k.von + (k.bis - k.von) * (klemm(i, 0, N - 1) + .5) / N, behavior: 'instant' }); if (gleich) { y = rhAlt = rolle(); tempo = 0; dran = i; luft.nr = i; luft.wand.auf(i, true); zeige(i); } }
function zeige(z) { if (z === gezeigt) return; gezeigt = z; kunden.forEach((e, j) => e.toggleAttribute('data-jetzt', j === z)); knoepfe.forEach((e, j) => (j === z ? e.setAttribute('aria-current', 'true') : e.removeAttribute('aria-current'))); zahlFeld.textContent = WEG.nr(z + 1, N); tafelbild.href = $('a', kunden[z]).href; zurueck.setAttribute('aria-disabled', z === 0); $('span', weiter).textContent = z === N - 1 ? WEG.zumPreis : WEG.weiter; const b = knoepfe[z]; liste.scrollTo({ left: b.offsetLeft - liste.offsetLeft - (liste.clientWidth - b.offsetWidth) / 2, behavior: ruhig ? 'instant' : 'smooth' }); }
zurueck.addEventListener('click', () => { if (dran > 0) zuKunde(dran - 1); }); weiter.addEventListener('click', () => { if (dran < N - 1) zuKunde(dran + 1); else { $('#preis').scrollIntoView({ behavior: 'instant' }); rast = true; } });      // ein Klick ist ein Schnitt hinter dem Schneeschauer, keine Fahrt

const ort = platz(() => { const r = rolle(); return r >= gTop - 36 ? ['ende', (r - gTop) / (ende.offsetHeight || 1)] : ['weg', A.ort(r)]; }, (n, s) => { messen(); return n === 'ende' ? gTop + s * ende.offsetHeight : A.hin(s); }, () => { y = rhAlt = rolle(); tempo = 0; });      // wo der Besucher steht, damit er beim Drehen des Handys und beim Zoomen am Rechner dort bleibt
const kontakt = $('#kontakt .fest>*'), scharf = schaerfe(), FEDER = 10; let wegAlt = 1, alt = 0, uhr = 0, zahl = 0, teilAlt = '', steht = 0, schief = false;
let tempo = 0, rhAlt = 0, rast = false, still = 0, halt = null, haltDa = 0;                // rhAlt: Rollhoehe im letzten Bild. still: so viele Sekunden ruht der Finger. halt: Hier haelt jemand zwischen zwei Stationen
let sprung = 0, platzNr = 0, vorhang = 0, letzte = null, lag = false;                      // Schneeschauer nach einem Sprung. sprung: so oft ist der Besucher gesprungen, platzNr: bis zu diesem Sprung ist das Bild mitgekommen, letzte: das Bild davor
function bild(jetzt) {
  if (!luft) return; const kl = scharf.takt(jetzt, !tempo && y === rolle()); if (kl === true) return requestAnimationFrame(bild); if (kl) { luft.groesse(); luft.neu = true; }      // erst kleiner machen, dann gleich neu zeichnen: sonst ist die Buehne ein Bild lang leer
  requestAnimationFrame(bild); const dt = Math.min(.05, (jetzt - alt) / 1000), vh = innerHeight; alt = jetzt; const vorher = y, rh = rolle(), ruck = rh - rhAlt, deckt = rh >= gTop, k0 = K(), wand = (v) => v >= k0.von && v <= k0.bis; rhAlt = rh; still = Math.abs(ruck) < .5 ? still + dt : 0;
  if (ruhig || deckt) { y = rh; tempo = 0; rast = false; }
  else if (rast || (Math.abs(ruck) > vh * 1.3 || Math.abs(rh - y) > vh * 2) && !(wand(y) && wand(rh))) { sprung++; y = rh; rast = Math.abs(ruck) > vh * dt * 3; tempo = rast ? 0 : ruck / Math.max(dt, .008); }      // ein Klick im Menue oder ein Tipp auf die Uhr am iPhone: Die Kamera rast nicht an allem vorbei, ein kurzer Schneeschauer deckt den Schnitt zu. Vor der Wand steht sie sowieso
  else { const e = Math.exp(-FEDER * dt), d = y - rh, j = (tempo + FEDER * d) * dt; tempo = (tempo - FEDER * j) * e; y = rh + (d + j) * e; if (Math.abs(rh - y) < .3 && Math.abs(tempo) < 3) { y = rh; tempo = 0; } }      // die Kamera haengt an einer weichen Feder: Sie faehrt sanft an und laeuft sanft aus, ohne zu pendeln
  if (y < gTop) {
    const i = klemm(Math.floor((rh - k0.von) / (k0.bis - k0.von || 1) * N), 0, N - 1); A.bei(y); luft.takt(dt, A.jetzt); let k = A.bei(y); const T = A.jetzt, [a, n] = A.ab, da = T.name === 'kunden'; if (q.has('tag')) k.tag = +q.get('tag');
    dran = i; if (i !== luft.nr) { luft.nr = i; luft.wand.auf(i, !da); }                                                                    // Es zaehlt, wohin der Besucher gerollt hat, nicht wo die Kamera noch unterwegs ist: So dreht die Wand nur einmal
    // Der Schauer laeuft nach der Uhr, nicht nach der Rollhoehe: .16 s zu, dahinter wechselt der Ort, .36 s auf. So steht beim Anhalten nie ein weisses Bild
    let zu = false, gleich = false; if (lag && platzNr !== sprung) vorhang = 1; if (platzNr === sprung) vorhang = Math.max(0, vorhang - dt / .36); else if (!letzte || ruhig || (vorhang = Math.min(1, vorhang + dt / .16)) === 1) { platzNr = sprung; gleich = true; } else zu = true;
    const v1 = (n.von - a.bis) * .38, netz = ruhig ? +(T.name === 'netz') : y > n.bis ? 1 - klemm((y - n.bis) / (k0.von - n.bis) / .42) : klemm((y - n.von + v1) / (v1 + (n.bis - n.von) * .5)); let L = { teil: T.name, t: T.t, p: T.p, netz }; if (zu) ({ k, L } = letzte); else letzte = { k, L };
    steht = luft.neu || y !== vorher || luft.unruhig || luft.wand.t < 1 || vorhang ? 0 : steht + 1; luft.neu = false; if (!ruhig || steht < 12) luft.bild(k, { ...L, gleich, weiss: Math.max(weich(vorhang), weich(1.4 - (gTop - y) / vh * 1.4)) }, dt);
    const weg = klemm(((gTop - y) / vh - .8) / .16); if (weg !== wegAlt) { wegAlt = weg; kontakt.style.opacity = weg < 1 ? weg : ''; }                   // Das helle Blatt schiebt sich ueber das Bild, nicht ueber einen angeschnittenen Satz
    // Haelt jemand zwischen zwei Stationen an, kommt nach einem Augenblick der Text der naeheren dazu: kein Halt ohne Worte. Er bleibt, solange nur ein kleines Stueck weitergerollt wird, sonst blinkt er beim Mausrad
    const los = da && T.t && (T.p ? T.t > .03 : T.t < .8); if (!T.stumm && !los || rast) halt = null; else if (still > .25) halt = { i: T.i, y: rh }; else if (halt && (halt.i !== T.i || Math.abs(rh - halt.y) > vh * .1)) halt = null; haltDa = ruhig ? +!!halt : klemm(haltDa + (halt ? dt : -dt) / .2);
    A.texte(!!halt); zeige(luft.wand.zeigt); const an = !da ? 0 : !T.t || T.p ? 1 : Math.max(klemm((T.t - .36) / .10), haltDa); tafel.style.setProperty('--da', an); W.toggleAttribute('data-fort', los && !halt);
    if (da && T.t && an && !ruhig) { const a = luft.textfeld(), b = luft.textfeldJetzt(); tafel.style.transform = `translate(${b.x - a.x}px,${b.y - a.y}px) scale(${b.b / a.b},${b.h / a.h})`; schief = true; } else if (schief) { schief = false; tafel.style.transform = ''; }   // Solange die Kamera noch faehrt, haengt der Text an der Wand wie gedruckt. Die Leiste mit den Namen kommt erst, wenn sie davor steht. Ist die Wand weg, ist auch ihr Text sofort weg, sonst blendet er ueber dem Preis aus
  }
  lag = y >= gTop; ort.merken(); const t = y > gTop - vh * .3 ? 'ende' : A.jetzt.name; if (t !== teilAlt) { W.dataset.teil = teilAlt = t; if (t !== 'kontakt') W.toggleAttribute('data-kennt', werte().name.length > 1); }
  zahl++; if (jetzt - uhr > 1000) { window.fps = zahl * 1000 / (jetzt - uhr); zahl = 0; uhr = jetzt; scharf(window.fps, luft); }
}

// ---------- Ohne 3D: Standbild, alle Texte untereinander, die Skizze als normales Bild
const flach = $('#skizze'); function skizze2d(w) { if (!W.classList.contains('ohne3d') || W.dataset.strasse !== 'gebaut') return; const v = { ...w, name: w.name || WORT.betrieb }, m = () => seite(flach, v, () => { if (werte().name === w.name) m(); }); m(); }
function ohne(e) {
  console.warn('Ohne 3D:', e?.message || e); luft = null; W.classList.add('ohne3d'); W.classList.remove('da'); tafel.removeAttribute('style'); const frei = () => { freiBild(); melde('gebaut'); }; $('#los').addEventListener('submit', () => setTimeout(frei, 0)); if (window.frueh || alt3 || W.dataset.strasse === 'gebaut') frei();
  new IntersectionObserver((l) => { for (const x of l) W.dataset.teil = x.isIntersecting ? 'start' : 'ende'; }, { rootMargin: '-90px 0px -60% 0px' }).observe($('#start')); window.bereit = window.untenBereit = true;
}
/** Sehr niedriges oder schmales Querfenster, zum Beispiel bei 300 oder 400 Prozent Zoom: Da ist fuer Bild und Text zugleich kein Platz. Eine offene Tastatur zaehlt nicht, und ein Handy, das nur kurz quer gehalten wird, auch nicht */
const niedrig = () => (innerHeight < NIEDRIG || (innerWidth > innerHeight * .95 ? innerWidth < 620 || innerWidth * innerHeight < 2e5 : innerWidth * innerHeight < 1.7e5)) && !document.activeElement?.matches('input,select');

try {
  if (alt3) { W.dataset.strasse = 'gebaut'; danach(); freiBild(); }
  await Promise.allSettled(['800 60px "Sofia Sans"', '700 60px "Sofia Sans"', '600 40px "Sofia Sans"', '900 90px Schild', '850 90px Schild'].map((f) => document.fonts.load(f, WORT.proben)));
  if (q.has('ohne3d')) throw new Error('abgeschaltet'); if (sparsam() && !q.has('voll')) throw new Error('Datensparen'); if (niedrig()) throw new Error('Fenster zu niedrig'); luft = new Luft({ leinwand: $('#oben'), griff: $('#griff') }, { dpr, handy, ruhig, melde }); bewegung(!ruhig); grafikWeg([$('#oben')], (e) => { if (luft) ohne(e); });
  await luft.laden('zufahrt', { preise: WEG.mast, drin: $$('#drin li').map((e) => [$('b', e).textContent, $('span', e).textContent]), anzahl: N });
  A = new Plan('[data-blick]', (n, p, y) => luft.blick(n, p, y), (a, b, t, y) => luft.zwischen(a, b, t, y), ruhig);
  kunden.forEach((e, i) => e.addEventListener('focusin', (ev) => { if (!ev.target.matches(':focus-visible')) return; ev.stopPropagation(); zuKunde(i, true); }));   // Tastatur: Der Betrieb ist sofort da, ohne Drehung
  anwenden(true); messen(); new ResizeObserver(() => { messen(); if (luft) luft.neu = true; }).observe(document.body); addEventListener('resize', () => { if (!luft) return; if (niedrig() && !tragbar()) return ohne(new Error('Fenster zu niedrig')); const k = punkte() / dpr; dpr *= k; luft.o.dpr *= k; if (k !== 1 || !passtNoch(luft, luft.el.leinwand)) luft.groesse(); messen(); luft.neu = true; ort.gedreht(); }); if (alt3) { luft.name(werte()); luft.sofort(); } else if (window.frueh) luft.raeumen();
  requestAnimationFrame((t) => { alt = uhr = t; y = rhAlt = rolle(); bild(t); W.classList.add('da'); window.bereit = true; window.ladezeit = performance.now(); requestAnimationFrame(() => requestAnimationFrame(() => W.classList.add('ruht'))); });
  const pfad = handy ? 'weg/tafeln/klein' : 'weg/tafeln'; for (const [i, e] of kunden.entries()) await luft?.wand.bild(i, `${pfad}/${e.dataset.bild}.webp`)?.catch?.((f) => console.warn('ohne Bild', f)); if (luft) luft.neu = true; window.untenBereit = true;
} catch (e) { if (luft || !W.classList.contains('ohne3d')) ohne(e); }
window.pruef = { get luft() { return luft; }, get h() { return luft.h; }, get o() { return luft.o; }, A, y: () => y, zuKunde };
