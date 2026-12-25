/**
 * Cloudflare Pages Function: POST /api/contact
 * Verschickt Kontaktanfragen über die Resend-API (DE, RU, EN).
 * Secret RESEND_API_KEY im Cloudflare-Projekt setzen (Settings → Variables and Secrets).
 */

const logoUrl = 'https://brandwerkx.de/images/brandwerkxweiss.webp';
const siteUrl = 'https://brandwerkx.de';
const githubUrl = 'https://github.com/ZaurHa';
const accent = '#f7b500';
const accentSoft = '#f7b500';
const dark = '#10182f';

type Lang = 'de' | 'en' | 'ru';
type PackageKey = 'standard' | 'multi' | 'betreuung' | 'muster' | 'custom' | 'seo' | 'unklar';

const PACKAGE_LABELS: Record<PackageKey, string> = {
  standard: 'Website, 5 bis 10 Seiten (1.500 € pauschal)',
  multi: 'Größer oder mehrsprachig (Festpreis nach dem Gespräch)',
  betreuung: 'Betreuung (69 € im Monat), SEO oder Google-Profil',
  muster: 'Design-Vorlage / Schnellstart',
  custom: 'Individuelle Website (1.500 € pauschal)',
  seo: 'Betreuung (69 € im Monat), SEO oder Google-Profil',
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
  verdacht: string;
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

function adminMailHtml({ name, email, phone, pkg, source, currentSite, message, lang, verdacht }: MailData) {
  const n = escapeHtml(name);
  const e = escapeHtml(email);
  const p = escapeHtml(phone);
  const s = escapeHtml(source);
  const cs = escapeHtml(currentSite);
  // „0171 1234567 (ab 17 Uhr)“: nur die Ziffern vor dem ersten Wort gehören zur Nummer
  const telHref = escapeHtml(phone.split(/\p{L}/u)[0].replace(/[^\d+]/g, ''));
  return `
  <body style="background:${dark};color:#fff8ea;font-family:'Sofia Sans',Arial,sans-serif;padding:0;margin:0;">
    <div style="max-width:540px;margin:0 auto;background:${dark};border-radius:5px;overflow:hidden;border:1px solid #18223f;">
      <div style="padding:32px 32px 16px 32px;text-align:center;">
        <img src="${logoUrl}" alt="BrandWerkX" style="width:120px;margin-bottom:18px;"/>
        <h1 style="color:#fff8ea;font-size:1.45rem;margin:0 0 8px 0;">Neue Anfrage über BrandWerkX (${lang.toUpperCase()})</h1>
        ${s ? `<div style="display:inline-block;padding:5px 12px;border-radius:5px;background:#18223f;color:#fff8ea;font-size:0.9rem;">Quelle: <b>${s}</b></div>` : ''}
      </div>
      <div style="padding:0 32px 24px 32px;">
        ${verdacht ? `<div style="background:#18223f;border-radius:5px;padding:14px 20px;margin-bottom:16px;"><b>Vielleicht Spam:</b> ${escapeHtml(verdacht)}. Der Absender hat keine Bestätigung bekommen.</div>` : ''}
        <div style="background:#18223f;border-radius:5px;padding:18px 20px;margin-bottom:16px;">
          <div style="font-size:1.05rem;color:#fff8ea;font-weight:600;margin-bottom:8px;">Kontaktdaten</div>
          <div style="margin-bottom:4px;"><b>Name:</b> ${n}</div>
          ${e ? `<div style="margin-bottom:4px;"><b>E-Mail:</b> <a href="mailto:${e}" style="color:${accentSoft};text-decoration:underline;">${e}</a></div>` : ''}
          ${p ? `<div style="margin-bottom:4px;"><b>Telefon / WhatsApp:</b> <a href="tel:${telHref}" style="color:${accentSoft};text-decoration:underline;">${p}</a></div>` : ''}
          ${cs ? `<div style="margin-bottom:4px;"><b>Jetzige Website:</b> ${cs}</div>` : ''}
          ${s ? `<div style="margin-bottom:4px;"><b>Gefunden über:</b> ${s}</div>` : ''}
        </div>
        <div style="background:#18223f;border-radius:5px;padding:18px 20px;margin-bottom:16px;">
          <div style="font-size:1.05rem;color:#fff8ea;font-weight:600;margin-bottom:8px;">Projektdetails</div>
          ${pkg ? `<div style="margin-bottom:8px;"><b>Umfang:</b> ${escapeHtml(PACKAGE_LABELS[pkg])}</div>` : ''}
          <div style="margin-bottom:6px;"><b>Nachricht:</b></div>
          <div style="background:#0b1122;border-radius:5px;padding:12px 14px;color:#fff8ea;line-height:1.5;">${escapeMultiline(message)}</div>
        </div>
        ${e ? `<div style="text-align:center;margin-top:24px;"><a href="mailto:${e}" style="display:inline-block;background:${accent};color:#15171a;font-weight:700;padding:13px 26px;border-radius:5px;text-decoration:none;">Direkt antworten</a></div>` : ''}
      </div>
      <div style="background:#0b1122;padding:20px 32px;text-align:center;border-top:4px solid #18223f;">
        <a href="${siteUrl}" style="color:${accentSoft};text-decoration:underline;font-weight:600;">brandwerkx.de</a> &nbsp;|&nbsp; <a href="${githubUrl}" style="color:${accentSoft};text-decoration:underline;">GitHub</a>
      </div>
    </div>
  </body>
  `;
}

/** Bewusst ohne den eingetippten Namen: Im Feld steht oft der Betrieb („Hallo Malerei“), und fremder Text gehört nicht in eine Mail an eine ungeprüfte Adresse */
function customerMailHtml(lang: Lang) {
  const c =
    lang === 'ru'
      ? {
          title: 'Спасибо за вашу заявку',
          greeting: 'Здравствуйте!',
          body: 'Я получил ваше сообщение. Обычно я отвечаю в течение 24 часов.',
          reach: 'Нужно связаться быстрее?',
          phone: 'WhatsApp / Телефон',
          footer: 'Это автоматическое подтверждение. Если вы не отправляли заявку, просто проигнорируйте письмо.',
        }
      : lang === 'en'
      ? {
          title: 'Thanks for your message',
          greeting: 'Hello,',
          body: 'I have received your message. I usually reply within 24 hours.',
          reach: 'Need to reach me sooner?',
          phone: 'Phone / WhatsApp',
          footer: 'This email was generated automatically. If you did not send this inquiry, you can ignore it.',
        }
      : {
          title: 'Danke für deine Nachricht',
          greeting: 'Hallo,',
          body: 'deine Anfrage ist angekommen. Ich melde mich in der Regel innerhalb von 24 Stunden.',
          reach: 'Du willst mich schneller erreichen?',
          phone: 'Telefon / WhatsApp',
          footer: 'Diese E-Mail wurde automatisch generiert. Falls du keine Anfrage gestellt hast, kannst du sie ignorieren.',
        };
  return `
  <body style="background:${dark};color:#fff8ea;font-family:'Sofia Sans',Arial,sans-serif;padding:0;margin:0;">
    <div style="max-width:520px;margin:0 auto;background:${dark};border-radius:5px;overflow:hidden;border:1px solid #18223f;">
      <div style="padding:32px 32px 16px 32px;text-align:center;">
        <img src="${logoUrl}" alt="BrandWerkX" style="width:120px;margin-bottom:18px;"/>
        <h1 style="color:#fff8ea;font-size:1.45rem;margin:0 0 8px 0;">${c.title}</h1>
      </div>
      <div style="padding:0 32px 24px 32px;">
        <div style="background:#18223f;border-radius:5px;padding:18px 20px;margin-bottom:16px;color:#fff8ea;line-height:1.6;">
          <p style="margin:0 0 10px 0;">${c.greeting}</p>
          <p style="margin:0;">${c.body}</p>
        </div>
        <div style="background:#18223f;border-radius:5px;padding:18px 20px;">
          <div style="font-size:1.05rem;color:#fff8ea;font-weight:600;margin-bottom:8px;">${c.reach}</div>
          <div style="margin-bottom:4px;"><b>${c.phone}:</b> <a href="tel:+491728471641" style="color:${accentSoft};text-decoration:underline;">+49 172 8471641</a></div>
          <div style="margin-bottom:4px;"><b>E-Mail:</b> <a href="mailto:zaur@brandwerkx.de" style="color:${accentSoft};text-decoration:underline;">zaur@brandwerkx.de</a></div>
        </div>
      </div>
      <div style="background:#0b1122;padding:20px 32px;text-align:center;border-top:4px solid #18223f;">
        <a href="${siteUrl}" style="color:${accentSoft};text-decoration:underline;font-weight:600;">brandwerkx.de</a>
        <div style="color:#a9bad2;font-size:0.9rem;margin-top:10px;">${c.footer}</div>
      </div>
    </div>
  </body>
  `;
}

const MSG = {
  de: {
    rateLimit: 'Das waren zu viele Versuche hintereinander. Schreib mir bitte per WhatsApp an 0172 8471641 oder an zaur@brandwerkx.de.',
    name: 'Bitte gib deinen Namen an (2 bis 100 Zeichen).',
    contactWay: 'Bitte gib entweder deine E-Mail-Adresse oder deine Telefonnummer an.',
    email: 'Bitte gib eine gültige E-Mail-Adresse an.',
    message: 'Bitte schreib eine Nachricht mit 10 bis 5000 Zeichen.',
    phone: 'Bitte gib eine Telefonnummer mit mindestens 6 Ziffern an.',
    pkg: 'Bitte wähle einen gültigen Umfang aus.',
    invalid: 'Ungültige Anfrage.',
    sendFailed: 'Deine Nachricht konnte leider nicht gesendet werden. Schreib mir gern direkt per WhatsApp an 0172 8471641 oder an zaur@brandwerkx.de.',
    success: 'Anfrage angekommen. Ich melde mich in der Regel innerhalb von 24 Stunden.',
  },
  en: {
    rateLimit: 'Too many attempts in a row. Please message me on WhatsApp at +49 172 8471641 or write to zaur@brandwerkx.de.',
    name: 'Please enter your name (2 to 100 characters).',
    contactWay: 'Please provide either an email address or a phone number.',
    email: 'Please enter a valid email address.',
    message: 'Please write a message between 10 and 5000 characters.',
    phone: 'Please enter a phone number with at least 6 digits.',
    pkg: 'Please choose a valid option.',
    invalid: 'Invalid request.',
    sendFailed: 'Your message could not be sent. Please contact me directly via WhatsApp +49 172 8471641 or zaur@brandwerkx.de.',
    success: 'Message received. I usually reply within 24 hours.',
  },
  ru: {
    rateLimit: 'Слишком много попыток подряд. Напишите мне в WhatsApp +49 172 8471641 или на zaur@brandwerkx.de.',
    name: 'Укажите ваше имя (от 2 до 100 символов).',
    contactWay: 'Укажите, пожалуйста, телефон/WhatsApp или e-mail для обратной связи.',
    email: 'Укажите корректный адрес e-mail.',
    message: 'Напишите коротко о задаче (от 10 до 5000 символов).',
    phone: 'Укажите номер телефона, не меньше 6 цифр.',
    pkg: 'Выберите корректный вариант.',
    invalid: 'Некорректный запрос.',
    sendFailed: 'Не удалось отправить заявку. Напишите напрямую в WhatsApp +49 172 8471641 или на zaur@brandwerkx.de.',
    success: 'Заявка получена. Обычно я отвечаю в течение 24 часов.',
  },
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PACKAGES: readonly PackageKey[] = ['standard', 'multi', 'betreuung', 'muster', 'custom', 'seo', 'unklar'];
const MIN_FILL_TIME_MS = 2500;

function str(value: unknown, max = 10000): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const CONFIRM_LIMIT = 3;
const SUSPECT_LIMIT = 2;
const RATE_WINDOW = 10 * 60 * 1000;

function countInMemory(ip: string): number {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW });
    return 1;
  }
  return ++entry.count;
}

