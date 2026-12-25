/**
 * Meldet Seiten bei IndexNow (Bing, darüber auch ChatGPT und Copilot, Yandex).
 * node scripts/indexnow.mjs                 alle Adressen der Sitemap, die gerade online ist
 * node scripts/indexnow.mjs /de /ru         nur diese
 * Erst nach dem Livegang aufrufen. Der Schlüssel ist öffentlich, er liegt als Datei in public/.
 */
import fs from "node:fs";
const SEITE = "https://brandwerkx.de";
const key = fs.readdirSync(new URL("../public/", import.meta.url)).find((n) => /^[0-9a-f]{32}\.txt$/.test(n))?.slice(0, -4);
if (!key) throw new Error("Schlüsseldatei fehlt in public/");
const da = await fetch(`${SEITE}/${key}.txt`);
if (!da.ok || (await da.text()).trim() !== key) throw new Error("Der Schlüssel ist noch nicht online. Erst live bringen, dann melden.");
const nur = process.argv.slice(2);
const urlList = nur.length
  ? nur.map((p) => SEITE + p)
  : [...(await (await fetch(`${SEITE}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const r = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "brandwerkx.de", key, keyLocation: `${SEITE}/${key}.txt`, urlList }),
});
console.log(`${urlList.length} Adressen gemeldet, Antwort ${r.status}`, r.ok ? "" : await r.text());
process.exit(r.ok ? 0 : 1);
