import Link from "../../components/Link";
import RefokusShell from "../../components/refokus/RefokusShell";
import ClosingCta from "../../components/v3/ClosingCta";
import PageHero from "../../components/v3/PageHero";
import RevealOnScroll from "../../components/v3/RevealOnScroll";
import { buehnenDatei } from "../../lib/buehne";
import { BUILD_YEAR } from "../../lib/root";
import { SITE_URL } from "../../lib/seo";
import { kundenConfig, musterBild } from "./kunden";

// Metadaten für /muster kommen aus app/muster/layout.tsx.

const url = `${SITE_URL}/muster`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: "Design-Stile für Handwerk und Studios",
      inLanguage: "de",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "BrandWerkX", item: `${SITE_URL}/de` },
        { "@type": "ListItem", position: 2, name: "Muster", item: url },
      ],
    },
  ],
};

export default function MusterIndex() {
  return (
    <>
      <RefokusShell lang="de" jahr={BUILD_YEAR} logo={buehnenDatei("licht/logo.webp")}>
        <div className="v3">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

          <nav className="v3-wrap v3-crumbs v3-mono" aria-label="Brotkrumen">
            <Link href="/de">BrandWerkX</Link> / <span>Design-Muster</span>
          </nav>

          <PageHero
            meta="Design-Muster zum Vergleichen"
            title={<span className="l v3-h1-long">Design-Stile für Handwerk &amp; Studios</span>}
            lead="Vergleiche verschiedene Stilrichtungen und Layouts direkt im Browser. Jede Website wird individuell an deinen Betrieb und deine Region angepasst. Die Firmen in den Mustern sind erfunden."
            actions={
              <>
                <Link href="/de/kontakt?package=muster#h-formular" className="v3-btn v3-btn-accent">Design anfragen</Link>
                <Link href="/de/projekte" className="v3-btn v3-btn-ghost">Echte Projekte ansehen</Link>
              </>
            }
          />

          {Object.entries(kundenConfig).map(([kunde, k]) => (
            <section key={kunde} id={kunde} className="v3-sec" aria-labelledby={`h-${kunde}`}>
              <div className="v3-wrap">
                <div className="v3-sec-head">
                  <h2 id={`h-${kunde}`}>{k.title}</h2>
                  <p>{k.text}</p>
                </div>
                <div className="v3-bento">
                  {k.versions.map((v) => (
                    <Link key={v.id} href={`/muster/${kunde}#${v.id}`} className="v3-tile">
                      <figure>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={musterBild(kunde, v.id)} width={800} height={500} alt={`Website-Entwurf für ${k.branche}: ${v.label}`} loading="lazy" decoding="async" />
                      </figure>
                      <div className="meta">
                        <h3>{v.label}</h3>
                        <p>{v.description}</p>
                        {v.empfohlen && <p className="v3-mono">Meine Empfehlung</p>}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          ))}

          <ClosingCta lang="de" ask="Deine Branche fehlt? Ich baue dir ein passendes Design" linkToProjects />
        </div>
      </RefokusShell>
      <RevealOnScroll />
    </>
  );
}
