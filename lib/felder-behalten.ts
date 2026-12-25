import { useEffect, type RefObject } from "react";

/**
 * Wer das Formular ausfüllt, eine andere Seite ansieht und zurückkommt, soll seine Angaben wiederfinden.
 * React schreibt jede Eingabe auch in das value-Attribut des Feldes. Der Browser hält das Feld dann für
 * unverändert und merkt es sich beim Verlassen nicht. Deshalb wird das Attribut beim Verlassen geleert;
 * was im Feld steht, bleibt. Gespeichert wird dabei nichts.
 */
export function useFelderBehalten(formular: RefObject<HTMLFormElement>) {
  useEffect(() => {
    const beimVerlassen = () => {
      formular.current?.querySelectorAll<HTMLInputElement>("input:not([type=hidden])").forEach((feld) => {
        feld.defaultValue = "";
      });
    };
    window.addEventListener("pagehide", beimVerlassen);
    return () => window.removeEventListener("pagehide", beimVerlassen);
  }, [formular]);
}
