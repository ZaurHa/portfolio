/**
 * Russische Typografie: kurze Wörter (в, на, и, с …) bleiben in der Zeile des nächsten Wortes, «§ 19 UStG» und «§ 1 AÜG» brechen nicht um.
 * Nur für sichtbaren Text, nie für Titel, Beschreibungen und JSON-LD. Dieselbe Regel für die Startseiten steht in buehnen/bauen.mjs.
 */
const KURZ = new RegExp("(?<![\\p{L}\\d])([А-Яа-яЁё]{1,2}) (?=\\S)", "gu");
const AUS = new Set(["slug", "href", "poster", "video", "metaTitle", "metaDescription"]);

export function ruFest<T>(x: T): T {
  if (typeof x === "string") return x.replace(KURZ, "$1\u00a0").replace(/§ (\d+) (UStG|AÜG|DDG)/g, "§\u00a0$1\u00a0$2") as T;
  if (Array.isArray(x)) return x.map((y) => ruFest(y)) as T;
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, AUS.has(k) ? v : ruFest(v)])) as T;
  return x;
}
