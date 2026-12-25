import { stimmen } from "../../lib/stimmen";

/** Google-Sterne unter den Knöpfen im Seitenkopf: eine ruhige Zeile, der Pflichthinweis (§ 5b UWG) steht immer direkt darunter. Text: lib/stimmen.ts */
export default function Sterne({ lang }: { lang: "de" | "en" | "ru" }) {
  const { text, link, hinweis } = stimmen(lang).sterne;
  return (
    <p className="v3-sterne">
      <a href={link} target="_blank" rel="noopener">{text}</a>{" "}
      <small>{hinweis}</small>
    </p>
  );
}
