import fs from "node:fs";
import path from "node:path";
import { ruFest } from "./typo";

/**
 * Sterne-Zeile und Kundenstimme für die Unterseiten, beim Bauen aus dem Teil „stimmen“ der Startseite gelesen (buehnen/kern/<sprache>.html).
 * Gepflegt wird der Text nur dort. Zu den Sternen gehört immer der kleine Hinweis (§ 5b UWG), deshalb gibt es beides nur zusammen.
 * Nur auf dem Server benutzen (Layouts, Seiten), nicht in "use client". Keine Bewertungsdaten in JSON-LD.
 */
type Sprache = "de" | "en" | "ru";
type Stimmen = {
  sterne: { text: string; link: string; hinweis: string };
  zaira: { zitat: string; name: string };
};

const gelesen: Partial<Record<Sprache, Stimmen>> = {};

function lesen(lang: Sprache): Stimmen {
  const datei = `buehnen/kern/${lang}.html`;
  const html = fs.readFileSync(path.join(process.cwd(), datei), "utf8");
  const s = html.match(/<p class="k-sterne"><a href="([^"]+)"[^>]*>([^<]+)<\/a><small>([^<]+)<\/small>/);
  const z = html.match(/<blockquote>([^<]+)<\/blockquote><figcaption>((?:Zaira|Заира) [^<]+)/);
  if (!s || !z) throw new Error(`${datei}: Sterne-Zeile oder Zitat von Zaira K. nicht gefunden (lib/stimmen.ts)`);
  const klar = (t: string) => {
    const text = t.replace(/&nbsp;/g, "\u00a0").replace(/&amp;/g, "&").trim();
    return lang === "ru" ? ruFest(text) : text;
  };
  return {
    sterne: { link: s[1], text: klar(s[2]), hinweis: klar(s[3]) },
    zaira: { zitat: klar(z[1]), name: klar(z[2]) },
  };
}

export const stimmen = (lang: Sprache): Stimmen => (gelesen[lang] ??= lesen(lang));
