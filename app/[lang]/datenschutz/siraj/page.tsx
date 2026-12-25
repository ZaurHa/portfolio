import { Metadata } from 'next';

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: 'Datenschutzerklärung | Siraj Quran',
  description: 'Datenschutzerklärung für die App Siraj: Quran & Gebetszeiten',
};

export default async function SirajDatenschutz({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;

  return (
    <div className="v3">
      <div className="v3-wrap v3-legal">
        {lang === "en" && <p lang="en">This page is only available in German.</p>}
        <h1>
          Datenschutzerklärung
        </h1>
        <p className="stand">
          Siraj: Quran &amp; Gebetszeiten &nbsp;·&nbsp; Zuletzt aktualisiert: März 2026
        </p>

        <Section title="1. Überblick">
          <p>
            Diese Datenschutzerklärung erläutert, wie die App{' '}
            <strong>Siraj: Quran &amp; Gebetszeiten</strong>{' '}
            mit deinen Daten umgeht. Wir legen größten Wert auf den Schutz deiner Privatsphäre.
          </p>
        </Section>

        <Section title="2. Lokal gespeicherte Daten">
          <p>
            Die App sammelt keine persönlichen Daten auf unseren Servern. Alle Daten werden
            ausschließlich lokal auf deinem Gerät gespeichert:
          </p>
          <ul>
            <li>Lesefortschritt &amp; besuchte Seiten</li>
            <li>Lesezeichen und Notizen</li>
            <li>App-Einstellungen (Schriftgröße, Sprache, Rezitator)</li>
            <li>Tagesvers-Verlauf</li>
          </ul>
        </Section>

        <Section title="3. Standortzugriff" badge="Optional">
          <p>
            Die App kann deinen Standort verwenden, um genaue Gebetszeiten zu berechnen. Der
            Standort wird nicht gespeichert, nicht weitergegeben und nur in dem Moment verwendet,
            wenn die Gebetszeiten berechnet werden. Du kannst die App ohne Standortzugriff nutzen
            (manuelle Stadtauswahl).
          </p>
        </Section>

        <Section title="4. Mikrofon & Spracherkennung" badge="Optional">
          <p>
            Der <strong>Hifz-Modus</strong> (Quran-Auswendiglernen)
            kann dein Mikrofon und Apples Spracherkennungs-Framework (SFSpeechRecognition)
            verwenden, um deine Rezitation Wort für Wort zu überprüfen:
          </p>
          <ul>
            <li>Sprachaufnahmen werden nicht von uns gespeichert oder übertragen</li>
            <li>Die Spracherkennung wird von Apples SFSpeechRecognizer verarbeitet</li>
            <li>
              Apple verarbeitet Audio gemäß seiner eigenen Datenschutzrichtlinie (
              <a
                href="https://www.apple.com/privacy/"
                target="_blank"
                rel="noopener noreferrer"
               
              >
                apple.com/privacy
              </a>
              )
            </li>
            <li>Der Hifz-Modus ist vollständig optional und kann jederzeit deaktiviert werden</li>
          </ul>
        </Section>

        <Section title="5. Audio-Wiedergabe" badge="Optional">
          <p>
            Für die Wiedergabe von Quran-Rezitationen benötigt die App Zugriff auf die
            Audio-Wiedergabe deines Geräts. Es werden keine Audioaufnahmen erstellt oder
            gespeichert.
          </p>
        </Section>

        <Section title="6. Fotobibliothek" badge="Optional">
          <p>
            Falls du Inhalte aus deiner Fotobibliothek verwenden möchtest, greift die App nur mit
            deiner ausdrücklichen Erlaubnis darauf zu. Es werden keine Fotos ohne deine Zustimmung
            gespeichert oder übertragen.
          </p>
        </Section>

        <Section title="7. Externe Dienste">
          <p>
            Die App nutzt folgende externe APIs ausschließlich zur Inhaltsbereitstellung:
          </p>
          <ul>
            <li>
              <strong>api.quran.com</strong>: Quran-Text,
              Übersetzungen, Tajweed, Rezitationen
            </li>
            <li>
              <strong>api.alquran.cloud</strong>: Quran-Text &amp;
              Übersetzungen
            </li>
            <li>
              <strong>aladhan.com</strong>: Gebetszeitenberechnung
            </li>
          </ul>
          <p>
            Diese Dienste erhalten deine IP-Adresse durch normale Netzwerkanfragen, haben aber
            keinen Zugriff auf persönliche Identifikationsdaten.
          </p>
        </Section>

        <Section title="8. Datenweitergabe">
          <p>
            Wir geben keine persönlichen Daten an Dritte weiter. Es gibt kein Tracking, keine
            Werbung und keine Analyse-Tools in der App.
          </p>
        </Section>

        <Section title="9. Datenlöschung">
          <p>
            Alle lokal gespeicherten Daten können jederzeit gelöscht werden, indem die App vom
            Gerät deinstalliert wird.
          </p>
        </Section>

        <Section title="10. Änderungen dieser Erklärung">
          <p>
            Änderungen an dieser Datenschutzerklärung werden auf dieser Seite veröffentlicht. Wir
            empfehlen, diese Seite regelmäßig zu prüfen.
          </p>
        </Section>

        <Section title="11. Kontakt">
          <p>
            Bei Fragen zum Datenschutz:{' '}
            <a
              href="mailto:zaurhatu@gmail.com"
             
            >
              zaurhatu@gmail.com
            </a>
          </p>
          <p>
            Verantwortlicher: Zaur Hatuev &nbsp;·&nbsp; Steiner Ring 64, 82538 Geretsried
          </p>
        </Section>

        <footer>
          <p>
            Siraj: Quran &amp; Gebetszeiten &nbsp;·&nbsp; © 2026 &nbsp;·&nbsp;{' '}
            <a href="mailto:zaurhatu@gmail.com">
              zaurhatu@gmail.com
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}

function Section({
  title,
  badge,
  children,
}: {
  title: string;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2>
        {title}
        {badge && <small>{badge}</small>}
      </h2>
      <div>{children}</div>
    </section>
  );
}
