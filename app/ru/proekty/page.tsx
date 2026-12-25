import Link from "../../../components/Link";
import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "../../../lib/seo";
import { ruFest } from "../../../lib/typo";
import PageHero from "../../../components/v3/PageHero";
import ClosingCta from "../../../components/v3/ClosingCta";
import TileVideo from "../../../components/v3/TileVideo";
import TileVideoToggle from "../../../components/v3/TileVideoToggle";

export const metadata: Metadata = pageMetadata({
  lang: "ru",
  path: "/proekty",
  title: "Реальные проекты и кейсы сайтов в Германии",
  description:
    "Портфолио BrandWerkX в Германии: сайты для стройки (TanKarDar), логистики (MRG, IP Logistik, MH Logistik, Olymp), переездов (Flott, SM Team), чистки сажевых фильтров и салонов красоты.",
  languages: { de: "/de/projekte", en: "/en/projekte", ru: "/ru/proekty", "x-default": "/de/projekte" },
});

const PROJECTS = [
  {
    title: "TanKarDar UG",
    meta: "Стройка и ремонт\u00a0· 4 языка (DE/RU/UK/HU)\u00a0· более 50 страниц\u00a0· Борнхайм",
    desc: "Четырёхъязычный сайт для компании по гипсокартону, дверям и внутренней отделке в регионе Бонна и Кёльна: отдельные страницы услуг и городов, уровни шпаклёвки от Q2 до Q4, страница для управляющих компаний и быстрая заявка в WhatsApp.",
    poster: "/images/tankardar-preview-2026-12.webp",
    video: "/videos/tankardar-hero.mp4",
    href: "https://tkd-renovieren.de",
  },
  {
    title: "MRG Trans & Logistik",
    meta: "B2B-логистика\u00a0· более 50 страниц\u00a0· Гамбург",
    desc: "Большой B2B-сайт складской логистики по Werkvertrag: отдельные страницы под узкие услуги, понятная структура для Google и ChatGPT и тёмный фирменный стиль.",
    poster: "/images/mrg-tlogistik-preview-2026-12.webp",
    video: "/videos/mrg-hero.mp4",
    href: "https://mrg-logistik.de",
  },
  {
    title: "IP Logistik GmbH",
    meta: "Inhouse-логистика\u00a0· Werkvertrag\u00a0· Гютерсло",
    desc: "Корпоративный сайт складской логистики по Werkvertrag: восемь страниц услуг, карта зоны работы и подтверждение TÜV (социальный аудит 2025) прямо на главной.",
    poster: "/images/ip-logistik-preview-2026-12.webp",
    video: "/videos/ip-logistik-hero.mp4",
    href: "https://ip-logistikgmbh.de",
  },
  {
    title: "MH Logistik GmbH",
    meta: "Персонал для складов\u00a0· Херфорд",
    desc: "Обновлённый сайт для компании по предоставлению складского персонала: отдельные страницы для водителей погрузчиков, калькулятор стоимости комплектации заказов, разрешение по § 1 AÜG и раздел вакансий.",
    poster: "/images/mh-logistik-preview-2026-12.webp",
    video: "/videos/mh-logistik-hero.mp4",
    href: "https://mh-logistikgmbh.de",
  },
  {
    title: "Olymp Dienstleistung",
    meta: "B2B-логистика\u00a0· 45 страниц\u00a0· Гамбург",
    desc: "Сайт фирмы, которая берёт на себя работу на складе по Werkvertrag: отдельная страница для каждой услуги, отрасли и темы, видео на первом экране и страницы вакансий с формой отклика.",
    poster: "/images/olymp-live.webp",
    video: "/videos/olymp-live.mp4",
    href: "https://olymp-dienstleistung.de",
  },
  {
    title: "Flott Umzug & Transport",
    meta: "Переезды\u00a0· 4 языка (DE/EN/RU/TR)\u00a0· Билефельд",
    desc: "Быстрый сайт фирмы по переездам, удобный на телефоне: новый логотип, заявка в 4 шага и отдельные страницы для Halteverbotszone (запрет стоянки на время переезда), сборки мебели и офисных переездов.",
    poster: "/images/flott-umzug-preview-2026-12.webp",
    video: "/videos/flott-umzug-hero.mp4",
    href: "https://umzug-flott.de",
  },
  {
    title: "SM Team DPF & Kat Service",
    meta: "Чистка сажевых фильтров\u00a0· Герецрид",
    desc: "Сайт мастерской по чистке сажевых фильтров: настоящие съёмки оборудования, фиксированная цена на первом экране и быстрая заявка в WhatsApp.",
    poster: "/images/dpfkat-preview-2026-12.webp",
    video: "/videos/dpfkat-hero.mp4",
    href: "https://www.dpfkat.de",
  },
  {
    title: "SM Team Umzug & Transport",
    meta: "Переезды и транспорт\u00a0· Герецрид",
    desc: "Реальные фото с выездов, отзывы Google прямо на сайте и быстрый звонок в одно касание для клиентов из Мюнхенского округа и Оберланда.",
    poster: "/images/sm-umzug-preview-2026-12.webp",
    video: "/videos/sm-umzug-hero.mp4",
    href: "https://www.smdienstleistung.de",
  },
  {
    id: "zaira",
    title: "Zaira Beauty Face",
    meta: "Салон красоты\u00a0· Новый стиль и видео\u00a0· Герецрид",
    desc: "Фирменный стиль и живой сайт салона красоты с короткими видео, понятным описанием процедур и удобной записью с телефона.",
    poster: "/images/beauty-praxis-mockup-2026-12.webp",
    video: "/videos/zaira-hero.mp4",
    href: "https://zairabeauty.de",
  },
  {
    title: "Mogashal (собственная платформа)",
    meta: "Медицинская сеть\u00a0· DE / RU / EN",
    desc: "Собственная трёхъязычная платформа для проверенных врачей с профессиональными группами, библиотекой знаний и видеозвонками.",
    poster: "/images/mogashal-preview.webp",
    video: "/videos/mogashal-hero.mp4",
    href: "https://mogashal.com",
  },
  {
    title: "Serlo (iOS и Web-приложение)",
    meta: "Собственный продукт\u00a0· App Store",
    desc: "Соцсеть с видеолентой, прямыми эфирами и встроенным магазином. Разработал полностью сам.",
    poster: "/images/serlo-preview-2026.webp",
    video: "/videos/serlo-hero-2026.mp4",
    href: "https://serlo.ch",
  },
];

