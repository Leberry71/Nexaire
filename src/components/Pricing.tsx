import { Check } from 'lucide-react';

const packages = [
  {
    name: 'Starter',
    price: 'ab 799 €',
    desc: 'Der perfekte Einstieg für kleine Unternehmen und Gründer.',
    features: ['Onepager / Landingpage', 'Responsives Design', 'Kontaktformular', 'Basis-SEO', 'SSL-Zertifikat', '1 Korrekturschleife'],
    highlighted: false,
  },
  {
    name: 'Business',
    price: 'ab 1.499 €',
    desc: 'Professioneller Webauftritt für wachsende Unternehmen.',
    features: ['Bis zu 5 Unterseiten', 'Premium-Design', 'SEO-Optimierung', 'CMS-Integration', 'Kontakt- & Lead-System', '2 Korrekturschleifen', 'Google Analytics'],
    highlighted: true,
  },
  {
    name: 'Premium',
    price: 'ab 2.499 €',
    desc: 'Maximale Performance und individuelle Lösungen für Ihr Business.',
    features: ['Unbegrenzte Seiten', 'Custom Design & Animationen', 'Erweiterte SEO-Strategie', 'Automatisierungen', 'Kalender-Integration', 'E-Mail-System', 'Priority Support', '3 Korrekturschleifen'],
    highlighted: false,
  },
  {
    name: 'Wartung & Hosting',
    price: 'ab 59 € / Monat',
    desc: 'Sorglos-Paket für kontinuierliche Betreuung Ihrer Website.',
    features: ['Managed Hosting', 'Regelmäßige Updates', 'Sicherheits-Monitoring', 'Performance-Optimierung', 'Persönlicher Support', 'Monatliche Backups'],
    highlighted: false,
  },
];

const Pricing = () => (
  <section id="pakete" className="section-padding">
    <div className="container-tight">
      <div className="text-center mb-16 reveal">
        <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">Pakete</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
          Transparente <span className="gradient-text">Preise</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Faire Festpreise ohne versteckte Kosten. Wählen Sie das passende Paket für Ihr Projekt.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {packages.map((pkg, i) => (
          <div
            key={pkg.name}
            className={`reveal relative flex flex-col p-6 rounded-xl border transition-all duration-300 ${
              pkg.highlighted
                ? 'border-primary/60 glow-effect bg-card'
                : 'border-border bg-card hover:border-primary/30'
            }`}
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            {pkg.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-medium text-primary-foreground" style={{ background: 'var(--gradient-primary)' }}>
                Beliebt
              </div>
            )}
            <h3 className="font-heading text-lg font-semibold text-foreground">{pkg.name}</h3>
            <div className="mt-3 mb-1">
              <span className="text-2xl font-bold text-foreground">{pkg.price}</span>
            </div>
            <p className="text-sm text-muted-foreground mb-6">{pkg.desc}</p>
            <ul className="space-y-3 mb-8 flex-1">
              {pkg.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-secondary-foreground">
                  <Check size={16} className="text-primary mt-0.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#kontakt"
              className={`text-center text-sm font-medium py-2.5 rounded-lg transition-all duration-300 ${
                pkg.highlighted
                  ? 'text-primary-foreground hover:opacity-90'
                  : 'border border-border text-foreground hover:bg-secondary'
              }`}
              style={pkg.highlighted ? { background: 'var(--gradient-primary)' } : undefined}
            >
              Jetzt anfragen
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;
