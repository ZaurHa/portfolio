/* Setzt die Startseiten zusammen. Laeuft nach `next build` (scripts/postbuild.mjs) oder allein: node buehnen/bauen.mjs
 *
 * Next baut fuer /de, /en und /ru nur eine Huelle: Titel, Beschreibung, Canonical, hreflang, Vorschaubild und JSON-LD.
 * Dieses Programm nimmt diese Angaben und baut daraus die fertigen Seiten:
 *   out/<sprache>.html                 die Buehne, die in buehnen/buehne.json auf "aktiv" steht
 *   out/<sprache>/buehne/<name>.html   jede Buehne unter eigener Adresse (noindex), damit Besucher alle drei ansehen koennen
 * Fehlt etwas, bricht der Bau ab. Dann geht auch nichts online.
 *
 * Zum Arbeiten:  node buehnen/bauen.mjs --nur weg            baut nur diese Buehne
 *                node buehnen/bauen.mjs --ziel /tmp/probe    schreibt in einen eigenen Ordner, out/ bleibt unberuehrt */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createHash } from 'node:crypto'; import { build, transform } from 'esbuild';
const HIER = path.dirname(fileURLToPath(import.meta.url)), WURZEL = path.join(HIER, '..'), wert = (n) => { const i = process.argv.indexOf(n); return i < 0 ? null : process.argv[i + 1]; }, ECHT = path.join(WURZEL, 'out'), OUT = wert('--ziel') ? path.resolve(wert('--ziel')) : ECHT, NUR = wert('--nur'), LAGER = path.join(WURZEL, 'public/buehne'), HUELLE = path.join(HIER, '.huelle'), SEITE = 'https://brandwerkx.de';
export const SPRACHEN = ['de', 'en', 'ru'], BUEHNEN = ['licht', 'weg', 'mass'];
const lies = (p) => fs.readFileSync(p, 'utf8'), da = (p) => fs.existsSync(p), schreib = (p, t) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, t); }, kurz = (d) => createHash('sha256').update(d).digest('hex').slice(0, 8), halt = (t) => { console.error('Buehnen: ' + t); process.exit(1); };
const aktiv = process.env.BUEHNE || JSON.parse(lies(path.join(HIER, 'buehne.json'))).aktiv; if (!BUEHNEN.includes(aktiv)) halt(`"${aktiv}" gibt es nicht. Moeglich: ${BUEHNEN.join(', ')}`);
if (OUT === ECHT && !da(OUT)) halt('out/ fehlt. Erst `npm run build`.');

// ---------- Stand der Dateien: je Ordner ein Kuerzel aus dem Inhalt
const dateien = (o) => fs.readdirSync(o, { withFileTypes: true }).flatMap((e) => (e.name.startsWith('.') ? [] : e.isDirectory() ? dateien(path.join(o, e.name)) : [path.join(o, e.name)])).sort();
const STAND = Object.fromEntries(fs.readdirSync(LAGER, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => { const h = createHash('sha256'); for (const f of dateien(path.join(LAGER, e.name))) h.update(path.relative(LAGER, f)).update(fs.readFileSync(f)); return [e.name, h.digest('hex').slice(0, 8)]; }));
const datei = (p) => { if (!da(path.join(LAGER, p))) halt(`Datei fehlt: public/buehne/${p}`); return `/buehne/${p}?v=${STAND[p.split('/')[0]]}`; };
fs.rmSync(path.join(OUT, 'buehne'), { recursive: true, force: true }); if (OUT === ECHT) fs.cpSync(LAGER, path.join(OUT, 'buehne'), { recursive: true }); else { fs.mkdirSync(path.join(OUT, 'buehne'), { recursive: true }); for (const o of Object.keys(STAND)) fs.symlinkSync(path.join(LAGER, o), path.join(OUT, 'buehne', o)); }

