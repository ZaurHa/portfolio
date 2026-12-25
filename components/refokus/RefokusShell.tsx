"use client";

import Link from "../Link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { LOESUNGEN_BASIS, loesungGegenstueck } from "../../lib/loesungen-pfade";

export type ShellLang = "de" | "ru" | "en";

/** Öffentlicher Kanal, kein Weg für Nachrichten */
const TELEGRAM = "https://t.me/brandwerkxy";
const LINKEDIN = "https://www.linkedin.com/in/zaur-hatuev-8559b91a1/";

const RU_DE_MAP: [string, string][] = [
  ["/ru", "/de"],
  ["/ru/proekty", "/de/projekte"],
  ["/ru/sajt-dlya-stroitelnoj-firmy", "/de/webdesign/handwerker"],
  ["/ru/sajt-dlya-logistiki-i-perevozok", "/de/webdesign/logistik-und-transport"],
  ["/ru/sajt-dlya-salona-krasoty", "/de/webdesign/kosmetikstudio"],
  ["/ru/ceny-i-pravila-v-germanii", "/de/webdesign/website-kosten"],
  ["/ru/kontakt", "/de/kontakt"],
  ["/ru/datenschutz", "/de/datenschutz"],
];

function getTargetHref(pathname: string, current: ShellLang, target: ShellLang): string {
  const clean = pathname.replace(/\/$/, "") || `/${current}`;
  if (target === current) return clean;

  if (target === "ru") {
    const direct = RU_DE_MAP.find(([, dePath]) => dePath === clean);
    if (direct) return direct[0];
    if (clean === "/en" || clean === "/de") return "/ru";
    if (clean === "/en/projekte") return "/ru/proekty";
    if (clean === "/en/kontakt") return "/ru/kontakt";
    if (clean === "/en/datenschutz") return "/ru/datenschutz";
    if (clean === "/de/leistungen" || clean === "/en/leistungen") return "/ru/ceny-i-pravila-v-germanii";
    return "/ru";
  }

  if (current === "ru") {
    const direct = RU_DE_MAP.find(([ruPath]) => ruPath === clean);
    if (target === "de") return direct ? direct[1] : "/de";
    if (clean === "/ru/proekty") return "/en/projekte";
    if (clean === "/ru/kontakt") return "/en/kontakt";
    if (clean === "/ru/datenschutz") return "/en/datenschutz";
    if (clean === "/ru/ceny-i-pravila-v-germanii") return "/en/leistungen";
    return "/en";
  }

  // DE <-> EN
  const loesung = loesungGegenstueck(clean, target);
  if (loesung) return loesung;
  if (clean.startsWith(`/${current}/webdesign`) || clean.startsWith(`/${current}/ki-chancen`) || clean.endsWith("/seite-nicht-gefunden")) {
    return `/${target}`;
  }
  if (clean.startsWith(`/${current}/`)) {
    return `/${target}/${clean.slice(current.length + 2)}`;
  }
  return `/${target}`;
}

function getWhatsAppUrl(pathname: string, lang: ShellLang): string {
  const pageTag = pathname && pathname !== "/" ? ` (${pathname})` : "";
  const text =
    lang === "ru"
      ? "Здравствуйте, Заур! Пишу с сайта brandwerkx.de, хочу поговорить о сайте."
      : lang === "en"
      ? `Hi Zaur, I am writing from brandwerkx.de${pageTag} regarding a website project.`
      : `Hallo Zaur, ich schreibe über brandwerkx.de${pageTag} wegen einer Website.`;
  return `https://wa.me/491728471641?text=${encodeURIComponent(text)}`;
}

type Ziel = { href: string; text: string; lang?: "de" | "en" | "ru" };