export default function RuProektyPage() {
  const url = `${SITE_URL}/ru/proekty`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: "Реальные проекты и кейсы сайтов в Германии | BrandWerkX",
        inLanguage: "ru",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "BrandWerkX", item: `${SITE_URL}/ru` },
          { "@type": "ListItem", position: 2, name: "Проекты", item: url },
        ],
      },
    ],
  };

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="v3-wrap v3-crumbs v3-mono" aria-label="Навигация">
        <Link href="/ru">BrandWerkX (RU)</Link> / <span>Проекты</span>
      </nav>

      <PageHero
        meta="Портфолио BrandWerkX · Германия"
        metaRight={<b>11 проектов: 9 сайтов клиентов и 2 своих</b>}
        title={<span className="l v3-h1-long">{ruFest("Реальные сайты для фирм в Германии и собственные платформы")}</span>}
        lead="Девять сайтов клиентов в Германии, все в интернете, и два собственных продукта: трёхъязычная медицинская платформа и приложение для iPhone и браузера. Каждая работа сделана индивидуально, без конструкторов."
        actions={
          <>
            <Link href="/ru/kontakt" className="v3-btn v3-btn-accent">
              Обсудить ваш проект
            </Link>
            <a
              href={`https://wa.me/491728471641?text=${encodeURIComponent("Здравствуйте, Заур! Пишу после просмотра ваших проектов, хочу обсудить сайт.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="v3-btn v3-btn-ghost"
            >
              WhatsApp
            </a>
            <a href="tel:+491728471641" className="v3-btn v3-btn-ghost">
              +49 172 8471641
            </a>
          </>
        }
        facts={[
          { label: "Сферы", value: "Стройка\u00a0· Логистика\u00a0· Переезды\u00a0· Чистка фильтров\u00a0· Красота" },
          { label: "Языки", value: "DE\u00a0· RU\u00a0· EN\u00a0· UK\u00a0· HU\u00a0· TR" },
          { label: "Подход", value: "Индивидуальный дизайн и быстрый код" },
        ]}
      />

      <section className="v3-sec" id="ru-projektliste" aria-labelledby="h-ru-proj-list" data-tile-videos>
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <h2 id="h-ru-proj-list">{ruFest("Сайты клиентов и собственные продукты")}</h2>
            <p>{ruFest("Что входит в сайт под ключ и как проходит работа, написано на странице")} «<Link href="/ru">Разработка сайтов в Германии</Link>».</p>
          </div>
          <div className="v3-list-tools">
            <TileVideoToggle target="ru-projektliste" pauseLabel="Остановить видео" playLabel="Включить видео" />
          </div>
          <div className="rf-proof-cards">
            {ruFest(PROJECTS).map((p) => (
              <article className="rf-proof-card" id={p.id} key={p.title}>
                <div className="rf-proof-card-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.poster} alt={p.title} loading="lazy" decoding="async" />
                  <TileVideo src={p.video} />
                </div>
                <div className="rf-proof-card-body">
                  <span className="rf-proof-card-meta">{p.meta}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  {p.href && (
                    <a
                      href={p.href}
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

      <ClosingCta lang="ru" ask="Хотите такой же сайт для своей фирмы?" />
    </div>
  );
}
