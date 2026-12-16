"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import { LOESUNGEN_BASIS, loesungGegenstueck } from "../../lib/loesungen-pfade";

export type ShellLang = "de" | "ru" | "en";

const RU_DE_MAP: [string, string][] = [
  ["/ru", "/de"],
  ["/ru/proekty", "/de/projekte"],
  ["/ru/sajt-dlya-stroitelnoj-firmy", "/de/webdesign/handwerker"],
  ["/ru/sajt-dlya-logistiki-i-perevozok", "/de/webdesign/logistik-und-transport"],
  ["/ru/sajt-dlya-salona-krasoty", "/de/webdesign/kosmetikstudio"],
  ["/ru/ceny-i-pravila-v-germanii", "/de/webdesign/website-kosten"],
  ["/ru/kontakt", "/de/kontakt"],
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
    if (clean === "/de/leistungen" || clean === "/en/leistungen") return "/ru/ceny-i-pravila-v-germanii";
    return "/ru";
  }

  if (current === "ru") {
    const direct = RU_DE_MAP.find(([ruPath]) => ruPath === clean);
    if (target === "de") return direct ? direct[1] : "/de";
    if (clean === "/ru/proekty") return "/en/projekte";
    if (clean === "/ru/kontakt") return "/en/kontakt";
    if (clean === "/ru/ceny-i-pravila-v-germanii") return "/en/leistungen";
    return "/en";
  }

  // DE <-> EN
  const loesung = loesungGegenstueck(clean, target);
  if (loesung) return loesung;
  if (clean.startsWith(`/${current}/webdesign`) || clean.startsWith(`/${current}/ki-chancen`)) {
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
      ? `Здравствуйте, Заур! Пишу с brandwerkx.de${pageTag}, хочу обсудить сайт для бизнеса.`
      : lang === "en"
      ? `Hi Zaur, I am writing from brandwerkx.de${pageTag} regarding a website project.`
      : `Hallo Zaur, ich schreibe über brandwerkx.de${pageTag} wegen einer Website.`;
  return `https://wa.me/491728471641?text=${encodeURIComponent(text)}`;
}

