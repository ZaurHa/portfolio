/**
 * Rückmeldung nach dem Absenden ohne JavaScript: /api/contact leitet auf /<sprache>/kontakt?sent=1#gesendet
 * zurück, bei einer fehlenden Angabe auf ?error=angaben#angaben, sonst auf ?error=1#fehler. Auf einer statischen Seite kann nur der Anker (:target) die passende Zeile zeigen.
 * Mit JavaScript liest das Formular ?sent und ?error selbst aus und nimmt diese Zeilen wieder heraus.
 */
export const ANGABEN_FEHLEN = {
  de: "Es fehlt noch etwas. Ich brauche deinen Namen, eine Telefonnummer oder E-Mail-Adresse und ein paar Worte dazu, worum es geht. Geh im Browser einen Schritt zurück und ergänze es.",
  en: "Something is missing. I need your name, a phone number or email address, and a few words about your project. Go back one step in your browser and add it.",
  ru: "Чего-то не\u00a0хватает: имени, телефона или почты либо пары слов о\u00a0задаче. Вернитесь в\u00a0браузере на\u00a0шаг назад и\u00a0дополните форму.",
} as const;

export default function OhneSkriptMeldung({ lang, ok, fehler, okClass, fehlerClass }: { lang: keyof typeof ANGABEN_FEHLEN; ok: string; fehler: string; okClass: string; fehlerClass: string }) {
  return (
    <>
      <style>{".bwx-ohne-js{display:none;scroll-margin-top:120px}.bwx-ohne-js:target{display:block}"}</style>
      <div id="gesendet" className={`bwx-ohne-js ${okClass}`}>{ok}</div>
      <div id="fehler" className={`bwx-ohne-js ${fehlerClass}`}>{fehler}</div>
      <div id="angaben" className={`bwx-ohne-js ${fehlerClass}`}>{ANGABEN_FEHLEN[lang]}</div>
    </>
  );
}
