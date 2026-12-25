import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

/**
 * Dateien aus public/buehne mit demselben Kürzel hinter „?v=“ wie auf der Startseite (buehnen/bauen.mjs, STAND).
 * Gleiche Adresse heißt: Wer von der Startseite kommt, lädt Schriften und Logo nicht noch einmal.
 * Nur auf dem Server benutzen (Layouts, Seiten), nicht in "use client".
 */
const LAGER = path.join(process.cwd(), "public/buehne");
const staende: Record<string, string> = {};

const dateien = (ordner: string): string[] =>
  fs
    .readdirSync(ordner, { withFileTypes: true })
    .flatMap((e) => (e.name.startsWith(".") ? [] : e.isDirectory() ? dateien(path.join(ordner, e.name)) : [path.join(ordner, e.name)]))
    .sort();

function stand(ordner: string): string {
  if (!staende[ordner]) {
    const h = createHash("sha256");
    for (const f of dateien(path.join(LAGER, ordner))) h.update(path.relative(LAGER, f)).update(fs.readFileSync(f));
    staende[ordner] = h.digest("hex").slice(0, 8);
  }
  return staende[ordner];
}

export const buehnenDatei = (p: string): string => `/buehne/${p}?v=${stand(p.split("/")[0])}`;

/**
 * Das Bild der Fassung, die gerade auf der Startseite läuft. Wechselt mit, sobald umgeschaltet wird (buehnen/buehne.json).
 * Auf einer Ortsseite steht der eigene Ort im Schaufenster, wenn es das Bild dazu gibt (gesicht-muenchen.webp), sonst Geretsried.
 */
export function gesicht(lang: "de" | "en" | "ru", ort = ""): string {
  const { aktiv } = JSON.parse(fs.readFileSync(path.join(process.cwd(), "buehnen/buehne.json"), "utf8")) as { aktiv: string };
  const zusatz = lang === "de" ? ort.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue") : lang;
  const eigen = `${aktiv}/gesicht-${zusatz}.webp`;
  return buehnenDatei(zusatz && fs.existsSync(path.join(LAGER, eigen)) ? eigen : `${aktiv}/gesicht.webp`);
}

const LATEIN = "U+0-FF,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+2000-206F,U+20AC,U+2122";
const LATEIN_EXT =
  "U+100-130,U+132-151,U+154-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF";
const KYRILLISCH = "U+301,U+400-45F,U+490-491,U+4B0-4B1,U+2116";

const SCHNITTE: [string, string][] = [
  ["Schild", "sofia-sans-extra-condensed"],
  ["Sofia Sans", "sofia-sans"],
];
const schriftDatei = (datei: string, zeichen: string) => buehnenDatei(`schriften/${datei}-${zeichen}-wght-normal.woff2`);

/** @font-face für alle Unterseiten. Die Ersatzschnitte haben dieselbe Laufweite, damit beim Laden nichts springt. */
export const SCHRIFTEN_CSS =
  SCHNITTE.flatMap(([familie, datei]) =>
    (
      [
        ["latin", LATEIN],
        ["latin-ext", LATEIN_EXT],
        ["cyrillic", KYRILLISCH],
      ] as const
    ).map(
      ([zeichen, bereich]) =>
        `@font-face{font-family:"${familie}";src:url(${schriftDatei(datei, zeichen)}) format("woff2");font-weight:100 1000;font-display:swap;unicode-range:${bereich}}`,
    ),
  ).join("") +
  `@font-face{font-family:"Schild Ersatz";src:local("Arial Bold"),local("Arial-BoldMT"),local("Roboto Bold"),local("Roboto-Bold");size-adjust:65.4%;ascent-override:142%;descent-override:38%;line-gap-override:0%}` +
  `@font-face{font-family:"Sofia Ersatz";src:local("Arial"),local("ArialMT"),local("Roboto"),local("Roboto-Regular");size-adjust:96.8%}`;

/** Diese Schriften braucht der erste Blick: Überschrift und Text in der Schrift der Sprache. */
export const schriftenVorab = (lang: "de" | "en" | "ru"): string[] =>
  SCHNITTE.map(([, datei]) => schriftDatei(datei, lang === "ru" ? "cyrillic" : "latin"));