export default function RefokusShell({
  lang,
  children,
}: {
  lang: ShellLang;
  children: React.ReactNode;
}) {
  const pathname = usePathname() || `/${lang}`;
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLElement | null>(null);
  const year = new Date().getFullYear();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const homeHref = `/${lang}`;
  const contactHref = lang === "ru" ? "/ru/kontakt" : `/${lang}/kontakt`;

  const mainLinks =
    lang === "ru"
      ? [
          { href: "/ru", label: "Главная" },
          { href: "/ru/proekty", label: "Проекты и кейсы" },
          { href: "/ru/sajt-dlya-stroitelnoj-firmy", label: "Для стройки и ремонта" },
          { href: "/ru/sajt-dlya-logistiki-i-perevozok", label: "Для логистики и переездов" },
          { href: "/ru/sajt-dlya-salona-krasoty", label: "Для салонов красоты" },
          { href: "/ru/ceny-i-pravila-v-germanii", label: "Цены, Impressum и DSGVO" },
          { href: "/ru/kontakt", label: "Обсудить проект" },
        ]
      : lang === "en"
      ? [
          { href: "/en", label: "Home" },
          { href: "/en/projekte", label: "Selected projects" },
          { href: "/en/leistungen", label: "Services & pricing" },
          { href: LOESUNGEN_BASIS.en, label: "AI & automation" },
          { href: "/muster", label: "Design references" },
          { href: "/en/ueber-mich", label: "About Zaur" },
          { href: "/en/kontakt", label: "Start a project" },
        ]
      : [
          { href: "/de", label: "Startseite" },
          { href: "/de/projekte", label: "Ausgewählte Projekte" },
          { href: "/de/leistungen", label: "Leistungen & Preise" },
          { href: "/de/webdesign", label: "Branchen & Regionen" },
          { href: LOESUNGEN_BASIS.de, label: "KI & Automatisierung" },
          { href: "/de/ueber-mich", label: "Über mich" },
          { href: "/de/kontakt", label: "Projekt anfragen" },
        ];

  const subLinks =
    lang === "ru"
      ? [
          { href: "/de", label: "Deutsch (DE)" },
          { href: "/en", label: "English (EN)" },
          { href: "/de/impressum", label: "Impressum (DE)" },
          { href: "/de/datenschutz", label: "Datenschutz (DE)" },
        ]
      : lang === "en"
      ? [
          { href: "/de", label: "Deutsch (DE)" },
          { href: "/ru", label: "По-русски (RU)" },
          { href: "/en/impressum", label: "Legal Notice" },
          { href: "/en/datenschutz", label: "Privacy Policy" },
        ]
      : [
          { href: "/de/webdesign/handwerker", label: "Handwerk & Bau" },
          { href: "/de/webdesign/logistik-und-transport", label: "Logistik" },
          { href: "/de/webdesign/umzugsunternehmen", label: "Umzug" },
          { href: "/de/webdesign/geretsried", label: "Geretsried" },
          { href: "/muster", label: "Design-Muster" },
          { href: "/ru", label: "По-русски (RU)" },
        ];

  const deHref = getTargetHref(pathname, lang, "de");
  const ruHref = getTargetHref(pathname, lang, "ru");
  const enHref = getTargetHref(pathname, lang, "en");

  return (
    <div className="site-shell min-h-screen">
      <a href="#main" className="v3-skip">
        {lang === "ru" ? "Перейти к содержанию" : lang === "en" ? "Skip to content" : "Zum Inhalt springen"}
      </a>

      {/* Top Scroll Progress Hairline */}
      <div className="rf-progress" aria-hidden="true">
        <div className="rf-progress-bar" data-rf-progress />
      </div>

      {/* Custom Cursor & Floating Live-Video Hover Preview (Desktop Pointer) */}
      <div className="rf-cursor" data-rf-cursor aria-hidden="true">
        <div className="rf-cursor-ring">
          <span className="rf-cursor-label" data-rf-cursor-label>
            {lang === "ru" ? "КЕЙС" : lang === "en" ? "CASE" : "PROJEKT"}
          </span>
        </div>
      </div>

      {/* Adaptive 3-Part Sticky Refokus Navbar */}
      <header className="rf-nav" data-rf-nav data-theme="dark">
        <div className="rf-nav-left">
          <button
            type="button"
            className="rf-pill rf-pill-solid rf-slide-btn rf-magnetic"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="rf-drawer"
            aria-label={lang === "ru" ? "Открыть меню" : lang === "en" ? "Open menu" : "Menü öffnen"}
          >
            <span className="lbl">
              <span>{lang === "ru" ? "Меню" : lang === "en" ? "Menu" : "Menü"}</span>
            </span>
          </button>
        </div>

        <div className="rf-nav-center">
          <Link href={homeHref} className="rf-logo rf-magnetic" aria-label="BrandWerkX">
            BrandWerk<span>X</span>
          </Link>
        </div>

        <div className="rf-nav-right">
          <div
            className="rf-lang-pill rf-magnetic"
            role="navigation"
            aria-label={lang === "ru" ? "Выбор языка" : lang === "en" ? "Choose language" : "Sprache wählen"}
          >
            <Link href={deHref} lang="de" className={lang === "de" ? "active" : undefined}>
              DE
            </Link>
            <Link href={ruHref} lang="ru" className={lang === "ru" ? "active" : undefined}>
              RU
            </Link>
            <Link href={enHref} lang="en" className={lang === "en" ? "active" : undefined}>
              EN
            </Link>
          </div>
          <Link href={contactHref} className="rf-pill rf-pill-outline rf-slide-btn rf-magnetic">
            <span className="lbl">
              <span>{lang === "ru" ? "Контакт" : lang === "en" ? "Contact" : "Kontakt"}</span>
            </span>
          </Link>
        </div>
      </header>

      {/* Floating Dark Navigation Drawer */}
      <div
        className={`rf-drawer-backdrop${menuOpen ? " open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="rf-drawer"
        ref={drawerRef}
        className={`rf-drawer${menuOpen ? " open" : ""}`}
        aria-label={lang === "ru" ? "Навигация" : lang === "en" ? "Navigation" : "Navigation"}
      >
        <div className="rf-drawer-top">
          <span style={{ fontFamily: "var(--rf-mono)", fontSize: 11, letterSpacing: "0.1em", color: "var(--rf-gray)" }}>
            {lang === "ru" ? "BRANDWERKX / МЕНЮ" : lang === "en" ? "BRANDWERKX / MENU" : "BRANDWERKX / MENÜ"}
          </span>
          <button
            type="button"
            className="rf-pill rf-pill-outline"
            style={{ height: 30, padding: "0 12px", display: "inline-flex" }}
            onClick={() => setMenuOpen(false)}
          >
            {lang === "ru" ? "Закрыть" : lang === "en" ? "Close" : "Schließen"}
          </button>
        </div>

        <nav className="rf-drawer-nav">
          {mainLinks.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? "is-active" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
              <span>{String(i + 1).padStart(2, "0")}</span>
            </Link>
          ))}
        </nav>

        <div className="rf-drawer-sub">
          {subLinks.map((s) => (
            <Link key={s.href} href={s.href} onClick={() => setMenuOpen(false)}>
              {s.label}
            </Link>
          ))}
        </div>

        <div className="rf-drawer-foot">
          <span>{lang === "ru" ? "Герецрид · вся Германия" : lang === "en" ? "Geretsried · Remote DE" : "Geretsried & bundesweit"}</span>
          <a href="tel:+491728471641" style={{ color: "#FFFFFF" }}>
            {lang === "ru" ? "+49 172 8471641" : "0172 8471641"}
          </a>
        </div>
      </aside>

      <main id="main" tabIndex={-1}>
        {children}
      </main>

      {/* WhatsApp FAB with page-specific context */}
      <a
        href={getWhatsAppUrl(pathname, lang)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === "ru" ? "Написать в WhatsApp" : lang === "en" ? "Message on WhatsApp" : "Per WhatsApp schreiben"}
        className="rf-wa-fab rf-magnetic"
      >
        <svg width="22" height="22" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d="M16 2C8.268 2 2 8.268 2 16c0 2.466.661 4.876 1.917 6.992L2 30l7.244-1.889A13.94 13.94 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.5a11.44 11.44 0 01-5.84-1.604l-.418-.25-4.3 1.12 1.15-4.18-.274-.43A11.46 11.46 0 014.5 16C4.5 9.596 9.596 4.5 16 4.5S27.5 9.596 27.5 16 22.404 27.5 16 27.5zm6.29-8.61c-.344-.172-2.035-1.003-2.35-1.118-.315-.115-.544-.172-.773.172-.229.344-.886 1.118-1.087 1.347-.2.229-.4.258-.744.086-.344-.172-1.452-.535-2.766-1.707-1.022-.912-1.713-2.037-1.913-2.381-.2-.344-.021-.53.15-.7.155-.154.344-.4.516-.6.172-.2.229-.344.344-.573.115-.229.057-.43-.029-.6-.086-.172-.773-1.864-1.059-2.552-.278-.668-.562-.578-.773-.588l-.658-.011c-.229 0-.6.086-.915.43-.315.344-1.2 1.175-1.2 2.867s1.228 3.326 1.4 3.555c.172.229 2.416 3.69 5.853 5.175.818.353 1.456.564 1.952.721.821.261 1.568.224 2.159.136.659-.099 2.035-.831 2.322-1.634.287-.803.287-1.491.2-1.634-.086-.143-.315-.229-.659-.4z" />
        </svg>
      </a>

      {/* Unified Multi-Page Footer */}
      <footer className="rf-footer">
        <div className="rf-container">
          <div className="rf-footer-grid">
            <div className="rf-footer-col">
              <Link href={homeHref} className="rf-logo" style={{ marginBottom: 14, display: "inline-flex" }}>
                BrandWerk<span>X</span>
              </Link>
              <p style={{ fontSize: 14, lineHeight: 1.6, maxWidth: 320, margin: 0 }}>
                {lang === "ru"
                  ? "Студия разработки сайтов в Германии на русском, немецком и английском. Стройка, логистика, переезды и локальный бизнес. От 1.500 € без НДС (§ 19 UStG)."
                  : lang === "en"
                  ? "Web design studio in Geretsried near Munich: custom websites for construction, logistics, moving and local businesses. Fixed price from €1,500."
                  : "Webdesign-Studio aus Geretsried bei München: Websites für Bau, Logistik, Umzug und lokale Betriebe. Gebaut für Google, Maps und ChatGPT. Ab 1.500 € pauschal."}
              </p>
            </div>

            <div className="rf-footer-col">
              <h3>{lang === "ru" ? "На русском (RU)" : "Deutsch & Branchen"}</h3>
              <ul>
                {lang === "ru" ? (
                  <>
                    <li><Link href="/ru">Разработка сайтов в Германии</Link></li>
                    <li><Link href="/ru/proekty">Реальные проекты</Link></li>
                    <li><Link href="/ru/sajt-dlya-stroitelnoj-firmy">Сайт для строительной фирмы</Link></li>
                    <li><Link href="/ru/sajt-dlya-logistiki-i-perevozok">Логистика и переезды</Link></li>
                    <li><Link href="/ru/sajt-dlya-salona-krasoty">Салон красоты и массаж</Link></li>
                    <li><Link href="/ru/ceny-i-pravila-v-germanii">Цены, Impressum и DSGVO</Link></li>
                  </>
                ) : (
                  <>
                    <li><Link href="/de/projekte">Projekte &amp; Referenzen</Link></li>
                    <li><Link href="/de/leistungen">Leistungen &amp; Preise</Link></li>
                    <li><Link href="/de/webdesign/handwerker">Website für Handwerker &amp; Bau</Link></li>
                    <li><Link href="/de/webdesign/logistik-und-transport">Logistik &amp; Transport</Link></li>
                    <li><Link href="/de/webdesign/umzugsunternehmen">Umzugsunternehmen</Link></li>
                    <li><Link href="/de/webdesign/geretsried">Webdesign Geretsried</Link></li>
                  </>
                )}
              </ul>
            </div>

            <div className="rf-footer-col">
              <h3>{lang === "ru" ? "Другие разделы" : "Sprachen & Themen"}</h3>
              <ul>
                {lang === "ru" ? (
                  <>
                    <li><Link href="/ru/kontakt">Связаться на русском</Link></li>
                    <li><Link href="/de" lang="de">Deutsch: BrandWerkX (DE)</Link></li>
                    <li><Link href="/en" lang="en">English: Web Design (EN)</Link></li>
                    <li><Link href="/de/loesungen">ИИ-ассистенты и автоматизация (DE)</Link></li>
                    <li><Link href="/de/webdesign/geretsried">Веб-дизайн Герецрид (DE)</Link></li>
                    <li><Link href="/de/webdesign/muenchen">Веб-дизайн Мюнхен (DE)</Link></li>
                  </>
                ) : (
                  <>
                    <li><Link href="/de" lang="de">Deutsch: BrandWerkX</Link></li>
                    <li><Link href="/ru" lang="ru">По-русски: Сайты в Германии</Link></li>
                    <li><Link href="/en" lang="en">English: Web Design</Link></li>
                    <li><Link href="/de/loesungen">KI &amp; Automatisierung</Link></li>
                    <li><Link href="/de/webdesign/oberland">Wolfratshausen &amp; Bad Tölz</Link></li>
                    <li><Link href="/de/webdesign/muenchen">Webdesign München</Link></li>
                  </>
                )}
              </ul>
            </div>

            <div className="rf-footer-col">
              <h3>{lang === "ru" ? "Контакты и право" : lang === "en" ? "Contact & legal" : "Kontakt & Recht"}</h3>
              <ul>
                <li><a href="tel:+491728471641">{lang === "ru" ? "+49 172 8471641" : "0172 8471641"}</a></li>
                <li><a href="mailto:brandwerkx@gmail.com">brandwerkx@gmail.com</a></li>
                <li><a href="https://t.me/brandwerkxy" target="_blank" rel="noopener noreferrer">Telegram @brandwerkxy</a></li>
                <li><a href="https://www.linkedin.com/in/zaur-hatuev-8559b91a1/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><Link href={lang === "en" ? "/en/impressum" : "/de/impressum"}>{lang === "ru" ? "Impressum (DE)" : lang === "en" ? "Legal Notice" : "Impressum"}</Link></li>
                <li><Link href={lang === "en" ? "/en/datenschutz" : "/de/datenschutz"}>{lang === "ru" ? "Datenschutz (DE)" : lang === "en" ? "Privacy Policy" : "Datenschutz"}</Link></li>
              </ul>
            </div>
          </div>

          <div className="rf-footer-bottom">
            <span>
              {lang === "ru"
                ? `© ${year} BrandWerkX | Заур Хатуев | Герецрид под Мюнхеном`
                : lang === "en"
                ? `© ${year} BrandWerkX | Zaur Hatuev | Geretsried near Munich`
                : `© ${year} BrandWerkX | Zaur Hatuev | Geretsried bei München`}
            </span>
            <span>Deutsch | По-русски | English</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
