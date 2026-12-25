// Wo die Dateien der Buehnen liegen. Alles unter /buehne/ darf ein Jahr im Browser bleiben, darum haengt an jeder Adresse der Stand ihres Ordners (?v=…).
// Den Stand rechnet buehnen/bauen.mjs aus dem Inhalt aus: Aendert sich ein Bild, aendert sich die Adresse.
import { STAND } from '#stand';
export const datei = (p) => `/buehne/${p}?v=${STAND[p.split('/')[0]]}`;
/** Im Handynetz geht eine Datei auch einmal verloren, darum bis zu drei Versuche. Fehlt sie auf dem Server, hilft kein zweiter */
const holen = async (p, lesen) => { for (const warten of [400, 1200, 0]) { let fest = false; try { const r = await fetch(datei(p)); if (!r.ok) { fest = r.status === 404; throw new Error(`${p}: ${r.status}`); } return await lesen(r); } catch (e) { if (fest || !warten) throw e; await new Promise((r) => setTimeout(r, warten)); } } };
export const json = (p) => holen(p, (r) => r.json());
export const blob = (p) => holen(p, (r) => r.blob());
/** Geometrie liegt gepackt auf dem Server (.binz), denn Cloudflare packt solche Dateien nicht selbst */
export const gepackt = (p) => holen(p, (r) => new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
/** Datensparen eingeschaltet oder ein Netz wie vor zwanzig Jahren: Dann gibt es die Seite mit Standbild statt mit Megabytes */
export const sparsam = () => { const n = navigator.connection; return !!n && (n.saveData || /2g/.test(n.effectiveType || '')); };
/** Fuer den Gruss an Zaur: Beruf und Ort weglassen, wenn sie schon im Namen stehen („Malerei Huber“ ist ein Malerbetrieb) */
export function ohneDoppelt(name, was, ort) { const n = name.toLowerCase(), neu = (w) => (w && !n.includes(w.toLowerCase().slice(0, 5)) ? w : ''); return [neu(was), neu(ort)]; }
/** Buchstaben, die nicht in der Grundschrift stecken (ł, ş, ğ, İ, č, Ж …): Die passende Schriftdatei kommt erst, wenn jemand so heisst. fertig() malt die Schilder danach noch einmal */
const geholt = new Set(); export function nachschrift(text, fertig) { const neu = [...new Set(text)].filter((z) => z > '\u00ff' && !geholt.has(z)); if (!neu.length) return; neu.forEach((z) => geholt.add(z)); Promise.all(['800 60px Schild', '850 60px Schild', '900 60px Schild', '600 40px "Sofia Sans"', '800 60px "Sofia Sans"'].map((f) => document.fonts.load(f, neu.join('')))).then(fertig, () => {}); }
