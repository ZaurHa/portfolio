import Link from "next/link";
import type { Metadata } from "next";
import { ruSeite as r } from "../../lib/ru";
import { SITE_URL } from "../../lib/seo";
import HeroKinetic from "../../components/refokus/HeroKinetic";
import VideoShowreel, { type ReelItem } from "../../components/refokus/VideoShowreel";
import ProjectRows, { type ProjectRowItem } from "../../components/refokus/ProjectRows";
import VisibilityShowcase from "../../components/refokus/VisibilityShowcase";
import QuickInquiryForm from "../../components/refokus/QuickInquiryForm";
import Steps from "../../components/v3/Steps";
import Faq from "../../components/v3/Faq";

const URL_RU = `${SITE_URL}/ru`;

export const metadata: Metadata = {
  title: { absolute: r.metaTitle },
  description: r.metaDescription,
  alternates: {
    canonical: "/ru",
    languages: { de: "/de", en: "/en", ru: "/ru", "x-default": "/de" },
  },
  openGraph: {
    type: "website",
    siteName: "BrandWerkX",
    locale: "ru_RU",
    alternateLocale: ["de_DE", "en_US"],
    url: "/ru",
    title: r.metaTitle,
    description: r.metaDescription,
    images: [{ url: "/images/bx-hero-3d.jpg", width: 1200, height: 675, alt: "BrandWerkX" }],
  },
  twitter: {
    card: "summary_large_image",
    title: r.metaTitle,
    description: r.metaDescription,
    images: ["/images/bx-hero-3d.jpg"],
  },
};

function splitStep(text: string, i: number): [string, string] {
  const k = text.indexOf(": ");
  return k > 0 && k < 48 ? [text.slice(0, k), text.slice(k + 2)] : [`Шаг ${i + 1}`, text];
}

