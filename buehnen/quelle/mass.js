// Richtung B „Nach Maß“. Einstieg: erst die Bedienung (läuft überall), dann die Bühne in 3D, wenn der Browser sie kann.
import { W, film } from './mass-seite.js';
import './mass-suche.js';
import { sparsam } from './basis.js';
if (film() && sparsam() && !/[?&]voll/.test(location.search)) W.classList.remove('film');      // Datensparen: Zeichnung statt Zollstock in 3D
if (film()) import('./mass-buehne.js').catch((e) => { console.warn('Ohne 3D:', e?.message || e); W.classList.remove('film'); window.bereit = window.untenBereit = true; }); else window.bereit = window.untenBereit = true;
