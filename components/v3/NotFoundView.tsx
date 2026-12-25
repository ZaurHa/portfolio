import Link from "../Link";

const BILD = "/images/strasse/laden";

/** Gestaltete 404 (zweisprachig): ein dunkler Laden. Wer auf „Zur Startseite“ zielt, macht das Licht an (.v3-404 in design-v3.css). */
export default function NotFoundView() {
  return (
    <div className="v3">
      <section className="v3-hero v3-404">
        <div className="v3-wrap">
          <p className="v3-hero-top"><span>Fehler 404 · Error 404</span></p>
          <h1 className="v3-h1">Hier brennt kein Licht</h1>
          <div className="v3-page-hero-grid">
            <p className="v3-lead">
              Diese Adresse gibt es nicht mehr oder sie ist falsch geschrieben.
              <br />
              <span lang="en">This page doesn&apos;t exist. Try one of these instead.</span>
            </p>
            <div className="v3-cta-row">
              <Link href="/de" className="v3-btn v3-btn-accent">Zur Startseite</Link>
              <a href="tel:+491728471641" className="v3-btn v3-btn-ghost">0172 8471641</a>
            </div>
          </div>
        </div>
        <div className="v3-strasse">
          <picture>
            <source media="(max-aspect-ratio:19/20)" srcSet={`${BILD}-aus-handy.webp`} width={900} height={1000} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${BILD}-aus.webp`} width={1600} height={900} alt="Ein Laden am Abend, das Schild und das Schaufenster sind dunkel" fetchPriority="high" decoding="async" />
          </picture>
          <picture className="an" aria-hidden="true">
            <source media="(max-aspect-ratio:19/20)" srcSet={`${BILD}-handy.webp`} width={900} height={1000} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${BILD}.webp`} width={1600} height={900} alt="" decoding="async" />
          </picture>
        </div>
        <div className="v3-wrap">
          <h2 id="h-wege" className="v3-sr">Wichtige Seiten</h2>
          <nav className="v3-facts" aria-labelledby="h-wege">
            <div><span>Leistungen</span><Link href="/de/leistungen">1.500&nbsp;€ pauschal</Link></div>
            <div><span>Webdesign</span><Link href="/de/webdesign">Alle Branchen</Link></div>
            <div><span>Projekte</span><Link href="/de/projekte">Neun Kundenwebsites</Link></div>
            <div><span>Kontakt</span><Link href="/de/kontakt">Anfrage senden</Link></div>
          </nav>
        </div>
      </section>
    </div>
  );
}
