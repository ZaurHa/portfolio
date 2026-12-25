import type { ReactNode } from "react";
import StrasseBild from "./StrasseBild";

type Fact = { label: string; value: ReactNode };

/** Seitenkopf: Nacht, große schmale Überschrift, darunter das Bild aus der 3D-Straße (lib/strasse.ts) und die Eckdaten. */
export default function PageHero({
  meta,
  metaRight,
  title,
  lead,
  actions,
  sterne,
  facts,
  children,
}: {
  meta: ReactNode;
  metaRight?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  /** <Sterne lang="…" /> auf den Seiten, auf denen man über Google landet. Kommt als fertiger Baustein, weil auch die Kontaktseite („use client“) diesen Kopf benutzt */
  sterne?: ReactNode;
  facts?: Fact[];
  children?: ReactNode;
}) {
  return (
    <section className="v3-hero">
      <div className="v3-wrap">
        <p className="v3-hero-top">
          <span>{meta}</span>
          {metaRight && <span className="v3-hero-rechts">{metaRight}</span>}
        </p>
        <h1 className="v3-h1">{title}</h1>
        {(lead || actions) && (
          <div className="v3-page-hero-grid">
            {lead && <p className="v3-lead">{lead}</p>}
            {actions && (
              <div className="v3-hero-wege">
                <div className="v3-cta-row">{actions}</div>
                {sterne}
              </div>
            )}
          </div>
        )}
        {children}
      </div>
      <StrasseBild />
      {facts && facts.length > 0 && (
        <div className="v3-wrap">
          <dl className="v3-facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}
