import Link from "../../../components/Link";
import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "../../../lib/seo";
import PageHero from "../../../components/v3/PageHero";
import QuickInquiryForm from "../../../components/refokus/QuickInquiryForm";

export const metadata: Metadata = pageMetadata({
  lang: "ru",
  path: "/kontakt",
  title: "Заказать сайт в Германии на русском языке",
  description:
    "Свяжитесь с Зауром Хатуевым (BrandWerkX) по-русски: бесплатный разбор задачи, оценка бюджета и план, как попасть в Google и ChatGPT. WhatsApp, телефон или форма.",
  languages: { de: "/de/kontakt", en: "/en/kontakt", ru: "/ru/kontakt", "x-default": "/de/kontakt" },
});

export default function RuKontaktPage() {
  const url = `${SITE_URL}/ru/kontakt`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${url}#page`,
        url,
        name: "Заказать сайт в Германии на русском языке | BrandWerkX",
        inLanguage: "ru",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "BrandWerkX", item: `${SITE_URL}/ru` },
          { "@type": "ListItem", position: 2, name: "Контакты", item: url },
        ],
      },
    ],
  };

  return (
    <div className="v3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="v3-wrap v3-crumbs v3-mono" aria-label="Навигация">
        <Link href="/ru">BrandWerkX (RU)</Link> / <span>Контакты</span>
      </nav>

      <PageHero
        meta="Заур Хатуев · Герецрид под Мюнхеном · вся Германия онлайн"
        metaRight={<b>Ответ обычно в течение 24 часов</b>}
        title={<span className="l v3-h1-long">Обсудим ваш сайт на русском языке</span>}
        lead="Чтобы заказать сайт, напишите пару строк о своём бизнесе в Германии или позвоните. Отвечаю лично, обычно в течение 24 часов. Первая консультация бесплатна: подскажу, какие страницы нужны, честно оценю шансы в Google и ChatGPT и назову точную цену."
        facts={[
          { label: "Отвечает лично", value: "Заур Хатуев (BrandWerkX)" },
          { label: "Ответ", value: "Обычно в течение 24 часов" },
          { label: "Телефон и WhatsApp", value: "С понедельника по пятницу, с 8 до 19 часов" },
          { label: "Языки", value: "Русский\u00a0· Немецкий\u00a0· Английский" },
        ]}
        actions={
          <>
            <a
              href={`https://wa.me/491728471641?text=${encodeURIComponent("Здравствуйте, Заур! Хочу обсудить сайт для бизнеса в Германии.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="v3-btn v3-btn-accent"
            >
              Написать в WhatsApp
            </a>
            <a href="tel:+491728471641" className="v3-btn v3-btn-ghost">
              +49 172 8471641
            </a>
          </>
        }
      />

      <section className="rf-cta-section">
        <div className="rf-container">
          <QuickInquiryForm lang="ru" headingLead="Короткая форма" headingEm="заявки" />
        </div>
      </section>
    </div>
  );
}
