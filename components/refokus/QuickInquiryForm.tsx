"use client";

import { useEffect, useRef, useState } from "react";
import { useFelderBehalten } from "../../lib/felder-behalten";
import Link from "../Link";
import OhneSkriptMeldung from "../OhneSkriptMeldung";

export default function QuickInquiryForm({
  lang,
  defaultTopic = "",
  headingLead,
  headingEm,
}: {
  lang: "de" | "ru" | "en";
  defaultTopic?: string;
  headingLead?: string;
  headingEm?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [source, setSource] = useState("");
  const [pkg, setPkg] = useState("standard");
  const [message, setMessage] = useState(defaultTopic ? `${defaultTopic}\n` : "");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ kind: "idle" | "ok" | "err"; text: string }>({ kind: "idle", text: "" });
  const lockRef = useRef(false);
  const openedAt = useRef(0); // seit wann die Seite offen ist, gemessen ohne die Uhr des Besuchers

  const formRef = useRef<HTMLFormElement>(null);
  const knopf = useRef<HTMLButtonElement>(null);

  const telefon = useRef<HTMLInputElement>(null);
  const [kontaktFehlt, setKontaktFehlt] = useState(false);

  useFelderBehalten(formRef);

  useEffect(() => {
    // Was jemand tippt, bevor das Programm der Seite geladen ist, bleibt stehen
    if (!formRef.current) return;
    const schon = new FormData(formRef.current);
    const hol = (feld: string) => String(schon.get(feld) ?? "");
    setName((a) => a || hol("name"));
    setPhone((a) => a || hol("phone"));
    setEmail((a) => a || hol("email"));
    setSource((a) => a || hol("source"));
    setMessage((a) => a || hol("message"));
    const paket = hol("package");
    if (paket) setPkg(paket);
  }, []);

  const t =
    lang === "ru"
      ? {
          titleLead: headingLead ?? "Обсудим ваш сайт",
          titleEm: headingEm ?? "по-русски",
          desc: "Работаю онлайн по всей Германии. Отвечаю лично в WhatsApp, по телефону или почте без посредников. Первая консультация бесплатна.",
          nameLbl: "Имя и компания *",
          namePh: "Ваше имя, фирма",
          phoneLbl: "WhatsApp / Телефон",
          phonePh: "+49 ...",
          emailLbl: "Эл. почта (e-mail)",
          emailPh: "info@firma.de",
          contactHint: "Укажите телефон/WhatsApp или e-mail, чтобы я мог ответить.",
          missingContact: "Пожалуйста, укажите номер телефона/WhatsApp или e-mail для связи.",
          srcLbl: "Как вы меня нашли?",
          srcPlaceholder: "Выберите (необязательно)",
          srcOptions: ["ChatGPT / ИИ-поиск", "Поиск Google", "Google Карты", "Рекомендация", "Telegram / Instagram", "Другое"],
          pkgLbl: "Что интересует",
          pkgOptions: [
            ["standard", "Сайт под ключ за 1.500\u00a0€"],
            ["multi", "Больше 10 страниц или несколько языков (цена после разговора)"],
            ["betreuung", "Сопровождение, SEO или профиль в Google"],
            ["unklar", "Нужна консультация"],
          ],
          msgLbl: "Коротко о задаче *",
          msgPh: "Сфера, город в Германии, нужные языки, есть ли уже сайт или домен",
          privacy: "Ваши данные я использую только для ответа. Подробнее в",
          privacyLink: "политике конфиденциальности",
          submit: "Отправить заявку",
          sending: "Отправляю…",
          ok: "Заявка отправлена. Обычно я отвечаю в течение 24 часов.",
          err: "Не удалось отправить. Напишите напрямую в WhatsApp +49 172 8471641 или на zaur@brandwerkx.de.",
          waHref: `https://wa.me/491728471641?text=${encodeURIComponent("Здравствуйте, Заур! Хочу обсудить сайт для бизнеса в Германии.")}`,
          waText: "WhatsApp: написать сразу",
          telText: "Телефон: +49 172 8471641",
        }
      : lang === "en"
      ? {
          titleLead: headingLead ?? "Let’s talk about your",
          titleEm: headingEm ?? "new website",
          desc: "No call center, no getting passed around. You talk directly with Zaur Hatuev in German, Russian or English.",
          nameLbl: "Name & business *",
          namePh: "Your name, company",
          phoneLbl: "WhatsApp / Phone",
          phonePh: "+49 ...",
          emailLbl: "Email",
          emailPh: "you@company.de",
          contactHint: "Provide your phone/WhatsApp or email so I can reply.",
          missingContact: "Please enter a phone number or email address so I can get back to you.",
          srcLbl: "How did you find me?",
          srcPlaceholder: "Please select (optional)",
          srcOptions: ["Google Search", "ChatGPT / AI Search", "Google Maps", "Recommendation", "Telegram / Social", "Other"],
          pkgLbl: "Project scope",
          pkgOptions: [
            ["standard", "Company website (€1,500 fixed)"],
            ["multi", "Larger or multilingual (fixed price after our call)"],
            ["betreuung", "SEO, Google Profile or ongoing care"],
            ["unklar", "Not sure yet"],
          ],
          msgLbl: "A few words about your project *",
          msgPh: "Industry, region, languages, current website if any",
          privacy: "I use your details only to reply to you. More in the",
          privacyLink: "Privacy Policy",
          submit: "Send an inquiry",
          sending: "Sending…",
          ok: "Message received. I usually get back to you within 24 hours.",
          err: "That didn’t work. Please message me on WhatsApp at +49 172 8471641 or write to zaur@brandwerkx.de.",
          waHref: `https://wa.me/491728471641?text=${encodeURIComponent("Hi Zaur, I would like to discuss a website project.")}`,
          waText: "WhatsApp: message directly",
          telText: "Phone: +49 172 8471641",
        }
      : {
          titleLead: headingLead ?? "Sprechen wir über deine",
          titleEm: headingEm ?? "neue Website",
          desc: "Du erreichst mich direkt, per Formular, Telefon oder WhatsApp, auf Deutsch, Russisch oder Englisch. Das Gespräch kostet nichts.",
          nameLbl: "Name & Betrieb *",
          namePh: "Dein Name, Firma",
          phoneLbl: "WhatsApp / Telefon",
          phonePh: "+49 ...",
          emailLbl: "E-Mail",
          emailPh: "deine@firma.de",
          contactHint: "Bitte Telefonnummer oder E-Mail angeben, damit ich antworten kann.",
          missingContact: "Bitte gib eine Telefonnummer oder E-Mail-Adresse an, damit ich mich melden kann.",
          srcLbl: "Wie hast du mich gefunden?",
          srcPlaceholder: "Bitte auswählen (optional)",
          srcOptions: ["Google-Suche", "ChatGPT / KI-Suche", "Google Maps", "Empfehlung", "Telegram / Instagram", "Weiß nicht mehr"],
          pkgLbl: "Umfang",
          pkgOptions: [
            ["standard", "Unternehmens-Website (1.500\u00a0€ pauschal)"],
            ["multi", "Größer oder mehrsprachig (Festpreis nach dem Gespräch)"],
            ["betreuung", "SEO, Google-Profil oder Betreuung"],
            ["unklar", "Noch offen / Erstgespräch"],
          ],
          msgLbl: "Kurz zum Projekt *",
          msgPh: "Branche, Region, gewünschte Sprachen, bestehende Website (falls vorhanden)",
          privacy: "Deine Angaben nutze ich nur, um dir zu antworten. Mehr in der",
          privacyLink: "Datenschutzerklärung",
          submit: "Anfrage absenden",
          sending: "Wird gesendet…",
          ok: "Nachricht angekommen. Ich melde mich in der Regel innerhalb von 24 Stunden.",
          err: "Senden fehlgeschlagen. Schreib direkt per WhatsApp an 0172 8471641 oder an zaur@brandwerkx.de.",
          waHref: `https://wa.me/491728471641?text=${encodeURIComponent("Hallo Zaur, ich interessiere mich für eine Website von BrandWerkX.")}`,
          waText: "WhatsApp: direkt schreiben",
          telText: "Telefon: 0172 8471641",
        };

  // ?package, ?thema, ?design, ?sent und ?error auswerten, genau wie /de/kontakt und /en/kontakt
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paket = (params.get("package") ?? "").toLowerCase();
    if (/multi|b2b/.test(paket)) setPkg("multi");
    else if (/seo|betreu|wart/.test(paket)) setPkg("betreuung");
    else if (paket === "unklar") setPkg("unklar");
    const thema = params.get("thema");
    const design = params.get("design");
    const wort = lang === "ru" ? ["Интересует", "Выбранный дизайн"] : lang === "en" ? ["Interested in", "Chosen design"] : ["Interesse an", "Gewähltes Design"];
    const notiz =
      thema && /^[\p{L}\p{N} .,&+/()-]{2,80}$/u.test(thema)
        ? `${wort[0]}: ${thema}\n\n`
        : design && /^[a-z0-9-]{2,60}$/i.test(design)
        ? `${wort[1]}: ${design}\n\n`
        : "";
    if (notiz) setMessage((alt) => alt || notiz);
    const gesendet = params.get("sent") === "1";
    if (gesendet || params.get("error") === "1") {
      setStatus(gesendet ? { kind: "ok", text: t.ok } : { kind: "err", text: t.err });
      formRef.current?.scrollIntoView({ block: "center" });
    }
  }, [lang, t.ok, t.err]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() && !email.trim()) {
      setStatus({ kind: "idle", text: "" });
      setKontaktFehlt(true);
      telefon.current?.focus();
      return;
    }
    if (lockRef.current) return;
    lockRef.current = true;
    setSubmitting(true);
    setStatus({ kind: "idle", text: "" });
    // Hängt das Netz, gibt es nach 20 Sekunden eine Antwort und den Knopf zurück
    const abbruch = new AbortController();
    const frist = setTimeout(() => abbruch.abort(), 20000);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        keepalive: true,
        signal: abbruch.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          source,
          package: pkg,
          message,
          website,
          dauer: Math.round(performance.now() - openedAt.current),
          lang,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string; error?: string };
      if (res.ok && data.success) {
        setStatus({ kind: "ok", text: data.message || t.ok });
        setName("");
        setPhone("");
        setEmail("");
        setSource("");
        setMessage("");
        openedAt.current = performance.now();
      } else {
        setStatus({ kind: "err", text: data.error || t.err });
      }
    } catch {
      setStatus({ kind: "err", text: t.err });
    } finally {
      clearTimeout(frist);
      lockRef.current = false;
      setSubmitting(false);
      // Der gesperrte Knopf hat den Fokus verloren: Tastatur und Vorleser bekommen ihn zurück
      setTimeout(() => { if (document.activeElement === document.body) knopf.current?.focus({ preventScroll: true }); }, 60);
    }
  };

  const de = lang === "de";
  return (
    <div className="rf-inquiry-panel" id="kontakt">
      <div>
        <h2>
          {t.titleLead} {t.titleEm}
        </h2>
        <p>{t.desc}</p>
        <ul className="wege">
          <li><a href={t.waHref} target="_blank" rel="noopener noreferrer">{t.waText}</a></li>
          <li><a href="tel:+491728471641">{t.telText}</a></li>
          <li><a href="mailto:zaur@brandwerkx.de">{lang === "ru" ? "Эл. почта" : de ? "E-Mail" : "Email"}: zaur@brandwerkx.de</a></li>
        </ul>
        <p className="wege-kanal">
          {/* Öffentlicher Kanal, kein Weg für Nachrichten */}
          <a href="https://t.me/brandwerkxy" target="_blank" rel="noopener noreferrer">{lang === "ru" ? "Telegram-канал" : de ? "Telegram-Kanal" : "Telegram channel"}</a>
        </p>
      </div>

      <form ref={formRef} className="rf-form" method="post" action="/api/contact" onSubmit={onSubmit} onChange={() => { if (status.kind === "ok") setStatus({ kind: "idle", text: "" }); }}>
        <input type="hidden" name="lang" value={lang} />
        <div aria-hidden="true" className="leer">
          <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" />
        </div>

        <div className="rf-field">
          <label htmlFor={`rf-name-${lang}`}>{t.nameLbl}</label>
          <input id={`rf-name-${lang}`} name="name" type="text" required minLength={2} maxLength={100} autoComplete="organization" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.namePh} />
        </div>
        <div className="rf-field">
          <label htmlFor={`rf-phone-${lang}`}>{t.phoneLbl}</label>
          <input id={`rf-phone-${lang}`} name="phone" type="tel" maxLength={40} autoComplete="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setKontaktFehlt(false); }} placeholder={t.phonePh} ref={telefon} aria-invalid={kontaktFehlt || undefined} aria-describedby={`rf-weg-${lang}`} />
          {kontaktFehlt && <p className="fehlt" role="alert">{t.missingContact}</p>}
        </div>
        <div className="rf-field">
          <label htmlFor={`rf-email-${lang}`}>{t.emailLbl}</label>
          <input id={`rf-email-${lang}`} name="email" type="email" maxLength={254} autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setKontaktFehlt(false); }} placeholder={t.emailPh} aria-invalid={kontaktFehlt || undefined} aria-describedby={`rf-weg-${lang}`} />
        </div>
        <div className="rf-field">
          <label htmlFor={`rf-src-${lang}`}>{t.srcLbl}</label>
          <select id={`rf-src-${lang}`} name="source" value={source} onChange={(e) => setSource(e.target.value)}>
            <option value="">{t.srcPlaceholder}</option>
            {t.srcOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <p className="hinweis" id={`rf-weg-${lang}`}>{t.contactHint}</p>
        <div className="rf-field full">
          <label htmlFor={`rf-pkg-${lang}`}>{t.pkgLbl}</label>
          <select id={`rf-pkg-${lang}`} name="package" value={pkg} onChange={(e) => setPkg(e.target.value)}>
            {t.pkgOptions.map(([val, label]) => (
              <option key={val} value={val}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="rf-field full">
          <label htmlFor={`rf-msg-${lang}`}>{t.msgLbl}</label>
          <textarea id={`rf-msg-${lang}`} name="message" rows={4} required minLength={10} maxLength={5000} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t.msgPh} />
        </div>

        <p className="hinweis">
          {t.privacy}{" "}
          {/* Normaler Link: So stehen die Angaben nach „Zurück“ noch im Formular */}
          <a href={`/${lang}/datenschutz`}>{t.privacyLink}</a>.
        </p>

        {status.kind === "idle" && <OhneSkriptMeldung lang={lang} ok={t.ok} fehler={t.err} okClass="full meldung gut" fehlerClass="full meldung fehler" />}
        <div className="full" role="status" aria-live="polite">
          {status.kind === "ok" && <p className="meldung gut">{status.text}</p>}
        </div>
        <div className="full" role="alert">
          {status.kind === "err" && <p className="meldung fehler">{status.text}</p>}
        </div>

        <div className="full">
          <button ref={knopf} type="submit" disabled={submitting} className="v3-btn v3-btn-accent">{submitting ? t.sending : t.submit}</button>
        </div>
      </form>
    </div>
  );
}
