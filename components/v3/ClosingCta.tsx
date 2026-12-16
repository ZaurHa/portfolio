import Link from "next/link";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP, EMAIL } from "../../lib/home";

/** Einheitlicher Refokus Dual-CTA-Abschluss für alle DE-, RU- und EN-Unterseiten. */
export default function ClosingCta({
  lang,
  num,
  ask,
  linkToProjects = false,
}: {
  lang: string;
  num?: string;
  ask?: string;
  /** Auf Preis-/Leistungsseiten verlinkt die linke Karte auf Projekte statt auf sich selbst. */
  linkToProjects?: boolean;
}) {
  const isRu = lang === "ru";
  const isEn = lang === "en";
  const contactHref = isRu ? "/ru/kontakt" : `/${lang}/kontakt`;
  const leftHref = linkToProjects
    ? isRu
      ? "/ru/proekty"
      : `/${lang}/projekte`
    : isRu
    ? "/ru/ceny-i-pravila-v-germanii"
    : `/${lang}/leistungen`;

  const copy = isRu
    ? {
        secTop: linkToProjects ? "Портфолио и видео" : "Условия и бюджет",
        secTitle: linkToProjects ? "Реальные проекты" : "Понятный бюджет",
        secItems: linkToProjects
          ? [
              "TanKarDar UG: стройка и ремонт на 4 языках",
              "MRG и IP Logistik: B2B-логистика в Германии",
              "Flott Umzug и SM Team: переезды и сервис",
              "Zaira Beauty и Jira's: студии с живым видео",
            ]
          : [
              "Сайт под ключ: от 1.500 € фикс.",
              "Итоговая цена без НДС (§ 19 UStG)",
              "Сопровождение: опционально от 69 € / мес.",
              "Домен и хостинг всегда на вашем аккаунте",
            ],
        secFoot: linkToProjects ? "Смотреть все кейсы" : "Подробнее о ценах и DSGVO",
        secCursor: linkToProjects ? "КЕЙСЫ" : "ЦЕНЫ",
        priTop: num ?? "Бесплатный разбор",
        priTitle: ask ?? "Обсудим ваш сайт на русском",
        priText:
          "Напишите коротко о вашем бизнесе в Германии. Подскажу структуру, реальные шансы в Google и ChatGPT и понятный бюджет.",
        priFoot: "Оставить заявку",
        waHref: `https://wa.me/491728471641?text=${encodeURIComponent("Здравствуйте, Заур! Хочу обсудить разработку сайта в Германии.")}`,
      }
    : isEn
    ? {
        secTop: linkToProjects ? "Selected work" : "Scope & pricing",
        secTitle: linkToProjects ? "Real client sites" : "Clear scope",
        secItems: linkToProjects
          ? [
              "TanKarDar UG: 4-language construction site",
              "MRG & IP Logistik: B2B contract logistics",
              "Flott Umzug & SM Team: moving & workshop",
              "Zaira Beauty & Jira's: local studios with video",
            ]
          : [
              "Company website: from €1,500 fixed",
              "Final price under § 19 UStG (no VAT)",
              "Care & SEO tracking: optional from €69 / mo",
              "Domain & hosting always in your account",
            ],
        secFoot: linkToProjects ? "Explore all projects" : "View services & details",
        secCursor: linkToProjects ? "WORK" : "PRICES",
        priTop: num ?? "Free initial assessment",
        priTitle: ask ?? "Let us talk about your website",
        priText:
          "Tell me briefly about your business. I review your current Google and ChatGPT visibility and give you an honest plan.",
        priFoot: "Start a project",
        waHref: WHATSAPP,
      }
    : {
        secTop: linkToProjects ? "Referenzen & Videos" : "Leistungen & Rahmen",
        secTitle: linkToProjects ? "Echte Referenzen" : "Klarer Rahmen",
        secItems: linkToProjects
          ? [
              "TanKarDar UG: Bau & Innenausbau in 4 Sprachen",
              "MRG & IP Logistik: B2B-Lagerlogistik",
              "Flott Umzug & SM Team: Umzug & Werkstatt",
              "Zaira Beauty & Jira's: Studios mit Live-Video",
            ]
          : [
              "Unternehmens-Website: ab 1.500 € pauschal",
              "Endpreis nach § 19 UStG (ohne USt)",
              "Betreuung & Statistik: optional ab 69 € / Mon.",
              "Domain & Hosting immer in deinem Konto",
            ],
        secFoot: linkToProjects ? "Alle Projekte ansehen" : "Alle Leistungen ansehen",
        secCursor: linkToProjects ? "PROJEKTE" : "PREISE",
        priTop: num ?? "Kostenlose Ersteinschätzung",
        priTitle: ask ?? "Lass uns über deine Website reden",
        priText:
          "Schildere kurz deinen Betrieb. Ich prüfe deine aktuelle Sichtbarkeit bei Google und ChatGPT und sage dir ehrlich, was sich lohnt.",
        priFoot: "Unverbindlich anfragen",
        waHref: `https://wa.me/491728471641?text=${encodeURIComponent("Hallo Zaur, ich interessiere mich für eine neue Website von BrandWerkX.")}`,
      };

  return (
    <section className="rf-cta-section" aria-labelledby="h-closing">
      <div className="rf-container">
        <div className="rf-dual-cta">
          <Link href={leftHref} className="rf-cta-card secondary" data-rf-reveal data-cursor-pill={copy.secCursor}>
            <div>
              <div className="rf-cta-top">
                <span>{copy.secTop}</span>
                <span>{linkToProjects ? (isRu ? "КЕЙСЫ" : "LIVE") : "§ 19 UStG"}</span>
              </div>
              <h2>{copy.secTitle}</h2>
              <ul className="rf-cta-list">
                {copy.secItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rf-cta-foot">
              <span>{copy.secFoot}</span>
              <span>→</span>
            </div>
          </Link>

          <div className="rf-cta-card primary" data-rf-reveal data-cursor-pill={isRu ? "ЗАЯВКА" : "START"}>
            <div>
              <div className="rf-cta-top">
                <span>{copy.priTop}</span>
                <span>DE / RU / EN</span>
              </div>
              <h2 id="h-closing">{copy.priTitle}</h2>
              <p style={{ marginTop: 18, maxWidth: 520, fontSize: 17, color: "rgba(255,255,255,0.9)" }}>
                {copy.priText}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 26 }}>
                <Link
                  href={contactHref}
                  className="rf-pill rf-pill-solid rf-slide-btn rf-magnetic"
                  style={{ height: 44, padding: "0 22px", fontFamily: "var(--rf-sans)", fontSize: 14, textTransform: "none", letterSpacing: 0, fontWeight: 600 }}
                >
                  <span className="lbl"><span>{copy.priFoot}</span></span>
                  <span className="arr">→</span>
                </Link>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="rf-pill rf-pill-outline rf-magnetic"
                  style={{ height: 44, padding: "0 18px", display: "inline-flex" }}
                >
                  {isRu ? "+49 172 8471641" : PHONE_DISPLAY}
                </a>
                <a
                  href={copy.waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rf-pill rf-pill-outline rf-magnetic"
                  style={{ height: 44, padding: "0 18px", display: "inline-flex" }}
                >
                  WhatsApp
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="rf-pill rf-pill-outline"
                  style={{ height: 44, padding: "0 18px", display: "inline-flex", textTransform: "none" }}
                >
                  {EMAIL}
                </a>
              </div>
            </div>
            <div className="rf-cta-foot">
              <span>{isRu ? "Герецрид · Мюнхен · вся Германия онлайн" : isEn ? "Geretsried · Munich · Germany-wide remote" : "Geretsried · München & bundesweit"}</span>
              <span>→</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
