// Die Seite ohne 3D (altes Geraet, Fehler beim Laden): Standbild, darunter alle Texte mit den echten Websites und der eigenen Skizze als Bild
import { seite } from './entwurf.js';
import { WORT } from '#sprache';
import { datei } from './basis.js';
import { platz } from './halt.js';
import { rolle } from './rolle.js';
const BILDER = { zaira: [['zaira', 'Zaira Beauty']], dpfkat: [['dpfkat', 'DPF & Kat']], tankardar: [['tankardar', 'TanKarDar']], flott: [['flott', 'Flott Umzug']], logistik: [['iplogistik', 'IP Logistik'], ['mhlogistik', 'MH Logistik'], ['mrg', 'MRG'], ['olymp', 'Olymp']] };

/** wo(teil) meldet, welcher Abschnitt gerade in der Mitte steht. Zurueck kommt eine Funktion: [Abschnitt am oberen Rand, wie weit er schon weggerollt ist] */
export function ohne3d(laden, wo) {
  const W = document.documentElement; if (W.classList.contains('ohne3d')) return; W.classList.add('ohne3d'); W.classList.remove('da'); W.dataset.teil = 'kopf'; delete W.dataset.text; delete W.dataset.nacht;
  const c = Object.assign(document.createElement('canvas'), { width: 1280, height: 830, className: 'schau' }), leer = () => {}; c.setAttribute('role', 'img'); c.setAttribute('aria-label', WORT.skizze); document.querySelector('#skizze .fest').append(c);
  for (const [id, l] of Object.entries(BILDER)) {
    const p = document.createElement('p'); p.className = 'schau';
    for (const [n, name] of l) { const b = new Image(1024, 664); b.loading = 'lazy'; b.alt = WORT.seiteVon + name; b.src = datei(`seiten/${n}.webp`); p.append(b); }
    document.querySelector(`#${id} .fest`).append(p);
  }
  const male = () => { const v = laden.werte; seite(c, { ...v, name: v.name || WORT.betrieb, ort: v.ort || WORT.ort }, male); };
  laden.s = { malen: male, einschalten: leer, ausschalten: leer }; document.fonts.ready.then(male);
  const mitte = new IntersectionObserver((l) => { for (const x of l) if (x.isIntersecting) { W.dataset.teil = x.target.dataset.szene || 'ende'; wo(W.dataset.teil); } }, { rootMargin: '-49% 0px -50% 0px' });
  const teile = [...document.querySelectorAll('#bahn>section')]; for (const e of teile) mitte.observe(e);
  const ort = platz(() => { const e = teile.find((e) => e.getBoundingClientRect().bottom > 130) || teile.at(-1), r = e.getBoundingClientRect(); return [e.dataset.szene || 'ende', -r.top / r.height]; }, (n, t) => { const r = teile.find((e) => (e.dataset.szene || 'ende') === n).getBoundingClientRect(); return rolle() + r.top + t * r.height; }, leer);
  addEventListener('scroll', ort.merken, { passive: true }); addEventListener('resize', ort.gedreht); return ort.hier;      // nach dem Drehen oder Zoomen steht man wieder beim selben Laden
}