// ---------- Programme: je Buehne und Sprache ein Paket mit genau einer Sprachdatei
const Q = path.join(HIER, 'quelle'), einsetzer = (sprache) => ({ name: 'buehnen', setup(b) {
  b.onResolve({ filter: /^#stand$/ }, () => ({ path: 'stand', namespace: 'stand' })); b.onLoad({ filter: /.*/, namespace: 'stand' }, () => ({ contents: `export const STAND = ${JSON.stringify(STAND)};` }));
  b.onResolve({ filter: /^#(sprache|weg|mass)$/ }, (a) => { const p = path.join(Q, 'sprache', (a.path === '#sprache' ? '' : a.path.slice(1) + '.') + sprache + '.js'); return da(p) ? { path: p } : { errors: [{ text: `Sprachdatei fehlt: ${path.relative(WURZEL, p)}` }] }; });
} });
async function paket(name, sprache) {
  const r = await build({ entryPoints: { [name + '-' + sprache]: path.join(Q, name + '.js') }, bundle: true, minify: true, splitting: true, format: 'esm', target: 'es2022', outdir: path.join(OUT, 'buehne/js'), entryNames: '[name]-[hash]', chunkNames: 'teil-[hash]', metafile: true, logLevel: 'warning', legalComments: 'none', plugins: [einsetzer(sprache)] });
  const [aus, m] = Object.entries(r.metafile.outputs).find(([, m]) => m.entryPoint); return { js: '/' + path.relative(OUT, path.resolve(aus)), vor: m.imports.filter((i) => i.kind === 'import-statement').map((i) => '/' + path.relative(OUT, path.resolve(i.path))), gross: fs.statSync(aus).size };
}
const kern = await paket('kern', 'de');

// ---------- Huelle: Angaben fuer Google aus der Seite von Next
fs.mkdirSync(HUELLE, { recursive: true });
function huelle(sprache) {
  const o = path.join(ECHT, sprache + '.html'), l = path.join(HUELLE, sprache + '.html'); if (da(o) && lies(o).includes('data-huelle')) fs.copyFileSync(o, l); if (!da(l)) halt(`Huelle fehlt fuer ${sprache}. Erst \`npm run build\`.`);
  const t = lies(l), kopf = t.slice(t.indexOf('<head>') + 6, t.indexOf('</head>')), alle = (r) => [...kopf.matchAll(r)].map((m) => m[0]);
  const metas = alle(/<meta [^>]*>/g).filter((m) => !/charSet|charset|name="viewport"|name="theme-color"|next-size-adjust|data-huelle/.test(m)), links = alle(/<link [^>]*>/g).filter((m) => /rel="(canonical|alternate|icon|shortcut icon|apple-touch-icon|manifest)"/.test(m));
  const ld = [...t.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]), titel = kopf.match(/<title>([\s\S]*?)<\/title>/)?.[1]; if (!titel || !links.some((l) => l.includes('canonical')) || !ld.length) halt(`Huelle ${sprache}: Titel, Canonical oder JSON-LD fehlt`);
  return { titel, metas, links, ld };
}
const H = Object.fromEntries(SPRACHEN.map((s) => [s, huelle(s)]));

// ---------- Gemeinsame Teile und die drei Gesichter
const teile = (s) => { const p = path.join(HIER, 'kern', s + '.html'); if (!da(p)) return null; const st = lies(p).split(/<!-- == (\w+) == -->\n/); return Object.fromEntries(st.slice(1).reduce((l, x, i, a) => (i % 2 ? l : [...l, [x, a[i + 1].trim()]]), [])); };
const KERN = Object.fromEntries(SPRACHEN.map((s) => [s, teile(s)])), vorlage = (b, s) => { const p = path.join(HIER, 'seiten', `${b}.${s}.html`); return da(p) ? lies(p) : null; };
const text = (h) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
/** Fragen und Antworten fuer Google: genau das, was auf der Seite steht */
const faq = (s) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: s, mainEntity: [...KERN[s].fragen.matchAll(/<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map(([, f, a]) => ({ '@type': 'Question', name: text(f), acceptedAnswer: { '@type': 'Answer', text: text(a) } })) });

const STIL = {}; async function stil(b) { return (STIL[b] ||= (await transform(['kern', b].map((n) => lies(path.join(HIER, 'stil', n + '.css'))).join('\n'), { loader: 'css', minify: true, target: ['safari16', 'chrome111', 'firefox113'] })).code.trim().replace(/url\(["']?\/buehne\/([^)"'?]+)["']?\)/g, (_, p) => `url(${datei(p)})`)); }
/** Erst das fertige Bild mit dem Text, dann das Programm: So steht die Seite auch auf langsamen Handys nach einem Augenblick.
 *  Kommt das Programm auch beim zweiten Versuch nicht an, sieht die Seite aus wie ohne JavaScript: alle Texte untereinander */
const starter = (kern, buehne, klasse) => `<script type="module">let n=0;const los=()=>{if(n++)return;import("${kern}").catch(()=>{});const p="${buehne}";import(p).catch(()=>new Promise((r)=>setTimeout(r,1500)).then(()=>import(p+"?2"))).catch(()=>{const d=document.documentElement;window.laedt=1;d.className="${klasse} notfall";delete d.dataset.strom})};try{new PerformanceObserver((l,o)=>{if(l.getEntriesByName("first-contentful-paint").length){o.disconnect();los()}}).observe({type:"paint",buffered:true})}catch{}setTimeout(los,1200)</script>`;      // erst das Bild, dann das schwere Programm; spaetestens nach 1,2 s
const pfadVon = (b, s) => (b === aktiv ? '/' + s : `/${s}/buehne/${b}`);

async function seite(b, s, eigen) {
  let t = vorlage(b, s); const K = KERN[s], h = H[s], js = await (PAKETE[b + s] ||= paket(b, s)), fuss = t.match(/<!-- fussnote: ([\s\S]*?) -->/)?.[1] || '', [laeuft, ansehen, duSiehst, zurueck, hier] = K.gesichtworte.split('|');
  const teil = `buehne/${b}/teilen${s === 'de' ? '' : '-' + s}.jpg`, bild = SEITE + datei(teil.slice(7)), alt = t.match(/<!-- teilen: ([\s\S]*?) -->/)?.[1] || 'BrandWerkX';
  const metas = h.metas.filter((m) => !/og:image|twitter:image/.test(m)).concat(`<meta property="og:image" content="${bild}">`, '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">', `<meta property="og:image:alt" content="${alt}">`, `<meta name="twitter:image" content="${bild}">`);
  const kopf = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n' + (eigen
    ? `<title>${h.titel}</title>\n${metas.join('')}\n${h.links.join('')}\n${[...h.ld, JSON.stringify(faq(s))].map((d) => `<script type="application/ld+json">${d}</script>`).join('\n')}`
    : `<title>${K.gesichter.match(new RegExp(`gesicht:${b}\\|([^|]+)\\|`))?.[1] || b} | BrandWerkX</title><meta name="robots" content="noindex">${metas.filter((m) => !/og:url|name="robots"/.test(m)).join('')}${h.links.filter((l) => /icon|manifest/.test(l)).join('')}`);
  const gesicht = (n, art) => [`${n}/${art}-${s}.webp`, `${n}/${art}.webp`].find((d) => da(path.join(LAGER, d)));
  const karte = (n, titel, satz) => `<li><a href="${pfadVon(n, s)}"${n === b ? ' aria-current="true"' : ''}><picture>${gesicht(n, 'gesicht-handy') ? `<source media="(max-width:560px)" srcset="${datei(gesicht(n, 'gesicht-handy'))}">` : ''}<img src="${datei(gesicht(n, 'gesicht'))}" width="960" height="600" alt="" loading="lazy" decoding="async"></picture><h3>${titel}</h3><p>${satz}</p><b${n === b ? ' class="k-da"' : ''}>${n !== b ? ansehen : n === aktiv ? laeuft : hier}</b></a></li>`;
  const css = await stil(b); for (let i = 0; i < 3; i++) t = t.replace(/\{\{kern:(\w+)\}\}/g, (_, n) => K[n] ?? halt(`${b}.${s}: Teil "${n}" fehlt in kern/${s}.html`)).replace(/\{\{gesicht:(\w+)\|([^|]+)\|([^}]+)\}\}/g, (_, n, titel, satz) => karte(n, titel, satz));
  t = t.replace(/\{\{kopf\}\}/, () => kopf).replace(/\{\{stil\}\}/, () => `<style>${css}</style>`).replace(/\{\{js\}\}/, () => starter(kern.js, js.js, t.match(/<html[^>]*class="([^"]*)"/)?.[1] || '')).replace(/\{\{jahr\}\}/g, () => String(new Date().getFullYear())).replace(/\{\{fussnote\}\}/g, () => fuss).replace(/\{\{d:([^}]+)\}\}/g, (_, p) => datei(p));
  t = t.replace(/<!--(?!\/?email_off)[\s\S]*?-->\s*/g, '').replace(/>\n\s+</g, '>\n<');
  // Nebenfassung unter eigener Adresse: Das Logo fuehrt zur laufenden Startseite, in der Fusszeile steht, was man gerade sieht
  if (!eigen) t = t.replace(/(<a href=")\/(de|en|ru)("[^>]*\bdata-sprache\b)/g, (_, a, l, r) => `${a}/${l}/buehne/${b}${r}`);
  if (!eigen) t = t.replace(/<a class="logo" href="#\w+"( aria-label="[^"]*")?/, () => `<a class="logo" href="/${s}" aria-label="BrandWerkX, ${zurueck[0].toLowerCase()}${zurueck.slice(1)}"`).replace('</footer>', () => `<p class="k-leiste"><span>${duSiehst}${K.gesichter.match(new RegExp(`gesicht:${b}\\|([^|]+)\\|`))?.[1] || b}</span><a href="/${s}">${zurueck}</a></p></footer>`);
  // Russisch: kurze Woerter (в, на, и …) bleiben beim naechsten Wort, «§ 19 UStG» bricht nicht um (dieselbe Regel in lib/typo.ts)
  if (s === 'ru') { const k = t.indexOf('<body'); t = t.slice(0, k) + t.slice(k).replace(/<(script|style)[\s\S]*?<\/\1>|>[^<>]+</g, (x) => (x[0] === '<' ? x : x.replace(/(?<![\p{L}\d])([А-Яа-яЁё]{1,2}|[Дд]ля|[Бб]ез) (?=\S)/gu, '$1\u00a0').replace('§ 19 UStG', '§\u00a019\u00a0UStG'))); }
  t = t.replace(/<body([^>]*)>/, '<body$1><!--email_off-->').replace('</body>', '<!--/email_off--></body>');                                                    // sonst ersetzt Cloudflare die E-Mail-Adresse durch „[email protected]“
  const rest = t.match(/\{\{[^}]{0,60}/); if (rest) halt(`${b}.${s}: nicht ersetzt: ${rest[0]}`); const h1 = (t.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) halt(`${b}.${s}: ${h1} mal h1 statt einmal`);
  for (const [, p] of t.matchAll(/["(](\/buehne\/[^"?)]+)/g)) if (!da(path.join(OUT, p))) halt(`${b}.${s}: ${p} gibt es nicht`);
  return t;
}
// ---------- Was Google kennt, muss bleiben: Titel, Beschreibung, h1, Fragen samt Antworten, interne Links, Kennungen (buehnen/schutz.json, Stand 24.12.2026)
const SCHUTZ = JSON.parse(lies(path.join(HIER, 'schutz.json'))), eben = (h) => text(h).replace(/[\u00ad\u2060]/g, '');
function schutz(s, t, name) {
  const S = SCHUTZ[s], fehlt = [], kopf = t.slice(0, t.indexOf('</head>')), sicht = eben(t.slice(t.indexOf('<body')).replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<\/(p|h\d|li|td|summary|a|span)>/g, ' $&')), soll = (was, ist, wert) => { if (ist !== wert) fehlt.push(`${was}: "${ist}" statt "${wert}"`); }, attr = (r) => eben(kopf.match(r)?.[1] || '');
  soll('Titel', attr(/<title>([\s\S]*?)<\/title>/), S.titel); soll('Beschreibung', attr(/<meta name="description" content="([^"]*)"/), S.beschreibung); soll('Canonical', attr(/<link rel="canonical" href="([^"]+)"/), S.canonical); soll('h1', eben(t.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || ''), S.h1);
  for (const [l, a] of Object.entries(S.hreflang)) if (!new RegExp(`hreflang="${l}" href="${a}"`, 'i').test(kopf)) fehlt.push(`hreflang ${l}`); for (const k of S.kennungen) if (!kopf.includes(`"${k}"`)) fehlt.push(`JSON-LD ${k}`);
  for (const [f, a] of S.fragen) { if (!sicht.includes(f)) fehlt.push(`Frage "${f}"`); else if (!sicht.includes(a)) fehlt.push(`Antwort auf "${f}"`); } const links = new Set([...t.matchAll(/<a\b[^>]*href="([^"#?]*)/g)].map((m) => m[1])); for (const l of S.links) if (l !== '/' + s && !links.has(l)) fehlt.push(`Link ${l}`);
  if (fehlt.length) halt(`/${s} mit der Buehne "${name}" hat verloren, was Google kennt. Entweder wieder einbauen oder, wenn es Absicht ist, buehnen/schutz.json anpassen:\n  ` + fehlt.join('\n  '));
}
const PAKETE = {}; const bericht = [];
for (const s of SPRACHEN) {
  if (!KERN[s]) { console.warn(`Buehnen: kern/${s}.html fehlt noch, /${s} bleibt die Seite von Next`); continue; }
  if (NUR) { if (vorlage(NUR, s)) { const t = await seite(NUR, s, false); schreib(path.join(OUT, s, 'buehne', NUR + '.html'), t); bericht.push(`/${s}/buehne/${NUR}: HTML ${(t.length / 1024).toFixed(0)} KB, Programm ${((await PAKETE[NUR + s]).gross / 1024).toFixed(0)} KB`); } continue; }
  const mein = vorlage(aktiv, s) ? aktiv : 'licht'; if (mein !== aktiv) console.warn(`Buehnen: ${aktiv} gibt es noch nicht auf ${s}, dort laeuft licht`); if (!vorlage(mein, s)) { console.warn(`Buehnen: seiten/${mein}.${s}.html fehlt noch`); continue; }
  const t = await seite(mein, s, true); schutz(s, t, mein); for (const b of BUEHNEN) if (b !== mein && vorlage(b, s)) schutz(s, await seite(b, s, true), b);      // auch die beiden anderen: Beim Umschalten soll nichts mehr schiefgehen
  schreib(path.join(OUT, s + '.html'), t); fs.rmSync(path.join(OUT, s + '.txt'), { force: true });      // ohne .txt laedt Next die Startseite ganz neu, statt die leere Huelle einzusetzen
  bericht.push(`/${s}: ${mein}, HTML ${(t.length / 1024).toFixed(0)} KB, Programm ${((await PAKETE[mein + s]).gross / 1024).toFixed(0)} KB`);
  for (const b of BUEHNEN) { if (!vorlage(b, s)) { if (da(path.join(HIER, 'seiten', `${b}.de.html`))) schreib(path.join(OUT, s, 'buehne', b + '.html'), `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>BrandWerkX</title><meta http-equiv="refresh" content="0;url=/de/buehne/${b}"><a href="/de/buehne/${b}">BrandWerkX</a>`); continue; } schreib(path.join(OUT, s, 'buehne', b + '.html'), await seite(b, s, false)); }
}
console.log('Buehnen:\n  ' + bericht.join('\n  '));
