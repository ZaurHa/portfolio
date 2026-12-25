"use client";

import { useRef, type FormEvent } from "react";

const TEXT = {
  de: {
    titel: "Erst ansehen, dann schreiben",
    text: "Tipp den Namen deines Betriebs ein und sieh, wie deine Website anfangen könnte. Der Name bleibt in deinem Browser.",
    feld: "Wie heißt dein Betrieb?",
    beispiel: "Malerei Huber",
    knopf: "Ansehen",
  },
  en: {
    titel: "See it first, then get in touch",
    text: "Type in your business name and see how your website could start. The name stays in your browser.",
    feld: "Your business name",
    beispiel: "Huber Painting",
    knopf: "Show me",
  },
  ru: {
    titel: "Сначала посмотрите, потом пишите",
    text: "Введите название бизнеса и посмотрите, как может начинаться ваш сайт. Название остаётся в вашем браузере.",
    feld: "Название бизнеса",
    beispiel: "Салон Алина",
    knopf: "Посмотреть",
  },
};

/** Steht ein Ort im Namen („Malerei Huber Wolfratshausen“), gilt der. Die Ortsliste der Startseite lädt nur auf Seiten, die selbst einen Ort mitgeben */
async function ortFuer(name: string, ort: string) {
  try {
    const { ortAus } = await import("../../buehnen/quelle/orte.js");
    const eigener = ortAus(name);
    return eigener.ort && !eigener.fern ? "" : ort;
  } catch {
    return ort;
  }
}

/**
 * Von der Unterseite in die Szene der Startseite, mit dem eigenen Namen auf dem Schild. Alle Bühnen lesen „#laden=Name|Ort|Gewerbe|Beruf“
 * (buehnen/quelle/weg-name.js). Den Ort geben nur die Ortsseiten mit, sonst bleibt er leer. Der fünfte Teil „an“ macht bei „Licht an“ gleich das Licht an.
 * Was hinter dem # steht, geht an keinen Server. Das Feld hat absichtlich kein name-Attribut: Ohne JavaScript führt der Knopf einfach zur Startseite, und der Name landet nicht in der Adresse.
 */
export default function NameProbe({ lang, bild, ort = "" }: { lang: "de" | "en" | "ru"; bild: string; ort?: string }) {
  const feld = useRef<HTMLInputElement>(null);
  const t = TEXT[lang];
  async function ansehen(e: FormEvent) {
    e.preventDefault();
    const name = (feld.current?.value ?? "").replace(/\|/g, "/").trim();
    const stadt = name && ort ? await ortFuer(name, ort) : "";
    location.assign(`/${lang}${name ? `#laden=${encodeURIComponent(`${name}|${stadt}|||an`)}` : ""}`);
  }
  return (
    <div className="probe">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={bild} width={960} height={600} alt="" loading="lazy" decoding="async" />
      <div>
        <h2>{t.titel}</h2>
        <p>{t.text}</p>
        <form action={`/${lang}`} onSubmit={ansehen} autoComplete="off">
          <label className="schildfeld">
            <span>{t.feld}</span>
            <input ref={feld} type="text" maxLength={60} placeholder={t.beispiel} enterKeyHint="go" autoCapitalize="words" spellCheck={false} />
          </label>
          <button type="submit" className="v3-btn v3-btn-accent">{t.knopf}</button>
        </form>
      </div>
    </div>
  );
}