export default function RuHomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${URL_RU}#page`,
        url: URL_RU,
        name: r.metaTitle,
        description: r.metaDescription,
        inLanguage: "ru",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "FAQPage",
        mainEntity: r.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const reelItems: ReelItem[] = [
    {
      title: "TanKarDar UG",
      domain: "tkd-renovieren.de",
      tag: "Стройка · 4 языка",
      poster: "/images/tankardar-preview.webp",
      video: "/videos/tankardar-hero.mp4",
      href: "/ru/sajt-dlya-stroitelnoj-firmy",
    },
    {
      title: "MRG Trans & Logistik",
      domain: "mrg-logistik.de",
      tag: "B2B-логистика · 50+ стр.",
      poster: "/images/mrg-tlogistik-preview.webp",
      video: "/videos/mrg-hero.mp4",
      href: "/ru/sajt-dlya-logistiki-i-perevozok",
    },
    {
      title: "Zaira Beauty Face (смартфон)",
      domain: "zairabeauty.de",
      tag: "Мобильная версия",
      poster: "/images/beauty-praxis-mockup.webp",
      video: "/videos/zaira-mobil.mp4",
      href: "/ru/sajt-dlya-salona-krasoty",
      isPhone: true,
    },
    {
      title: "Flott Umzug",
      domain: "umzug-flott.de",
      tag: "Переезды · SEO",
      poster: "/images/flott-umzug-preview.webp",
      video: "/videos/flott-umzug-hero.mp4",
      href: "/ru/sajt-dlya-logistiki-i-perevozok",
    },
    {
      title: "SM Team DPF & Kat",
      domain: "dpfkat.de",
      tag: "Автосервис · Бавария",
      poster: "/images/dpfkat-preview.webp",
      video: "/videos/dpfkat-hero.mp4",
      href: "/ru/proekty",
    },
    {
      title: "Jira's Thaimassage",
      domain: "Герецрид · превью",
      tag: "Превью · Видео",
      poster: "/images/jiras-preview.webp",
      video: "/videos/jiras-hero.mp4",
      href: "/ru/sajt-dlya-salona-krasoty",
    },
  ];

  const projectRows: ProjectRowItem[] = [
    {
      slug: "tankardar",
      title: "TanKarDar UG",
      desc: "Четырёхъязычный сайт для строительной компании в регионе Бонна и Кёльна: ремонт, гипсокартон, двери, страницы городов, быстрый WhatsApp и профиль Google.",
      rowColor: "#7D1B25",
      tags: ["Стройка и ремонт", "DE / RU / UK / HU", "Борнхайм, DE"],
      poster: "/images/tankardar-preview.webp",
      video: "/videos/tankardar-hero.mp4",
      facts: [
        { label: "4 языка", value: "Немецкий, русский, украинский и венгерский" },
        { label: "SEO-структура", value: "Отдельные страницы услуг, города и профиль в Google" },
        { label: "Скорость", value: "Статическая сборка без тяжёлых конструкторов" },
      ],
      domain: "tkd-renovieren.de",
      liveHref: "https://tkd-renovieren.de",
      inquiryHref: "/ru/sajt-dlya-stroitelnoj-firmy",
      inquiryLabel: "Подробнее о сайтах для стройки",
      previewTag: "Видео · 4 языка",
    },
    {
      slug: "mrg",
      title: "MRG Trans & Logistik",
      desc: "Крупный корпоративный B2B-сайт для складской логистики в Гамбурге: более 50 страниц, узкие ниши и точная структура для Google и ChatGPT.",
      rowColor: "#B84D12",
      tags: ["B2B-логистика", "SEO и видимость в ИИ", "Гамбург, DE"],
      poster: "/images/mrg-tlogistik-preview.webp",
      video: "/videos/mrg-hero.mp4",
      facts: [
        { label: "Масштаб", value: "50+ целевых страниц под немецкий B2B-рынок" },
        { label: "Позиционирование", value: "Чёткая структура услуг по Werkvertrag" },
        { label: "Для ИИ", value: "Единые факты, Schema.org и llms.txt" },
      ],
      domain: "mrg-logistik.de",
      liveHref: "https://mrg-logistik.de",
      inquiryHref: "/ru/sajt-dlya-logistiki-i-perevozok",
      inquiryLabel: "Подробнее о сайтах для логистики",
      previewTag: "Видео · B2B-логистика",
    },
    {
      slug: "flott",
      title: "Flott Umzug & Transport",
      desc: "Быстрый мобильный сайт для мувинговой компании в Билефельде с формой заявки в 5 шагов, отдельными страницами под сборку мебели и локальным SEO в Google.",
      rowColor: "#0E633D",
      tags: ["Переезды", "Локальное SEO", "Билефельд, DE"],
      poster: "/images/flott-umzug-preview.webp",
      video: "/videos/flott-umzug-hero.mp4",
      facts: [
        { label: "Удобно с телефона", value: "Быстрая заявка со смартфона без лишних шагов" },
        { label: "Под ниши", value: "Зоны парковки, сборка мебели, офисные переезды" },
        { label: "Карты", value: "Профиль в Google, ссылка на отзывы и Bing" },
      ],
      domain: "umzug-flott.de",
      liveHref: "https://umzug-flott.de",
      inquiryHref: "/ru/sajt-dlya-logistiki-i-perevozok",
      inquiryLabel: "Хочу похожий уровень",
      previewTag: "Видео · Переезды",
    },
    {
      slug: "dpfkat",
      title: "SM Team DPF & Kat",
      desc: "Локальный сайт автосервиса в Баварии с реальным видео оборудования, прозрачной ценой и мгновенной связью в WhatsApp.",
      rowColor: "#0C5A5E",
      tags: ["Автосервис", "Локальный бизнес", "Герецрид, DE"],
      poster: "/images/dpfkat-preview.webp",
      video: "/videos/dpfkat-hero.mp4",
      facts: [
        { label: "Доверие", value: "Реальные кадры работы и понятная цена" },
        { label: "Скорость", value: "Lighthouse 4 × 100 на смартфоне при запуске" },
        { label: "Регион", value: "Мюнхенский округ и Оберланд" },
      ],
      domain: "dpfkat.de",
      liveHref: "https://www.dpfkat.de",
      inquiryHref: "/ru/kontakt",
      inquiryLabel: "Обсудить похожий сайт",
      previewTag: "Видео · Автосервис",
    },
    {
      slug: "zaira",
      title: "Zaira Beauty Face",
      desc: "Живой имиджевый сайт салона красоты с видеосценами, страницами процедур и удобной записью со смартфона в WhatsApp.",
      rowColor: "#7D1B49",
      tags: ["Салон красоты", "Видео и стиль", "Герецрид, DE"],
      poster: "/images/beauty-praxis-mockup.webp",
      video: "/videos/zaira-hero.mp4",
      facts: [
        { label: "Атмосфера", value: "Живое видео вместо шаблонных стоков" },
        { label: "Запись", value: "Прямой переход в WhatsApp с любой услуги" },
        { label: "Поиск", value: "Локальное SEO под запросы в регионе" },
      ],
      domain: "zairabeauty.de",
      liveHref: "https://zairabeauty.de",
      inquiryHref: "/ru/sajt-dlya-salona-krasoty",
      inquiryLabel: "Подробнее о сайтах для салонов",
      previewTag: "Видео · Салон",
    },
  ];

  const marquee1 = ["TanKarDar UG", "MRG Trans & Logistik", "IP Logistik", "MH Logistik", "Flott Umzug", "DPF & Kat Service"];
  const marquee2 = ["Zaira Beauty Face", "Jira's Thaimassage", "Olymp Dienstleistung", "SM Team Umzug", "Serlo", "Mogashal"];

  return (
    <div className="rf-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 1. Kinetic 3D BX Monogram Hero — Preserves Exact Search Console Main Keyword in H1! */}
      <HeroKinetic
        eyebrow={r.eyebrow}
        displayLead="Пора сделать сайт, который"
        displayEm="приносит заявки"
        h1={r.h1}
        priceNote="от 1.500 € под ключ · § 19 UStG"
        ctaLabel="Обсудить проект"
        ctaHref="/ru/kontakt"
        secondaryLabel="Написать в WhatsApp"
        secondaryHref={`https://wa.me/491728471641?text=${encodeURIComponent("Здравствуйте, Заур! Хочу обсудить разработку сайта в Германии.")}`}
        secondaryExternal
        cursorPill="СТАРТ"
        imageAlt="Объёмная монограмма BX из тёмного стекла и титана"
      />

      {/* 2. Asymmetric Scroll-Scrubbed Manifesto + Portrait */}
      <section className="rf-sec-dark" id="manifest">
        <div className="rf-container rf-asym-grid">
          <div data-rf-reveal>
            <div className="rf-portrait-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/zaur-portrait-2026.webp" alt="Заур Хатуев, основатель BrandWerkX" />
            </div>
            <div className="rf-portrait-meta">
              <span>Заур Хатуев</span>
              <span>Германия · Онлайн</span>
            </div>
          </div>

          <div>
            <div className="rf-eyebrow" data-rf-reveal>
              Сайты для русскоязычного бизнеса в Германии /
            </div>
            <div className="rf-manifesto" data-rf-manifesto>
              <p>{r.intro}</p>
              <p>Многие русскоязычные предприниматели в Германии отлично делают свою работу, но теряют заказы из-за старого конструктора или отсутствия сайта в поиске Google и ChatGPT.</p>
              <p>После запуска я не исчезаю: включён 1 месяц правок и реальная SEO-доработка по данным Search Console через 30 дней.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Scroll-Velocity Dynamic Dual Marquee */}
      <section className="rf-marquee-band" aria-label="Клиенты и проекты">
        <div className="rf-marquee-skew" data-rf-marquee-skew>
          <div className="rf-marquee-track" data-rf-marquee-track>
            {[...marquee1, ...marquee1].map((n, i) => (
              <span className="rf-marquee-item" key={`ru1-${n}-${i}`}>{n}</span>
            ))}
          </div>
          <div className="rf-marquee-track" data-rf-marquee-track>
            {[...marquee2, ...marquee2].map((n, i) => (
              <span className="rf-marquee-item" key={`ru2-${n}-${i}`}>{n}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. High-Image Video Showreel */}
      <VideoShowreel
        eyebrow="Видеообзор проектов · ПК и смартфон"
        heading="Реальные сайты в"
        headingEm="действии"
        sub="Живые записи реальных клиентских сайтов и актуальных превью для компаний в Германии."
        pauseLabel="Пауза видео"
        playLabel="Включить видео"
        prevLabel="Назад"
        nextLabel="Вперёд"
        cursorPill="ВИДЕО"
        allLabel="Все кейсы →"
        allHref="/ru/proekty"
        items={reelItems}
      />

      {/* 5. Portfolio Intro & Full-Width Expanding Project Rows */}
      <section className="rf-portfolio-intro" id="projekte">
        <div className="rf-container">
          <div className="rf-intro-offset" data-rf-reveal>
            <div className="rf-eyebrow">Реальные кейсы в Германии /</div>
            <h2 className="rf-serif-h2">
              Показываю ваш <em>настоящий</em> уровень немецким и русскоязычным клиентам
            </h2>
            <p className="rf-intro-sub">
              Выберите проект, чтобы посмотреть видеопревью и детали: каждая компания получает индивидуальный дизайн, быстрый код и полное владение доменом.
            </p>
          </div>
        </div>
      </section>

      <ProjectRows
        items={projectRows}
        liveBadge="Видео кейса"
        visitLabel="Открыть сайт"
        cursorLabel="ВИДЕО"
        ariaLabel="Примеры проектов"
      />

      {/* 6. Sharp White Contrast Band */}
      <section className="rf-sec-light" id="system" data-nav-light>
        <div className="rf-container rf-light-grid">
          <div data-rf-reveal>
            <div className="rf-light-eyebrow">Ниши и система /</div>
          </div>

          <div>
            <h2 className="rf-serif-h2" data-rf-reveal>
              Красивый шаблон сделает любой. <em>Стабильные заявки</em> требуют системы
            </h2>

            <div className="rf-mega-stats" data-rf-reveal>
              <div className="rf-mega-stat">
                <strong>
                  <em style={{ fontStyle: "normal" }} data-rf-count="1500" data-rf-format="dot">1.500</em>
                  <span>€</span>
                </strong>
                <p>Базовая цена под ключ без НДС (§ 19 UStG), без навязанных абонентских ловушек.</p>
              </div>
              <div className="rf-mega-stat">
                <strong>
                  <em style={{ fontStyle: "normal" }} data-rf-count="3">3</em>
                  <span>+</span>
                </strong>
                <p>Языка без посредников: немецкий, русский, английский (и дополнительные языки по задаче).</p>
              </div>
              <div className="rf-mega-stat">
                <strong>
                  <em style={{ fontStyle: "normal" }} data-rf-count="30">30</em>
                  <span>дн.</span>
                </strong>
                <p>1 месяц правок включён плюс реальная SEO-доработка по статистике Search Console.</p>
              </div>
            </div>

            <VisibilityShowcase lang="ru" />

            {/* 3 Deep Russian Niche Money Pages */}
            <div className="rf-light-niches">
              <Link href="/ru/sajt-dlya-stroitelnoj-firmy" className="rf-niche-link" data-rf-reveal>
                <div>
                  <span className="idx">01 / СТРОЙКА И РЕМОНТ</span>
                  <h3>Строительные фирмы в Германии</h3>
                  <p>Гипсокартон, ремонт, двери и отделка: грамотный немецкий, профиль в Google и заявки в WhatsApp.</p>
                </div>
                <span className="rf-niche-more">Открыть раздел →</span>
              </Link>

              <Link href="/ru/sajt-dlya-logistiki-i-perevozok" className="rf-niche-link" data-rf-reveal>
                <div>
                  <span className="idx">02 / ЛОГИСТИКА И ПЕРЕЕЗДЫ</span>
                  <h3>Склады, транспорт и мувинг</h3>
                  <p>Узкие страницы услуг для B2B Werkvertrag и частных переездов с высокой видимостью в Google и ChatGPT.</p>
                </div>
                <span className="rf-niche-more">Открыть раздел →</span>
              </Link>

              <Link href="/ru/ceny-i-pravila-v-germanii" className="rf-niche-link" data-rf-reveal>
                <div>
                  <span className="idx">03 / ЦЕНЫ И ПРАВИЛА В ГЕРМАНИИ</span>
                  <h3>Бюджет, Impressum и DSGVO</h3>
                  <p>Помощь с доменом, почтой, Google Картами и понятные правила коммерческого сайта в Германии.</p>
                </div>
                <span className="rf-niche-more">Читать гид →</span>
              </Link>
            </div>
          </div>
        </div>
        <canvas id="rf-wave-canvas" className="rf-wave-canvas" aria-hidden="true" />
      </section>

      {/* 6b. 5.0 Google Rating & Real Verified Reviews */}
      <section className="rf-sec-dark" aria-labelledby="h-ru-proof">
        <div className="rf-container rf-proof-grid">
          <div data-rf-reveal>
            <div className="rf-layers-art">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/bx-layers-3d.jpg"
                alt="Три архитектурных слоя: дизайн, поиск Google и видимость в ChatGPT"
              />
            </div>
            <div className="rf-portrait-meta">
              <span>01 Дизайн · 02 Google и Карты · 03 ChatGPT</span>
              <span>Свой код</span>
            </div>
          </div>

          <div data-rf-reveal>
            <a
              href="https://maps.google.com/?cid=4512427930786508724"
              target="_blank"
              rel="noopener noreferrer"
              className="rf-rating-pill"
              style={{ textDecoration: "none" }}
            >
              <span aria-hidden="true">★★★★★</span>
              <span>Рейтинг 5,0 в Google · 9 реальных отзывов ↗</span>
            </a>
            <h2 id="h-ru-proof" className="rf-serif-h2" style={{ fontSize: "clamp(28px, 3.2vw, 44px)" }}>
              Доверие строится на <em>реальной работе</em>
            </h2>

            <div className="rf-quotes-stack">
              <figure className="rf-quote-card">
                <blockquote>
                  &laquo;Мы полностью довольны нашим новым сайтом. BrandWerkX продумывал каждую деталь от первой идеи до результата, всегда быстро выходил на связь и надёжно всё реализовал. Однозначно рекомендуем.&raquo;
                </blockquote>
                <figcaption>MRG Trans &amp; Logistik GmbH · Гамбург (перевод отзыва с немецкого)</figcaption>
              </figure>
              <figure className="rf-quote-card">
                <blockquote>
                  &laquo;Заур сделал именно то, что я хотела, и даже больше. Сайт выглядит профессионально и отлично воспринимается моими клиентками.&raquo;
                </blockquote>
                <figcaption>Заира К. · владелица Zaira Beauty Face, Герецрид (перевод отзыва с немецкого)</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Full RU Hub Navigation + Services & AI Offers (Preserves AI & Telegram Bot Keywords!) */}
      <section className="v3-sec" aria-labelledby="h-ru-angebote">
        <div className="rf-container">
          <div className="v3-sec-head v3-sec-head-sm" data-rf-reveal>
            <span className="num">Услуги, ИИ и цены</span>
            <h2 id="h-ru-angebote">Сайты, ИИ-ассистенты и автоматизация для бизнеса</h2>
          </div>
          <p className="v3-katalog-lead">{r.preiseHinweis}</p>
          <div className="v3-katalog v3-katalog-1">
            <div className="v3-katalog-fam">
              <table>
                <tbody>
                  {r.angebote.map((a) => (
                    <tr key={a.name}>
                      <td>
                        <b>{a.name}</b>
                        <small>{a.was}</small>
                      </td>
                      <td className="preis">{a.preis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <nav className="v3-links" style={{ marginTop: 40 }} aria-label="Разделы BrandWerkX на русском">
            {[
              ["/ru/proekty", "Все проекты и видео кейсов", "Портфолио"],
              ["/ru/sajt-dlya-stroitelnoj-firmy", "Сайт для строительной фирмы в Германии", "Ниша"],
              ["/ru/sajt-dlya-logistiki-i-perevozok", "Сайт для логистики и переездов", "Ниша"],
              ["/ru/sajt-dlya-salona-krasoty", "Сайт для салона красоты и массажа", "Ниша"],
              ["/ru/ceny-i-pravila-v-germanii", "Цены, Impressum, DSGVO и профиль в Google", "Гид"],
              ["/ru/kontakt", "Оставить заявку на русском", "Контакт"],
            ].map(([href, title, kind]) => (
              <Link key={href} href={href}>
                {title}
                <span>{kind} →</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* 8. Process Steps */}
      <section className="v3-sec" aria-labelledby="h-ru-ablauf">
        <div className="rf-container">
          <div className="v3-sec-head v3-sec-head-sm" data-rf-reveal>
            <span className="num">Этапы работы</span>
            <h2 id="h-ru-ablauf">Как проходит запуск сайта</h2>
          </div>
          <Steps steps={r.ablauf.map(splitStep)} />
        </div>
      </section>

      {/* 9. ALL 8 Search-Console-Protected FAQs */}
      <section className="v3-sec" id="faq" aria-labelledby="h-ru-faq">
        <div className="rf-container">
          <div className="v3-sec-head v3-sec-head-sm" data-rf-reveal>
            <span className="num">FAQ</span>
            <h2 id="h-ru-faq">Частые вопросы о разработке сайтов в Германии</h2>
          </div>
          <Faq label="Вопросы и ответы" items={r.faqs.map((f) => [f.q, f.a] as [string, string])} />
        </div>
      </section>

      {/* 10. Signature Dual Spotlight CTA Cards + Direct Russian Contact Form */}
      <section className="rf-cta-section" id="preise">
        <div className="rf-container">
          <div className="rf-dual-cta">
            <Link href="/ru/ceny-i-pravila-v-germanii" className="rf-cta-card secondary" data-rf-reveal data-cursor-pill="ЦЕНЫ">
              <div>
                <div className="rf-cta-top">
                  <span>Условия и цены</span>
                  <span>§ 19 UStG</span>
                </div>
                <h2>Понятный бюджет</h2>
                <ul className="rf-cta-list">
                  <li>Сайт компании под ключ: <strong>от 1.500 € фикс.</strong></li>
                  <li>Мультиязычный / B2B-сайт: <strong>от 2.500 € фикс.</strong></li>
                  <li>Сопровождение и статистика: <strong>от 69 € / мес.</strong></li>
                  <li>Домен и хостинг: <strong>всегда на вашем аккаунте</strong></li>
                </ul>
              </div>
              <div className="rf-cta-foot">
                <span>Цены, Impressum и DSGVO</span>
                <span>→</span>
              </div>
            </Link>

            <a
              href={`https://wa.me/491728471641?text=${encodeURIComponent("Здравствуйте, Заур! Хочу обсудить разработку сайта в Германии.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rf-cta-card primary"
              data-rf-reveal
              data-cursor-pill="WHATSAPP"
            >
              <div>
                <div className="rf-cta-top">
                  <span>Быстрый ответ напрямую</span>
                  <span>RU / DE / EN</span>
                </div>
                <h2>Написать в WhatsApp</h2>
                <p style={{ marginTop: 18, maxWidth: 520, fontSize: 17, color: "rgba(255,255,255,0.9)" }}>
                  Напишите пару строк о вашем бизнесе в Германии или отправьте ссылку на текущий сайт. Я лично подскажу структуру и бюджет.
                </p>
              </div>
              <div className="rf-cta-foot">
                <span>Открыть WhatsApp (+49 172 8471641)</span>
                <span>↗</span>
              </div>
            </a>
          </div>

          <QuickInquiryForm lang="ru" />
        </div>
      </section>
    </div>
  );
}
