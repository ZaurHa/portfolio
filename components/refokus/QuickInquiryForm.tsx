"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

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
  const [startedAt, setStartedAt] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ kind: "idle" | "ok" | "err"; text: string }>({ kind: "idle", text: "" });
  const lockRef = useRef(false);

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  const t =
    lang === "ru"
      ? {
          eyebrow: "Прямая связь /",
          titleLead: headingLead ?? "Обсудим ваш сайт",
          titleEm: headingEm ?? "на русском языке",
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
            ["standard", "Сайт компании под ключ (от 1.500 €)"],
            ["multi", "Мультиязычный / крупный B2B-сайт (от 2.500 €)"],
            ["betreuung", "SEO, профиль в Google или сопровождение"],
            ["unklar", "Нужна консультация"],
          ],
          msgLbl: "Коротко о задаче *",
          msgPh: "Сфера, город в Германии, нужные языки, есть ли уже сайт или домен",
          privacy: "Отправляя форму, вы соглашаетесь на обработку данных для ответа. Подробнее:",
          privacyLink: "Datenschutz (DE)",
          submit: "Отправить заявку",
          sending: "Отправляю…",
          ok: "Заявка отправлена. Я свяжусь с вами в течение 24 часов.",
          err: "Не удалось отправить. Напишите напрямую в WhatsApp +49 172 8471641 или на brandwerkx@gmail.com.",
          waHref: `https://wa.me/491728471641?text=${encodeURIComponent("Здравствуйте, Заур! Хочу обсудить сайт для бизнеса в Германии.")}`,
          waText: "WhatsApp: написать сразу →",
          telText: "Телефон: +49 172 8471641",
        }
      : lang === "en"
      ? {
          eyebrow: "Direct contact /",
          titleLead: headingLead ?? "Let us talk about your",
          titleEm: headingEm ?? "new website",
          desc: "No call centre, no handover to junior staff. You talk directly with Zaur Hatuev in German, Russian or English.",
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
            ["standard", "Company website (from €1,500 fixed)"],
            ["multi", "Multilingual / B2B platform"],
            ["betreuung", "SEO, Google Profile or ongoing care"],
            ["unklar", "Not sure yet"],
          ],
          msgLbl: "Briefly about your project *",
          msgPh: "Industry, region, languages, current website if any",
          privacy: "By submitting, your data is used solely to reply to your inquiry. Details:",
          privacyLink: "Privacy Policy",
          submit: "Send inquiry",
          sending: "Sending…",
          ok: "Message received. I will get back to you within 24 hours.",
          err: "Could not send. Please message WhatsApp +49 172 8471641 or brandwerkx@gmail.com directly.",
          waHref: `https://wa.me/491728471641?text=${encodeURIComponent("Hi Zaur, I would like to discuss a website project.")}`,
          waText: "WhatsApp: message directly →",
          telText: "Phone: +49 172 8471641",
        }
      : {
          eyebrow: "Direkter Kontakt /",
          titleLead: headingLead ?? "Sprechen wir über deine",
          titleEm: headingEm ?? "neue Website",
          desc: "Kein Callcenter, kein Weiterreichen. Du erreichst mich direkt per Formular, Telefon oder WhatsApp auf Deutsch und Russisch.",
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
            ["standard", "Unternehmens-Website (ab 1.500 € pauschal)"],
            ["multi", "Mehrsprachige / B2B-Website"],
            ["betreuung", "SEO, Google-Profil oder Betreuung"],
            ["unklar", "Noch offen / Erstgespräch"],
          ],
          msgLbl: "Kurz zum Projekt *",
          msgPh: "Branche, Region, gewünschte Sprachen, bestehende Website (falls vorhanden)",
          privacy: "Deine Angaben nutze ich nur zur Bearbeitung deiner Anfrage. Mehr in der",
          privacyLink: "Datenschutzerklärung",
          submit: "Anfrage absenden",
          sending: "Wird gesendet…",
          ok: "Anfrage angekommen. Ich melde mich innerhalb von 24 Stunden.",
          err: "Senden fehlgeschlagen. Schreib direkt per WhatsApp an 0172 8471641 oder an brandwerkx@gmail.com.",
          waHref: `https://wa.me/491728471641?text=${encodeURIComponent("Hallo Zaur, ich interessiere mich für eine Website von BrandWerkX.")}`,
          waText: "WhatsApp: direkt schreiben →",
          telText: "Telefon: 0172 8471641",
        };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() && !email.trim()) {
      setStatus({ kind: "err", text: t.missingContact });
      return;
    }
    if (lockRef.current) return;
    lockRef.current = true;
    setSubmitting(true);
    setStatus({ kind: "idle", text: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          source,
          package: pkg,
          message,
          website,
          startedAt,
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
        setStartedAt(Date.now());
      } else {
        setStatus({ kind: "err", text: data.error || t.err });
      }
    } catch {
      setStatus({ kind: "err", text: t.err });
    } finally {
      lockRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <div className="rf-inquiry-panel" id="kontakt" data-rf-reveal>
      <div>
        <div className="rf-eyebrow">{t.eyebrow}</div>
        <h2 className="rf-serif-h2" style={{ fontSize: "clamp(26px, 2.9vw, 40px)" }}>
          {t.titleLead} <em>{t.titleEm}</em>
        </h2>
        <p style={{ marginTop: 16, color: "var(--rf-gray)", fontSize: 15, lineHeight: 1.6 }}>{t.desc}</p>
        <div
          style={{
            marginTop: 24,
            fontFamily: "var(--rf-mono)",
            fontSize: 13,
            color: "var(--rf-white)",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <a href={t.waHref} target="_blank" rel="noopener noreferrer" style={{ color: "#B4AEFF" }}>
            {t.waText}
          </a>
          <a href="tel:+491728471641" style={{ color: "#FFFFFF" }}>
            {t.telText}
          </a>
          <a href="https://t.me/brandwerkxy" target="_blank" rel="noopener noreferrer" style={{ color: "var(--rf-gray)" }}>
            Telegram: @brandwerkxy
          </a>
          <a href="mailto:brandwerkx@gmail.com" style={{ color: "var(--rf-gray)" }}>
            {lang === "ru" ? "Эл. почта: brandwerkx@gmail.com" : "E-Mail: brandwerkx@gmail.com"}
          </a>
        </div>
      </div>

      <form className="rf-form" method="post" action="/api/contact" onSubmit={onSubmit}>
        <input type="hidden" name="lang" value={lang} />
        <input type="hidden" name="startedAt" value={startedAt ? String(startedAt) : ""} />
        <div aria-hidden="true" style={{ position: "absolute", left: -10000, width: 1, height: 1, overflow: "hidden" }}>
          <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" />
        </div>

        <div className="rf-field">
          <label htmlFor={`rf-name-${lang}`}>{t.nameLbl}</label>
          <input id={`rf-name-${lang}`} name="name" type="text" required minLength={2} maxLength={100} value={name} onChange={(e) => setName(e.target.value)} placeholder={t.namePh} />
        </div>
        <div className="rf-field">
          <label htmlFor={`rf-phone-${lang}`}>{t.phoneLbl}</label>
          <input id={`rf-phone-${lang}`} name="phone" type="tel" maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t.phonePh} />
        </div>
        <div className="rf-field">
          <label htmlFor={`rf-email-${lang}`}>{t.emailLbl}</label>
          <input id={`rf-email-${lang}`} name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.emailPh} />
        </div>
        <div className="rf-field full" style={{ fontSize: 12, color: "var(--rf-gray)", marginTop: -6 }}>
          {t.contactHint}
        </div>
        <div className="rf-field full">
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
          <textarea id={`rf-msg-${lang}`} name="message" rows={3} required minLength={10} maxLength={5000} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t.msgPh} />
        </div>

        {status.kind === "ok" && (
          <div className="rf-field full">
            <div className="rf-status-ok" role="status" aria-live="polite">
              {status.text}
            </div>
          </div>
        )}
        {status.kind === "err" && (
          <div className="rf-field full">
            <div className="rf-status-err" role="alert">
              {status.text}
            </div>
          </div>
        )}

        <div className="rf-field full" style={{ fontSize: 12, color: "var(--rf-gray)" }}>
          {t.privacy}{" "}
          <Link href={lang === "en" ? "/en/datenschutz" : "/de/datenschutz"} style={{ color: "#B4AEFF", textDecoration: "underline" }}>
            {t.privacyLink}
          </Link>
          .
        </div>

        <div className="rf-field full" style={{ flexDirection: "row", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <button type="submit" disabled={submitting} className="rf-btn-primary rf-slide-btn rf-magnetic">
            <span className="lbl">
              <span>{submitting ? t.sending : t.submit}</span>
            </span>
            <span className="arr">→</span>
          </button>
          <a
            href={t.waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rf-pill rf-pill-outline rf-magnetic"
            style={{ height: 44, padding: "0 20px", display: "inline-flex" }}
          >
            WhatsApp
          </a>
          <a href="tel:+491728471641" className="rf-pill rf-pill-outline rf-magnetic" style={{ height: 44, padding: "0 20px", display: "inline-flex" }}>
            {lang === "ru" ? "+49 172 8471641" : "0172 8471641"}
          </a>
        </div>
      </form>
    </div>
  );
}
