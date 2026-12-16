import Link from "next/link";
import type { RuNichePageData } from "../../lib/ru-hub";
import { SITE_URL } from "../../lib/seo";
import PageHero from "../v3/PageHero";
import Faq from "../v3/Faq";
import ClosingCta from "../v3/ClosingCta";
import TileVideo from "../v3/TileVideo";
import TileVideoToggle from "../v3/TileVideoToggle";

export default function RuNichePageView({ page }: { page: RuNichePageData }) {
  const url = `${SITE_URL}/ru/${page.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: "ru",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "BrandWerkX", item: `${SITE_URL}/ru` },
          { "@type": "ListItem", position: 2, name: page.eyebrow, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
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
        metaRight={<b>Германия · от 1.500 €</b>}
        title={<span className="l v3-h1-long">{page.h1}</span>}
        lead={page.lead}
        actions={
          <>
            <Link href="/ru/kontakt" className="v3-btn v3-btn-accent">
              Обсудить проект на русском <span className="arr" aria-hidden="true">→</span>
            </Link>
            <a
              href={`https://wa.me/491728471641?text=${encodeURIComponent(`Здравствуйте, Заур! Интересует: ${page.eyebrow}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="v3-btn v3-btn-ghost"
            >
              WhatsApp
            </a>
          </>
        }
        facts={page.facts}
      />

      {page.refs.length > 0 && (
        <section className="v3-sec" id="ru-refs" aria-labelledby="h-ru-refs" data-tile-videos>
          <div className="v3-wrap">
            <div className="v3-sec-head v3-sec-head-sm">
              <span className="num">Реальные примеры</span>
              <h2 id="h-ru-refs">Посмотрите уровень готовых сайтов</h2>
            </div>
            <div className="v3-list-tools">
              <TileVideoToggle target="ru-refs" pauseLabel="Пауза видео" playLabel="Включить видео" />
            </div>
            <div className="rf-proof-cards">
              {page.refs.map((r) => (
                <article className="rf-proof-card" key={r.title}>
                  <div className="rf-proof-card-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.poster} alt={r.title} />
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
                        style={{ marginTop: 10 }}
                      >
                        {r.isPreview ? "Открыть превью ↗" : "Открыть сайт ↗"}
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
                <span className="num">{String(i + 1).padStart(2, "0")} / Детали</span>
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
                  <p style={{ fontSize: 13, color: "var(--rf-gray)", maxWidth: 780, marginTop: 22, marginBottom: 0 }}>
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
            <span className="num">FAQ</span>
            <h2 id="h-ru-faq">Частые вопросы</h2>
          </div>
          <Faq label={page.eyebrow} items={page.faqs.map((f) => [f.q, f.a] as [string, string])} />
        </div>
      </section>

      <section className="v3-sec" aria-labelledby="h-ru-rel">
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <span className="num">Другие страницы</span>
            <h2 id="h-ru-rel">Полезные разделы на русском</h2>
          </div>
          <nav className="v3-links" aria-label="Полезные разделы">
            {page.related.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.title}
                <span>{item.kind} →</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <ClosingCta
        lang="ru"
        ask="Обсудим ваш сайт на русском"
        linkToProjects={page.slug === "ceny-i-pravila-v-germanii"}
      />
    </div>
  );
}
