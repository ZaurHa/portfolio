"use client";

import { useEffect, useRef, useState } from "react";
import Link from "./Link";

export interface MusterVersion {
  /** Name der Datei in public/muster/<kunde>/, zugleich das Zeichen hinter # in der Adresse */
  id: string;
  label: string;
  description: string;
  empfohlen?: boolean;
}

const ZU_LANGE = 12000;

/** Ein Entwurf im Rahmen. Wird bei jedem Wechsel neu eingesetzt, so bleibt der Zurück-Knopf des Browsers sauber. */
function Entwurf({ src, titel, nochmal }: { src: string; titel: string; nochmal: () => void }) {
  const [stand, setStand] = useState<"laedt" | "da" | "fehler">("laedt");

  useEffect(() => {
    const uhr = setTimeout(() => setStand((s) => (s === "laedt" ? "fehler" : s)), ZU_LANGE);
    return () => clearTimeout(uhr);
  }, []);

  return (
    <>
      <iframe src={src} title={titel} onLoad={() => setStand("da")} />
      {stand !== "da" && (
        <div className="mb-warten" role="status">
          {stand === "laedt" ? <p>Entwurf lädt …</p> : (
            <>
              <p>Der Entwurf lädt gerade nicht.</p>
              <button type="button" className="v3-btn v3-btn-accent" onClick={nochmal}>Noch einmal versuchen</button>
            </>
          )}
        </div>
      )}
    </>
  );
}

/** Betrachter der Design-Muster: Liste, Entwurf, Weg zur Anfrage. Aussehen: app/muster/betrachter.css. */
export default function MusterShowcase({ kunde, branche, logo, versions }: { kunde: string; branche: string; logo: string; versions: MusterVersion[] }) {
  // -1 heißt: Der Browser hat noch nicht nachgesehen, welcher Entwurf hinter # in der Adresse steht
  const [nr, setNr] = useState(-1);
  const [versuch, setVersuch] = useState(0);
  const [gross, setGross] = useState(false);
  const liste = useRef<HTMLElement>(null);
  const v = versions[Math.max(nr, 0)];

  useEffect(() => {
    const lesen = () => setNr(Math.max(0, versions.findIndex((x) => `#${x.id}` === window.location.hash)));
    const taste = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === "ArrowRight") setNr((n) => Math.min(n + 1, versions.length - 1));
      if (e.key === "ArrowLeft") setNr((n) => Math.max(n - 1, 0));
    };
    lesen();
    window.addEventListener("hashchange", lesen);
    window.addEventListener("keydown", taste);
    return () => {
      window.removeEventListener("hashchange", lesen);
      window.removeEventListener("keydown", taste);
    };
  }, [versions]);

  useEffect(() => {
    if (nr < 0) return;
    window.history.replaceState(window.history.state, "", `#${versions[nr].id}`);
    liste.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [nr, versions]);

  return (
    <main className={gross ? "mb mb-gross" : "mb"}>
      <header className="mb-kopf">
        <Link href="/de" className="logo" aria-label="BrandWerkX, zur Startseite">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={1298} height={247} alt="BrandWerkX" />
        </Link>
        <Link href="/muster" className="mb-link">Alle Design-Muster</Link>
        <div className="mb-wahl">
          <button type="button" aria-label="Voriger Entwurf" disabled={nr <= 0} onClick={() => setNr(nr - 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" /></svg>
          </button>
          <span aria-live="polite">{Math.max(nr, 0) + 1} von {versions.length}</span>
          <button type="button" aria-label="Nächster Entwurf" disabled={nr === versions.length - 1} onClick={() => setNr(nr + 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8" /></svg>
          </button>
          <button type="button" className="mb-link" aria-pressed={gross} onClick={() => setGross(!gross)}>{gross ? "Liste zeigen" : "Größer zeigen"}</button>
        </div>
      </header>

      <nav className="mb-liste" ref={liste} aria-label="Entwürfe">
        <h1>Website-Designs für {branche}<span className="v3-sr">: {versions.length} Versionen zum Vergleich</span></h1>
        {versions.map((x, i) => (
          <button key={x.id} type="button" aria-current={i === nr ? "true" : undefined} onClick={() => setNr(i)}>
            <b>{x.label}</b>
            <span>{x.description}</span>
            {x.empfohlen && <span className="mb-rat">Meine Empfehlung</span>}
          </button>
        ))}
        <p>Firma und Bewertungen in diesen Entwürfen sind erfunden. Deine Website gestalte ich eigens für deinen Betrieb.</p>
      </nav>

      <div className="mb-bild">
        {nr >= 0 && <Entwurf key={`${v.id}-${versuch}`} src={`/muster/${kunde}/${v.id}.html`} titel={`Entwurf „${v.label}“ für ${branche}`} nochmal={() => setVersuch(versuch + 1)} />}
        <noscript>
          <p>Ohne JavaScript öffnest du die Entwürfe einzeln:</p>
          <ul>{versions.map((x) => <li key={x.id}><a href={`/muster/${kunde}/${x.id}.html`}>{x.label}</a></li>)}</ul>
        </noscript>
      </div>

      <aside className="mb-fuss" aria-label="Entwurf anfragen">
        <p><b>1.500&nbsp;€ pauschal</b> <span>Endpreis (§&nbsp;19&nbsp;UStG)</span></p>
        <a href="tel:+491728471641" className="v3-btn v3-btn-ghost">Anrufen<span>: 0172 8471641</span></a>
        <Link href={`/de/kontakt?package=muster&design=${kunde}-${v.id}#h-formular`} className="v3-btn v3-btn-accent"><b className="mb-lang">Entwurf anfragen</b><b className="mb-kurz">Anfragen</b></Link>
      </aside>
    </main>
  );
}
