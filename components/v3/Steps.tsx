/** Ablauf in Spalten, eine kräftige Linie je Schritt (wie „So kommst du zu deiner Website“ auf der Startseite). */
export default function Steps({ steps }: { steps: [string, string][] }) {
  return (
    <ol className="v3-steps">
      {steps.map(([t, d]) => (
        <li key={t}>
          <div>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
