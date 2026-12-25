// Rollhoehe der Seite, ohne die Verschiebung durch die Tastatur. Safari auf dem iPhone schiebt bei offener Tastatur nur den Ausschnitt nach unten
// und zaehlt das in scrollY mit. Die Seite glaubt dann, man haette weitergerollt, und blendet das Feld aus, in das gerade getippt wird (gemessen am 24.12.2026).
// Der Abstand zwischen einem festen Punkt und dem Anfang des Dokuments stimmt in jedem Browser, auch wenn mit zwei Fingern vergroessert wird.
const punkt = document.createElement('i'); punkt.setAttribute('aria-hidden', 'true'); punkt.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden'; document.body.append(punkt);
export const rolle = () => punkt.getBoundingClientRect().top - document.documentElement.getBoundingClientRect().top;
/** Kasten eines Elements, gemessen ab dem oberen Rand der festen Buehne statt ab dem verschobenen Ausschnitt */
export const lage = (e) => { const r = e.getBoundingClientRect(), o = punkt.getBoundingClientRect().top; return { left: r.left, right: r.right, width: r.width, height: r.height, top: r.top - o, bottom: r.bottom - o }; };

// Geht die Tastatur zu, laesst Safari die Seite an der verschobenen Stelle stehen. Hat niemand selbst gerollt, geht es zurueck an den alten Platz.
// Nur wenn wirklich eine Tastatur auf dem Bildschirm war: Am iPad mit Trackpad oder echter Tastatur bleibt die Seite, wo sie ist.
const TIPPT = 'input:not([type=radio]):not([type=checkbox]):not([type=range]),textarea'; let merk = -1, hoch = 0, war = false; const sicht = window.visualViewport, vergiss = () => { merk = -1; };
if (matchMedia('(pointer:coarse)').matches && sicht) {
  const tastatur = () => { if (merk >= 0 && hoch - sicht.height * sicht.scale > 110) war = true; }; sicht.addEventListener('resize', tastatur);
  addEventListener('focusin', (e) => { if (!e.target.matches?.(TIPPT)) return; if (merk < 0) { hoch = Math.max(innerHeight, sicht.height * sicht.scale); war = false; } merk = rolle(); });      // mit „Weiter“ ins naechste Feld: dann gilt der Platz, an dem dieses Feld steht
  for (const n of ['touchmove', 'wheel']) addEventListener(n, vergiss, { passive: true }); addEventListener('keydown', (e) => { if (e.key === 'Tab') vergiss(); }, true);
  addEventListener('click', (e) => { if (e.target.closest?.('a[href^="#"]')) vergiss(); }, true);      // Sprunglink angetippt: Dann will jemand weg, und es geht nicht zurueck
  addEventListener('focusout', () => { const z = merk, zurueck = () => { if (war && merk === z && z >= 0 && !document.activeElement?.matches(TIPPT) && Math.abs(scrollY - z) > 4) scrollTo({ top: z, behavior: 'instant' }); }; if (z < 0) return; setTimeout(zurueck, 0); setTimeout(zurueck, 120); setTimeout(() => { zurueck(); if (!document.activeElement?.matches(TIPPT)) vergiss(); }, 420); });
}
