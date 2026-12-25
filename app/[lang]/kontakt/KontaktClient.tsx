"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "../../../components/Link";
import PageHero from "../../../components/v3/PageHero";
import OhneSkriptMeldung, { ANGABEN_FEHLEN } from "../../../components/OhneSkriptMeldung";
import { useFelderBehalten } from "../../../lib/felder-behalten";
import type { Dictionary, Locale } from "../../../lib/i18n";

type PackageKey = "standard" | "multi" | "betreuung" | "unklar";
type FormState = {
  name: string;
  email: string;
  phone: string;
  package: PackageKey | "";
  source: string;
  currentSite: string;
  message: string;
  website: string;
};
type Status = { kind: "idle" } | { kind: "success"; text: string } | { kind: "error"; text: string };

const EMPTY_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  package: "",
  source: "",
  currentSite: "",
  message: "",
  website: "",
};

function normalizePackage(raw: string | null): PackageKey | "" {
  if (!raw) return "";
  const v = raw.toLowerCase();
  if (v.includes("multi") || v.includes("b2b")) return "multi";
  if (v.includes("seo") || v.includes("betreu") || v.includes("wart")) return "betreuung";
  if (v.includes("standard") || v.includes("custom") || v.includes("muster")) return "standard";
  if (v === "unklar") return "unklar";
  return "";
}

