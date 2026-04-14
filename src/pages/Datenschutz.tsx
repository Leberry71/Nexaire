import { ArrowLeft } from 'lucide-react';

const Datenschutz = () => (
  <div className="min-h-screen bg-background">
    <div className="container-tight section-padding pt-28 max-w-3xl">
      <a href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
        <ArrowLeft size={16} /> Zurück zur Startseite
      </a>
      <h1 className="text-3xl font-bold text-foreground mb-8 font-heading">Datenschutzerklärung</h1>

      <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-2 font-heading">1. Verantwortlicher</h2>
          <p>Nexaire – Premium Webdesign & Digitalagentur<br />Musterstraße 1, 10115 Berlin<br />E-Mail: info@nexaire.de</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-2 font-heading">2. Erhebung und Speicherung personenbezogener Daten</h2>
          <p>Beim Besuch unserer Website werden automatisch Informationen erfasst, die Ihr Browser an unseren Server übermittelt. Diese Informationen werden temporär in einem sogenannten Logfile gespeichert. Dabei handelt es sich um: IP-Adresse, Datum und Uhrzeit der Anfrage, Zeitzonendifferenz, Inhalt der Anforderung, HTTP-Statuscode, übertragene Datenmenge, Website, von der die Anforderung kommt, Browser, Betriebssystem und dessen Oberfläche sowie Sprache und Version der Browsersoftware.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-2 font-heading">3. Kontaktformular</h2>
          <p>Bei Nutzung unseres Kontaktformulars werden die von Ihnen eingegebenen Daten (Name, E-Mail-Adresse, Nachricht) zum Zweck der Bearbeitung Ihrer Anfrage verarbeitet. Die Daten werden nach Erledigung der Anfrage gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-2 font-heading">4. Cookies</h2>
          <p>Unsere Website verwendet Cookies. Notwendige Cookies sind für die Funktionalität der Website erforderlich. Optionale Cookies (Analyse, Marketing) werden nur mit Ihrer ausdrücklichen Einwilligung gesetzt. Sie können Ihre Einwilligung jederzeit widerrufen.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-2 font-heading">5. Ihre Rechte</h2>
          <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Wenden Sie sich dazu an info@nexaire.de.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-2 font-heading">6. SSL-Verschlüsselung</h2>
          <p>Diese Website nutzt aus Sicherheitsgründen eine SSL-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie am Schloss-Symbol in der Adresszeile Ihres Browsers.</p>
        </section>
      </div>
    </div>
  </div>
);

export default Datenschutz;
