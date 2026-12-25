import type { MusterVersion } from "../../components/MusterShowcase";

/**
 * Die Design-Muster: genutzt von /muster (Übersicht) und /muster/[kunde] (Betrachter).
 * Neue Branche: hier eintragen, die Seiten nach public/muster/<kunde>/ legen und je Entwurf
 * ein Bild (800 x 500) nach public/images/muster/<kunde>-<id>.webp.
 */
export interface KundenConfig {
  /** Name der Branche für Überschriften und Metadaten */
  branche: string;
  /** Überschrift in der Übersicht */
  title: string;
  /** Ein bis zwei Sätze unter der Überschrift */
  text: string;
  versions: MusterVersion[];
}

export const kundenConfig: Record<string, KundenConfig> = {
  klempner: {
    branche: "Klempner & Sanitär",
    title: "Klempner",
    text: "Sechs Entwürfe für denselben Betrieb in München und Umland: von ruhig und klassisch bis laut und kräftig.",
    versions: [
      { id: "v1", label: "Warm und klassisch", description: "Creme und Kupfer mit eleganter Schrift. Wirkt traditionell und vertrauenswürdig." },
      { id: "v2", label: "Dunkles Blau", description: "Dunkles Blau mit leuchtenden Akzenten. Modern und auffällig." },
      { id: "v3", label: "Dunkelgrün und ruhig", description: "Dunkelgrün mit klassischer Schrift: ruhig, edel und seriös." },
      { id: "v4", label: "Weiß mit Orange", description: "Weiß mit Signalorange und technischer Schrift. Direkt und unverwechselbar." },
      { id: "v5", label: "Dunkel und kräftig", description: "Dunkel mit kräftigem Orange und fetter, schmaler Schrift. Fällt sofort auf." },
      { id: "final", label: "Klassisch in Blau und Weiß", description: "Hell und übersichtlich, mit Fragen und Antworten und Texten für die Google-Suche in München und Umland.", empfohlen: true },
    ],
  },
  elektriker: {
    branche: "Elektriker",
    title: "Elektriker",
    text: "Drei Entwürfe mit E-Check, Notdienst und Smart Home.",
    versions: [
      { id: "v1", label: "Schwarz und Gelb", description: "Schwarz mit gelben Akzenten und riesiger Schrift. Auffällig und selbstbewusst." },
      { id: "v2", label: "Klassisch in Blau", description: "Hell und seriös, die Leistungen stehen auf einer blauen Fläche. Vertrauen auf den ersten Blick." },
      { id: "v3", label: "Plakat in Orange", description: "Dunkel mit Signalorange und Schrift wie auf einem Plakat. Modern und markant.", empfohlen: true },
    ],
  },
  kosmetik: {
    branche: "Kosmetikstudios",
    title: "Kosmetikstudio",
    text: "Drei Entwürfe mit Wimpern, Pflege und Permanent-Make-up.",
    versions: [
      { id: "v1", label: "Rosa und Creme", description: "Warm, feminin und einladend: Rosa auf cremefarbenem Grund." },
      { id: "v2", label: "Schwarz und Gold", description: "Schwarz mit Gold: edel und exklusiv." },
      { id: "v3", label: "Hell und aufgeräumt", description: "Sauber, hell und modern, mit Bewertungen und vollständiger Preisliste.", empfohlen: true },
    ],
  },
};

/** Bild eines Entwurfs, so wie es in der Übersicht steht */
export const musterBild = (kunde: string, id: string) => `/images/muster/${kunde}-${id}.webp`;
