// Nach `next build` (statischer Export): gestaltete 404 als out/404.html bereitstellen, danach die Startseiten zusammensetzen.
import { copyFileSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const src = 'out/de/seite-nicht-gefunden.html';
if (!existsSync(src)) {
  console.error(`postbuild: ${src} fehlt`);
  process.exit(1);
}
copyFileSync(src, 'out/404.html');
console.log('postbuild: out/404.html aus der gestalteten 404-Seite erzeugt');

// Diese Bilder und Filme zeigt keine Seite mehr. Sie bleiben im Archiv unter public/, gehen aber nicht mit online.
for (const datei of ['images/mobilwerk-preview.webp', 'videos/mobilwerk-hero.mp4']) rmSync(`out/${datei}`, { force: true });

// Startseiten /de, /en, /ru und alle Bühnen (siehe buehnen/LIESMICH.md)
await import('../buehnen/bauen.mjs');

// Cloudflare tauscht E-Mail-Adressen im HTML gegen „[email protected]“ und ein Skript aus. Das stört ohne JavaScript und
// bringt React durcheinander. Diese beiden Kommentare schalten es je Seite ab. Die Startseiten bringen sie schon mit.
let anzahl = 0;
for (const name of readdirSync('out', { recursive: true })) {
  if (!String(name).endsWith('.html')) continue;
  const pfad = `out/${name}`, html = readFileSync(pfad, 'utf8');
  if (html.includes('<!--email_off-->') || !/<body[^>]*>/.test(html) || !html.includes('</body>')) continue;
  const ende = html.lastIndexOf('</body>');
  writeFileSync(pfad, (html.slice(0, ende) + '<!--/email_off-->' + html.slice(ende)).replace(/<body[^>]*>/, (b) => b + '<!--email_off-->'));
  anzahl++;
}
console.log(`postbuild: E-Mail-Schutz von Cloudflare auf ${anzahl} Seiten abgeschaltet`);
