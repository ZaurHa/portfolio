import Link from "../../../components/Link";
import type { Metadata } from 'next';
import { pageMetadata } from '../../../lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return lang === 'en'
    ? pageMetadata({ lang, path: '/datenschutz', title: 'Privacy Policy', description: 'Privacy policy of BrandWerkX.', noindex: true })
    : pageMetadata({ lang, path: '/datenschutz', title: 'Datenschutzerklärung', description: 'Datenschutzerklärung von BrandWerkX.', noindex: true });
}

/** Fester Stand – bei Änderungen an Diensten (Hosting, Mail, Tracking) anpassen. */
const STAND = 'Dezember 2026';

/** Kurzfassung auf Englisch, gleicher Aufbau wie app/ru/datenschutz. Maßgeblich ist der deutsche Text darunter: Ändert sich dort ein Dienst, hier und auf der russischen Seite nachziehen. */
function Kurzfassung() {
  return (
    <div className="v3-wrap v3-legal" lang="en">
      <span className="v3-mono">GDPR</span>
      <h1>Privacy policy</h1>
      <p className="v3-mono stand">Last updated: December 2026</p>

      <section>
        <h2>Who is responsible</h2>
        <div>
          <p>BrandWerkX, owner: Zaur Hatuev<br />Steiner Ring 64, 82538 Geretsried, Germany<br />Phone: <a href="tel:+491728471641">+49 172 8471641</a><br />Email: <a href="mailto:zaur@brandwerkx.de">zaur@brandwerkx.de</a></p>
        </div>
      </section>

      <section>
        <h2>In short</h2>
        <div>
          <ul>
            <li>This website sets <strong>no cookies</strong> and uses <strong>no tracking</strong>.</li>
            <li>Fonts are loaded from this website. There is no connection to Google Fonts.</li>
            <li>When you open a page, technical data such as your IP address is processed. Everything else I process only if you contact me, and only to answer you.</li>
          </ul>
        </div>
      </section>

      <section>
        <h2>Opening the website</h2>
        <div>
          <p>The website is hosted by <strong>Cloudflare</strong> (USA). When you open a page, Cloudflare processes technical data such as your IP address, the date and the time. This is needed to deliver the website and to protect it from attacks.</p>
        </div>
      </section>

      <section>
        <h2>Contact form, phone, email and messengers</h2>
        <div>
          <p>What you write in the form reaches me by email, through <strong>Resend</strong> (USA) and into my mailbox at <strong>Google</strong>. I use it only to answer your inquiry.</p>
          <p>If you enter an email address, you automatically get a confirmation.</p>
          <p>To keep out spam, the website counts inquiries for 10 minutes using a checksum of your IP address. It also checks how long the form was open and whether the inquiry comes from this website. If it looks like spam, no confirmation is sent.</p>
          <p>If you contact me by phone, email, WhatsApp or Telegram, I use your details to answer you and delete them once your inquiry is settled, unless the law requires me to keep them. Links to WhatsApp and Telegram lead to other services. Nothing is sent there until you tap them. If you write to me there, the service processes your data too. WhatsApp may transfer data to Meta in the USA. If you don’t want that, use the phone, email or the form.</p>
        </div>
      </section>

      <section>
        <h2>The sign and the sketch on the homepage</h2>
        <div>
          <p>On the homepage you can type in the name, town and trade of your business and see it on a sign and in a sketch of a website. You can also type the name at the end of the other pages, and the homepage opens with it. The name and town stay in your browser until you send something yourself: the form, a WhatsApp message, an email or the link to your sketch. When the page recognizes your trade, your browser loads matching pictures and 3D data from this website. Their file names show the trade, but not the name or town.</p>
        </div>
      </section>

      <section>
        <h2>Your rights</h2>
        <div>
          <p>At any time you have the right to:</p>
          <ul>
            <li>know which data I hold about you (Art. 15 GDPR)</li>
            <li>have wrong data corrected (Art. 16 GDPR)</li>
            <li>have your data deleted (Art. 17 GDPR)</li>
            <li>have the processing restricted (Art. 18 GDPR)</li>
            <li>receive your data in a portable format (Art. 20 GDPR)</li>
            <li>object to the processing (Art. 21 GDPR)</li>
          </ul>
          <p><strong>Right to object: where I process data on the basis of Art. 6 (1) (f) GDPR, you can object at any time on grounds relating to your particular situation (Art. 21 GDPR).</strong></p>
          <p>An informal message to the contact details above is enough. You can also complain to a data protection authority, for example the <span lang="de">Bayerisches Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach</span>.</p>
        </div>
      </section>

      <section>
        <h2>The full text</h2>
        <div>
          <p>This is a short version in English. The German text below is the full version. It also lists the legal bases and how long data is kept.</p>
        </div>
      </section>
    </div>
  );
}

