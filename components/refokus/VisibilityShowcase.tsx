"use client";

import { useState } from "react";

type VisCase = {
  tab: string;
  queryLabel: string;
  query: string;
  answerLead: string;
  answerBody: string;
  signals: string[];
};

const CASES_DE: VisCase[] = [
  {
    tab: "Bau & Handwerk",
    queryLabel: "Google & ChatGPT Anfrage",
    query: "Trockenbau und Innenausbau Firma im Raum Bonn oder Website auf Russisch und Deutsch",
    answerLead: "Warum BrandWerkX-Kunden empfohlen werden:",
    answerBody:
      "Eigene Leistungsseiten pro Gewerk, klare Ortsseiten, saubere Impressum- und Schema-Struktur sowie einheitliche Angaben mit dem Google Unternehmensprofil.",
    signals: ["4 Sprachen sauber getrennt", "60 indexierbare Seiten", "WhatsApp + Google Maps"],
  },
  {
    tab: "B2B-Logistik",
    queryLabel: "Google & KI-Suche",
    query: "Lagerlogistik im Werkvertrag Hamburg oder Container entladen OWL",
    answerLead: "Keine generischen Floskeln, sondern Nischenseiten:",
    answerBody:
      "Statt einer dünnen Visitenkarte baue ich 40 bis 60 präzise Leistungs- und Einsatzseiten mit klaren Fakten, Werkvertrag-Abgrenzung und llms.txt.",
    signals: ["B2B-Werkvertrag-Struktur", "Eigene Nischen-URLs", "Schema + llms.txt"],
  },
  {
    tab: "Lokal & Studio",
    queryLabel: "Google Maps & Mobilsuche",
    query: "DPF Reinigung Geretsried Festpreis oder Kosmetikstudio Termin WhatsApp",
    answerLead: "Mobil in unter einer Sekunde überzeugend:",
    answerBody:
      "Echte Aufnahmen statt Stockbilder, klarer Festpreis oben sichtbar, 1-Tipp-Anruf oder WhatsApp und ein sauber gepflegtes Google-Profil.",
    signals: ["PageSpeed mobil 95+", "1-Tipp WhatsApp & Anruf", "Lokales Google-Profil"],
  },
];

const CASES_RU: VisCase[] = [
  {
    tab: "Стройка и ремонт",
    queryLabel: "Запрос в ChatGPT и Google",
    query: "Кто в Германии делает сайты для строительной фирмы на русском и немецком?",
    answerLead: "Как работают мои сайты для стройфирм в Германии:",
    answerBody:
      "Отдельные страницы под гипсокартон, ремонт, двери и города региона, грамотный немецкий язык, Impressum/DSGVO и прямые заявки в WhatsApp.",
    signals: ["4 языка без путаницы", "Профиль в Google и карты", "Заявки с телефона"],
  },
  {
    tab: "Логистика и переезды",
    queryLabel: "Поиск B2B и частных клиентов",
    query: "Сайт для логистической или мувинговой компании в Германии",
    answerLead: "Узкие страницы услуг вместо пустой визитки:",
    answerBody:
      "Чёткое разделение B2B Werkvertrag и частных переездов, отдельные страницы под каждую услугу, разметка Schema и llms.txt для ИИ-поиска.",
    signals: ["50+ целевых страниц", "Структура для Google и ИИ", "Быстрая загрузка"],
  },
  {
    tab: "Салон и локальный бизнес",
    queryLabel: "Локальный поиск в Германии",
    query: "Сайт для салона красоты или автосервиса с записью в WhatsApp",
    answerLead: "Живой образ и быстрая запись со смартфона:",
    answerBody:
      "Короткие живые видео вместо скучных шаблонов, понятные услуги и цены, оптимизация под ваш город и связка с отзывами Google.",
    signals: ["Живые видеосцены", "Локальное SEO по городу", "Запись в 1 клик"],
  },
];