/**
 * Wievielte Anfrage dieser IP in zehn Minuten? Der Speicher gilt nur für diesen einen Prozess,
 * der Zwischenspeicher von Cloudflare für das ganze Rechenzentrum. Fällt er aus, zählt der Speicher allein.
 * Gespeichert sind Anzahl und Ende der zehn Minuten: Ein weiterer Versuch verlängert die Frist nicht.
 */
async function countRequests(ip: string): Promise<number> {
  const memory = countInMemory(ip);
  try {
    const cache = (caches as unknown as { default?: Cache }).default;
    if (!cache) return memory;
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`contact:${ip}`));
    const key = `${siteUrl}/api/limit/${Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join('')}`;
    const [seen = 0, end = 0] = ((await (await cache.match(key))?.text()) ?? '').split(' ').map(Number);
    const now = Date.now();
    const running = end > now;
    const count = running ? seen + 1 : 1;
    const until = running ? end : now + RATE_WINDOW;
    await cache.put(key, new Response(`${count} ${until}`, { headers: { 'Cache-Control': `max-age=${Math.max(1, Math.ceil((until - now) / 1000))}` } }));
    return Math.max(memory, count);
  } catch {
    return memory;
  }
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

/** Zahl oder null. Leere Felder zählen nicht als 0 */
function num(value: unknown): number | null {
  const n = typeof value === 'number' ? value : typeof value === 'string' && value.trim() ? Number(value) : NaN;
  return Number.isFinite(n) ? n : null;
}

