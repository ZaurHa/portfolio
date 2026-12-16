import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "../../../lib/seo";
import PageHero from "../../../components/v3/PageHero";
import ClosingCta from "../../../components/v3/ClosingCta";
import TileVideo from "../../../components/v3/TileVideo";
import TileVideoToggle from "../../../components/v3/TileVideoToggle";

export const metadata: Metadata = pageMetadata({
  lang: "ru",
  path: "/proekty",
  title: "Реальные проекты и кейсы сайтов в Германии",
  description:
    "Портфолио BrandWerkX в Германии: сайты для стройки (TanKarDar), логистики (MRG, IP Logistik, MH Logistik, Olymp), переездов (Flott, SM Team), автосервиса и салонов красоты.",
  languages: { de: "/de/projekte", en: "/en/projekte", ru: "/ru/proekty", "x-default": "/de/projekte" },
});

const PROJECTS = [
  {
    title: "TanKarDar UG",
    meta: "Стройка и ремонт · 4 языка (DE/RU/UK/HU) · 60 страниц · Борнхайм",
    desc: "Четырёхъязычный сайт для компании по гипсокартону, дверям и внутренней отделке в регионе Бонна и Кёльна: отдельные страницы услуг и городов, уровни шпаклёвки от Q2 до Q4, страница для управляющих компаний и быстрый WhatsApp.",
    poster: "/images/tankardar-preview.webp",
    video: "/videos/tankardar-hero.mp4",
    href: "https://tkd-renovieren.de",
  },
  {
    title: "MRG Trans & Logistik",
    meta: "B2B-логистика · 50+ страниц · Гамбург",
    desc: "Крупная B2B-платформа складской логистики по Werkvertrag с узкими страницами услуг, структурой для Google и ChatGPT и тёмным фирменным стилем.",
    poster: "/images/mrg-tlogistik-preview.webp",
    video: "/videos/mrg-hero.mp4",
    href: "https://mrg-logistik.de",
  },
  {
    title: "IP Logistik GmbH",
    meta: "Inhouse-логистика · Калькулятор контейнеров · Гютерсло",
    desc: "Корпоративный сайт складской логистики по Werkvertrag: семь страниц услуг, интерактивный калькулятор разгрузки контейнеров и карта зоны работы.",
    poster: "/images/ip-logistik-preview.webp",
    video: "/videos/ip-logistik-hero.mp4",
    href: "https://ip-logistikgmbh.de",
  },
  {
    title: "MH Logistik GmbH",
    meta: "Подбор персонала на склад · Херфорд",
    desc: "Обновлённый сайт для компании по предоставлению складского персонала с отдельными страницами для водителей погрузчиков, подтверждением допуска AÜG и разделом вакансий.",
    poster: "/images/mh-logistik-preview.webp",
    video: "/videos/mh-logistik-hero.mp4",
    href: "https://mh-logistikgmbh.de",
  },
  {
    title: "Flott Umzug & Transport",
    meta: "Переезды · Локальное SEO · Билефельд",
    desc: "Быстрый мобильный сайт мувинговой компании: новый логотип, удобная форма заявки в 5 шагов и отдельные страницы для зон парковки, сборки мебели и офисных переездов.",
    poster: "/images/flott-umzug-preview.webp",
    video: "/videos/flott-umzug-hero.mp4",
    href: "https://umzug-flott.de",
  },
  {
    title: "Olymp Dienstleistung",
    meta: "B2B-логистика · 58 страниц · Гамбург · превью",
    desc: "Новый сайт складской логистики по Werkvertrag с отдельными страницами по отраслям, видеошапкой и формой отклика на вакансии (сейчас в формате онлайн-превью перед запуском).",
    poster: "/images/olymp-preview.webp",
    video: "/videos/olymp-hero.mp4",
    href: "https://olymp-vorschau.zaurhatu.workers.dev",
    isPreview: true,
  },
  {
    title: "SM Team DPF & Kat Service",
    meta: "Автосервис · Бавария · Герецрид",
    desc: "Локальный сайт очистки сажевых фильтров с реальными кадрами установки, фиксированной ценой на первом экране и Lighthouse 4 × 100 на смартфоне.",
    poster: "/images/dpfkat-preview.webp",
    video: "/videos/dpfkat-hero.mp4",
    href: "https://www.dpfkat.de",
  },
  {
    title: "SM Team Umzug & Transport",
    meta: "Переезды и транспорт · Герецрид",
    desc: "Реальные фото с выездов, отзывы Google прямо на сайте и быстрый звонок в одно касание для клиентов из Мюнхенского округа и Оберланда.",
    poster: "/images/sm-umzug-preview.webp",
    video: "/videos/sm-umzug-hero.mp4",
    href: "https://smdienstleistung.de",
  },
  {
    title: "Zaira Beauty Face",
    meta: "Салон красоты · Ребрендинг + видео · Герецрид",
    desc: "Фирменный стиль и живой сайт косметологического салона с короткими видеосценами, страницами процедур и удобной записью с телефона.",
    poster: "/images/beauty-praxis-mockup.webp",
    video: "/videos/zaira-hero.mp4",
    href: "https://zairabeauty.de",
  },
  {
    title: "Jira's Thaimassage",
    meta: "Массажная студия · 7 SEO-страниц · Герецрид · превью",
    desc: "Атмосферный сайт студии с зацикленными видео и семью целевыми страницами под локальные запросы в регионе (сейчас в формате онлайн-превью).",
    poster: "/images/jiras-preview.webp",
    video: "/videos/jiras-hero.mp4",
    href: "https://jiras-vorschau-k7m3x.zaurhatu.workers.dev",
    isPreview: true,
  },
  {
    title: "Mogashal (собственная платформа)",
    meta: "Медицинская сеть · DE / RU / EN",
    desc: "Собственная трёхъязычная платформа для проверенных врачей с профессиональными группами, библиотекой знаний и видеозвонками.",
    poster: "/images/mogashal-preview.webp",
    video: "/videos/mogashal-hero.mp4",
    href: "https://mogashal.com",
  },
  {
    title: "Serlo (iOS и Web-приложение)",
    meta: "Собственный продукт · App Store",
    desc: "Социальное приложение с видеолентой, прямыми эфирами и встроенным магазином, разработанное полностью самостоятельно.",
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
        metaRight={<b>12 проектов (сайты, превью и платформы)</b>}
        title={<span className="l v3-h1-long">Реальные сайты, онлайн-превью и собственные платформы</span>}
        lead="Восемь запущенных клиентских сайтов в Германии, два проекта на этапе онлайн-превью и два собственных цифровых продукта (трёхъязычная медицинская платформа и iOS/Web-приложение). Каждая работа создана индивидуально без шаблонных конструкторов."
        actions={
          <>
            <Link href="/ru/kontakt" className="v3-btn v3-btn-accent">
              Обсудить ваш проект <span className="arr" aria-hidden="true">→</span>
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
          { label: "Сферы", value: "Стройка · Логистика · Переезды · Автосервис · Красота" },
          { label: "Языки", value: "DE · RU · EN · UK · HU" },
          { label: "Подход", value: "Индивидуальный дизайн и быстрый код" },
        ]}
      />

      <section className="v3-sec" id="ru-projektliste" aria-labelledby="h-ru-proj-list" data-tile-videos>
        <div className="v3-wrap">
          <div className="v3-sec-head v3-sec-head-sm">
            <span className="num">12 кейсов</span>
            <h2 id="h-ru-proj-list">Клиентские сайты, превью и собственные продукты</h2>
          </div>
          <div className="v3-list-tools">
            <TileVideoToggle target="ru-projektliste" pauseLabel="Пауза видео" playLabel="Включить видео" />
          </div>
          <div className="rf-proof-cards">
            {PROJECTS.map((p) => (
              <article className="rf-proof-card" key={p.title}>
                <div className="rf-proof-card-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.poster} alt={p.title} />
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
                      style={{ marginTop: 10 }}
                    >
                      {"isPreview" in p && p.isPreview ? "Открыть превью ↗" : "Открыть сайт ↗"}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta lang="ru" ask="Хотите сайт такого же уровня для вашей фирмы?" />
    </div>
  );
}
