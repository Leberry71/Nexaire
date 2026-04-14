import { ArrowLeft } from 'lucide-react';

const Impressum = () => (
  <div className="min-h-screen bg-background">
    <div className="container-tight section-padding pt-28 max-w-3xl">
      <a href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
        <ArrowLeft size={16} /> Zurück zur Startseite
      </a>
      <h1 className="text-3xl font-bold text-foreground mb-8 font-heading">Impressum</h1>

      <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-2 font-heading">Angaben gemäß § 5 TMG</h2>
          <p>
            Nexaire – Premium Webdesign & Digitalagentur<br />
            Musterstraße 1<br />
            10115 Berlin<br />
            Deutschland
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-2 font-heading">Kontakt</h2>
          <p>
            E-Mail: info@nexaire.de<br />
            Telefon: +49 (0) 30 123456789
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-2 font-heading">Vertreten durch</h2>
          <p>Max Mustermann, Geschäftsführer</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-2 font-heading">Umsatzsteuer-ID</h2>
          <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE123456789</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-2 font-heading">Haftungsausschluss</h2>
          <p>Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.</p>
        </section>
      </div>
    </div>
  </div>
);

export default Impressum;