const CASES_EN: VisCase[] = [
  {
    tab: "Trades & Bau",
    queryLabel: "Google & ChatGPT Query",
    query: "Multilingual website for a construction company in Germany with local SEO",
    answerLead: "Built to be cited, not hidden:",
    answerBody:
      "Dedicated service and city pages, clean hreflang separation, German legal compliance integration (Impressum/DSGVO) and one-tap WhatsApp leads.",
    signals: ["Clean hreflang setup", "Service + city pages", "Fast static code"],
  },
  {
    tab: "B2B Logistics",
    queryLabel: "B2B Search Intent",
    query: "Contract warehouse logistics provider in Hamburg or North Rhine-Westphalia",
    answerLead: "Deep topic authority beats one-page sites:",
    answerBody:
      "Structured multi-page architecture (50+ niche pages), clear facts, Schema.org entities and llms.txt ready for AI search engines.",
    signals: ["50+ B2B landing pages", "Entity Schema + llms.txt", "Lead-focused UX"],
  },
  {
    tab: "Local Studios",
    queryLabel: "Local Mobile Search",
    query: "Local workshop or beauty studio website with fast mobile booking",
    answerLead: "Real media + speed that converts:",
    answerBody:
      "Real looping showcase videos, transparent pricing, Google Business Profile alignment and zero bloated page builders.",
    signals: ["Mobile PageSpeed 95+", "Real video loops", "Google Maps alignment"],
  },
];

export default function VisibilityShowcase({ lang }: { lang: "de" | "ru" | "en" }) {
  const [idx, setIdx] = useState(0);
  const cases = lang === "ru" ? CASES_RU : lang === "en" ? CASES_EN : CASES_DE;
  const active = cases[idx] ?? cases[0];

  const compare =
    lang === "ru"
      ? {
          title: "Конструктор против BrandWerkX",
          rows: [
            ["Шаблон как у сотни конкурентов", "Индивидуальный дизайн под ваш бизнес"],
            ["Ежемесячная аренда и привязка", "Фикс от 1.500 €, код и домен ваши"],
            ["1 страница без структуры для поиска", "Мультистраничное SEO + готовность к ИИ"],
            ["После сдачи клиент остаётся один", "1 месяц правок + апдейт по Search Console"],
          ],
        }
      : lang === "en"
      ? {
          title: "Page Builder vs BrandWerkX",
          rows: [
            ["Generic template shared by hundreds", "Bespoke studio design for your brand"],
            ["Monthly lock-in subscriptions", "Fixed from €1,500, domain & code yours"],
            ["Slow single page, invisible in search", "Multi-page SEO + AI citation architecture"],
            ["Left alone after launch", "30 days changes + Search Console tuning"],
          ],
        }
      : {
          title: "Baukasten gegen BrandWerkX",
          rows: [
            ["Vorlage wie bei hundert anderen", "Eigenes Studio-Design für deinen Betrieb"],
            ["Dauerhaftes Abo und Abhängigkeit", "Einmalig ab 1.500 €, Domain & Code gehören dir"],
            ["Träge Einzelseite ohne Suchstruktur", "Multi-Page-SEO + ChatGPT-Architektur"],
            ["Nach Livegang allein gelassen", "1 Monat Änderungen + 30-Tage-Search-Console-Update"],
          ],
        };

  return (
    <div className="rf-vis-wrap" data-rf-reveal>
      <div className="rf-vis-card">
        <div className="rf-vis-tabs" role="tablist">
          {cases.map((c, i) => (
            <button
              key={c.tab}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={`rf-vis-tab${i === idx ? " is-active" : ""}`}
              onClick={() => setIdx(i)}
            >
              {c.tab}
            </button>
          ))}
        </div>

        <div className="rf-vis-prompt">
          <small>{active.queryLabel}</small>
          {lang === "ru" ? `«${active.query}»` : `„${active.query}“`}
        </div>

        <div className="rf-vis-answer">
          <strong>{active.answerLead}</strong> {active.answerBody}
        </div>

        <div className="rf-vis-signals">
          {active.signals.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>

      <div className="rf-compare-card">
        <h3>{compare.title}</h3>
        <div className="rf-compare-rows">
          {compare.rows.map(([oldTxt, newTxt]) => (
            <div className="rf-compare-row" key={oldTxt}>
              <span className="rf-compare-old">{oldTxt}</span>
              <span className="rf-compare-new">{newTxt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
