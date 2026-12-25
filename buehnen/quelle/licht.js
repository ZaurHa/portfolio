// „Licht an“: der dunkle Laden des Besuchers, seine Skizze, der Preis, die Kunden der Strasse, sein Treffer bei Google, das naechtliche Geretsried mit eigenen Strassen, ein helles Blatt mit allen Antworten und zurueck zum eigenen Laden.
import { Strasse, klemm, mix, weich } from './strasse.js';
import { Laden, leise } from './laden.js';
import { Nacht, SPUREN } from './nacht.js';
import { ANLAUF, mische as zwischen, Regie } from './regie.js';
import { suche, schild, seite as skizze } from './entwurf.js';
import { WORT } from '#sprache';
import { datei, sparsam } from './basis.js';
import { ohne3d } from './ohne.js';
import { rolle, lage } from './rolle.js';
import { grafikWeg, passtNoch, platz, schaerfe, tragbar } from './halt.js';
import { kuerzen, lesbar } from './orte.js';
import { ablegen, abholen, kurzName, schreibt } from './weg-name.js';
import { STAND } from './startstand.js';
const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)], W = document.documentElement, q = new URLSearchParams(location.search); window.laedt = true;
let ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches || q.has('ruhig'); const handy = Math.min(innerWidth, innerHeight) < 700, punkte = () => Math.min(devicePixelRatio, handy ? 1.6 : 1.5); let dpr = punkte();
const spruch = $('#spruch'), spruchAus = spruch.textContent, ansage = $('#ansage');