export default function KontaktClient({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.contact;
  const de = lang === "de";
  const [formData, setFormData] = useState<FormState>(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [kontaktFehlt, setKontaktFehlt] = useState(false);
  const telefon = useRef<HTMLInputElement>(null);
  const formular = useRef<HTMLFormElement>(null);
  const knopf = useRef<HTMLButtonElement>(null);
  const submittingRef = useRef(false);
  const openedAt = useRef(0); // seit wann die Seite offen ist, gemessen ohne die Uhr des Besuchers

  const sourceOptions = de
    ? ["Google-Suche", "ChatGPT / KI-Suche", "Google Maps", "Empfehlung", "Telegram / Instagram", "Weiß nicht mehr"]
    : ["Google Search", "ChatGPT / AI Search", "Google Maps", "Recommendation", "Telegram / Social", "Not sure"];

  useFelderBehalten(formular);

  // Was jemand tippt, bevor das Programm der Seite geladen ist, bleibt stehen
  useEffect(() => {
    if (!formular.current) return;
    const schon = new FormData(formular.current);
    setFormData((alt) => {
      const neu: Record<string, string> = { ...alt };
      for (const k of Object.keys(neu)) {
        const w = schon.get(k);
        if (!neu[k] && typeof w === "string") neu[k] = w;
      }
      return neu as unknown as FormState;
    });
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pkg = normalizePackage(params.get("package"));
    if (pkg) setFormData((prev) => ({ ...prev, package: pkg }));
    const thema = params.get("thema");
    if (thema && /^[A-Za-z0-9ÄÖÜäöüß .,&+/()-]{2,80}$/.test(thema)) {
      const note = lang === "en" ? `Interested in: ${thema}\n\n` : `Interesse an: ${thema}\n\n`;
      setFormData((prev) => (prev.message ? prev : { ...prev, message: note }));
    }
    const design = params.get("design");
    if (design && /^[a-z0-9-]{2,60}$/i.test(design)) {
      const note = lang === "en" ? `Chosen design: ${design}\n\n` : `Gewähltes Design: ${design}\n\n`;
      setFormData((prev) => (prev.message ? prev : { ...prev, message: note }));
    }
    if (params.get("sent") === "1") setStatus({ kind: "success", text: t.successMsg });
    else if (params.get("error") === "angaben") setStatus({ kind: "error", text: ANGABEN_FEHLEN[lang === "en" ? "en" : "de"] });
    else if (params.get("error")) setStatus({ kind: "error", text: t.errorMsg });
  }, [t.successMsg, t.errorMsg, lang]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.phone.trim() && !formData.email.trim()) {
      setStatus({ kind: "idle" });
      setKontaktFehlt(true);
      telefon.current?.focus();
      return;
    }
    if (submittingRef.current) return;
    submittingRef.current = true;
    setIsSubmitting(true);
    setStatus({ kind: "idle" });
    // Hängt das Netz, gibt es nach 20 Sekunden eine Antwort und den Knopf zurück
    const abbruch = new AbortController();
    const frist = setTimeout(() => abbruch.abort(), 20000);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        keepalive: true,
        signal: abbruch.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          dauer: Math.round(performance.now() - openedAt.current),
          lang,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { success?: boolean; message?: string; error?: string };
      if (response.ok && result.success) {
        setStatus({ kind: "success", text: result.message || t.successMsg });
        setFormData(EMPTY_FORM);
        openedAt.current = performance.now();
      } else {
        setStatus({ kind: "error", text: result.error || t.errorMsg });
      }
    } catch {
      setStatus({ kind: "error", text: t.errorMsg });
    } finally {
      clearTimeout(frist);
      submittingRef.current = false;
      setIsSubmitting(false);
      // Der gesperrte Knopf hat den Fokus verloren: Tastatur und Vorleser bekommen ihn zurück
      setTimeout(() => { if (document.activeElement === document.body) knopf.current?.focus({ preventScroll: true }); }, 60);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (e.target.name === "phone" || e.target.name === "email") setKontaktFehlt(false);
    if (status.kind === "success") setStatus({ kind: "idle" }); // wer weiterschreibt, liest nicht mehr „angekommen“
  };

  return (
    <div className="v3">
      <PageHero
        meta={`${t.eyebrow} · Geretsried`}
        metaRight={de ? "Antwort meist innerhalb von 24\u00a0Stunden" : "I usually reply within 24 hours"}
        title={<><span className="l">{de ? "Projekt" : "Request a"}</span>{" "}<span className="l">{de ? "anfragen" : "website"}</span></>}
        lead={t.heroDesc}
        actions={
          <>
            <a href="https://wa.me/491728471641" target="_blank" rel="noopener noreferrer" className="v3-btn v3-btn-accent">{de ? "WhatsApp schreiben" : "Message me on WhatsApp"}</a>
            <a href="tel:+491728471641" className="v3-btn v3-btn-ghost">{de ? "0172 8471641" : "+49 172 8471641"}</a>
          </>
        }
      />

      <section className="v3-sec" aria-labelledby="h-formular">
        <div className="v3-wrap kontakt-grid">
          <div>
            <h2 id="h-formular">{t.formTitle}</h2>

            {status.kind === "idle" && <OhneSkriptMeldung lang={lang === "en" ? "en" : "de"} ok={t.successMsg} fehler={t.errorMsg} okClass="meldung gut" fehlerClass="meldung fehler" />}
            <form ref={formular} method="post" action="/api/contact" onSubmit={handleSubmit} className="rf-form">
              <input type="hidden" name="lang" value={lang} />

              <div aria-hidden="true" className="leer">
                <label htmlFor="contact-website">{t.honeypotLabel}</label>
                <input type="text" id="contact-website" name="website" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
              </div>

              <div className="rf-field full">
                  <label htmlFor="contact-name">{t.labelName}</label>
                  <input type="text" id="contact-name" name="name" value={formData.name} onChange={handleChange} required minLength={2} maxLength={100} autoComplete="name" placeholder={t.placeholderName} />
                </div>
              <div className="rf-field">
                  <label htmlFor="contact-phone">
                    {de ? "Telefon oder WhatsApp" : "Phone or WhatsApp"}
                  </label>
                  <input ref={telefon} type="tel" id="contact-phone" name="phone" value={formData.phone} onChange={handleChange} maxLength={40} autoComplete="tel" placeholder={t.placeholderPhone} aria-invalid={kontaktFehlt || undefined} aria-describedby="contact-weg" />
                  {kontaktFehlt && <p className="fehlt" role="alert">{de ? "Bitte gib eine Telefonnummer oder eine E-Mail-Adresse an, damit ich antworten kann." : "Please add a phone number or an email address so I can reply."}</p>}
                </div>

              <div className="rf-field">
                  <label htmlFor="contact-email">
                    {de ? "E-Mail" : "Email"}
                  </label>
                  <input type="email" id="contact-email" name="email" value={formData.email} onChange={handleChange} autoComplete="email" placeholder={t.placeholderEmail} aria-invalid={kontaktFehlt || undefined} aria-describedby="contact-weg" />
                </div>
              <p className="hinweis" id="contact-weg">{de ? "Telefon oder E-Mail, eins von beiden reicht." : "Phone or email, either one is fine."}</p>

              <div className="rf-field full">
                <label htmlFor="contact-message">{t.labelMessage}</label>
                <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} required minLength={10} maxLength={5000} rows={6} placeholder={t.placeholderMessage} />
              </div>

              <div className="rf-field">
                  <label htmlFor="contact-package">{t.labelPackage}{de ? " (freiwillig)" : " (optional)"}</label>
                  <select id="contact-package" name="package" value={formData.package} onChange={handleChange}>
                    <option value="">{t.selectPackage}</option>
                    <option value="standard">{t.packageMuster}</option>
                    <option value="multi">{t.packageCustom}</option>
                    <option value="betreuung">{t.packageSeo}</option>
                    <option value="unklar">{t.packageUnklar}</option>
                  </select>
                </div>
              <div className="rf-field">
                  <label htmlFor="contact-currentSite">
                    {de ? "Jetzige Website (freiwillig)" : "Current website (optional)"}
                  </label>
                  <input type="text" id="contact-currentSite" name="currentSite" value={formData.currentSite} onChange={handleChange} maxLength={200} placeholder="https://..." />
                </div>
              <p className="hinweis">{de ? "Alle Preise sind Endpreise, nach §\u00a019\u00a0UStG ohne Umsatzsteuer." : "All prices are final. No German VAT is added (§\u00a019\u00a0UStG)."}</p>
              <div className="rf-field full">
                  <label htmlFor="contact-source">
                    {de ? "Wie hast du mich gefunden? (freiwillig)" : "How did you find me? (optional)"}
                  </label>
                  <select id="contact-source" name="source" value={formData.source} onChange={handleChange}>
                    <option value="">{de ? "Bitte auswählen" : "Please select"}</option>
                    {sourceOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

              <p className="hinweis">
                {t.privacyBefore}
                {/* Normaler Link: So stehen die Angaben nach „Zurück“ noch im Formular */}
                <a href={`/${lang}/datenschutz`}>{t.privacyLink}</a>
                {t.privacyAfter}
              </p>

              <div className="full" role="status" aria-live="polite">
                {status.kind === "success" && <p className="meldung gut">{status.text}</p>}
              </div>
              <div className="full" role="alert">
                {status.kind === "error" && <p className="meldung fehler">{status.text}</p>}
              </div>

              <div className="full">
                <button ref={knopf} type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className="v3-btn v3-btn-accent">{isSubmitting ? t.submitting : t.submit}</button>
              </div>
            </form>
          </div>

          <div className="kontakt-seite">
            <div>
              <Image className="kontakt-bild" src="/images/zaur-portrait-2026.webp" alt={de ? "Zaur Hatuev, Webdesigner aus Geretsried" : "Zaur Hatuev, web designer from Geretsried"} width={768} height={960} />
              <h3>{t.directContact}</h3>
              <ul className="wege">
                <li><a href="https://wa.me/491728471641" target="_blank" rel="noopener noreferrer">{de ? "WhatsApp schreiben" : "Message me on WhatsApp"}</a></li>
                <li><a href="tel:+491728471641">{de ? "0172 8471641" : "+49 172 8471641"}</a></li>
                <li><a href="mailto:zaur@brandwerkx.de">zaur@brandwerkx.de</a></li>
              </ul>
              <p className="wege-kanal">
                <a href="https://www.linkedin.com/in/zaur-hatuev-8559b91a1/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                {/* Öffentlicher Kanal, kein Weg für Nachrichten */}
                <a href="https://t.me/brandwerkxy" target="_blank" rel="noopener noreferrer">{de ? "Telegram-Kanal" : "Telegram channel"}</a>
              </p>
            </div>
            <div>
              <h3>{t.responseTime}</h3>
              <p>{t.responseDesc}</p>
              <p>{t.hours1}<br />{t.hours2}</p>
            </div>
            <div>
              <h3>{t.nextSteps}</h3>
              <ol>{[t.step1, t.step2, t.step3, t.step4].map((x) => <li key={x}>{x}</li>)}</ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
