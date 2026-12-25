import Link from "../Link";
import type { RuNichePageData } from "../../lib/ru-hub";
import { SITE_URL } from "../../lib/seo";
import { ruFest } from "../../lib/typo";
import PageHero from "../v3/PageHero";
import Sterne from "../v3/Sterne";
import Faq from "../v3/Faq";
import ClosingCta from "../v3/ClosingCta";
import TileVideo from "../v3/TileVideo";
import TileVideoToggle from "../v3/TileVideoToggle";

/** So schreibt der WhatsApp-Knopf der Seite vor: Es geht um eine Website, nicht um eine Renovierung oder Massage */
const GRUSS: Record<string, string> = {
  "sajt-dlya-stroitelnoj-firmy": "Хочу обсудить сайт для строительной фирмы.",
  "sajt-dlya-logistiki-i-perevozok": "Хочу обсудить сайт для логистики или переездов.",
  "sajt-dlya-salona-krasoty": "Хочу обсудить сайт для салона красоты.",
  "ceny-i-pravila-v-germanii": "У меня вопрос о цене сайта.",
};

export default function RuNichePageView({ page: roh }: { page: RuNichePageData }) {
  const page = ruFest(roh);
  const url = `${SITE_URL}/ru/${page.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: roh.metaTitle,
        description: roh.metaDescription,
        inLanguage: "ru",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
      },
      ...(page.slug === "ceny-i-pravila-v-germanii"
        ? []
        : [
            {
              "@type": "Service",
              "@id": `${url}#service`,
              name: roh.h1,
              serviceType: "Разработка сайтов",
              description: roh.metaDescription,
              provider: { "@id": `${SITE_URL}/#business` },
              areaServed: "Германия",
              availableLanguage: ["de", "ru", "en"],
              url,
            },
          ]),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "BrandWerkX", item: `${SITE_URL}/ru` },
          { "@type": "ListItem", position: 2, name: roh.eyebrow, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: roh.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="v3-wrap v3-crumbs v3-mono" aria-label="Навигация">
        <Link href="/ru">BrandWerkX (RU)</Link> / <span>{page.eyebrow}</span>
      </nav>

      <PageHero
        meta={page.eyebrow}
        metaRight={<b>Сайт на одном языке · 1.500&nbsp;€</b>}
        title={<span className="l v3-h1-long">{page.h1}</span>}
        lead={page.lead}
        actions={
          <>
            <Link href="/ru/kontakt" className="v3-btn v3-btn-accent">
              Обсудить проект по-русски
            </Link>
            <a
              href={`https://wa.me/491728471641?text=${encodeURIComponent(`Здравствуйте, Заур! ${GRUSS[roh.slug] ?? "Хочу обсудить сайт."}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="v3-btn v3-btn-ghost"
            >
              WhatsApp
            </a>
          </>
        }
        sterne={<Sterne lang="ru" />}
        facts={page.facts}
      />

      {page.refs.length > 0 && (
        <section className="v3-sec" id="ru-refs" aria-labelledby="h-ru-refs" data-tile-videos>
          <div className="v3-wrap">
            <div className="v3-sec-head v3-sec-head-sm">
              <h2 id="h-ru-refs">Посмотрите готовые сайты</h2>
            </div>
            <div className="v3-list-tools">
              <TileVideoToggle target="ru-refs" pauseLabel="Остановить видео" playLabel="Включить видео" />
            </div>
            <div className="rf-proof-cards">
              {page.refs.map((r) => (
                <article className="rf-proof-card" key={r.title}>
                  <div className="rf-proof-card-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.poster} alt={r.title} loading="lazy" decoding="async" />
                    {r.video && <TileVideo src={r.video} />}
                  </div>
                  <div className="rf-proof-card-body">
                    <span className="rf-proof-card-meta">{r.meta}</span>
                    <h3>{r.title}</h3>
                    <p>{r.desc}</p>
                    {r.href && (
                      <a
                        href={r.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="v3-link"
                       
                      >
                        Открыть сайт
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {page.sections.map((s, i) => {
        const showDisclaimerHere =
          Boolean(page.disclaimer) &&
          ((page.slug === "ceny-i-pravila-v-germanii" && i === 1) ||
            (page.slug !== "ceny-i-pravila-v-germanii" && i === 0));
        return (
          <section key={s.title} className="v3-sec" aria-labelledby={`h-ru-s${i}`}>
            <div className="v3-wrap">
              <div className="v3-sec-head v3-sec-head-sm">
                <h2 id={`h-ru-s${i}`}>{s.title}</h2>
              </div>
              <div className="v3-landing-body">
                {s.text && <p className="v3-landing-text">{s.text}</p>}
                {s.bullets && (
                  <ul className="v3-plus v3-plus-lg">
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {showDisclaimerHere && (
                  <p className="hinweis">
                    {page.disclaimer}
                  </p>
                )}
              </div>
            </div>
          </section>
        );
      })}

      <section className="v3-sec" aria-labelledby="h-ru-faq">
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <h2 id="h-ru-faq">Частые вопросы</h2>
          </div>
          <Faq label={page.eyebrow} items={page.faqs.map((f) => [f.q, f.a] as [string, string])} />
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-ru-rel">
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <h2 id="h-ru-rel">Полезные разделы на русском</h2>
          </div>
          <nav className="v3-links" aria-label="Полезные разделы">
            {page.related.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.title}
                <span>{item.kind}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <ClosingCta
        lang="ru"
        ask="Обсудим ваш сайт по-русски"
        linkToProjects={page.slug === "ceny-i-pravila-v-germanii"}
      />
    </div>
  );
}
