// Der Name des Betriebs: kuerzen, ohne Woerter zu zerschneiden, und als Link weitergeben.
import { kuerzen, lesbar } from './orte.js';
const LANG = 45, FORM = /(?:[\s,]+(?:gmbh|mbh|ug|ag|kgaa|kg|ohg|gbr|se|eg|e\.\s?k(?:fr|fm)?\.?|e\.\s?v\.?|ltd\.?|&\s*co\.?|und co\.?|\(?haftungsbeschränkt\)?))+\s*$/iu, REST = /(?:[\s,&+-]|\s(?:und|der|die|das|für|in|am|im|von))+$/iu;
/** Fuer Schnee, Schild und Skizze: Was zu lang ist, verliert zuerst die Rechtsform, dann ganze Woerter */
export function kurzName(n) { if (n.length <= LANG) return n; n = n.replace(FORM, '').trim() || n; while (n.length > LANG && /\s/.test(n)) n = n.replace(/\s+\S+$/, '').replace(REST, ''); return kuerzen(n, LANG); }

const VOR = '#laden=', LINK = /^#(?:laden|skizze)=/, FACH = 'bwx-skizze'; export const ohneStrich = (s) => (s || '').replaceAll('|', '/').trim();      // der Strich trennt die Teile im Link
/** Name, Ort und Gewerbe stehen hinter dem # in der Adresse. Dieser Teil wird nie an einen Server geschickt. Alle drei Buehnen lesen #laden=Name|Ort|Gewerbe|Beruf, damit ein verschickter Link auch nach dem Umschalten stimmt */
export const packen = (w, ort, art) => VOR + encodeURIComponent([w.voll, ort, art].map(ohneStrich).join('|'));
export function auspacken(hash) { if (!LINK.test(hash)) return null; const [n = '', o = '', a = ''] = lesbar(hash.replace(LINK, '')).split('|'); return n.trim() ? [kuerzen(n.trim(), 90), kuerzen(o.trim(), 40), a.trim()] : null; }
/** oben: Die Adresse zeigt die Skizze nur, solange der Besucher am Anfang ist. Weiter unten gehoert sie den Abschnitten (#preise) */
export function merken(w, ort, art, oben) { if (!w.voll) return; const l = packen(w, ort, art); try { sessionStorage.setItem(FACH, l); } catch { /* gesperrt */ } if (oben && location.hash !== l) try { history.replaceState(history.state, '', l); } catch { /* egal */ } }
/** Dasselbe fuer „Licht an“, dort mit Beruf als viertem Teil. Ein geleertes Feld raeumt auch hier auf */
export function ablegen(teile) { try { if (teile[0]) sessionStorage.setItem(FACH, VOR + encodeURIComponent(teile.map(ohneStrich).join('|'))); else sessionStorage.removeItem(FACH); } catch { /* gesperrt */ } }
export const abholen = () => { try { const l = sessionStorage.getItem(FACH) || ''; return LINK.test(l) ? lesbar(l.replace(LINK, '')).split('|') : null; } catch { return null; } };
/** Schreibt gerade jemand eine Anfrage? Dann laedt die Seite nie von selbst neu */
export const schreibt = () => [...document.querySelectorAll('[data-anfrage] :is(input:not([type=hidden],[name=name]),textarea)')].some((e) => e.value.trim());
export function erinnern() { try { return auspacken(sessionStorage.getItem(FACH) || ''); } catch { return null; } }