// ---------- Formular: geht sofort, auch bevor das Bild da ist
const laden = new Laden($('.laden'), { ruhig, wenn: (a) => { spruch.textContent = laden.an ? spruch.dataset.an : spruchAus; ansage.textContent = WORT[a]; requestAnimationFrame(messen); } }); laden.wartet = true;
// Solange die Welt laedt, steht im Standbild schon der getippte Name auf dem Schild und seine Skizze im Schaufenster
const [platte, probe] = [['platte', 740, 98], ['probe', 1280, 830]].map(([id, width, height]) => Object.assign(document.createElement('canvas'), { id, width, height, className: 'vorab', hidden: true })); $('#buehne picture').after(platte, probe);
/** Das Standbild fuer dieses Fenster: aufgenommen in b x h Pixeln mit der Kamera k, s ist der Platz des Ladenschilds, f der des Schaufensters. Die Seite zeigt es wie „object-fit: cover“ in 100vw x 100svh. Zahlen und Bilder entstehen zusammen (startstand.js). Fuenf Formate, damit es ueberall fast genau passt: Die Grenzen stehen auch in seiten/licht.*.html */
const FORMATE = [['breit', '(min-aspect-ratio:19/20)'], ['tablet', '(min-width:700px)'], ['klein', '(min-aspect-ratio:5/8)'], ['kurz', '(min-aspect-ratio:12/25)'], ['handy', 'all']].map(([n, m]) => [n, matchMedia(m)]), format = () => FORMATE.find(([, m]) => m.matches)[0], startbild = (n, an) => `licht/start-${n}${an ? '-an' : ''}${WORT.bild}.webp`, standbild = () => STAND[format() + (laden.an ? '-an' : '') + WORT.bild];
const beschriften = () => {
  if (W.classList.contains('da')) return; const v = laden.werte, n = laden.an && kurzName(v.name); platte.hidden = probe.hidden = !n; if (!n) return; const { b, h, s, f } = standbild();
  for (const [e, [l, o, r, u]] of [[platte, s], [probe, f]]) e.style.cssText = `--q:max(100vw/${b},100svh/${h});left:calc(50vw + ${l - b / 2}*var(--q));top:calc(50svh + ${o - h / 2}*var(--q));width:calc(${r - l}*var(--q));height:calc(${u - o}*var(--q))`;
  schild(platte, n, null, '#303b60', '#fff7ea'); skizze(probe, { ...v, name: n, ort: v.ort || WORT.ort }, beschriften);
}; for (const [, m] of FORMATE) m.addEventListener('change', beschriften);
/** Uebergabe: Die Kamera steht zuerst genau dort, wo das Standbild aufgenommen wurde, und gleitet dann in ihre Stellung fuer dieses Fenster. Sonst steht das Haus einen Moment doppelt da */
let ankunft = null; function wieStandbild() { const { b, h, k } = standbild(), sv = R.hoehe, q = Math.max(S.B / b, sv / h); return { ...k, fov: 360 / Math.PI * Math.atan(Math.tan(k.fov * Math.PI / 360) * S.H / (h * q)), hoch: (sv / 2 + q * h * k.hoch) / S.H - .5, rechts: q * b * k.rechts / S.B }; }
const leer = () => {}, nein = () => Promise.reject(new Error('kein WebGL2'));
const [S, N] = (() => { try { return [new Strasse($('#unten'), { dpr, handy, ruhig }), new Nacht($('#oben'), { dpr: handy ? Math.min(dpr, 1.5) : Math.min(dpr, 1.25), handy, ruhig })]; } catch { return [{ s: { schirme: {} }, laden: nein, malen: leer, einschalten: leer, ausschalten: leer }, { laden: nein, name: leer }]; } })();
S.still = q.has("still"); S.preise = WORT.tafel; const leisten = $$('.suchen li'), leistenText = leisten.map((l) => $('span', l)), teilen = $$('.teilen'); let fragen = [];
laden.neu = (v) => { beschriften(); document.dispatchEvent(new CustomEvent('betrieb', { detail: { name: v.name, ort: laden.werte.ort } })); fragen = laden.bekannt ? suche(v.art, v.ort, v.name, v.beruf) : suche('maler', v.ort, '', ''); if (N.bereit) N.name({ name: v.name, farbe: v.g.farbe }); for (const b of teilen) b.hidden = !v.name; for (const a of $$('[data-sprache],.k-gesichter a')) a.hash = v.name ? 'laden=' + encodeURIComponent([v.name, laden.werte.ort, laden.gewaehlt ? v.art : '', v.beruf].join('|')) : ''; merke(); }; laden.alt = null;
// Was jemand eingetippt hat, steht wieder da: nach dem Neuladen, nach „Zurueck“, nach einem Sprunglink und nach dem Umschalten der Buehne. Es liegt nur im Verlauf und im Zwischenspeicher dieses Tabs, nicht in der Adresse
let mz = 0; function merke() { clearTimeout(mz); mz = setTimeout(() => { const v = laden.werte, t = [v.name, laden.ort.hasAttribute('data-auto') ? '' : v.ort, laden.gewaehlt ? v.art : '', v.beruf]; ablegen(t); try { history.replaceState({ ...history.state, laden: t }, ''); } catch { /* zu oft oder gesperrt */ } }, 300); }
{ const m = location.hash.match(/^#(?:laden|skizze)=(.+)/), t = m ? lesbar(m[1]).split('|') : history.state?.laden || (['name', 'ort', 'art'].some((k) => q.get(k)) ? [q.get('name') || '', q.get('ort') || '', q.get('art') || ''] : abholen()) || []; if (t[1]) laden.ort.value = kuerzen(t[1], 24); if (t[2]) { const r = laden.arten.querySelector(`[value="${CSS.escape(t[2])}"]`); if (r) { r.checked = laden.gewaehlt = true; if (t[3]) laden.beruf.value = kuerzen(t[3], 28); laden._kurz(); } } if (t[0]) laden.setzen(kuerzen(t[0], 60)); if (m && t[4] === 'an') setTimeout(() => laden.licht(false), 900); if (m) history.replaceState(history.state, '', location.pathname + location.search); }
// Fuenfter Teil „an“: Der Name kommt aus dem Feld am Ende einer Unterseite. Wer dort auf „Ansehen“ gedrueckt hat, muss den Schalter nicht noch einmal druecken
// Ein persoenlicher Link, der in diesem Tab geoeffnet wird, laedt die Seite nicht neu. Darum macht sie es selbst, aber nur fuer einen anderen Betrieb und nie, solange jemand eine Anfrage schreibt
addEventListener('hashchange', () => { const m = location.hash.match(/^#(?:laden|skizze)=(.+)/), n = m && kuerzen(lesbar(m[1]).split('|')[0].trim(), 60); if (!m) return merke(); if (n && n !== laden.werte.name && !schreibt()) { scrollTo({ top: 0, behavior: 'instant' }); location.reload(); } else history.replaceState(history.state, '', location.pathname + location.search); });
// Wer drueckt, bevor die Welt geladen ist, bekommt sein Licht im Standbild. Die Welt uebernimmt spaeter, schon beleuchtet
const male = () => { if (W.classList.contains('da')) return; beschriften(); $$('#buehne source').forEach((s, i) => { s.srcset = datei(startbild(FORMATE[i][0], laden.an)); }); $('#buehne img').src = datei(startbild('handy', laden.an)); }; new MutationObserver(male).observe($('.laden'), { attributes: true, attributeFilter: ['data-licht'] });
const hell = new Image(); hell.fetchPriority = 'high'; hell.src = datei(startbild(format(), true)); laden.vorab = () => { hell.decode().then(() => setTimeout(() => { if (!window.bereit) laden.bereit(); }, 420)).catch(leer); };
laden.erkennen(); laden.malen(); if (window.frueh) laden.licht();

// ---------- Freie Fenster zwischen den Texten, in Pixeln: hier hinein stellt die Kamera ihr Motiv
const hk = () => S.B / S.H < .95, kasten = (s) => lage($(s)), fen = {}, sanft = {}, G = { oben: 1e9, unten: 1e9, fuss: 1e9, naht: 1e9 }; let R, schub = 0; const preisText = $('#preis .oben'), blatt = $('#ende'), oberkante = (l) => Math.min(...l.map((s) => $(s)).filter((e) => e?.offsetHeight).map((e) => lage(e).top));
function messen() {
  if (!R || !S.H) return; const B = S.B, k = kasten('.kopf').height, z = laden.an ? 'an' : 'aus', t = kasten('.held .titel'), hoch = hk(), rand = B * .035;
  fen[z] = hoch ? [rand, B - rand, t.bottom + 8, Math.max(oberkante(['.held .satz', '.held fieldset', '.felder', '.schalter']) - 16, t.bottom + 8 + S.H * .16)] : [rand, B - rand, k - 14, t.top - 12]; fen.aus ||= fen[z]; fen.an ||= fen[z];
  // Tippt jemand am Handy, verdeckt die Tastatur den Laden. Dann rueckt die Kamera das Schild in den Streifen, der ueber dem Feld frei bleibt
  const vv = visualViewport, tipp = hoch && z === 'aus' && !!vv && vv.height < innerHeight * .78 && document.activeElement === laden.name; if (tipp !== !!fen.tippt) W.toggleAttribute('data-tippt', fen.tippt = tipp); if (tipp) fen.tipp = [rand, B - rand, vv.offsetTop + 10, Math.max(vv.offsetTop + 80, oberkante(['.held fieldset', '.felder', '.schalter']) - 12)];
  const frei = kasten('.werkstatt').top - kasten('#kontakt .fest').top - 14; fen.eng = hoch && frei - k < S.H * .28; fen.daheim = [rand, B - rand, k - (fen.eng ? 0 : 6), Math.max(frei, k + S.H * (fen.eng ? .2 : .3))]; fen.kopf = k; fen.preis = [k + 8, kasten('#preis .oben').top - 12]; fen.preisRechts = Math.max(...$$('#preis .oben>*').flatMap((e) => { zeilen.selectNodeContents(e); return [...zeilen.getClientRects()].map((q) => q.right); })) - schub; fen.lesen = [kasten('.lesen h2+p').bottom, kasten('.treffer').top]; $('.suchen').style.setProperty('--unter', Math.round(kasten('#netz .oben p').bottom - kasten('#netz .fest').top) + 'px'); const liest = W.dataset.sicht === 'ki', H = $$('.haus'), mass = B + 'x' + S.H; for (const h of H) { const n = h.closest('section').dataset.szene; if (!liest) fen[n] = lage(h).top; else if (fen.mass !== mass) fen[n] = S.H * (hoch ? .68 : .84); } fen.mass = mass; if (liest) { const l = H.filter((h) => $('.ki', h)), o = Math.max(...l.map((h) => lage($('.ki', h)).bottom)), u = Math.min(...l.map((h) => $('.zeile', h)).filter((z) => z.offsetHeight).map((z) => lage(z).top)); fen.ki = hoch && u - o > S.H * .27 ? [0, B, o + 14, u - 14] : null; } fen.laden = Math.min(...['zaira', 'dpfkat', 'tankardar', 'flott'].map((n) => fen[n])); R.messen(); const g = blatt.getBoundingClientRect(); G.oben = g.top + scrollY; G.unten = g.bottom + scrollY; G.fuss = $('footer').getBoundingClientRect().top + scrollY; G.naht = (im('skizze').bis + im('preis').von) / 2;
}
const zeilen = document.createRange(), krone = (F) => klemm(((F[3] - F[2]) / S.H - .338) / .008);                                // wird das Fenster am Handy niedrig, zeigt die Kamera nur noch die Ladenfront, dafuer gross
let zug = 0, tippen = 0, kiT = 0; const mische = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
function strasse(id, p) {
  const L = S.lage, f = L.frei, h = hk(), da = (n) => S.s.schirme[n]?.userData;
  if (id === 'skizze' && da('frei')) {                                                                                     // nah ans eigene Schaufenster: jetzt kann man die Skizze lesen
    const m = da('frei'), k = kasten('.kopf').height; if (h) { const o = k + 12, u = fen.skizze - 18, br = klemm((u - o) * .80 / (m.verh * S.B), .5, .93); return S.schirmBlick('frei', { breit: br, u: .5, v: Math.min((o + u) / 2, o + 46 + br * S.B * m.verh / 2) / S.H, w: mix(4, 0, p), f: 40, leer: 1, unten: .9, tief: klemm((1 - fen.skizze / S.H - .26) / .3), oben: .5 }); }
    return S.schirmBlick('frei', { breit: Math.min(.525, .62 * S.H / (m.verh * S.B)), u: .665, v: .50, w: mix(7, 2, p), f: 30, leer: 1, seite: .93, von: .12, bis: .47, unten: .15, oben: .5 });
  }
  if (id === 'preis') {                                                                                                    // die Preistafel steht am Anfang der Strasse
    const m = da('mast'); if (!m) return S.passend([L.garten.b - 9, L.garten.b, 0, 7], [0, S.B, 80, S.H * .7], { unten: .9 });
    if (h) { const [o, u] = fen.preis, br = klemm((u - o) * .97 / (m.verh * S.B), .33, .74); return S.schirmBlick('mast', { breit: br, u: .5, v: (o + u) / 2 / S.H, w: mix(-48, -43, p), f: 42, y: 1.7, leer: 1, unten: .92, tief: klemm((1 - u / S.H - .38) / .3), oben: .3 }); }
    return S.schirmBlick('mast', { breit: Math.min(.212, .655 * S.H / (m.verh * S.B)), u: S.H < 520 ? .69 : .60, v: S.H < 520 ? .53 : .465, w: mix(-49, -43, p), f: 40, y: 1.75, leer: 1, seite: .80, von: .14, bis: .52, unten: .30, oben: .30 });
  }
  if (id === 'kopf') { const t = weich(zug), u = sanft.tipp ? weich(tippen) : 0; let F = mische(sanft.aus, sanft.an, t), X = mische([f.a - (h ? 1.9 : .2), f.b + (h ? 1.9 : .2), -.1, h ? 6.2 : 7.35], [f.a - .1, f.b + .1, -.1, h ? mix(4.6, WORT.dachOben, krone(sanft.an)) : WORT.dachOben], t); if (u) { const T = sanft.tipp, br = f.b - f.a - .3; X = mische(X, [f.a + .15, f.b - .15, Math.max(-.1, 4.72 - br * (T[3] - T[2]) / (T[1] - T[0])), 4.72], u); F = mische(F, T, u); } return S.passend(X, F, { f: h ? 40 : 30, w: mix(-2, 1.5, p), unten: mix(.9, .25, u), oben: h ? (1 - u) * mix(.55, mix(.95, .2, krone(sanft.an)), t) : 0 }); }
  const dach = kasten('.kopf').height, e = weich(kiT), unter = (F) => (e && fen.ki ? mische(F, fen.ki, e) : F), neben = (K) => { const m = !h && e && da(id === 'logistik' ? 'iplogistik' : id); if (m || (!h && e)) K.rechts += 2 * e * (id === 'logistik' || !m ? .2 : klemm((S.B - k0 - umriss(m, K)[2]) / S.B, .1, .32)); return K; }, k0 = S.B * .039;      // neben: quer steht links der Text, die Website des Ladens rueckt nach rechts, so weit sie ganz im Bild bleibt
  if (id === 'ankunft') {                                                                                                  // Blick die Strasse entlang. Am Rechner so nah, dass die Preistafel links ganz aus dem Bild ist, je breiter das Fenster, desto naeher: Hier landet, wer im Menue auf „Projekte“ drueckt
    const w = (h ? -38 : -34) * Math.PI / 180, z = h ? 22 : klemm(4.5 + 14.8 * S.H / S.B, 10.5, 14.5), px = h ? -41.2 : -40.4;
    return { x: px + z * Math.tan(w), y: 2.2, z, fov: h ? 30 : 40, hoch: h ? Math.min(-.12, (fen.ankunft - 20) / S.H - .5 - 2.2 * Math.cos(w) / (2 * z * Math.tan(Math.PI / 12))) : -.05, rechts: 0, dreh: w, neig: 0, unten: .95, seite: 0, von: .02, bis: .6, flut: 0, oben: h ? .5 : .42, tief: h ? 0 : -.2, steil: 0, klar: .8, leer: 0 };
  }
  // Die Kundenstrasse: Ein Laden nach dem anderen fuellt das Bild, ganz und fast von vorn. Oben endet sein Schild unter dem Menue, unten steht er auf dem Text. Quer ist das ein schmaler Streifen auf der dunklen Strasse, dort wird nur dieser Streifen dunkel (steil)
  const lade = ([br, dx, hoehe], c, oben, unten, ruhe) => S.passend([c + dx - br / 2, c + dx + br / 2, -.15, hoehe], unter([0, S.B, dach + oben, unten - (h ? 10 : 14)]), { f: h ? 28 : 30, w: -4, nah: 5, ky: 1.9, klar: 1, ...(h ? { unten: mix(.9, .3, e), tief: mix(ruhe, 0, e), oben: .5 } : { unten: 1, steil: 1, tief: (.87 - unten / S.H) / .3 }) }), tief = h && fen.laden ? klemm((1 - fen.laden / S.H - .26) / .3) : 0;
  // Sichtbare Meter, Versatz der Mitte und Hoehe bis ueber das Schild: Handy, Tablet hochkant, quer
  const LADEN = { zaira: [[5.6, -.45, 4.6], [6.8, -.45, 4.6], [9, -.6, 4]], dpfkat: [[6.3, 1.12, 4.6], [8.5, .6, 4.6], [9.6, .5, 5.4]], tankardar: [[8.9, .05, 4.6], [9.4, .1, 4.6], [9.6, 0, 5.4]], flott: [[7.8, .55, 4.6], [9.2, .55, 4.6], [9.8, 1.2, 5.5]] }[id];
  if (LADEN) { const M = LADEN[h ? +(S.B >= 700) : 2], K = lade(M, L[id].c, h ? 12 : 8, fen.laden, tief); if (h) K.x += mix(...weite(id, K), p) - blickpunkt(K); return neben(K); }
  if (id === 'logistik') { const l = L.logistik, hoehe = h ? 4.9 : 5.9, einzeln = h && S.B < 700, halb = einzeln ? 2.75 : h ? 4.15 : klemm(S.B * (hoehe + .15) / (fen.logistik - dach - 22) / 2 - .5, 4.15, l.br / 2); return neben(lade([einzeln ? 6.6 : 8.8, 0, hoehe], mix(l.a + halb, l.b - halb, p), h ? 24 : 8, fen.logistik, Math.max(tief, .6))); }      // vier Tore: Die Kamera faehrt so weit an ihnen entlang, wie das Fenster zu schmal fuer alle ist. Am Handy eins nach dem anderen, sonst kann man die Websites nicht lesen
  return h ? S.passend([f.a - .1, f.b + .1, -.1, fen.eng ? 4.5 : WORT.dachOben], fen.daheim, { f: 40, w: mix(-3, 2, p), unten: 1, tief: 1 }) : S.passend([f.a - .3, L.werkstatt.b + .2, -.1, WORT.dachOben], fen.daheim, { w: mix(-4, 3, p), unten: 1, tief: .3 });
}
/** Wo haengt die Website im Laden? Mitte ab der linken Hauswand, Breite, Hoehe und Tiefe, in Metern */
const SCHIRM = { zaira: [2.04, 2.12, 1.55, -.33], dpfkat: [6.77, 2.4, 1.77, -.3], tankardar: [6.9, 3.2, 3.55, 1.3], flott: [6.65, 3.5, 1.88, 5.7] }, blickpunkt = (K) => K.x - K.z * Math.tan(K.dreh), meter = (K) => S.H * Math.cos(K.dreh) / (2 * K.z * Math.tan(K.fov * Math.PI / 360));      // meter: So viele Pixel ist ein Meter Hauswand breit
/** Hochkant: Von welchem bis zu welchem Blickpunkt steht die Website ganz im Bild, mit etwas Luft am Rand? Vom Nachbarhaus ist dabei nie mehr als ein Fuenftel zu sehen */
function weite(id, K) { const [m, b, y, z] = SCHIRM[id], { a, b: e } = S.lage[id], [l, r] = [-1, 1].map((s) => S.wurf(K, a + m + s * b / 2, y, z)[0]), luft = S.B * .04, k = b / (r - l), nah = .3 * S.B / meter(K), px = blickpunkt(K), von = Math.max(px - (S.B - luft - r) * k, a + nah), bis = Math.min(px + (l - luft) * k, e - nah); return von < bis ? [von, bis] : [(von + bis) / 2, (von + bis) / 2]; }
/** So viele Pixel laeuft das Bild am hohen Bildschirm hoechstens, waehrend man einen rollt */
const TEMPO = 1.2;
/** Weg des Bildes in Pixeln von einer Kamera zur anderen, gerechnet mit seiner schnellsten Stelle: Aendert sich dabei der Abstand, laeuft es am Rand schneller als in der Mitte */
function laufweg(A, Z) { let m = 0; for (let i = 0, K = A; i < 8; i++) { const N = zwischen(A, Z, (i + 1) / 8); for (const s of [-1, 0, 1]) { const X = blickpunkt(K) + s * S.B / meter(K) / 2, [a, b] = S.wurf(K, X, 1.5, 0), [c, d] = S.wurf(N, X, 1.5, 0); m = Math.max(m, 8 * Math.hypot(c - a, d - b)); } K = N; } return m; }
/** Hochkant: Die Fahrt zum naechsten Laden bekommt so viel Rollweg, dass das Bild nie schneller als TEMPO laeuft. Der ganze Rest gehoert dem Laden */
function gleitet(a, weg) { if (!hk() || !MARKE[a.name]) return 0; if (a.name === 'logistik') return a.bis - a.von; return klemm(weg - laufweg(strasse(a.name, 1), strasse(R.ab[R.ab.indexOf(a) + 1].name, 0)) / (TEMPO * (1 - ANLAUF)), weg * .25, weg * .8); }
/** Wo wechselt der Text? Zwischen zwei Laeden, sobald der naechste naeher an der Bildmitte steht. MARKE: die Mitte zwischen Schild und Website, in Metern ab der linken Hauswand */
const MARKE = { zaira: 1.8, dpfkat: 6.4, tankardar: 5.5, flott: 7.8, logistik: 2.15 }, marke = (n) => S.lage[n].a + MARKE[n];
function wechsel(a, z) {
  if (MARKE[a]) return [(K) => K.px < (marke(a) + marke(z)) / 2]; const m = a === 'preis' && S.s.schirme?.mast?.userData; if (!m) return [(K, t) => t < .45];
  return hk() ? [(K) => umriss(m, K)[2] > S.B * .3] : [(K) => umriss(m, K)[0] > 80, (K) => { const [, , re, un] = umriss(m, K); return re > 0 && un > fen.ankunft + 2; }];      // quer nimmt die Preistafel den Text mit hinaus (schieben), und die Ueberschrift kommt, sobald die Tafel ueber ihr oder aus dem Bild ist
}
R = new Regie('[data-szene]', { ruhig, blick: (n, p) => (n === 'netz' || n === 'lesen' ? N.blick(n, p, fen.lesen) : strasse(n, p)), himmel: () => N.blick('himmel'), schiene: { get preis() { const a = im('preis'); return hk() || a.bis - a.von < 2 ? [0] : [0, klemm(.25 * R.hoehe / (a.bis - a.von))]; }, ankunft: [0], zaira: [0], dpfkat: [0], tankardar: [0], flott: [0], logistik: [0, 1] }, gleitet, wechsel });      // quer steht der Preis ein Viertel Bildschirm lang still, damit man ihn lesen kann
 S.neu = () => { R.gleis = null; };

// ---------- Mensch oder ChatGPT, Ton, Menue, Hinweise
const STATION = new Set(['zaira', 'dpfkat', 'tankardar', 'flott', 'logistik']); let ki = q.has('ki');
function sehen(teil) { const a = ki && STATION.has(teil); S.wortZiel = +a; if ((W.dataset.sicht === 'ki') !== a) { W.dataset.sicht = a ? 'ki' : 'mensch'; messen(); } }
for (const b of $$('#sicht button')) b.setAttribute('aria-pressed', (b.value === 'ki') === ki);
for (const b of $$('#sicht button')) b.addEventListener('click', () => { ki = b.value === 'ki'; for (const k of $$('#sicht button')) k.setAttribute('aria-pressed', k === b); const o = !W.classList.contains('da'); if (o) sehen(W.dataset.teil); if (ki && (o ? W.dataset.teil : R.name) === 'ankunft') document.getElementById('zaira').scrollIntoView(); });
for (const b of $$('.ton:not(.regung)')) b.addEventListener('click', () => { leise.an = !leise.an; for (const k of $$('.ton:not(.regung)')) k.setAttribute('aria-pressed', !leise.an); });
$('#sicht').addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible') && !$('#sicht').matches(':hover') && getComputedStyle($('#sicht')).opacity < .5) $('#nachbarn').scrollIntoView({ behavior: 'instant' }); });
// Der letzte Laden liegt hinter dem hellen Blatt: der Link muss bis unter das Blatt rollen
addEventListener('click', (e) => { if (!e.target.closest?.('[href="#kontakt"]') || W.classList.contains('ohne3d')) return; e.preventDefault(); menue.open && menue.close(); messen(); scrollTo({ top: G.unten, behavior: 'instant' }); const k = $('#kontakt'); k.tabIndex = -1; k.focus({ preventScroll: true }); });
// Mit der Tastatur zum letzten Laden: das helle Blatt ganz wegrollen, sonst liegt der Knopf noch dahinter
$('#kontakt').addEventListener('focusin', (e) => { if (!e.target.matches(':focus-visible') || W.classList.contains('ohne3d')) return; messen(); if (scrollY < G.unten - 2) scrollTo({ top: G.unten, behavior: 'instant' }); });
const menue = $('#menue'); $('.menueknopf').addEventListener('click', (e) => { menue.showModal(); if (e.detail) menue.focus(); }); menue.addEventListener('click', (e) => { if (e.target.closest('a,.zu')) menue.close(); });
const hinweis = $('#hinweis'); let hz; const sagen = (t) => { hinweis.textContent = t; hinweis.dataset.an = ''; clearTimeout(hz); hz = setTimeout(() => hinweis.removeAttribute('data-an'), 2600); };
for (const b of teilen) b.addEventListener('click', async () => { const v = laden.werte, url = location.origin + location.pathname + '#laden=' + encodeURIComponent([v.name, v.ort, v.art, v.beruf].join('|')); try { if (navigator.share && matchMedia('(pointer:coarse)').matches) await navigator.share({ text: WORT.geteilt(v.name), url }); else { await navigator.clipboard.writeText(url); sagen(WORT.kopiert); } } catch { /* abgebrochen */ } });
// „Bewegung anhalten“ wirkt sofort und an Ort und Stelle. In der Adresse steht es auch, damit es beim Neuladen so bleibt
const regung = () => { for (const k of $$('.bewegung')) k.textContent = WORT.bewegung[+ruhig]; for (const k of $$('.regung')) k.setAttribute('aria-pressed', !ruhig); for (const a of $$('[data-sprache],.k-gesichter a')) a.search = q.has('ruhig') ? 'ruhig=1' : ''; }; regung();
for (const b of $$('.bewegung,.regung')) { b.hidden = matchMedia('(prefers-reduced-motion:reduce)').matches; b.addEventListener('click', () => {
  ruhig = !ruhig; ruhig ? q.set('ruhig', 1) : q.delete('ruhig'); regung(); for (const o of [S, N, R, laden]) o.ruhig = ruhig; R.gleis = null; if (ruhig) S.tafel?.(9); if (menue.open) menue.close();
  for (const k of ['name', 'ort', 'art']) q.delete(k); history.replaceState(history.state, '', location.pathname + (String(q) ? '?' + q : ''));      // der Name steht im Verlauf (merke), nicht in der Adresse: Sonst kaeme nach dem Neuladen ein alter zurueck
}); }
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') S.mx = e.clientX / innerWidth - .5; });

// ---------- Suchleisten ueber der Stadt: Buchstaben tippen sich ein, danach laeuft das Licht los. Wo sie stehen, sagt stil.css
function suchen(p, sicht) {
  leisten.forEach((l, i) => { const s = klemm((p - .02 - i * .15) / .07), t = fragen[i] || '', n = Math.round(s * t.length), x = leistenText[i]; l.toggleAttribute('data-an', sicht && s > 0); if (x.dataset.t !== t + n) { x.dataset.t = t + n; x.textContent = t.slice(0, n); } });
  return SPUREN.map((_, i) => klemm((p - .06 - i * .15) / .24));
}

// ---------- Ein Bild
let nachtSeit = 0, nachtZug = 0, warm = false, luecke = 0; const im = (n) => R.ab.find((a) => a.name === n);
// Wo der Besucher steht, damit er beim Drehen des Handys und beim Zoomen am Rechner dort bleibt. Bleibt das Fenster hoch oder quer, gilt die genaue Stelle der Fahrt, auch zwischen zwei Laeden, sonst der naehere Laden
const ort = platz(() => { const r = rolle(); return r > G.oben - 36 && r < G.unten ? ['ende', (r - G.oben) / (G.unten - G.oben)] : [R.name, R.p, R.stelle(r), hk()]; }, (n, p, s, h) => { messen(); if (n === 'ende') return G.oben + p * (G.unten - G.oben); if (h === hk()) return R.rollhoehe(s); const a = im(n); return R.schiene[n]?.length === 1 ? a.von : a.von + p * (a.bis - a.von); }, () => { y = rhAlt = rolle(); tempo = 0; });
let alt = performance.now(), y = scrollY, uhr = alt, zahl = 0, tempo = 0, rhAlt = y, rast = false, spruenge = 0, stufe = null, lag = false, seite = null, vorhang = 0, letzte = null, teilAlt = '', nachtAlt = '', flutAlt = 0, dunkAlt = 0, sziAlt = ''; const buehne = $('#buehne'), tore = $$('[data-tor]'), anfrage = $('#anfrage'), scheibe = $('#scheibe'); let zettel = 0;
// Ein Tipp auf das Schaufenster oeffnet die echte Website des Kunden. Fuer Tastatur und Vorleser steht derselbe Link im Text darunter
const TORE = ['iplogistik', 'mhlogistik', 'mrg', 'olymp'], fenster = document.createElement('div'), flaechen = TORE.map(() => { const a = Object.assign(document.createElement('a'), { href: '#nachbarn', target: '_blank', rel: 'noopener', tabIndex: -1, hidden: true }); a.append(Object.assign(document.createElement('span'), { textContent: WORT.echt })); return fenster.appendChild(a); }); fenster.id = 'fenster'; fenster.setAttribute('aria-hidden', 'true'); $('main').append(fenster);
function umriss(m, K) { const w = m.schraeg || 0, c = Math.cos(w) * m.breite / 2, s = Math.sin(w) * m.breite / 2, h = m.breite * m.verh / 2, [x, y, z] = m.mitte, P = [[x - c, y + h, z - s], [x + c, y + h, z + s], [x - c, y - h, z - s], [x + c, y - h, z + s]].map((p) => (K ? S.wurf(K, ...p) || [-1e4, 0] : S.punkt(...p))), X = P.map((p) => p[0]), Y = P.map((p) => p[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)].map(Math.round); }
let schildBreite = 0; function klickbar(T, da) {
  const L = !da || ki || !STATION.has(T) ? [] : T === 'logistik' ? TORE : [T];
  flaechen.forEach((a, i) => {
    const n = L[i], m = n && S.s.schirme[n]?.userData; if (!m) { a.hidden = true; return; }
    const [l, o, r, u] = umriss(m), schild = a.firstChild, halb = (schildBreite ||= schild.offsetWidth) / 2 + 8, stil = `left:${l}px;top:${o}px;width:${r - l}px;height:${u - o}px;--m:${Math.round(klemm((l + r) / 2, halb, S.B - halb) - l)}px`; if (a.stil !== stil) a.style.cssText = a.stil = stil;
    if (a.fuer !== n) { a.fuer = n; a.href = T === 'logistik' ? tore[TORE.indexOf(n)].href : $('#' + n + ' .zeile').href; } a.hidden = false; schild.toggleAttribute('data-weg', T === 'logistik' || Math.min(r, S.B) - Math.max(l, 0) < (r - l) * .97);      // das kleine Schild steht nur unter einem Fenster, das ganz zu sehen ist. An den vier Toren stehen die Namen zum Antippen schon im Text
  });
}
/** Quer faehrt die Preistafel nach links durch den Platz des Textes. Sobald sie ihn beruehrt, nimmt sie ihn mit: So liegt nie Text ueber den Ziffern. Zurueck kommt, wie dunkel der Kopf wird, solange die leuchtenden Ziffern hinter Logo und Menue stehen */
function schieben(K, T) { const m = !hk() && (T === 'preis' || T === 'ankunft') && S.s.schirme.mast?.userData, [l, o, r] = m ? umriss(m, K) : [0, 0, 0]; if (T === 'preis') { const weg = m ? Math.min(0, l - 14 - fen.preisRechts) : 0; if (weg !== schub) preisText.style.transform = (schub = weg) ? `translateX(${weg}px)` : ''; } return m ? klemm((fen.kopf - o) / 60) * klemm(r / 140) * .9 : 0; }
/** Die Sprechblase haengt zwischen Ladenschild und Dachschrift. Ist die Wand dafuer zu niedrig, wird sie flach, statt SICHTBAR zu verdecken */
const titel = $('.held .titel'); let titelAlt = 1, blase = 0; function luft(frei) { const eng = anfrage.hasAttribute('data-knapp'), h = anfrage.offsetHeight + 17; if (!eng) blase = h; if (eng !== frei < blase - (eng ? -6 : 0)) anfrage.toggleAttribute('data-knapp'); anfrage.style.setProperty('--gr', Math.min(1, Math.max(.8, frei / (anfrage.offsetHeight + 17))).toFixed(2)); }
let holt = null; const SPAET = new Set(['logistik', 'lesen', 'netz', 'daheim']); function nachtHolen() { return holt ||= N.laden('zufahrt').then(() => { nachtSeit = performance.now(); laden.alt = null; laden.malen(); }, (e) => console.warn('ohne Nachtbild', e)); }
const scharf = schaerfe(), FEDER = 10, SEITE = { kopf: 0, skizze: 0, daheim: 2 };                                    // eigener Laden am Anfang, Kundenstrasse, eigener Laden am Schluss
function bild(jetzt) {
  { const k = scharf.takt(jetzt, !tempo && y === rolle()); if (k === true) return requestAnimationFrame(bild); k?.groesse(); }      // erst kleiner machen, dann gleich neu zeichnen: sonst ist die Buehne ein Bild lang leer
  if (W.classList.contains('ohne3d')) return;
  const dt = Math.min(.05, (jetzt - alt) / 1000), vh = innerHeight; alt = jetzt; const rh = rolle(), deckt = rh >= G.oben && rh <= G.unten - vh, ruck = rh - rhAlt; rhAlt = rh;
  if (ruhig || deckt) { y = rh; tempo = 0; rast = false; }
  else if (rast || Math.abs(ruck) > vh * 1.3 || Math.abs(rh - y) > vh * 2) { spruenge++; y = rh; rast = Math.abs(ruck) > vh * dt * 3; tempo = rast ? 0 : ruck / Math.max(dt, .008); }      // ein Klick im Menue oder ein Tipp auf die Uhr am iPhone: Die Kamera rast nicht an allen Haeusern vorbei, das Bild schneidet. Solange die Seite so schnell rollt, bleibt es dunkel
  else { const e = Math.exp(-FEDER * dt), d = y - rh, j = (tempo + FEDER * d) * dt; tempo = (tempo - FEDER * j) * e; y = rh + (d + j) * e; if (Math.abs(rh - y) < .3 && Math.abs(tempo) < 3) { y = rh; tempo = 0; } }      // die Kamera haengt an einer weichen Feder: Sie faehrt sanft an und laeuft sanft aus, ohne zu pendeln
  // Der Schnitt vom eigenen Laden zur Strasse haengt am Finger, nicht an der weich nachlaufenden Kamera: Sonst wird das Bild erst dunkel, wenn man laengst steht. 14 Pixel Spiel, damit ein ruhender Finger genau auf der Naht nichts ausloest
  { const druben = rh > G.naht + (stufe ? -14 : 14); if (stufe === null) stufe = druben; else if (druben !== stufe) { stufe = druben; y = rh; } if (!ruhig) y = stufe ? Math.max(y, G.naht + 1) : Math.min(y, G.naht - 1); }
  for (const z of ['aus', 'an', 'tipp']) if (fen[z]) sanft[z] = !sanft[z] || ruhig ? fen[z] : mische(sanft[z], fen[z], 1 - Math.exp(-dt * 7)); tippen = ruhig ? +!!fen.tippt : klemm(tippen + (fen.tippt ? dt / .5 : -dt / .4)); zug = ruhig ? +laden.an : klemm(zug + (laden.an ? (jetzt - S.anSeit > 300 ? dt / 1.65 : 0) : -dt / 1.1));
  { const z = +(W.dataset.sicht === 'ki' && (hk() ? !!fen.ki : S.H >= 520)); if (kiT !== z) { kiT = ruhig ? z : klemm(kiT + (z ? dt : -dt) / .6); R.gleis = null; } }      // liest ChatGPT mit, rueckt der Laden am hohen Bildschirm unter den Text und quer neben ihn
  if (!laden.an && y > vh * .3 && laden.fertig) laden.licht(false); const K = R.bei(y), T = R.name; ort.merken(); if (rast) K.zeigt = -1; if (!holt && SPAET.has(T)) nachtHolen();
  if (N.bereit && !warm && !tempo && y === rh && !K.n && jetzt - nachtSeit > 400) { warm = true; N.bild(N.blick('himmel'), { spuren: SPUREN.map(() => 0), licht: 1 }, 0); }      // das Nachtbild einmal unsichtbar malen, sonst haengt die Seite kurz, wenn es zum ersten Mal kommt
  S.frei = fen.ki ? [weich(kiT), 1 - fen.ki[2] / S.H] : [0, 0];                                                                  // S.frei: Wo in der ChatGPT-Ansicht kein Text steht, leuchten die Umrisse heller
  let schnitt = false; const vorher = seite; { const u = (SEITE[T] ?? 1) + 9 * spruenge; seite ??= u; if (lag && !deckt && u !== seite) vorhang = 1; lag = deckt; if (u === seite) vorhang = Math.max(0, vorhang - dt / .36); else if (!letzte || deckt || ruhig || (vorhang = Math.min(1, vorhang + dt / .16)) === 1) seite = u; else { schnitt = true; Object.assign(K, letzte); } if (!schnitt) letzte = { s: K.s, n: K.n, blende: K.blende }; }      // Schnitt wie im Film: kurz dunkel, dahinter steht das naechste Bild. Er laeuft nach der Uhr, deshalb bleibt beim Anhalten nie ein dunkles Bild stehen
  { const z = K.n ? K.blende || 0 : 0; nachtZug = ruhig || deckt || seite !== vorher ? z : nachtZug + klemm(z - nachtZug, -dt / .5, dt / .5); }      // von der Strasse in die Nacht: auch nach der Uhr, eine halbe Sekunde. So liegen beim Anhalten nie zwei Bilder uebereinander
  if (deckt && rh > G.oben + vh / 2 && rh < G.unten - vh * 1.5) { if (sziAlt !== 'blatt') { sziAlt = 'blatt'; R.texte(-1); } }      // tief unter dem hellen Blatt steht kein Text mehr bereit, sonst blitzt er bei einem Sprung nach oben kurz auf
  else if (!deckt || T !== sziAlt) {                                                                                        // liegt das helle Blatt ganz darueber, ruht das Bild
    sziAlt = T; const oben = weich(nachtZug), nacht = oben > 0 && !!N.bereit, auf = nacht ? klemm((jetzt - nachtSeit) / 500) : 0; sehen(T); R.texte(K.zeigt); S.wortZiel *= +!nacht;      // auf: das Nachtbild blendet ein, wenn es erst jetzt fertig ist
    if (ankunft && K.s) { const t = klemm((jetzt - ankunft.seit - 420) / 1100), e = weich(t); if (t === 1 || T !== 'kopf') ankunft = null; else { const a = ankunft.von; K.s = { ...K.s }; for (const k in a) K.s[k] = mix(a[k], K.s[k] ?? a[k], e); } }
    if (K.s && nachtZug < 1) S.bild(K.s, { fokus: T, jetzt }, dt); else S.fokus = T;
    const tafel = K.s && !schnitt ? schieben(K.s, T) : 0;
    if (oben) { const st = suchen(T === 'netz' ? R.p : 0, T === 'netz' && K.zeigt >= 0); if (nacht) { if (K.n) N.bild(K.n, { spuren: st, licht: 1 }, dt); N.el.style.opacity = oben * auf * (1 - weich(vorhang)); } } else for (const l of leisten) l.removeAttribute('data-an');
    const fl = +Math.max(tafel, K.s?.flut || 0, K.n?.flut || 0, hk() && (T === 'preis' || STATION.has(T) || T === 'ankunft') ? .9 : 0).toFixed(2); if (fl !== flutAlt) buehne.style.setProperty('--flut', flutAlt = fl);           // im hellen Licht bleibt das Menue lesbar
    luecke = K.s && S.fehlt ? mix(S.fehlt(T), luecke, Math.exp(-dt * 5)) : 0; const dk = +Math.max(weich(vorhang), oben * (1 - auf), luecke > .01 ? luecke * .72 : 0).toFixed(2); if (dk !== dunkAlt) { dunkAlt = dk; S.el.style.transition = 'none'; S.el.style.opacity = dk ? 1 - dk : ''; }
    const n = !nacht ? 'nein' : oben < 1 ? 'misch' : 'ganz'; if (n !== nachtAlt) W.dataset.nacht = nachtAlt = n;
    if (T === 'logistik') { const m = K.s ? K.s.x - K.s.z * Math.tan(K.s.dreh) : 0, n = TORE.reduce((b, t, i) => { const d = Math.abs((S.s.schirme[t]?.userData.mitte[0] ?? 1e3 + i) - m); return d < b[0] ? [d, i] : b; }, [1e9, 0])[1]; if (n !== S.tor) { S.tor = n; tore.forEach((t, i) => t.toggleAttribute('data-nah', hk() && i === n)); } }
    if (laden.an && T === 'kopf' && !schnitt) { const a = S.lage.frei.a, m = S.punkt(a + 4, 4.36, .2), d = S.punkt(a + 6.45, 4.36, .2), halb = anfrage.offsetWidth / 2, x = klemm(m[0], halb + 8, Math.max(halb + 8, S.B - halb - 8)); anfrage.style.setProperty('--x', x + 'px'); anfrage.style.setProperty('--y', m[1] + 'px'); anfrage.toggleAttribute('data-weg', m[1] - anfrage.offsetHeight < fen.kopf - 6); luft(m[1] - S.punkt(a + 4.7, WORT.dachUnten, .17)[1]); anfrage.style.setProperty('--tx', klemm(halb + d[0] - x, 26, 2 * halb - 26) + 'px'); }
    if (T === 'kopf' && !schnitt) { const o = hk() && y > 2 ? +klemm(1 + (S.punkt(S.lage.frei.c, WORT.dachOben, .2)[1] - fen[laden.an ? 'an' : 'aus'][2]) / 26).toFixed(2) : 1; if (o !== titelAlt) titel.style.opacity = (titelAlt = o) === 1 ? '' : o; }      // am hohen Bildschirm steht die Ueberschrift ueber dem Dach: Sie geht, bevor die Dachbuchstaben sie beim Heranfahren erreichen
  }
  klickbar(T, K.zeigt >= 0 && nachtAlt === 'nein' && !vorhang);
  scheibe.hidden = !(laden.an && R.name === 'kopf' && S.s.schirme.frei); if (!scheibe.hidden) { const m = S.s.schirme.frei.userData, [mx, my, mz] = m.mitte, a = S.punkt(mx - m.breite / 2, my + m.breite * m.verh / 2, mz), b = S.punkt(mx + m.breite / 2, my - m.breite * m.verh / 2, mz); scheibe.style.cssText = `transform:translate3d(${a[0].toFixed(2)}px,${a[1].toFixed(2)}px,0);width:${Math.round(b[0] - a[0])}px;height:${Math.round(b[1] - a[1])}px;--m:${Math.round(klemm((a[0] + b[0]) / 2, zettel / 2 + 8, S.B - zettel / 2 - 8) - a[0])}px`; zettel ||= scheibe.firstElementChild.offsetWidth; scheibe.toggleAttribute('data-eng', b[1] + 34 > fen.an[3] + 16); }      // das Schaufenster ist anklickbar
  const hoch = rh + 36, t = hoch > G.oben && hoch < G.unten ? 'ende' : R.name; if (t !== teilAlt) W.dataset.teil = teilAlt = t; W.toggleAttribute('data-fuss', rh + vh > G.fuss + 6);                                            // rollt der letzte Text unter das Menue, bekommt es einen Grund
  zahl++; if (jetzt - uhr > 1000) { window.fps = zahl * 1000 / (jetzt - uhr); zahl = 0; uhr = jetzt; scharf(window.fps, nachtAlt === 'ganz' ? N : S); } requestAnimationFrame(bild);
}

// ---------- Wer losrollt, bevor die Strasse geladen ist (Handynetz), sieht die Texte schon wechseln, und im Standbild geht das Licht an
let gerufen = false;
function vorfahrt() {
  if (W.classList.contains('da') || W.classList.contains('ohne3d')) return removeEventListener('scroll', vorfahrt);
  R.messen(); const rh = rolle(), ab = R.ab, i = ab.findIndex((a, k) => !ab[k + 1] || rh <= (a.bis + ab[k + 1].von) / 2), b = blatt.getBoundingClientRect(), t = b.top < 36 && b.bottom > 36 ? 'ende' : ab[i].name;
  W.classList.add('ruht'); R.texte(i); sehen(t); if (t !== teilAlt) W.dataset.teil = teilAlt = t;
  if (rh > innerHeight * .3 && !laden.an && !gerufen) { gerufen = true; hell.decode().then(() => { if (window.bereit) return; laden.bereit(); laden.licht(false); }, leer); }
}
addEventListener('scroll', vorfahrt, { passive: true }); if (rolle() > 4) vorfahrt();      // neu geladen mitten in der Seite oder ueber einen Sprunglink gekommen: Dann hat der Browser schon gerollt

// ---------- Ohne 3D (altes Geraet, Fehler beim Laden): Standbild, Licht an tauscht das Bild, alle Texte stehen untereinander
function ohne(e) {
  console.warn('Ohne 3D:', e?.message || e); klein = e?.message === ENG; titel.style.opacity = preisText.style.transform = ''; schub = 0; const teil = W.classList.contains('ohne3d') ? '' : teilAlt, h = ort.hier(); flach = ohne3d(laden, sehen) || flach; laden.bereit(); male(); window.bereit = window.untenBereit = true;
  if (teil === 'ende') { const r = blatt.getBoundingClientRect(); scrollTo({ top: rolle() + r.top + (h?.[0] === 'ende' ? h[1] * r.height : 0), behavior: 'instant' }); } else if (teil && teil !== 'kopf') $(`[data-szene="${teil}"]`).scrollIntoView({ behavior: 'instant' });      // die Abschnitte sind jetzt anders hoch: Wer schon weiter unten war, bleibt bei seinem Laden
}
/** Sehr niedriges Fenster, zum Beispiel bei 300 oder 400 Prozent Zoom: Fuer Bild und Text zugleich ist da kein Platz. Ein Handy im Querformat zaehlt nicht */
const ENG = 'Fenster zu niedrig'; let klein = false, kz = 0, stelle = null, flach = null; const niedrig = () => !tragbar() && (innerHeight < 330 || innerWidth < 300);
// Ist das Fenster wieder gross genug, laedt die Seite neu, mit Strasse, und zeigt dieselbe Stelle. Nie, solange jemand eine Anfrage schreibt
addEventListener('resize', () => { clearTimeout(kz); if (!klein || niedrig()) return; stelle ||= flach?.(); kz = setTimeout(() => { const s = stelle; stelle = null; if (niedrig() || schreibt()) return; if (s) try { history.replaceState({ ...history.state, stelle: s }, ''); history.scrollRestoration = 'manual'; } catch { /* gesperrt */ } location.reload(); }, 700); });
if (history.state?.stelle) { const [t, d] = history.state.stelle, e = $(`[data-szene="${t}"]`), r = blatt.getBoundingClientRect(); scrollTo({ top: rolle() + (t === 'ende' ? r.top + d * r.height : t === 'daheim' ? r.bottom : t === 'kopf' || !e ? -rolle() : e.getBoundingClientRect().top), behavior: 'instant' }); history.replaceState({ ...history.state, stelle: undefined }, ''); vorfahrt(); const wieder = () => { history.scrollRestoration = 'auto'; }; if (document.readyState === 'complete') wieder(); else addEventListener('load', wieder, { once: true }); }
grafikWeg([$('#unten'), $('#oben')], ohne);

// ---------- Laden in drei Schritten: eigener Laden, ganze Strasse, Nachtbild. Wer schnell durch die Strasse rollt, bekommt das Nachtbild frueher, noch waehrend die letzten Haeuser kommen
try {
  if (q.has('ohne3d')) throw new Error('abgeschaltet'); if (sparsam() && !q.has('voll')) throw new Error('Datensparen'); if (niedrig()) throw new Error(ENG);
  await Promise.allSettled(['800 60px "Sofia Sans"', '700 60px "Sofia Sans"', '900 90px Schild'].map((f) => document.fonts.load(f, WORT.proben))); beschriften(); await S.laden(handy ? 'stadt-klein' : 'stadt', { zuerst: ['frei', 'frei~dach' + WORT.dach, 'salon', 'werkstatt', 'laternen', 'fahrbahn'] }); if (W.classList.contains('ohne3d')) throw new Error('Grafik weg'); if (niedrig()) throw new Error(ENG);
  laden.verbinden(S); if (laden.an) { S.anSeit -= 9000; zug = 1; } messen(); new ResizeObserver(messen).observe(document.body); for (const n of ['resize', 'scroll']) window.visualViewport?.addEventListener(n, messen); for (const e of $$('.felder,.arten,.held .titel,.werkstatt,.treffer')) new ResizeObserver(messen).observe(e); 
  addEventListener('resize', () => {
    if (W.classList.contains('ohne3d')) return; if (niedrig()) return ohne(new Error(ENG));
    const k = punkte() / dpr; dpr *= k; S.s.dpr *= k; N.o.dpr *= k; if (k !== 1 || !passtNoch(S)) S.groesse(); if (N.bereit && (k !== 1 || !passtNoch(N))) N.groesse(); messen(); ort.gedreht();
  });
  requestAnimationFrame((t) => { alt = t; y = rolle(); if (y < 4 && !ruhig && !S.still) ankunft = { seit: t, von: wieStandbild() }; bild(t); W.classList.add('da'); window.bereit = true; window.ladezeit = performance.now(); requestAnimationFrame(() => requestAnimationFrame(() => W.classList.add('ruht'))); laden.bereit(); });
} catch (e) { ohne(e); }
// Ab hier steht die Startseite. Was jetzt noch fehlt, fehlt einzeln: ein Haus oder das Nachtbild, nie die ganze Seite
if (!W.classList.contains('ohne3d')) {
  try { await S.rest(); } catch (e) { console.warn('Strasse unvollstaendig', e); }
  messen();
  await nachtHolen();
  laden.alt = null; laden.malen(); window.untenBereit = true;
}
window.pruef = { S, N, R, laden, fen, y: () => y };
