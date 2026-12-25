// Gemeinsame Teile der Startseite: Anfrageformular und die Links in andere Sprachen. Laeuft getrennt von der 3D-Buehne, damit das Formular auch dann geht, wenn dort etwas schiefgeht.
const f = document.querySelector('[data-anfrage]');
if (f) {
  const s = f.querySelector('.k-stand'), k = f.querySelector('[type=submit]'), n = f.elements.name, wort = k.textContent; let laeuft = false, selbst = !!n.value.trim(), auf = 0;                          // steht schon ein Name da, hat ihn der Besucher getippt, bevor dieses Programm geladen war. auf = 0: gezaehlt wird ab dem Oeffnen der Seite
  n.addEventListener('input', () => { selbst = true; });
  const sagen = (art, t) => { s.dataset.art = art; s.textContent = t; };
  // Die Antwort steht unter dem Knopf. Am Handy geht dabei die Tastatur zu und die Seite rutscht, darum erst danach nachsehen, ob sie im Bild ist
  const zeigen = (seit) => setTimeout(() => { const r = s.getBoundingClientRect(); if (s.textContent && (r.top < 80 || r.bottom > innerHeight - 90)) s.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth' }); }, Math.max(60, 520 - (performance.now() - seit)));
  const wege = [f.elements.phone, f.elements.email], grund = document.createElement('small'); grund.className = 'k-fehlt';                       // fehlt beides, steht der Grund direkt am Telefonfeld und wird mit ihm vorgelesen
  const fehlt = (ja) => { wege.forEach((e) => { ja ? e.setAttribute('aria-invalid', 'true') : e.removeAttribute('aria-invalid'); e.closest('label').toggleAttribute('data-falsch', ja); }); if (ja) { grund.textContent = s.dataset.fehlt; wege[0].after(grund); } else grund.remove(); };
  wege.forEach((e) => e.addEventListener('input', () => fehlt(false)));
  const text = f.elements.message, beispiel = text.placeholder;
  document.addEventListener('betrieb', (e) => { const name = e.detail.name || ''; if (!selbst) n.value = name; text.placeholder = name && text.dataset.vorlage ? text.dataset.vorlage.replace('{name}', () => name) : beispiel; });      // der Name vom Ladenschild steht schon im Formular und im Beispiel
  f.addEventListener('input', () => { if (s.dataset.art === 'gut') sagen('', ''); });                                            // wer noch etwas schreibt, liest nicht mehr „angekommen“
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); if (laeuft) return; const d = Object.fromEntries(new FormData(f)); d.dauer = Math.round(performance.now() - auf);      // wie lange die Seite schon offen ist, nicht die Uhrzeit: Uhren gehen vor
    if (!d.phone.trim() && !d.email.trim()) { sagen('', ''); fehlt(true); wege[0].focus(); return; }
    const seit = performance.now(), abbruch = new AbortController(), frist = setTimeout(() => abbruch.abort(), 20000); laeuft = k.disabled = true; k.textContent = k.dataset.sendet; sagen('', '');      // haengt das Netz, bekommt der Besucher nach 20 Sekunden eine Antwort und den Knopf zurueck
    try {
      const r = await fetch(f.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d), keepalive: true, signal: abbruch.signal }), a = await r.json().catch(() => ({}));
      if (r.ok && a.success) { sagen('gut', a.message || s.dataset.ok); f.reset(); selbst = false; auf = performance.now(); } else sagen('fehler', a.error || s.dataset.fehler);
    } catch { sagen('fehler', s.dataset.fehler); }
    clearTimeout(frist); laeuft = k.disabled = false; k.textContent = wort; if (document.activeElement === document.body) k.focus({ preventScroll: true }); zeigen(seit);      // der gesperrte Knopf hat den Fokus verloren, Tastatur und Vorleser brauchen ihn zurueck
  });
}
// Ein Link auf eine Frage oeffnet sie gleich
const oeffnen = () => { const z = document.getElementById(location.hash.slice(1)); if (z?.matches('details')) z.open = true; }; addEventListener('hashchange', oeffnen); oeffnen();
