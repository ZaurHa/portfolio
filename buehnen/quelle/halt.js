// Drei Dinge, die auf Handys passieren und an die beim Bauen niemand denkt: Das System nimmt der Seite die Grafik weg, jemand dreht das Handy, und der Stromsparmodus zeigt nur noch 30 Bilder je Sekunde.
import { rolle } from './rolle.js';
/** Handy oder Tablet? Dort wird das Fenster beim Rollen hoeher und niedriger, weil die Adressleiste kommt und geht. Manche Handys melden sich wie ein Rechner mit Maus, darum zaehlt auch ein kleiner Bildschirm mit mehreren Beruehrpunkten */
const finger = matchMedia('(pointer:coarse)'); export const tragbar = () => finger.matches || (navigator.maxTouchPoints > 1 && (Math.min(screen.width, screen.height) < 700 || /Mac|iP/.test(navigator.platform)));
/** Hat die Leinwand noch die Groesse, fuer die ihre Buehne rechnet? Die Adressleiste am Handy aendert daran nichts, Drehen, Zoomen und Ziehen am Fenster schon */
export const passtNoch = (o, e = o.el) => { const r = e.getBoundingClientRect(); return Math.abs(r.width - o.B) < 1 && Math.abs(r.height - o.H) < 1; };
/** Nach der Rueckgabe malt three von selbst weiter. Kommt die Grafik drei Sekunden lang nicht zurueck, uebernimmt ohne(), aber erst, wenn jemand hinsieht */
export function grafikWeg(leinwaende, ohne) {
  for (const c of leinwaende) {
    let zeit = 0, weg = false; const pruefen = () => { if (!weg) return; if (document.hidden) document.addEventListener('visibilitychange', () => { zeit = setTimeout(pruefen, 3000); }, { once: true }); else ohne(new Error('Grafik weg')); };
    c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); weg = true; c.style.visibility = 'hidden'; clearTimeout(zeit); zeit = setTimeout(pruefen, 3000); }); c.addEventListener('webglcontextrestored', () => { weg = false; clearTimeout(zeit); c.style.visibility = ''; });
  }
}
/** Nach dem Drehen, und am Rechner auch nach dem Zoomen oder Ziehen am Fenster, sind die Abschnitte anders hoch. Der Besucher bleibt trotzdem dort, wo er war.
 *  wo() liefert [Name, Anteil], hin(Name, Anteil) die neue Rollhoehe, da() sagt der Kamera, dass sie schon dort steht. Zurueck kommt { merken, gedreht, hier }: merken() in jedem Bild rufen, gedreht() beim Ereignis resize, hier() ist die zuletzt gemerkte Stelle */
export function platz(wo, hin, da) {
  const W = document.documentElement, mass = () => W.clientWidth + (tragbar() ? '' : 'x' + innerHeight); let alt = mass(), dreht = false, hier = null, uhren = [];
  const halt = () => { if (dreht) { uhren.forEach(clearTimeout); dreht = false; } }; for (const n of ['wheel', 'touchmove', 'keydown']) addEventListener(n, halt, { passive: true });      // wer selbst weiterrollt, wird nicht zurueckgeholt
  return {
    hier: () => hier, merken() { if (!dreht && mass() === alt) hier = wo(); },
    gedreht() {
      const m = mass(); if (m === alt) return; alt = m; if (!hier) return; dreht = true; const stelle = hier; uhren.forEach(clearTimeout);
      const los = () => { const z = hin(...stelle); if (z !== null && Math.abs(rolle() - z) > 4) { scrollTo({ top: z, behavior: 'instant' }); da(); } }; los(); uhren = [setTimeout(los, 120), setTimeout(() => { los(); dreht = false; }, 420)];
    },
  };
}
/** Haelt das Bild fluessig. Einmal je Sekunde scharf(Bilder je Sekunde, Buehne) rufen und zu Beginn jedes Bildes scharf.takt(jetzt, steht die Kamera?).
 *  Laeuft es drei Sekunden lang zu langsam, malt die Seite einen Wimpernschlag lang nichts und misst dabei den Takt des Geraets. Kommt auch dann nur jedes zweite Bild, spart das Handy
 *  Strom, und das Bild bleibt scharf. Sonst rechnet die Buehne mit weniger Bildpunkten, bis es laeuft. Hilft auch das nicht, wird es wieder scharf.
 *  takt() liefert true: dieses Bild nicht malen. Oder eine Buehne: Sie hat jetzt andere Bildpunkte und braucht groesse() */
export function schaerfe(unten = .85) {
  const M = (o) => o.o || o.s || o, start = new Map(); let schwach = [], frage = null, neu = null, l = [], grenze = 40;
  const scharf = (fps, o) => {
    if (!window.untenBereit || document.hidden || window.film || fps >= grenze || frage) { schwach = []; return; }          // waehrend noch Haeuser laden, sagt das Tempo nichts
    if (schwach.push(fps) < 3) return; const v = schwach.reduce((a, b) => a + b) / 3, m = M(o), s = start.get(o); schwach = [];
    if (m.dpr > unten) frage = { o, m, v }; else { grenze = 0; if (s && v < s.v * 1.12) { m.dpr = s.dpr; neu = o; } }
  };
  scharf.takt = (jetzt, steht) => {
    if (neu) { const o = neu; neu = null; return o; } if (!frage || !steht) { l = []; return null; }
    if (l.push(jetzt) < 12) return true; const d = l.slice(5).map((t, i) => t - l[i + 4]).sort((a, b) => a - b)[3], { o, m, v } = frage; frage = null; l = [];
    if (v > 800 / d) { grenze = Math.min(grenze, 800 / d); return null; }
    if (!start.has(o)) start.set(o, { v, dpr: m.dpr }); m.dpr = Math.max(unten, m.dpr * .82); return o;
  };
  return scharf;
}