/**
 * Sieht die Anfrage nach einem Programm aus? Dann kommt sie trotzdem an, mit Vermerk und ohne Bestätigung an den Absender.
 * Verworfen wird nichts: Bis 12/2026 verschwanden echte Anfragen, sobald die Uhr des Besuchers vorging.
 * `dauer` misst der Browser selbst (Millisekunden seit dem Laden). `startedAt` ist die Uhrzeit des Besuchers aus alten, noch offenen Seiten.
 */
function suspicion(body: Record<string, unknown>, foreign: boolean): string {
  if (str(body.website)) return 'Das versteckte Feld war ausgefüllt';
  const started = num(body.startedAt);
  const took = num(body.dauer) ?? (started && started > 0 ? Date.now() - started : null);
  if (took !== null && took >= 0 && took < MIN_FILL_TIME_MS) return 'In weniger als drei Sekunden ausgefüllt';
  return foreign ? 'Das Formular wurde von einer fremden Website abgeschickt' : '';
}

async function handle(body: Record<string, unknown>, lang: Lang, ip: string, apiKey: string | undefined, foreign: boolean, spaeter: (arbeit: Promise<unknown>) => void): Promise<Outcome> {
  const t = MSG[lang];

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
  if (phone && (phone.length > 60 || (phone.match(/\d/g) ?? []).length < 6)) return { kind: 'error', status: 400, error: t.phone };
  if (pkgRaw && !(PACKAGES as readonly string[]).includes(pkgRaw)) return { kind: 'error', status: 400, error: t.pkg };
  if (message.length < 10 || message.length > 5000) return { kind: 'error', status: 400, error: t.message };
  const pkg = pkgRaw as PackageKey | '';

  // Erst jetzt zählen: Wer sich vertippt, verbraucht damit keinen Versuch
  const verdacht = suspicion(body, foreign);
  const nth = await countRequests(ip);
  if (nth > (verdacht ? SUSPECT_LIMIT : RATE_LIMIT)) return { kind: 'error', status: 429, error: t.rateLimit };

  const subjectName = name.replace(/[\r\n]+/g, ' ');
  const subjectSource = source ? ` [${source.replace(/[\r\n]+/g, ' ')}]` : '';

  if (!apiKey) {
    console.error('RESEND_API_KEY fehlt');
    return { kind: 'error', status: 500, error: t.sendFailed };
  }

  const adminMail: MailPayload = {
    from: 'Zaur Hatuev <zaur@brandwerkx.de>',
    to: ['brandwerkx@gmail.com'],
    subject: `${verdacht ? '[Spamverdacht] ' : ''}Neue Anfrage (${lang.toUpperCase()})${subjectSource}: ${subjectName}`,
    html: adminMailHtml({ name, email, phone, pkg, source, currentSite, message, lang, verdacht }),
  };
  let { error: adminError } = await sendMail(apiKey, email ? { ...adminMail, reply_to: email } : adminMail);
  if (adminError) {
    // Zweiter Versuch, ohne Antwortadresse: Eine vertippte („max@web.de,“) lehnt der Versand ab, sie steht ja in der Mail. Und manchmal stolpert nur das Netz. Lieber doppelt als gar nicht
    await new Promise((weiter) => setTimeout(weiter, 700));
    ({ error: adminError } = await sendMail(apiKey, adminMail));
  }
  if (adminError) {
    console.error('Admin-Mail fehlgeschlagen:', adminError);
    return { kind: 'error', status: 500, error: t.sendFailed };
  }

  if (email && !verdacht && nth <= CONFIRM_LIMIT) {
    const confirmSubject =
      lang === 'ru'
        ? 'Спасибо за заявку | BrandWerkX'
        : lang === 'en'
        ? 'Thanks for your message | BrandWerkX'
        : 'Danke für deine Nachricht | BrandWerkX';
    // Nicht abwarten: Die Anfrage ist schon da, der Besucher soll das gleich lesen
    spaeter(
      sendMail(apiKey, {
        from: 'Zaur Hatuev <zaur@brandwerkx.de>',
        to: [email],
        subject: confirmSubject,
        html: customerMailHtml(lang),
      }).then(({ error }) => {
        if (error) console.error('Bestätigungs-Mail fehlgeschlagen:', error);
      }),
    );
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

/** Wirft nie. Nach acht Sekunden ohne Antwort gilt der Versuch als gescheitert, das Formular im Browser wartet 20 */
async function sendMail(apiKey: string, payload: MailPayload): Promise<{ error: string | null }> {
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return { error: null };
    return { error: `${res.status} ${await res.text().catch(() => '')}` };
  } catch (error) {
    return { error: String(error) };
  }
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });

/** Kommt die Anfrage von einer anderen Website? Ohne Angabe (oder „null“ bei strengen Browsern) gilt sie als eigene */
function isForeign(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin || origin === 'null') return false;
  try {
    return new URL(origin).host !== new URL(request.url).host;
  } catch {
    return true;
  }
}

interface Context {
  request: Request;
  env: { RESEND_API_KEY?: string };
  waitUntil: (arbeit: Promise<unknown>) => void;
}

export async function onRequestPost(context: Context) {
  const { request, env } = context;
  // Was hier angemeldet ist, macht Cloudflare zu Ende, auch wenn der Besucher die Seite schon geschlossen hat
  const spaeter = (arbeit: Promise<unknown>) => context.waitUntil(arbeit.catch((e) => console.error('Nacharbeit fehlgeschlagen:', e)));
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
  const arbeit = handle(body, lang, ip, env.RESEND_API_KEY, isForeign(request), spaeter);
  spaeter(arbeit);
  const outcome = await arbeit;

  if (isForm) {
    const target = new URL(`/${lang}/kontakt`, request.url);
    const fehlt = outcome.kind !== 'success' && outcome.status === 400; // nur eine Angabe fehlt, das Formular selbst geht
    target.searchParams.set(outcome.kind === 'success' ? 'sent' : 'error', fehlt ? 'angaben' : '1');
    target.hash = outcome.kind === 'success' ? 'gesendet' : fehlt ? 'angaben' : 'fehler';
    return Response.redirect(target.toString(), 303);
  }

  if (outcome.kind === 'success') return json({ success: true, message: outcome.message });
  return json({ error: outcome.error }, outcome.status);
}