/** Wörter und Wege wie auf der Startseite (buehnen/kern/<sprache>.html, buehnen/seiten/*.html). Dort ändern heißt auch hier ändern. */
const WORTE: Record<
  ShellLang,
  {
    sprung: string;
    logo: string;
    hauptmenue: string;
    menue: string;
    zu: string;
    sprache: string;
    haupt: Ziel[];
    mehr: Ziel[];
    daumen: string;
    anrufen: string;
    tel: string;
    telKopf: string;
    marke: string;
    fuss: { titel: string; ziele: Ziel[] }[];
    fussName: string;
    kontakt: string;
    unten: string;
  }
> = {
  de: {
    sprung: "Zum Inhalt",
    logo: "BrandWerkX, zur Startseite",
    hauptmenue: "Hauptmenü",
    menue: "Menü",
    zu: "Schließen",
    sprache: "Sprache",
    haupt: [
      { href: "/de/projekte", text: "Projekte" },
      { href: "/de/leistungen", text: "Preis" },
      { href: "/de#ablauf", text: "Ablauf" },
      { href: "/de/kontakt", text: "Kontakt" },
    ],
    mehr: [
      { href: "/de", text: "Startseite" },
      { href: "/de/leistungen", text: "Leistungen und Preise" },
      { href: "/de/webdesign", text: "Branchen und Regionen" },
      { href: LOESUNGEN_BASIS.de, text: "KI und Automatisierung" },
      { href: "/de/ueber-mich", text: "Über mich" },
      { href: "/muster", text: "Design-Muster" },
    ],
    daumen: "Kontakt",
    anrufen: "Anrufen",
    tel: "0172 8471641",
    telKopf: "0172 8471641",
    marke: "Webdesign-Studio aus Geretsried bei München: Websites für Bau, Logistik, Umzug und lokale Betriebe. 5 bis 10 Seiten für 1.500\u00a0€ pauschal.",
    fussName: "Seiten",
    fuss: [
      {
        titel: "Seiten",
        ziele: [
          { href: "/de/projekte", text: "Projekte und Referenzen" },
          { href: "/de/leistungen", text: "Leistungen und Preise" },
          { href: "/de/webdesign/website-kosten", text: "Was kostet eine Website?" },
          { href: "/de/webdesign", text: "Branchen und Regionen" },
          { href: LOESUNGEN_BASIS.de, text: "KI und Automatisierung" },
          { href: "/de/ueber-mich", text: "Über mich" },
          { href: "/muster", text: "Design-Muster" },
        ],
      },
      {
        titel: "Für wen und wo",
        ziele: [
          { href: "/de/webdesign/handwerker", text: "Handwerk und Bau" },
          { href: "/de/webdesign/logistik-und-transport", text: "Logistik und Transport" },
          { href: "/de/webdesign/umzugsunternehmen", text: "Umzugs\u00adunternehmen" },
          { href: "/de/webdesign/geretsried", text: "Webdesign Geretsried" },
          { href: "/de/webdesign/oberland", text: "Webdesign Wolfratshausen und Bad\u00a0Tölz" },
          { href: "/de/webdesign/muenchen", text: "Webdesign München" },
        ],
      },
      {
        titel: "Mehr",
        ziele: [
          { href: "/ru", text: "По-русски", lang: "ru" },
          { href: "/en", text: "English", lang: "en" },
          { href: TELEGRAM, text: "Telegram-Kanal" },
          { href: LINKEDIN, text: "LinkedIn" },
          { href: "/de/impressum", text: "Impressum" },
          { href: "/de/datenschutz", text: "Datenschutz" },
        ],
      },
    ],
    kontakt: "Kontakt",
    unten: "BrandWerkX, Zaur Hatuev, Geretsried bei München",
  },
  en: {
    sprung: "Skip to content",
    logo: "BrandWerkX, to the homepage",
    hauptmenue: "Main menu",
    menue: "Menu",
    zu: "Close",
    sprache: "Language",
    haupt: [
      { href: "/en/projekte", text: "Projects" },
      { href: "/en/leistungen", text: "Price" },
      { href: "/en#ablauf", text: "How it works" },
      { href: "/en/kontakt", text: "Contact" },
    ],
    mehr: [
      { href: "/en", text: "Home" },
      { href: "/en/leistungen", text: "Services and prices" },
      { href: LOESUNGEN_BASIS.en, text: "AI and automation" },
      { href: "/en/ueber-mich", text: "About me" },
      { href: "/muster", text: "Sample designs" },
      { href: "/en/kontakt", text: "Send an inquiry" },
    ],
    daumen: "Contact",
    anrufen: "Call",
    tel: "+49 172 8471641",
    telKopf: "+49 172 8471641",
    marke: "Web design studio in Geretsried near Munich: websites for construction, logistics, moving and local businesses. 5 to 10 pages for €1,500 fixed.",
    fussName: "Pages",
    fuss: [
      {
        titel: "Pages",
        ziele: [
          { href: "/en/projekte", text: "Projects" },
          { href: "/en/leistungen", text: "Services and prices" },
          { href: LOESUNGEN_BASIS.en, text: "AI and automation" },
          { href: "/en/ueber-mich", text: "About me" },
          { href: "/muster", text: "Sample designs" },
        ],
      },
      {
        titel: "In German",
        ziele: [
          { href: "/de/projekte", text: "Projekte und Referenzen", lang: "de" },
          { href: "/de/leistungen", text: "Leistungen und Preise", lang: "de" },
          { href: "/de/webdesign/handwerker", text: "Handwerk und Bau", lang: "de" },
          { href: "/de/webdesign/logistik-und-transport", text: "Logistik und Transport", lang: "de" },
          { href: "/de/webdesign/umzugsunternehmen", text: "Umzugs\u00adunternehmen", lang: "de" },
          { href: LOESUNGEN_BASIS.de, text: "KI und Automatisierung", lang: "de" },
          { href: "/de/webdesign/geretsried", text: "Webdesign Geretsried", lang: "de" },
          { href: "/de/webdesign/oberland", text: "Webdesign Wolfratshausen und Bad\u00a0Tölz", lang: "de" },
          { href: "/de/webdesign/muenchen", text: "Webdesign München", lang: "de" },
        ],
      },
      {
        titel: "More",
        ziele: [
          { href: "/de", text: "Deutsch", lang: "de" },
          { href: "/ru", text: "По-русски", lang: "ru" },
          { href: TELEGRAM, text: "Telegram channel" },
          { href: LINKEDIN, text: "LinkedIn" },
          { href: "/en/impressum", text: "Legal Notice" },
          { href: "/en/datenschutz", text: "Privacy Policy" },
        ],
      },
    ],
    kontakt: "Contact",
    unten: "BrandWerkX, Zaur Hatuev, Geretsried near Munich",
  },
  ru: {
    sprung: "Перейти к содержанию",
    logo: "BrandWerkX, на главную",
    hauptmenue: "Главное меню",
    menue: "Меню",
    zu: "Закрыть",
    sprache: "Язык",
    haupt: [
      { href: "/ru/proekty", text: "Проекты" },
      { href: "/ru/ceny-i-pravila-v-germanii", text: "Цены" },
      { href: "/ru#schritte", text: "Этапы" },
      { href: "/ru/kontakt", text: "Контакты" },
    ],
    mehr: [
      { href: "/ru", text: "Главная" },
      { href: "/ru/proekty", text: "Проекты и кейсы" },
      { href: "/ru/sajt-dlya-stroitelnoj-firmy", text: "Для стройки и ремонта" },
      { href: "/ru/sajt-dlya-logistiki-i-perevozok", text: "Для логистики и переездов" },
      { href: "/ru/sajt-dlya-salona-krasoty", text: "Для салонов красоты" },
      { href: "/ru/ceny-i-pravila-v-germanii", text: "Цены, Impressum и DSGVO" },
    ],
    daumen: "Контакты",
    anrufen: "Позвонить",
    tel: "+49 172 8471641",
    telKopf: "+49 172 8471641",
    marke: "Студия дизайна и разработки сайтов в Германии на русском, немецком и английском. Стройка, логистика, переезды и локальный бизнес. Сайт до\u00a010\u00a0страниц на\u00a0одном языке стоит 1.500\u00a0€, НДС не\u00a0добавляется (§\u00a019\u00a0UStG).",
    fussName: "Разделы сайта",
    fuss: [
      {
        titel: "На русском",
        ziele: [
          { href: "/ru", text: "Разработка сайтов в Германии" },
          { href: "/ru/proekty", text: "Реальные проекты" },
          { href: "/ru/sajt-dlya-stroitelnoj-firmy", text: "Сайт для строительной фирмы" },
          { href: "/ru/sajt-dlya-logistiki-i-perevozok", text: "Логистика и переезды" },
          { href: "/ru/sajt-dlya-salona-krasoty", text: "Салон красоты и массаж" },
          { href: "/ru/ceny-i-pravila-v-germanii", text: "Цены, Impressum и DSGVO" },
        ],
      },
      {
        titel: "Другие разделы",
        ziele: [
          { href: "/de", text: "Deutsch", lang: "de" },
          { href: "/en", text: "English", lang: "en" },
          { href: LOESUNGEN_BASIS.de, text: "ИИ-ассистенты и автоматизация (DE)" },
          { href: "/de/webdesign/geretsried", text: "Веб-дизайн Герецрид (DE)" },
          { href: "/de/webdesign/muenchen", text: "Веб-дизайн Мюнхен (DE)" },
        ],
      },
      {
        titel: "Каналы и правовая информация",
        ziele: [
          { href: TELEGRAM, text: "Telegram-канал" },
          { href: LINKEDIN, text: "LinkedIn" },
          { href: "/de/impressum", text: "Impressum (DE)" },
          { href: "/ru/datenschutz", text: "Конфиденциаль\u00adность" },
        ],
      },
    ],
    kontakt: "Контакты",
    unten: "BrandWerkX, Заур Хатуев, Герецрид под Мюнхеном",
  },
};

