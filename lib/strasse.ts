/**
 * Bilder aus der 3D-Straße im Kopf der Unterseiten. Hier und nur hier steht, welche Seite welches Bild bekommt.
 * Dateien: public/images/strasse/<name>.webp (1600 x 900) und <name>-handy.webp (900 x 1000).
 * Bilder mit lesbaren Wörtern gibt es auch als <name>-en und <name>-ru (EIGENE).
 * Sichtbar ist am Rechner ein Streifen von 5:2 (oben und unten fällt je ein Stück weg), am Handy das fast ganze Hochbild.
 */
export type StrassenBild =
  | "werkstatt" | "werkstatt-nah" | "zaira" | "tankardar" | "logistik" | "tore" | "flott" | "dpfkat" | "netz" | "strasse"
  | "laden" | "feierabend" | "fenster" | "preis" | "haus-grau" | "haus-gruen" | "haus-sand";
type Sprache = "de" | "en" | "ru";

const ALT: Record<StrassenBild, Record<Sprache, string>> = {
  werkstatt: {
    de: "Die Werkstatt von BrandWerkX am Abend, das Licht im Schaufenster ist an",
    en: "The BrandWerkX workshop in the evening with the shop window lit",
    ru: "Мастерская BrandWerkX вечером, в витрине горит свет",
  },
  zaira: {
    de: "Das Kosmetikstudio Zaira Beauty in der 3D-Straße, im Schaufenster hängt die Website",
    en: "The Zaira Beauty studio on the 3D street with its website in the shop window",
    ru: "Салон Zaira Beauty на 3D-улице, в витрине виден сайт",
  },
  tankardar: {
    de: "Das Haus von TanKarDar in der 3D-Straße, im Schaufenster hängt die Website",
    en: "The TanKarDar house on the 3D street with its website in the window",
    ru: "Дом TanKarDar на 3D-улице, в витрине виден сайт",
  },
  logistik: {
    de: "Lagerhalle mit vier Toren am Abend, an den Toren hängen die Websites der Firmen",
    en: "A warehouse with four gates in the evening, each showing a company website",
    ru: "Склад с четырьмя воротами вечером, на воротах сайты компаний",
  },
  flott: {
    de: "Flott Umzug in der 3D-Straße, im Schaufenster hängt die Website",
    en: "Flott Umzug on the 3D street with its website in the window",
    ru: "Flott Umzug на 3D-улице, в витрине виден сайт",
  },
  dpfkat: {
    de: "Die Werkstatt von DPF & Kat in der 3D-Straße am Abend",
    en: "The DPF & Kat workshop on the 3D street in the evening",
    ru: "Мастерская DPF & Kat на 3D-улице вечером",
  },
  netz: {
    de: "Geretsried von oben am Abend, als 3D-Modell mit beleuchteten Straßen",
    en: "Geretsried from above in the evening, a 3D model with lit streets",
    ru: "Герецрид сверху вечером, 3D-модель с освещёнными улицами",
  },
  laden: {
    de: "Ein Laden am Abend, das Schild leuchtet und im Schaufenster hängt eine Website",
    en: "A shop in the evening with a lit sign and a website in the window",
    ru: "Магазин вечером, вывеска горит, в витрине виден сайт",
  },
  feierabend: {
    de: "Ein Laden nach Feierabend, Schild und Schaufenster sind dunkel, nebenan brennt noch Licht",
    en: "A shop after closing time, its sign and window dark while the neighbors still have their lights on",
    ru: "Магазин после закрытия, вывеска и витрина тёмные, у соседей ещё горит свет",
  },
  fenster: {
    de: "Hell erleuchtetes Schaufenster einer Malerei, darin hängt die Website des Betriebs",
    en: "The brightly lit shop window of a painting company with its website on display",
    ru: "Ярко освещённая витрина, в ней виден сайт фирмы",
  },
  preis: {
    de: "Preistafel am Straßenrand: Website einmalig 1.500 €, Pflichtabo 0 €, Betreuung freiwillig 69 € im Monat",
    en: "A price board by the road: website €1,500 once, required subscription €0, optional care €69 per month",
    ru: "Табло с ценами у дороги: сайт 1.500 € один раз, обязательная абонплата 0 €, сопровождение по желанию 69 € в месяц",
  },
  "werkstatt-nah": {
    de: "Das Schaufenster der Werkstatt von BrandWerkX am Abend, darin die eigene Website und leuchtende Buchstaben",
    en: "The shop window of the BrandWerkX workshop in the evening with its own website and lit letters",
    ru: "Витрина мастерской BrandWerkX вечером, в ней собственный сайт и светящиеся буквы",
  },
  tore: {
    de: "Rampe einer Lagerhalle am Abend mit Gabelstapler, Paletten und offenen Toren",
    en: "The loading dock of a warehouse in the evening with a forklift, pallets and open gates",
    ru: "Погрузочная рампа склада вечером, погрузчик, паллеты и открытые ворота",
  },
  "haus-grau": {
    de: "Häuser in der 3D-Straße am Abend, in zwei Fenstern brennt noch Licht",
    en: "Houses on the 3D street in the evening with lights on in two windows",
    ru: "Дома на 3D-улице вечером, в двух окнах ещё горит свет",
  },
  "haus-gruen": {
    de: "Häuser neben der Werkstatt am Abend, hinter einigen Fenstern brennt Licht",
    en: "Houses next to the workshop in the evening with lights behind some of the windows",
    ru: "Дома рядом с мастерской вечером, в нескольких окнах горит свет",
  },
  "haus-sand": {
    de: "Zwei Häuser am Abend unter einer Laterne, die Türen sind zu",
    en: "Two houses under a street lamp in the evening, their doors closed",
    ru: "Два дома вечером под фонарём, двери закрыты",
  },
  strasse: {
    de: "Die 3D-Straße am Abend mit beleuchteten Häusern und Schaufenstern",
    en: "The 3D street in the evening with lit houses and shop windows",
    ru: "3D-улица вечером, в домах и витринах горит свет",
  },
};

