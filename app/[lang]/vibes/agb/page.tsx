import Link from "../../../../components/Link";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: 'Nutzungsbedingungen | Vibes App',
  description: 'Nutzungsbedingungen (AGB) der Vibes Social Video App.',
};

export default async function VibesAGB({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;

  return (
    <div className="v3">
      <div className="v3-wrap v3-legal">
        {lang === "en" && <p lang="en">This page is only available in German.</p>}

        <p><Link href={`/${lang}/vibes`}>← Zurück zu Vibes</Link></p>

        <p className="v3-mono">Vibes · Social Video App</p>

        <h1>
          Nutzungsbedingungen
        </h1>
        <p className="stand">
          Stand: März 2026
        </p>

        {sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <div>
            {s.content.map((line, i) => (
              <p key={i}>
                {line}
              </p>
            ))}
            </div>
          </section>
        ))}

        <p><Link href={`/${lang}/vibes`}>← Zurück zur Vibes-Seite</Link></p>
      </div>
    </div>
  );
}

const sections = [
  {
    title: '1. Geltungsbereich',
    content: [
      'Diese Nutzungsbedingungen gelten für die Nutzung der mobilen App "Vibes" (iOS und Android), bereitgestellt von Zaur Hatuev, Steiner Ring 64, 82538 Geretsried.',
      'Mit der Registrierung und Nutzung der App erklärst du dich mit diesen Bedingungen einverstanden.',
    ],
  },
  {
    title: '2. Registrierung und Konto',
    content: [
      'Zur Nutzung von Vibes ist eine Registrierung mit einer gültigen E-Mail-Adresse erforderlich.',
      'Du bist verpflichtet, deine Zugangsdaten sicher aufzubewahren und niemandem weiterzugeben.',
      'Pro Person ist nur ein Konto erlaubt. Mehrfachkonten können ohne Vorankündigung gesperrt werden.',
      'Du musst mindestens 13 Jahre alt sein, um Vibes zu nutzen.',
    ],
  },
  {
    title: '3. Nutzungsregeln und verbotene Inhalte',
    content: [
      'Folgende Inhalte sind auf Vibes verboten: pornografische oder sexuell explizite Inhalte, Hassreden, Diskriminierung, Belästigung und Mobbing, Gewaltdarstellungen, illegale Inhalte jeglicher Art, Spam und unerwünschte Werbung sowie Inhalte, die Rechte Dritter (z.B. Urheberrechte) verletzen.',
      'Wir behalten uns das Recht vor, Inhalte ohne Vorankündigung zu entfernen und Konten bei Verstößen zu sperren oder zu löschen.',
    ],
  },
  {
    title: '4. Deine Inhalte',
    content: [
      'Du behältst alle Rechte an den Inhalten, die du auf Vibes veröffentlichst.',
      'Mit der Veröffentlichung räumst du Vibes ein nicht-exklusives, weltweites Recht ein, die Inhalte im Rahmen der App-Funktionen anzuzeigen und zu verbreiten.',
      'Du garantierst, dass du das Recht hast, die veröffentlichten Inhalte zu teilen.',
    ],
  },
  {
    title: '5. Haftungsausschluss',
    content: [
      'Vibes wird "wie besehen" bereitgestellt. Wir übernehmen keine Garantie für ununterbrochene Verfügbarkeit oder Fehlerfreiheit.',
      'Für Inhalte, die von Nutzern veröffentlicht werden, übernehmen wir keine Haftung.',
      'Die Haftung für leichte Fahrlässigkeit ist, soweit gesetzlich zulässig, ausgeschlossen.',
    ],
  },
  {
    title: '6. Verfügbarkeit und Änderungen',
    content: [
      'Wir behalten uns vor, die App jederzeit zu ändern, zu erweitern oder den Betrieb einzustellen.',
      'Wesentliche Änderungen werden dir rechtzeitig mitgeteilt.',
    ],
  },
  {
    title: '7. Kündigung',
    content: [
      'Du kannst dein Konto jederzeit in den App-Einstellungen löschen.',
      'Wir behalten uns das Recht vor, Konten bei schwerwiegenden Verstößen gegen diese Nutzungsbedingungen fristlos zu sperren.',
    ],
  },
  {
    title: '8. Anwendbares Recht',
    content: [
      'Es gilt deutsches Recht unter Ausschluss des UN-Kaufrechts.',
      'Gerichtsstand ist, soweit gesetzlich zulässig, Geretsried, Deutschland.',
    ],
  },
  {
    title: '9. Kontakt',
    content: [
      'Bei Fragen zu diesen Nutzungsbedingungen wende dich an: zaurhatu@gmail.com',
    ],
  },
];
