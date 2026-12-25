import Link from "../../../components/Link";
import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "../../../lib/seo";
import ClosingCta from "../../../components/v3/ClosingCta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return lang === "en"
    ? pageMetadata({ lang, path: "/ueber-mich", title: "About | Zaur Hatuev, Web Designer", description: "Zaur Hatuev, freelance web designer and developer from Geretsried: websites with Next.js, React and TypeScript for tradespeople, freelancers and small businesses." })
    : pageMetadata({ lang, path: "/ueber-mich", title: "Über mich | Zaur Hatuev, Webdesigner", description: "Zaur Hatuev, Freelance-Webdesigner und Entwickler aus Geretsried: Websites mit Next.js, React und TypeScript für Handwerker, Selbstständige und kleine Unternehmen." });
}

export default async function UeberMich({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const de = lang !== "en";

  const principles: [string, string][] = de
    ? [
        ["Festpreis vorab", "Du weißt vor dem Start, was es kostet. Der Preis steht schriftlich fest."],
        ["Direkter Draht", "Du sprichst immer mit mir: per Telefon, Video, WhatsApp oder Mail. In München und im Oberland komme ich auf Wunsch auch in deinen Betrieb."],
        ["Schnell & klar", "Individuelle Websites ohne Baukasten, klar aufgebaut und auf dem Handy schnell geladen."],
        ["Gefunden werden", "Klare Texte, kurze Ladezeit und Angaben zu deinem Ort, damit Kunden dich finden, wenn sie suchen."],
      ]
    : [
        ["Fixed price upfront", "You know the cost before we start. The price is agreed in writing."],
        ["Direct line", "You always talk to me: by phone, video, WhatsApp or email. In Munich and in the Bavarian Oberland I can also come to you."],
        ["Fast & clear", "Custom websites without website builder bloat, clearly structured and fast on phones."],
        ["Get found", "Clear text, short load times and details about your area, so customers can find you when they search."],
      ];

  const skills: [string, string][] = de
    ? [
        ["Webdesign", "Seitenaufbau und Gestaltung"],
        ["Entwicklung", "Eigener Code, ohne Baukasten"],
        ["SEO", "Technik, Inhalte, lokale Sichtbarkeit"],
        ["Betrieb", "Hosting, Domain, Wartung, Support"],
      ]
    : [
        ["Web design", "Page structure and visual design"],
        ["Development", "Custom code, no website builder"],
        ["SEO", "Tech, content, local visibility"],
        ["Operations", "Hosting, domain, maintenance, support"],
      ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/${lang}/ueber-mich#page`,
        url: `${SITE_URL}/${lang}/ueber-mich`,
        mainEntity: { "@id": `${SITE_URL}/#zaur` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
        inLanguage: lang,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "BrandWerkX", item: `${SITE_URL}/${lang}` },
          { "@type": "ListItem", position: 2, name: de ? "Über mich" : "About", item: `${SITE_URL}/${lang}/ueber-mich` },
        ],
      },
    ],
  };

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="v3-hero v3-page-hero">
        <div className="v3-wrap">
          <div className="v3-hero-top v3-rise">
            <span className="v3-mono">{de ? "Über mich" : "About"}</span>
            <span className="v3-mono v3-hide-sm"><b>{de ? "Webdesigner & Entwickler" : "Web designer & developer"}</b></span>
          </div>
          <div className="v3-about-hero">
            <div>
              <h1 className="v3-h1 v3-h1-page v3-rise d1">
                <span className="l">Zaur</span>{" "}
                <span className="l"><span className="o">Hatuev</span></span>
              </h1>
              <p className="v3-about-claim v3-rise d2">
                {de ? <>Du redest <em>immer mit mir</em>, vom ersten Anruf bis zur fertigen Seite</> : <>You always talk <em>to me</em>, from the first call to the finished site</>}
              </p>
              <p className="v3-lead v3-rise d2">
                {de
                  ? "Ich bin Webdesigner und Entwickler aus Geretsried bei München. Ich baue individuelle Websites ohne Baukasten für Bau-, Logistik-, Umzugs- und lokale Betriebe auf Deutsch, Russisch und Englisch. Durch eigene Projekte weiß ich, was eine Website leisten muss: seriös wirken, gefunden werden und Anfragen bringen."
                  : "I’m a web designer and developer from Geretsried near Munich. I build custom websites without website builders for construction, logistics, moving and local businesses in German, Russian and English."}
              </p>
              <p className="v3-lead v3-rise d2">
                {de
                  ? "Seit 2024 baue ich unter dem Namen BrandWerkX Websites. Neun davon sind für acht Betriebe online, vier für Logistikfirmen. Ich mache alles selbst, vom ersten Gespräch bis zur Pflege. Domain, Hosting und Code laufen auf deinen Namen: Deine Website bleibt online, auch wenn ich krank oder im Urlaub bin, und jeder andere Entwickler kann sie übernehmen."
                  : "I’ve been building websites under the name BrandWerkX since 2024. Nine of them are online for eight businesses, four of those for logistics companies. I do everything myself, from the first conversation to ongoing care. The domain, hosting and code are in your name, so your website stays online even when I’m sick or on vacation, and any other developer can take it over."}
              </p>
              <div className="v3-cta-row v3-rise d3">
                <Link href={`/${lang}/kontakt`} className="v3-btn v3-btn-accent">{de ? "Schreib mir" : "Get in touch"}</Link>
                <a href="https://www.linkedin.com/in/zaur-hatuev-8559b91a1/" target="_blank" rel="noopener noreferrer" className="v3-btn v3-btn-ghost">LinkedIn</a>
                <a href="https://github.com/ZaurHa" target="_blank" rel="noopener noreferrer" className="v3-btn v3-btn-ghost">GitHub</a>
              </div>
            </div>
            <figure className="v3-portrait v3-rise d2">
              <Image src="/images/zaur-portrait-2026.webp" alt={de ? "Zaur Hatuev, Webdesigner aus Geretsried" : "Zaur Hatuev, web designer from Geretsried"} fill sizes="(max-width: 960px) 100vw, 40vw" priority />
              <figcaption><span>Zaur Hatuev</span><span>BrandWerkX</span></figcaption>
            </figure>
          </div>
          <div className="v3-facts v3-facts-3 v3-rise d3">
            <div><span className="v3-mono">{de ? "Servicegebiet" : "Service area"}</span><span className="v">{de ? "Vor Ort in München und im Oberland, sonst ganz Deutschland" : "On-site in Munich and the Oberland region, remote across Germany"}</span></div>
            <div><span className="v3-mono">{de ? "Sprachen" : "Languages"}</span><span className="v">{de ? "Deutsch\u00a0· Russisch\u00a0· Englisch" : "German\u00a0· English\u00a0· Russian"}</span></div>
            <div><span className="v3-mono">{de ? "Zusammenarbeit" : "Working together"}</span><span className="v">{de ? "Vor Ort & digital" : "On-site & remote"}</span></div>
          </div>
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-prinzip">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <h2 id="h-prinzip">{de ? "So arbeite ich" : "How I work"}</h2>
            <p>{de ? "Das gilt für jeden Auftrag, egal ob kleine Unternehmens-Website oder große Website in mehreren Sprachen." : "The same four rules for every business, from small company sites to large multilingual websites."}</p>
          </div>
          <div className="v3-rules">
            {principles.map(([t, d], i) => (
              <div key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-skills">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <h2 id="h-skills">{de ? <>Design, Code<br />und <span className="c">SEO</span></> : <>Design, code<br />and <span className="c">SEO</span></>}</h2>
            <p>{de ? "Alles, was eine Website braucht, bekommst du von mir." : "Everything a website needs, all from me."}</p>
          </div>
          <div className="v3-extras v3-extras-top">
            <span className="v3-mono">{de ? "Schwerpunkte" : "Focus"}</span>
            <div>
              <table><tbody>{skills.map(([k, v]) => <tr key={k}><td>{k}</td><td style={{ whiteSpace: "normal" }}>{v}</td></tr>)}</tbody></table>
            </div>
          </div>
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-proof">
        <div className="v3-wrap">
          <div className="v3-sec-head">
            <h2 id="h-proof">{de ? <>Ich baue auch<br /><span className="o">für mich selbst</span></> : <>I also build<br /><span className="o">for myself</span></>}</h2>
            <p>{de ? "Mit der Social-App Serlo, dem Ärzte-Netzwerk Mogashal und der Live-Auktions-App Berkat entwickle ich eigene Softwareprodukte. Was dort technisch funktioniert, kommt deinem Betrieb direkt zugute. Websites für Kunden gehen dabei immer vor." : "The social app Serlo, the doctors’ network Mogashal and the live auction app Berkat are my own products. What works there goes straight into the websites I build for clients. Client work always comes first."}</p>
          </div>
          <div className="v3-bento v3-bento-2 v3-bento-3">
            <a href="https://serlo.ch" target="_blank" rel="noopener noreferrer" className="v3-tile">
              <figure><Image src="/images/serlo-preview-2026.webp" alt={de ? "Social-App Serlo" : "Serlo social app"} fill sizes="(max-width: 860px) 100vw, 50vw" /><span className="tag live">{de ? "Im App Store" : "On the App Store"}</span></figure>
              <div className="meta"><div><h3>Serlo</h3><p>{de ? "Social-App: Live, Shop, Community" : "Social app: live, shop, community"}</p></div></div>
            </a>
            <a href="https://mogashal.com" target="_blank" rel="noopener noreferrer" className="v3-tile">
              <figure><Image src="/images/mogashal-preview.webp" alt={de ? "Website des Ärzte-Netzwerks Mogashal" : "Website of the doctors’ network Mogashal"} fill sizes="(max-width: 860px) 100vw, 50vw" /><span className="tag live">Online</span></figure>
              <div className="meta"><div><h3>Mogashal</h3><p>{de ? "Fachnetzwerk für geprüfte Ärztinnen und Ärzte" : "Network for verified doctors"}</p></div></div>
            </a>
            <a href="https://berkat-live.pages.dev" target="_blank" rel="noopener noreferrer" className="v3-tile">
              <figure><Image src="/images/berkat-preview.webp" alt={de ? "Die Live-Auktions-App Berkat auf dem iPhone" : "The live auction app Berkat on an iPhone"} fill sizes="(max-width: 860px) 100vw, 50vw" /><span className="tag">Beta</span></figure>
              <div className="meta"><div><h3>Berkat</h3><p>{de ? "Live-Auktionen, im geschlossenen Test" : "Live auctions, in closed beta"}</p></div></div>
            </a>
          </div>
        </div>
      </section>

      <ClosingCta lang={lang} ask={de ? "Lass uns kennenlernen" : "Let’s get to know each other"} />
    </div>
  );
}