const NACH_PFAD: Record<string, StrassenBild> = {
  kontakt: "werkstatt",
  "ueber-mich": "werkstatt",
  leistungen: "laden",
  projekte: "strasse",
  "projekte/zaira-beauty": "zaira",
  webdesign: "strasse",
  "webdesign/kosmetikstudio": "zaira",
  "webdesign/handwerker": "tankardar",
  "webdesign/logistik-und-transport": "logistik",
  "webdesign/umzugsunternehmen": "flott",
  "webdesign/geretsried": "netz",
  "webdesign/oberland": "netz",
  "webdesign/muenchen": "netz",
  "webdesign/seo-optimierung": "netz",
  "webdesign/website-kosten": "preis",
  "webdesign/website-erstellen-lassen": "laden",
  "webdesign/landingpage-erstellen": "laden",
  loesungen: "dpfkat",
  "loesungen/ki-telefonassistent": "feierabend",
  "loesungen/ki-chatbot": "fenster",
  "loesungen/mitarbeiter-finden": "tore",
  "loesungen/web-app-entwickeln-lassen": "werkstatt-nah",
  "loesungen/buero-automatisierung": "haus-grau",
  "loesungen/e-rechnung-einrichten": "haus-gruen",
  "loesungen/google-unternehmensprofil": "netz",
  "loesungen/website-wartung": "werkstatt",
  "loesungen/it-sicherheit-kleine-firmen": "haus-sand",
  "loesungen/ki-schulung": "strasse",
  solutions: "dpfkat",
  "solutions/ai-phone-assistant": "feierabend",
  "solutions/ai-chatbot": "fenster",
  "solutions/custom-web-apps": "werkstatt-nah",
  "solutions/business-automation": "haus-grau",
  "solutions/multilingual-websites": "tankardar",
  "solutions/white-label-development": "tore",
  "sajt-dlya-salona-krasoty": "zaira",
  "sajt-dlya-stroitelnoj-firmy": "tankardar",
  "sajt-dlya-logistiki-i-perevozok": "logistik",
  "ceny-i-pravila-v-germanii": "preis",
  proekty: "strasse",
};

/** Diese Bilder gibt es auch mit englischer oder russischer Schrift. Neu machen: im 3D-Labor `node bilder-neu.mjs en strasse <name>` */
const EIGENE = new Set(["laden-en", "feierabend-en", "fenster-en", "werkstatt-en", "werkstatt-nah-en", "werkstatt-ru", "preis-ru"]);

/** Die Karte braucht eine Quellenangabe (ODbL, Copernicus), sie steht klein unter dem Bild. */
const KARTE: Record<Sprache, [vor: string, link: string, nach: string]> = {
  de: ["Geretsried als 3D-Modell. Karte ©\u00a0", "OpenStreetMap-Mitwirkende", " (ODbL). Höhen: Mapzen, EU-DEM, erstellt mit Copernicus-Daten und gefördert von der Europäischen Union."],
  en: ["Geretsried as a 3D model. Map ©\u00a0", "OpenStreetMap contributors", " (ODbL). Elevation: Mapzen, EU-DEM, produced using Copernicus data and funded by the European Union."],
  ru: ["Герецрид, 3D-модель. Карта ©\u00a0", "участники OpenStreetMap", " (ODbL). Высоты: Mapzen, EU-DEM, на основе данных Copernicus, при финансировании Европейского союза."],
};

/** Bild zur Adresse, zum Beispiel „/de/webdesign/handwerker“. Ohne Eintrag gibt es kein Bild. */
export function strassenBild(pfad: string): { name: string; alt: string; quelle?: [string, string, string] } | null {
  if (/^\/muster\/?$/.test(pfad)) return { name: "strasse", alt: ALT.strasse.de };
  const [, lang = "de", ...rest] = pfad.replace(/[?#].*$/, "").replace(/\/$/, "").split("/");
  const name = NACH_PFAD[rest.join("/")] ?? NACH_PFAD[rest[0] === "loesungen" || rest[0] === "solutions" ? rest[0] : ""];
  if (!name) return null;
  const s: Sprache = lang === "en" || lang === "ru" ? lang : "de";
  return { name: EIGENE.has(`${name}-${s}`) ? `${name}-${s}` : name, alt: ALT[name][s], quelle: name === "netz" ? KARTE[s] : undefined };
}
