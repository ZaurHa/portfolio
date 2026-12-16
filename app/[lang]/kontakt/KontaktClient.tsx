"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FadeInSection } from "../../../components/HomeAnimations";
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
  const [startedAt, setStartedAt] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const submittingRef = useRef(false);

  const sourceOptions = de
    ? ["Google-Suche", "ChatGPT / KI-Suche", "Google Maps", "Empfehlung", "Telegram / Instagram", "Weiß nicht mehr"]
    : ["Google Search", "ChatGPT / AI Search", "Google Maps", "Recommendation", "Telegram / Social", "Not sure"];

  useEffect(() => {
    setStartedAt(Date.now());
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
    else if (params.get("error") === "1") setStatus({ kind: "error", text: t.errorMsg });
  }, [t.successMsg, t.errorMsg, lang]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.phone.trim() && !formData.email.trim()) {
      setStatus({
        kind: "error",
        text: de
          ? "Bitte gib eine Telefonnummer oder E-Mail-Adresse an, damit ich mich melden kann."
          : "Please provide a phone number or email address so I can reply.",
      });
      return;
    }
    if (submittingRef.current) return;
    submittingRef.current = true;
    setIsSubmitting(true);
    setStatus({ kind: "idle" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          startedAt,
          lang,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { success?: boolean; message?: string; error?: string };
      if (response.ok && result.success) {
        setStatus({ kind: "success", text: result.message || t.successMsg });
        setFormData(EMPTY_FORM);
        setStartedAt(Date.now());
      } else {
        setStatus({ kind: "error", text: result.error || t.errorMsg });
      }
    } catch {
      setStatus({ kind: "error", text: t.errorMsg });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="kontakt-page">
      <section className="v3-hero v3-page-hero v3-kontakt-hero" data-glow>
        <div className="v3-page-hero-bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/bx-layers-3d.jpg" alt="" />
        </div>
        <div className="v3-wrap">
          <div className="v3-hero-top">
            <span className="v3-mono"><span className="v3-dot" />{t.eyebrow} · Geretsried</span>
            <span className="v3-mono v3-hide-sm"><b>{de ? "Antwort meist innerhalb 24 h" : "Reply usually within 24 h"}</b></span>
          </div>
          <h1 className="v3-h1 v3-h1-page">
            <span className="l">{de ? "Projekt" : "Request a"}</span>{" "}
            <span className="l"><span className="c">{de ? "anfragen" : "website"}</span></span>
          </h1>
          <div className="v3-page-hero-grid">
            <p className="v3-lead">{t.heroDesc}</p>
            <div className="v3-cta-row v3-cta-end">
              <a href="tel:+491728471641" className="v3-btn v3-btn-accent">0172 8471641</a>
              <a href="https://wa.me/491728471641" target="_blank" rel="noopener noreferrer" className="v3-btn v3-btn-ghost">WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <div className="kontakt-grid section-wrap">
        <FadeInSection>
          <div className="kontakt-form-wrap">
            <h2 className="kontakt-form-title">{t.formTitle}</h2>

            <div role="status" aria-live="polite">
              {status.kind === "success" && (
                <div className="form-status form-success">{status.text}</div>
              )}
            </div>
            <div role="alert">
              {status.kind === "error" && (
                <div className="form-status form-error">{status.text}</div>
              )}
            </div>

            <form method="post" action="/api/contact" onSubmit={handleSubmit} className="contact-form">
              <input type="hidden" name="lang" value={lang} />
              <input type="hidden" name="startedAt" value={startedAt ? String(startedAt) : ""} />

              <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
                <label htmlFor="contact-website">{t.honeypotLabel}</label>
                <input type="text" id="contact-website" name="website" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">{t.labelName}</label>
                  <input type="text" id="contact-name" name="name" value={formData.name} onChange={handleChange} required minLength={2} maxLength={100} autoComplete="name" className="form-input" placeholder={t.placeholderName} />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-phone" className="form-label">
                    {de ? "Telefon / WhatsApp" : "Phone / WhatsApp"}
                  </label>
                  <input type="tel" id="contact-phone" name="phone" value={formData.phone} onChange={handleChange} maxLength={40} autoComplete="tel" className="form-input" placeholder={t.placeholderPhone} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    {de ? "E-Mail" : "Email"}
                  </label>
                  <input type="email" id="contact-email" name="email" value={formData.email} onChange={handleChange} autoComplete="email" className="form-input" placeholder={t.placeholderEmail} />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-source" className="form-label">
                    {de ? "Wie hast du mich gefunden?" : "How did you find me?"}
                  </label>
                  <select id="contact-source" name="source" value={formData.source} onChange={handleChange} className="form-input">
                    <option value="">{de ? "Bitte auswählen (optional)" : "Please select (optional)"}</option>
                    {sourceOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>
              <p style={{ fontSize: "0.82rem", opacity: 0.7, margin: "-8px 0 0" }}>
                {de ? "Bitte Telefonnummer oder E-Mail angeben, damit ich antworten kann." : "Please provide your phone number or email so I can reply."}
              </p>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-package" className="form-label">{t.labelPackage}</label>
                  <select id="contact-package" name="package" value={formData.package} onChange={handleChange} className="form-input">
                    <option value="">{t.selectPackage}</option>
                    <option value="standard">{t.packageMuster}</option>
                    <option value="multi">{t.packageCustom}</option>
                    <option value="betreuung">{t.packageSeo}</option>
                    <option value="unklar">{t.packageUnklar}</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="contact-currentSite" className="form-label">
                    {de ? "Jetzige Website (optional)" : "Current website (optional)"}
                  </label>
                  <input type="text" id="contact-currentSite" name="currentSite" value={formData.currentSite} onChange={handleChange} maxLength={200} className="form-input" placeholder="https://..." />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">{t.labelMessage}</label>
                <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} required minLength={10} maxLength={5000} className="form-input form-textarea" placeholder={t.placeholderMessage} />
              </div>

              <p style={{ fontSize: "0.85rem", opacity: 0.75, margin: 0 }}>
                {t.privacyBefore}
                <Link href={`/${lang}/datenschutz`} style={{ color: "#B4AEFF", textDecoration: "underline" }}>{t.privacyLink}</Link>
                {t.privacyAfter}
              </p>

              <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className="cta-btn-primary w-full justify-center" data-magnet>
                {isSubmitting ? t.submitting : t.submit}
              </button>
            </form>
          </div>
        </FadeInSection>

        <FadeInSection delay={150}>
          <div className="kontakt-sidebar">
            <div className="kontakt-info-card" data-tilt="glanz">
              <h3 className="kontakt-info-title">{t.directContact}</h3>
              <div className="kontakt-info-links">
                <a href="https://wa.me/491728471641" target="_blank" rel="noopener noreferrer" className="kontakt-info-link">
                  <div>
                    <div className="kontakt-info-link-label">WhatsApp</div>
                    <div className="kontakt-info-link-value">{de ? "Direkt schreiben →" : "Message directly →"}</div>
                  </div>
                </a>
                <a href="tel:+491728471641" className="kontakt-info-link">
                  <div>
                    <div className="kontakt-info-link-label">{de ? "Telefon" : "Phone"}</div>
                    <div className="kontakt-info-link-value">0172 8471641</div>
                  </div>
                </a>
                <a href="mailto:brandwerkx@gmail.com" className="kontakt-info-link">
                  <div>
                    <div className="kontakt-info-link-label">E-Mail</div>
                    <div className="kontakt-info-link-value">brandwerkx@gmail.com</div>
                  </div>
                </a>
                <a href="https://t.me/brandwerkxy" target="_blank" rel="noopener noreferrer" className="kontakt-info-link">
                  <div>
                    <div className="kontakt-info-link-label">Telegram</div>
                    <div className="kontakt-info-link-value">@brandwerkxy</div>
                  </div>
                </a>
                <a href="https://www.linkedin.com/in/zaur-hatuev-8559b91a1/" target="_blank" rel="noopener noreferrer" className="kontakt-info-link">
                  <div>
                    <div className="kontakt-info-link-label">LinkedIn</div>
                    <div className="kontakt-info-link-value">Zaur Hatuev</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="kontakt-info-card" data-tilt="glanz">
              <h3 className="kontakt-info-title">{t.responseTime}</h3>
              <p className="kontakt-info-text">{t.responseDesc}</p>
              <div className="kontakt-hours">
                <div className="kontakt-hour"><span className="kontakt-dot" />{t.hours1}</div>
                <div className="kontakt-hour"><span className="kontakt-dot" />{t.hours2}</div>
              </div>
            </div>

            <div className="kontakt-info-card" data-tilt="glanz">
              <h3 className="kontakt-info-title">{t.nextSteps}</h3>
              <ol className="kontakt-steps">
                <li><span className="kontakt-step-num">1</span>{t.step1}</li>
                <li><span className="kontakt-step-num">2</span>{t.step2}</li>
                <li><span className="kontakt-step-num">3</span>{t.step3}</li>
                <li><span className="kontakt-step-num">4</span>{t.step4}</li>
              </ol>
            </div>
          </div>
        </FadeInSection>
      </div>
    </div>
  );
}
