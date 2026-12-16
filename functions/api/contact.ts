/**
 * Cloudflare Pages Function: POST /api/contact
 * Verschickt Kontaktanfragen über die Resend-API (DE, RU, EN).
 * Secret RESEND_API_KEY im Cloudflare-Projekt setzen (Settings → Variables and Secrets).
 */

const logoUrl = 'https://brandwerkx.de/images/brandwerkxweiss.webp';
const siteUrl = 'https://brandwerkx.de';
const githubUrl = 'https://github.com/ZaurHa';
const accent = '#5247FF';
const accentSoft = '#B4AEFF';
const dark = '#0F1215';

type Lang = 'de' | 'en' | 'ru';
type PackageKey = 'standard' | 'multi' | 'betreuung' | 'muster' | 'custom' | 'seo' | 'unklar';

const PACKAGE_LABELS: Record<PackageKey, string> = {
  standard: 'Unternehmens-Website (ab 1.500 € pauschal)',
  multi: 'Mehrsprachige / B2B-Website (nach Erstgespräch)',
  betreuung: 'Betreuung, SEO & Google-Profil (ab 69 €/Monat)',
  muster: 'Design-Vorlage / Schnellstart',
  custom: 'Individuelle Website (ab 1.500 € pauschal)',
  seo: 'SEO & Wartung (ab 69 €/Monat)',
  unklar: 'Noch offen / Erstgespräch',
};

