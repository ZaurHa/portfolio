/** Fragen als <details>-Liste (Antworten stehen im HTML), wahlweise mit FAQPage-JSON-LD. */
export default function Faq({ label, items, jsonLd = false }: { label: string; items: [string, string][]; jsonLd?: boolean }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <div className="v3-faq" role="group" aria-label={label}>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />}
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