export default async function Datenschutz({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;

  return (
    <div className="v3">
      {lang === 'en' && <Kurzfassung />}
      <div className="v3-wrap v3-legal" lang="de">
        {lang === 'en'
          ? <h2 className="v3-legal-titel" id="full-text">Datenschutz&shy;erklärung</h2>
          : <><span className="v3-mono">DSGVO</span><h1>Datenschutz&shy;erklärung</h1></>}
        <p className="v3-mono stand">Stand: {STAND}</p>

        <section>
          <h2>1. Verantwortlicher</h2>
          <div>
            <p>BrandWerkX, Inhaber Zaur Hatuev<br />Steiner Ring 64, 82538 Geretsried<br />Telefon: <a href="tel:+491728471641">0172 8471641</a><br />E-Mail: <a href="mailto:zaur@brandwerkx.de">zaur@brandwerkx.de</a></p>
          </div>
        </section>

        <section>
          <h2>2. Das Wichtigste in Kürze</h2>
          <div>
            <ul>
              <li>Diese Website setzt <strong>keine Cookies</strong> und verwendet <strong>kein Tracking</strong> und keine Analyse-Tools.</li>
              <li>Schriftarten werden <strong>lokal</strong> von diesem Server geladen. Es besteht keine Verbindung zu Google Fonts.</li>
              <li>Beim Aufruf der Seite werden kurz technische Daten wie deine IP-Adresse verarbeitet (Punkt 3). Alles Weitere verarbeite ich nur, wenn du mich kontaktierst, und nur für deine Anfrage.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2>3. Hosting und Server-Logfiles</h2>
          <div>
            <p>Diese Website wird über <strong>Cloudflare Pages</strong> der Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA, ausgeliefert. Beim Aufruf werden technisch notwendige Daten verarbeitet: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Referrer, Browser und Betriebssystem. Das dient der sicheren, schnellen und stabilen Auslieferung der Website, auch zum Schutz vor Angriffen. Eigene Logdateien führe ich nicht. Wie lange Cloudflare die Daten speichert, steht in der Datenschutzerklärung von Cloudflare.</p>
            <p>Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren Betrieb). Mit Cloudflare besteht ein Vertrag zur Auftragsverarbeitung (Cloudflare Data Processing Addendum). Eine Übermittlung in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework bzw. der EU-Standardvertragsklauseln.</p>
            <p>Das Kontaktformular wird ebenfalls über Cloudflare (Cloudflare Pages Functions) verarbeitet, bevor die Nachricht per E-Mail versendet wird (siehe Punkt 4).</p>
          </div>
        </section>

        <section>
          <h2>4. Kontaktformular</h2>
          <div>
            <p>Wenn du das Kontaktformular nutzt, verarbeite ich die Angaben, die du eingibst: Name, Telefonnummer oder E-Mail-Adresse, optional gewünschtes Paket, Herkunft der Anfrage („Wie hast du mich gefunden?“), bestehende Website sowie deine Nachricht. Die Daten werden ausschließlich zur Bearbeitung deiner Anfrage und für eventuelle Anschlussfragen genutzt.</p>
            <p>Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Anbahnung eines Vertrags) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen).</p>
            <p>Für den Versand nutze ich <strong>Resend</strong> (Plus Five Five, Inc., USA) mit Vertrag zur Auftragsverarbeitung. Die Anfrage kommt in meinem E-Mail-Postfach bei <strong>Google</strong> an (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland). Google verarbeitet sie dort auch nach eigenen Datenschutzregeln. Übermittlungen in die USA erfolgen auf Grundlage der EU-Standardvertragsklauseln bzw. des EU-US Data Privacy Framework.</p>
            <p>Gibst du eine E-Mail-Adresse an, bekommst du automatisch eine Bestätigung. Zum Schutz vor Spam zähle ich Anfragen 10 Minuten lang über eine Prüfsumme deiner IP-Adresse. Außerdem prüfe ich, wie lange das Formular offen war und ob die Anfrage von dieser Website kommt. Wirkt sie wie Spam oder kommen viele Anfragen kurz nacheinander, geht keine Bestätigung raus (Art. 6 Abs. 1 lit. f DSGVO).</p>
            <p>Deine Daten werden gelöscht, sobald die Anfrage erledigt ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen. Kommt ein Auftrag zustande, gelten die handels- und steuerrechtlichen Aufbewahrungsfristen (bis zu 10 Jahre).</p>
          </div>
        </section>

        <section>
          <h2>5. Kontakt per E-Mail, Telefon, WhatsApp oder Telegram</h2>
          <div>
            <p>Wenn du mich per E-Mail, Telefon, WhatsApp oder Telegram kontaktierst, verarbeite ich deine Angaben, zum Beispiel Name, Telefonnummer und Nachricht, um deine Anfrage zu beantworten (Art. 6 Abs. 1 lit. b bzw. f DSGVO). Ich lösche sie, sobald die Anfrage erledigt ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</p>
            <p>Eingehende E-Mails an Adressen unter @brandwerkx.de werden über Cloudflare Email Routing an mein Postfach bei Google (Google Ireland Limited) weitergeleitet.</p>
            <p>Die Links zu <strong>WhatsApp</strong> (WhatsApp Ireland Limited, Merrion Road, Dublin 4, Irland) und <strong>Telegram</strong> (Telegram FZ-LLC) sind einfache externe Links. Erst wenn du einen Link aktiv anklickst, wirst du zum jeweiligen Dienst weitergeleitet; ab dann gilt dessen Datenschutzerklärung. Vorher werden keine Daten übertragen. Schreibst du mir dort, verarbeitet auch der jeweilige Dienst deine Daten. Bei WhatsApp ist eine Übermittlung an Meta in die USA möglich. Wenn du das nicht möchtest, nimm Telefon, E-Mail oder das Formular.</p>
          </div>
        </section>

        <section>
          <h2>6. Externe Links</h2>
          <div>
            <p>Diese Website enthält Links zu anderen Websites, z. B. LinkedIn, GitHub und Referenzprojekten. Beim bloßen Besuch dieser Website werden keine Daten an diese Anbieter übertragen. Erst wenn du einen Link anklickst, gelten die Datenschutzbestimmungen des jeweiligen Anbieters.</p>
          </div>
        </section>

        <section>
          <h2>7. Deine Rechte</h2>
          <div>
            <p>Du hast jederzeit das Recht auf:</p>
            <ul>
              <li>Auskunft über deine gespeicherten Daten (Art. 15 DSGVO)</li>
              <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
              <li>Löschung (Art. 17 DSGVO)</li>
              <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
              <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
              <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
            </ul>
            <p><strong>Widerspruchsrecht: Verarbeite ich Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO, kannst du dem aus Gründen deiner besonderen Situation jederzeit widersprechen (Art. 21 DSGVO).</strong></p>
            <p>Eine formlose Nachricht an die oben genannten Kontaktdaten genügt. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Bayerischen Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach.</p>
          </div>
        </section>

        <section>
          <h2>8. Verschlüsselung</h2>
          <div>
            <p>Diese Website nutzt eine SSL- bzw. TLS-Verschlüsselung. Du erkennst sie am „https://“ in der Adresszeile.</p>
          </div>
        </section>

        <section>
          <h2>9. Schild und Skizze auf der Startseite</h2>
          <div>
            <p>Auf der Startseite kannst du Namen, Ort und Art deines Betriebs eintippen. Den Namen kannst du auch am Ende der anderen Seiten eingeben, dann öffnet sich die Startseite damit. Du siehst die Angaben auf einem Ladenschild und in einer Beispiel-Website. Das erledigt dein Browser selbst. Beim Eintippen gehen Name und Ort weder an mich noch an andere, und es werden keine Cookies gesetzt. Erkennt die Seite dein Gewerbe, lädt dein Browser passende Bilder und 3D-Daten von dieser Website nach. An deren Dateinamen ist das Gewerbe erkennbar, Name und Ort nicht.</p>
            <p>Damit deine Angaben beim Neuladen und beim Wechsel der Sprache oder der Ansicht erhalten bleiben, können sie in der Adresszeile hinter dem Zeichen # stehen und im Zwischenspeicher dieses Browser-Tabs liegen. Der Teil hinter dem # wird nicht an den Server geschickt. Der Zwischenspeicher wird geleert, wenn du den Tab schließt. Rechtsgrundlage dafür ist § 25 Abs. 2 Nr. 2 TDDDG, weil die Funktion, die du nutzt, das braucht.</p>
            <p>Name und Ort werden erst übertragen, wenn du selbst etwas damit machst: wenn du das Anfrageformular abschickst (der Name ist dort schon eingetragen, du kannst ihn ändern), wenn du einen Link zu WhatsApp oder E-Mail öffnest (der vorbereitete Text enthält dann deine Angaben) oder wenn du den Link zu deiner Skizze an jemanden weitergibst.</p>
          </div>
        </section>

        <section>
          <h2>Weitere Angaben</h2>
          <div><p><Link href={`/${lang}/impressum`}>Impressum</Link></p></div>
        </section>
      </div>
    </div>
  );
}