type MailData = {
  name: string;
  email: string;
  phone: string;
  pkg: PackageKey | '';
  source: string;
  currentSite: string;
  message: string;
  lang: Lang;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeMultiline(value: string): string {
  return escapeHtml(value).replace(/\r\n|\r|\n/g, '<br>');
}

function adminMailHtml({ name, email, phone, pkg, source, currentSite, message, lang }: MailData) {
  const n = escapeHtml(name);
  const e = escapeHtml(email);
  const p = escapeHtml(phone);
  const s = escapeHtml(source);
  const cs = escapeHtml(currentSite);
  const telHref = escapeHtml(phone.replace(/[^\d+]/g, ''));
  return `
  <body style="background:${dark};color:#fff;font-family:Inter,Arial,sans-serif;padding:0;margin:0;">
    <div style="max-width:540px;margin:0 auto;background:${dark};border-radius:16px;overflow:hidden;border:1px solid #262b35;">
      <div style="padding:32px 32px 16px 32px;text-align:center;">
        <img src="${logoUrl}" alt="BrandWerkX" style="width:120px;margin-bottom:18px;"/>
        <h1 style="color:${accentSoft};font-size:1.45rem;margin:0 0 8px 0;">Neue Anfrage über BrandWerkX (${lang.toUpperCase()})</h1>
        ${s ? `<div style="display:inline-block;padding:5px 12px;border-radius:999px;background:#1B183B;color:${accentSoft};font-size:0.9rem;">Quelle: <b>${s}</b></div>` : ''}
      </div>
      <div style="padding:0 32px 24px 32px;">
        <div style="background:#161A20;border-radius:12px;padding:18px 20px;margin-bottom:16px;">
          <div style="font-size:1.05rem;color:${accentSoft};font-weight:600;margin-bottom:8px;">Kontaktdaten</div>
          <div style="margin-bottom:4px;"><b>Name:</b> ${n}</div>
          ${e ? `<div style="margin-bottom:4px;"><b>E-Mail:</b> <a href="mailto:${e}" style="color:${accentSoft};text-decoration:none;">${e}</a></div>` : ''}
          ${p ? `<div style="margin-bottom:4px;"><b>Telefon / WhatsApp:</b> <a href="tel:${telHref}" style="color:${accentSoft};text-decoration:none;">${p}</a></div>` : ''}
          ${cs ? `<div style="margin-bottom:4px;"><b>Jetzige Website:</b> ${cs}</div>` : ''}
          ${s ? `<div style="margin-bottom:4px;"><b>Gefunden über:</b> ${s}</div>` : ''}
        </div>
        <div style="background:#161A20;border-radius:12px;padding:18px 20px;margin-bottom:16px;">
          <div style="font-size:1.05rem;color:${accentSoft};font-weight:600;margin-bottom:8px;">Projektdetails</div>
          ${pkg ? `<div style="margin-bottom:8px;"><b>Umfang:</b> ${escapeHtml(PACKAGE_LABELS[pkg])}</div>` : ''}
          <div style="margin-bottom:6px;"><b>Nachricht:</b></div>
          <div style="background:#0B0E13;border-radius:8px;padding:12px 14px;color:#e6e8ee;line-height:1.5;">${escapeMultiline(message)}</div>
        </div>
        ${e ? `<div style="text-align:center;margin-top:24px;"><a href="mailto:${e}" style="display:inline-block;background:${accent};color:#fff;font-weight:600;padding:12px 26px;border-radius:999px;text-decoration:none;">Direkt antworten</a></div>` : ''}
      </div>
      <div style="background:#0B0E13;padding:20px 32px;text-align:center;border-top:1px solid #232732;">
        <a href="${siteUrl}" style="color:${accentSoft};text-decoration:none;font-weight:600;">brandwerkx.de</a> &nbsp;|&nbsp; <a href="${githubUrl}" style="color:${accentSoft};text-decoration:none;">GitHub</a>
      </div>
    </div>
  </body>
  `;
}

function customerMailHtml(firstName: string, lang: Lang) {
  const fn = escapeHtml(firstName);
  const c =
    lang === 'ru'
      ? {
          title: 'Спасибо за вашу заявку',
          greeting: fn ? `Здравствуйте, ${fn}!` : 'Здравствуйте!',
          body: 'Я получил ваше сообщение и отвечу вам в течение 24 часов, обычно в тот же вечер.',
          reach: 'Нужно связаться быстрее?',
          phone: 'WhatsApp / Телефон',
          footer: 'Это автоматическое подтверждение. Если вы не отправляли заявку, просто проигнорируйте письмо.',
        }
      : lang === 'en'
      ? {
          title: 'Thanks for your message',
          greeting: fn ? `Hi ${fn},` : 'Hi,',
          body: 'I have received your inquiry and will get back to you within 24 hours.',
          reach: 'Need to reach me sooner?',
          phone: 'Phone / WhatsApp',
          footer: 'This email was generated automatically. If you did not send this inquiry, you can ignore it.',
        }
      : {
          title: 'Danke für deine Nachricht',
          greeting: fn ? `Hallo ${fn},` : 'Hallo,',
          body: 'ich habe deine Anfrage erhalten und melde mich innerhalb von 24 Stunden bei dir.',
          reach: 'Du willst mich schneller erreichen?',
          phone: 'Telefon / WhatsApp',
          footer: 'Diese E-Mail wurde automatisch generiert. Falls du keine Anfrage gestellt hast, kannst du sie ignorieren.',
        };
  return `
  <body style="background:${dark};color:#fff;font-family:Inter,Arial,sans-serif;padding:0;margin:0;">
    <div style="max-width:520px;margin:0 auto;background:${dark};border-radius:16px;overflow:hidden;border:1px solid #262b35;">
      <div style="padding:32px 32px 16px 32px;text-align:center;">
        <img src="${logoUrl}" alt="BrandWerkX" style="width:120px;margin-bottom:18px;"/>
        <h1 style="color:${accentSoft};font-size:1.45rem;margin:0 0 8px 0;">${c.title}</h1>
      </div>
      <div style="padding:0 32px 24px 32px;">
        <div style="background:#161A20;border-radius:12px;padding:18px 20px;margin-bottom:16px;color:#e6e8ee;line-height:1.6;">
          <p style="margin:0 0 10px 0;">${c.greeting}</p>
          <p style="margin:0;">${c.body}</p>
        </div>
        <div style="background:#161A20;border-radius:12px;padding:18px 20px;">
          <div style="font-size:1.05rem;color:${accentSoft};font-weight:600;margin-bottom:8px;">${c.reach}</div>
          <div style="margin-bottom:4px;"><b>${c.phone}:</b> <a href="tel:+491728471641" style="color:${accentSoft};text-decoration:none;">+49 172 8471641</a></div>
          <div style="margin-bottom:4px;"><b>E-Mail:</b> <a href="mailto:brandwerkx@gmail.com" style="color:${accentSoft};text-decoration:none;">brandwerkx@gmail.com</a></div>
        </div>
      </div>
      <div style="background:#0B0E13;padding:20px 32px;text-align:center;border-top:1px solid #232732;">
        <a href="${siteUrl}" style="color:${accentSoft};text-decoration:none;font-weight:600;">brandwerkx.de</a>
        <div style="color:#888;font-size:0.9rem;margin-top:10px;">${c.footer}</div>
      </div>
    </div>
  </body>
  `;
}

const MSG = {
  de: {
    rateLimit: 'Zu viele Anfragen. Bitte warte 10 Minuten.',
    name: 'Bitte gib deinen Namen an (2 bis 100 Zeichen).',
    contactWay: 'Bitte gib entweder deine E-Mail-Adresse oder deine Telefonnummer an.',
    email: 'Bitte gib eine gültige E-Mail-Adresse an.',
    message: 'Bitte schreib eine Nachricht mit 10 bis 5000 Zeichen.',
    phone: 'Bitte gib eine gültige Telefonnummer an (nur Ziffern, Leerzeichen, +, -, Klammern; max. 40 Zeichen).',
    pkg: 'Bitte wähle einen gültigen Umfang aus.',
    invalid: 'Ungültige Anfrage.',
    sendFailed: 'Deine Nachricht konnte leider nicht gesendet werden. Schreib mir gern direkt per WhatsApp an 0172 8471641 oder an brandwerkx@gmail.com.',
    success: 'Anfrage erfolgreich gesendet! Ich melde mich innerhalb von 24 Stunden.',
  },
  en: {
    rateLimit: 'Too many requests. Please wait 10 minutes.',
    name: 'Please enter your name (2 to 100 characters).',
    contactWay: 'Please provide either an email address or a phone number.',
    email: 'Please enter a valid email address.',
    message: 'Please write a message between 10 and 5000 characters.',
    phone: 'Please enter a valid phone number (digits, spaces, +, -, parentheses only; max. 40 characters).',
    pkg: 'Please choose a valid option.',
    invalid: 'Invalid request.',
    sendFailed: 'Your message could not be sent. Please contact me directly via WhatsApp +49 172 8471641 or brandwerkx@gmail.com.',
    success: 'Message sent successfully! I will get back to you within 24 hours.',
  },
  ru: {
    rateLimit: 'Слишком много запросов. Подождите 10 минут.',
    name: 'Укажите ваше имя (от 2 до 100 символов).',
    contactWay: 'Укажите, пожалуйста, телефон/WhatsApp или e-mail для обратной связи.',
    email: 'Укажите корректный адрес e-mail.',
    message: 'Напишите коротко о задаче (от 10 до 5000 символов).',
    phone: 'Укажите корректный номер телефона (только цифры, пробелы, +, -, скобки; до 40 символов).',
    pkg: 'Выберите корректный вариант.',
    invalid: 'Некорректный запрос.',
    sendFailed: 'Не удалось отправить заявку. Напишите напрямую в WhatsApp +49 172 8471641 или на brandwerkx@gmail.com.',
    success: 'Заявка отправлена! Я свяжусь с вами в течение 24 часов.',
  },
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[\d\s+\-()/]*$/;
const PACKAGES: readonly PackageKey[] = ['standard', 'multi', 'betreuung', 'muster', 'custom', 'seo', 'unklar'];
const MIN_FILL_TIME_MS = 2500;

function str(value: unknown, max = 10000): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW = 10 * 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  return true;
}

type Outcome =
  | { kind: 'success'; message: string }
  | { kind: 'error'; status: number; error: string };

async function readBody(request: Request): Promise<{ body: Record<string, unknown>; isForm: boolean }> {
  const contentType = request.headers.get('content-type') ?? '';
  if (contentType.includes('application/x-www-form-urlencoded') || contentType.includes('multipart/form-data')) {
    const fd = await request.formData();
    const body: Record<string, unknown> = {};
    fd.forEach((value, key) => {
      if (typeof value === 'string') body[key] = value;
    });
    return { body, isForm: true };
  }
  const json = await request.json().catch(() => null);
  return { body: json && typeof json === 'object' ? (json as Record<string, unknown>) : {}, isForm: false };
}

async function handle(body: Record<string, unknown>, lang: Lang, ip: string, apiKey: string | undefined): Promise<Outcome> {
  const t = MSG[lang];

  if (!checkRateLimit(ip)) {
    return { kind: 'error', status: 429, error: t.rateLimit };
  }

  const honeypot = str(body.website);
  const startedAt = Number(body.startedAt);
  if (honeypot || (Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < MIN_FILL_TIME_MS)) {
    return { kind: 'success', message: t.success };
  }

  const name = str(body.name, 200);
  const email = str(body.email, 320);
  const phone = str(body.phone, 100);
  const pkgRaw = str(body.package, 50).toLowerCase();
  const source = str(body.source, 120);
  const currentSite = str(body.currentSite, 240);
  const message = str(body.message, 10000);

  if (name.length < 2 || name.length > 100) return { kind: 'error', status: 400, error: t.name };
  if (!email && !phone) return { kind: 'error', status: 400, error: t.contactWay };
  if (email && (email.length > 254 || !EMAIL_RE.test(email))) return { kind: 'error', status: 400, error: t.email };
  if (phone && (phone.length > 40 || !PHONE_RE.test(phone))) return { kind: 'error', status: 400, error: t.phone };
  if (pkgRaw && !(PACKAGES as readonly string[]).includes(pkgRaw)) return { kind: 'error', status: 400, error: t.pkg };
  if (message.length < 10 || message.length > 5000) return { kind: 'error', status: 400, error: t.message };
  const pkg = pkgRaw as PackageKey | '';

  const subjectName = name.replace(/[\r\n]+/g, ' ');
  const subjectSource = source ? ` [${source.replace(/[\r\n]+/g, ' ')}]` : '';

  if (!apiKey) {
    console.error('RESEND_API_KEY fehlt');
    return { kind: 'error', status: 500, error: t.sendFailed };
  }

  try {
    const { error: adminError } = await sendMail(apiKey, {
      from: 'Zaur Hatuev <zaur@brandwerkx.de>',
      to: ['brandwerkx@gmail.com'],
      ...(email ? { reply_to: email } : {}),
      subject: `Neue Anfrage (${lang.toUpperCase()})${subjectSource}: ${subjectName}`,
      html: adminMailHtml({ name, email, phone, pkg, source, currentSite, message, lang }),
    });
    if (adminError) {
      console.error('Admin-Mail fehlgeschlagen:', adminError);
      return { kind: 'error', status: 500, error: t.sendFailed };
    }
  } catch (error) {
    console.error('Admin-Mail fehlgeschlagen:', error);
    return { kind: 'error', status: 500, error: t.sendFailed };
  }

  if (email) {
    try {
      const firstName = name.split(/\s+/)[0] ?? '';
      const confirmSubject =
        lang === 'ru'
          ? 'Спасибо за заявку | BrandWerkX'
          : lang === 'en'
          ? 'Thanks for your message | BrandWerkX'
          : 'Danke für deine Nachricht | BrandWerkX';
      const { error: confirmError } = await sendMail(apiKey, {
        from: 'Zaur Hatuev <zaur@brandwerkx.de>',
        to: [email],
        subject: confirmSubject,
        html: customerMailHtml(firstName, lang),
      });
      if (confirmError) console.error('Bestätigungs-Mail fehlgeschlagen:', confirmError);
    } catch (error) {
      console.error('Bestätigungs-Mail fehlgeschlagen:', error);
    }
  }

  return { kind: 'success', message: t.success };
}

interface MailPayload {
  from: string;
  to: string[];
  subject: string;
  html: string;
  reply_to?: string;
}

async function sendMail(apiKey: string, payload: MailPayload): Promise<{ error: string | null }> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (res.ok) return { error: null };
  return { error: `${res.status} ${await res.text().catch(() => '')}` };
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });

export async function onRequestPost(context: { request: Request; env: { RESEND_API_KEY?: string } }) {
  const { request, env } = context;
  const ip =
    request.headers.get('cf-connecting-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown';

  let body: Record<string, unknown> = {};
  let isForm = false;
  try {
    ({ body, isForm } = await readBody(request));
  } catch {
    return json({ error: MSG.de.invalid }, 400);
  }

  const lang: Lang = body.lang === 'en' ? 'en' : body.lang === 'ru' ? 'ru' : 'de';
  const outcome = await handle(body, lang, ip, env.RESEND_API_KEY);

  if (isForm) {
    const target = new URL(`/${lang}/kontakt`, request.url);
    target.searchParams.set(outcome.kind === 'success' ? 'sent' : 'error', '1');
    return Response.redirect(target.toString(), 303);
  }

  if (outcome.kind === 'success') return json({ success: true, message: outcome.message });
  return json({ error: outcome.error }, outcome.status);
}