const SPRACHEN: { lang: ShellLang; kurz: string; name: string; sagt: string }[] = [
  { lang: "de", kurz: "DE", name: "Deutsch", sagt: "DE, auf Deutsch" },
  { lang: "ru", kurz: "RU", name: "Русский", sagt: "RU, по-русски" },
  { lang: "en", kurz: "EN", name: "English", sagt: "EN, in English" },
];

/** Kopf, Menü, Fuß und die Leiste für den Daumen: gleiches Aussehen und gleiche Wörter wie auf der Startseite. */
export default function RefokusShell({
  lang,
  jahr,
  logo,
  children,
}: {
  lang: ShellLang;
  /** Beim Bauen festgelegt (lib/root.tsx), damit der Browser zu Neujahr nichts anderes ausrechnet als im fertigen HTML steht. */
  jahr: number;
  logo: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname() || `/${lang}`;
  const menue = useRef<HTMLDialogElement>(null);
  const w = WORTE[lang];
  // Auf der Fehlerseite führen die Sprachen zur Startseite, die falsche Adresse gibt es ja auch in keiner anderen Sprache
  const [verirrt, setVerirrt] = useState(false);
  useEffect(() => setVerirrt(!!document.querySelector(".v3-404")), [pathname]);
  const weg = verirrt ? `/${lang}/seite-nicht-gefunden` : pathname;
  const wa = getWhatsAppUrl(verirrt ? "" : pathname, lang);
  const kontaktseite = `/${lang}/kontakt`;

  useEffect(() => {
    menue.current?.close();
  }, [pathname]);

  const ziel = (z: Ziel) => (
    <Link
      key={z.href + z.text}
      href={z.href}
      lang={z.lang}
      hrefLang={z.lang}
      aria-current={pathname === z.href ? "page" : undefined}
      {...(z.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {z.text}
    </Link>
  );
  // eslint-disable-next-line @next/next/no-img-element
  const marke = (laden: "eager" | "lazy") => <img src={logo} width={1298} height={247} alt="BrandWerkX" loading={laden} />;

  return (
    <div className="site-shell">
      <a href="#main" className="sprung">{w.sprung}</a>

      <header className="kopf">
        <Link href={`/${lang}`} className="logo" aria-label={w.logo}>{marke("eager")}</Link>
        <nav aria-label={w.hauptmenue}>{w.haupt.map(ziel)}</nav>
        <div className="rechts">
          <div className="sprachen" role="group" aria-label={w.sprache}>
            {SPRACHEN.map((s) =>
              s.lang === lang ? (
                <b key={s.lang}>{s.kurz}</b>
              ) : (
                <Link key={s.lang} href={getTargetHref(weg, lang, s.lang)} lang={s.lang} hrefLang={s.lang} aria-label={s.sagt}>{s.kurz}</Link>
              ),
            )}
          </div>
          <a className="tel" href="tel:+491728471641">{w.telKopf}</a>
          <a className="knopf klein" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <button type="button" className="menueknopf" aria-haspopup="dialog" onClick={(e) => { menue.current?.showModal(); if (e.detail) menue.current?.focus(); }}>{w.menue}</button>
        </div>
      </header>

      <main id="main" tabIndex={-1}>{children}</main>

      <footer className="fuss">
        <div className="fuss-marke">
          <Link href={`/${lang}`} aria-label={w.logo}>{marke("lazy")}</Link>
          <p>{w.marke}</p>
        </div>
        <nav aria-label={w.fussName}>
          {w.fuss.slice(0, 2).map((g) => <div key={g.titel}><h3>{g.titel}</h3>{g.ziele.map(ziel)}</div>)}
          <div>
            <h3>{w.kontakt}</h3>
            <a href="tel:+491728471641">{w.tel}</a>
            <a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href="mailto:zaur@brandwerkx.de">zaur@<wbr />brandwerkx.de</a>
            {ziel({ href: kontaktseite, text: lang === "ru" ? "Связаться на русском" : lang === "en" ? "Contact page" : "Kontaktseite" })}
          </div>
          {w.fuss.slice(2).map((g) => <div key={g.titel}><h3>{g.titel}</h3>{g.ziele.map(ziel)}</div>)}
        </nav>
        <p className="fuss-klein">© {jahr} {w.unten}</p>
      </footer>

      <nav className="daumen" aria-label={w.daumen}>
        <a href="tel:+491728471641">{w.anrufen}</a>
        <a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <Link href={w.haupt[1].href}>{lang === "en" ? "€1,500" : "1.500\u00a0€"}</Link>
      </nav>

      {/* Ein echtes <dialog>: geschlossen ist es mit der Tabulatortaste nicht erreichbar, offen bleibt der Fokus darin, Esc schließt */}
      <dialog
        id="menue"
        tabIndex={-1}
        ref={menue}
        aria-label={w.menue}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) menue.current?.close();
        }}
      >
        <nav aria-label={w.hauptmenue}>{w.haupt.map(ziel)}</nav>
        <p className="menue-mehr">{w.mehr.map(ziel)}</p>
        <p className="menue-unten">
          {SPRACHEN.map((s) =>
            s.lang === lang ? (
              <b key={s.lang}>{s.name}</b>
            ) : (
              <Link key={s.lang} href={getTargetHref(weg, lang, s.lang)} lang={s.lang} hrefLang={s.lang}>{s.name}</Link>
            ),
          )}
          <button type="button" className="zu" onClick={() => menue.current?.close()}>{w.zu}</button>
        </p>
      </dialog>
    </div>
  );
}
