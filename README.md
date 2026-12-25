# brandwerkx.de

Website von BrandWerkX, dem Webstudio von Zaur Hatuev in Geretsried bei München. Deutsch, Englisch und Russisch.

Next.js 14 als statischer Export, gehostet auf Cloudflare Pages. Die Startseiten haben eine eigene 3D-Welt und liegen in `buehnen/`.

## Loslegen

```bash
npm ci
npm run build      # baut alles nach out/
npm run vorschau   # zeigt out/ unter http://localhost:4802/de
npm run preview    # wie bei Cloudflare, mit Formular, _redirects und _headers
```

## Wo steht was

| Was | Wo |
| --- | --- |
| Startseiten `/de`, `/en`, `/ru` | `buehnen/`, Anleitung in `buehnen/LIESMICH.md` |
| Projekte | `app/[lang]/projekte/page.tsx`, russisch `app/ru/proekty/page.tsx` |
| Leistungen und Preise | `app/[lang]/leistungen/page.tsx`, `lib/home.ts` |
| Seiten zu Themen, Branchen, Orten | `lib/landing.ts`, russisch `lib/ru-hub.ts` |
| KI, Apps, Automatisierung | `lib/loesungen-de.ts`, `lib/loesungen-en.ts` |
| Titel, Beschreibung, Vorschaubild | `lib/seo.ts` |
| Firmendaten für Google (JSON-LD) | `lib/root.tsx` |
| Anfrageformular | `functions/api/contact.ts` |

Mehr für die Arbeit am Code: `CLAUDE.md`. Stand und Stolperfallen: `HANDOFF.md`.

## Online bringen

Ein Merge nach `main` geht sofort live. Cloudflare Pages: Befehl `npm run build`, Ordner `out`, Node 20, Geheimnis `RESEND_API_KEY`.

Danach `node scripts/indexnow.mjs`: meldet alle Seiten der Sitemap bei Bing (darüber auch ChatGPT und Copilot). Nach einer kleinen Änderung reichen die geänderten Seiten, zum Beispiel `node scripts/indexnow.mjs /de/leistungen`.

## Kontakt

zaur@brandwerkx.de · 0172 8471641
