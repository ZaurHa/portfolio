import Link from "../Link";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP, EMAIL } from "../../lib/home";
import { buehnenDatei, gesicht } from "../../lib/buehne";
import { stimmen } from "../../lib/stimmen";
import NameProbe from "./NameProbe";

/** Von der Kundenstimme zum Projekt. Auf Russisch gibt es keine eigene Projektseite, dort führt der Link zur Karte in der Übersicht */
const ZUM_PROJEKT = {
  de: { href: "/de/projekte/zaira-beauty", text: "So ist ihre Website entstanden" },
  en: { href: "/en/projekte/zaira-beauty", text: "See how her website was made" },
  ru: { href: "/ru/proekty#zaira", text: "Посмотреть её сайт в проектах" },
} as const;

/** Abschluss aller Unterseiten: oben der Weg in die Szene der Startseite, dann eine Kundenstimme, darunter links Zaur und die Wege zu ihm, rechts der Rahmen in vier Zeilen. */
export default function ClosingCta({
  lang,
  ask,
  linkToProjects = false,
  ort,
  ohneStimme = false,
}: {
  lang: string;
  num?: string;
  ask?: string;
  /** Auf Preisseiten führt der Link rechts zu den Projekten statt auf sich selbst. */
  linkToProjects?: boolean;
  /** Ort der Seite: Damit kommt der Entwurf aus dem Namensfeld gleich in der richtigen Stadt an (NameProbe), und das Bild daneben zeigt sie auch */
  ort?: string;
  /** Für Seiten, die das Zitat von Zaira K. schon selbst zeigen */
  ohneStimme?: boolean;
}) {
  const isRu = lang === "ru";
  const isEn = lang === "en";
  const sprache = isRu ? "ru" : isEn ? "en" : "de";
  const { zaira } = stimmen(sprache);
  const zumProjekt = ZUM_PROJEKT[sprache];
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
        secTitle: linkToProjects ? "Реальные проекты" : "Понятный бюджет",
        secItems: linkToProjects
          ? [
              "TanKarDar UG: стройка и ремонт, сайт на 4 языках",
              "MRG, IP Logistik и Olymp: B2B-логистика в Германии",
              "Flott Umzug и SM Team: переезды и чистка сажевых фильтров",
              "Zaira Beauty Face: салон красоты, процедуры с ценами",
            ]
          : [
              "Сайт до 10 страниц на одном языке: 1.500\u00a0€, цена фиксированная",
              "Цена итоговая, НДС не добавляется (§\u00a019\u00a0UStG)",
              "Сопровождение по желанию: 69 € в месяц",
              "Домен и хостинг оформлены на ваше имя",
            ],
        secFoot: linkToProjects ? "Смотреть все кейсы" : "Подробнее о ценах и DSGVO",
        priTitle: ask ?? "Обсудим ваш сайт по-русски",
        priText:
          "Напишите коротко о своём бизнесе в Германии. Подскажу, какие страницы нужны, честно оценю шансы в Google и ChatGPT и назову цену.",
        priFoot: "Оставить заявку",
        waHref: `https://wa.me/491728471641?text=${encodeURIComponent("Здравствуйте, Заур! Хочу обсудить разработку сайта в Германии.")}`,
      }
    : isEn
    ? {
        secTitle: linkToProjects ? "Real client sites" : "Clear scope",
        secItems: linkToProjects
          ? [
              "TanKarDar UG: construction website in 4 languages",
              "MRG, IP Logistik & Olymp: B2B contract logistics",
              "Flott Umzug & SM Team: moving and DPF cleaning",
              "Zaira Beauty Face: beauty studio, treatments with prices",
            ]
          : [
              "Company website: €1,500 fixed",
              "Final price, no VAT added (§\u00a019\u00a0UStG)",
              "Ongoing care: €69 a month, only if you want it",
              "Domain and hosting in your name",
            ],
        secFoot: linkToProjects ? "Explore all projects" : "View services & details",
        priTitle: ask ?? "Let’s talk about your website",
        priText:
          "Tell me a little about your business. I’ll check how you show up on Google and ChatGPT today and tell you honestly what’s worth doing.",
        priFoot: "Start a project",
        waHref: WHATSAPP,
      }
    : {
        secTitle: linkToProjects ? "Echte Referenzen" : "Klarer Rahmen",
        secItems: linkToProjects
          ? [
              "TanKarDar UG: Bau & Innenausbau, Website in 4 Sprachen",
              "MRG, IP Logistik & Olymp: B2B-Lagerlogistik",
              "Flott Umzug & SM Team: Umzug & DPF-Reinigung",
              "Zaira Beauty Face: Kosmetikstudio, Behandlungen mit Preisen",
            ]
          : [
              "5 bis 10 Seiten: 1.500\u00a0€ pauschal",
              "Umsatzsteuer kommt nicht dazu (§\u00a019\u00a0UStG)",
              "Betreuung: freiwillig, 69\u00a0€ im Monat",
              "Domain und Hosting auf deinen Namen",
            ],
        secFoot: linkToProjects ? "Alle Projekte ansehen" : "Alle Leistungen ansehen",
        priTitle: ask ?? "Lass uns über deine Website reden",
        priText:
          "Erzähl mir kurz von deinem Betrieb. Ich sehe nach, wie man dich heute bei Google und ChatGPT findet, und sage dir, was sich lohnt und was nicht.",
        priFoot: "Unverbindlich anfragen",
        waHref: `https://wa.me/491728471641?text=${encodeURIComponent("Hallo Zaur, ich interessiere mich für eine neue Website von BrandWerkX.")}`,
      };

  return (
    <section className="schluss" aria-labelledby="h-closing">
      <div className="v3-wrap">
        <NameProbe lang={sprache} bild={gesicht(sprache, ort)} ort={ort} />
        {!ohneStimme && (
          <figure className="schluss-stimme">
            <blockquote>{zaira.zitat}</blockquote>
            <figcaption>{zaira.name}{" "}<Link href={zumProjekt.href}>{zumProjekt.text}</Link></figcaption>
          </figure>
        )}
        <div className="schluss-ich">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={buehnenDatei("licht/zaur-kontakt.webp")} width={600} height={750} alt={isRu ? "Заур Хатуев, веб-дизайнер из Герецрида" : isEn ? "Zaur Hatuev, web designer from Geretsried" : "Zaur Hatuev, Webdesigner aus Geretsried"} loading="lazy" decoding="async" />
          <div>
            <h2 id="h-closing">{copy.priTitle}</h2>
            <p>{copy.priText}</p>
          </div>
          <div className="v3-cta-row">
            <a href={copy.waHref} target="_blank" rel="noopener noreferrer" className="v3-btn v3-btn-accent">{isRu ? "Написать в WhatsApp" : isEn ? "Message me on WhatsApp" : "WhatsApp schreiben"}</a>
            <Link href={contactHref} className="v3-btn v3-btn-ghost">{copy.priFoot}</Link>
            <a href={`tel:${PHONE_TEL}`} className="v3-btn v3-btn-ghost">{isRu || isEn ? "+49 172 8471641" : PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`} className="v3-btn v3-btn-ghost">{EMAIL}</a>
          </div>
        </div>
        <div className="schluss-rahmen">
          <h2>{copy.secTitle}</h2>
          <ul>{copy.secItems.map((item) => <li key={item}>{item}</li>)}</ul>
          <Link href={leftHref} className="v3-btn v3-btn-ghost">{copy.secFoot}</Link>
        </div>
      </div>
    </section>
  );
}
