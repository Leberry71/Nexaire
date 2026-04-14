import {
  Globe, RefreshCcw, FileText, Zap, Server, Search, Calendar, Mail, Users,
} from 'lucide-react';

const services = [
  { icon: Globe, title: 'Website-Erstellung', desc: 'Maßgeschneiderte Websites mit modernem Design und optimaler Performance für Ihren Geschäftserfolg.' },
  { icon: RefreshCcw, title: 'Website-Redesign', desc: 'Ihr bestehender Auftritt wird in ein zeitgemäßes, conversion-starkes Erlebnis verwandelt.' },
  { icon: FileText, title: 'Landingpages & Onepager', desc: 'Fokussierte Seiten mit klarer Botschaft – perfekt für Kampagnen, Launches und Lead-Generierung.' },
  { icon: Zap, title: 'Automatisierungen', desc: 'Digitale Prozesse automatisieren, Zeit sparen und Effizienz steigern – individuell für Ihr Business.' },
  { icon: Server, title: 'Hosting & Wartung', desc: 'Schnelles, sicheres Hosting mit regelmäßigen Updates und persönlichem Support.' },
  { icon: Search, title: 'SEO-Optimierung', desc: 'Bessere Rankings, mehr Sichtbarkeit – mit strategischer Suchmaschinenoptimierung.' },
  { icon: Calendar, title: 'Kalender-Integration', desc: 'Online-Terminbuchung direkt auf Ihrer Website – nahtlos und benutzerfreundlich.' },
  { icon: Mail, title: 'E-Mail-Integration', desc: 'Professionelle E-Mail-Systeme und Newsletter-Anbindung für effektive Kommunikation.' },
  { icon: Users, title: 'Kontakt- & Lead-Systeme', desc: 'Intelligente Formulare und CRM-Anbindungen für maximale Kundengewinnung.' },
];

const Services = () => (
  <section id="leistungen" className="section-padding">
    <div className="container-tight">
      <div className="text-center mb-16 reveal">
        <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">Leistungen</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
          Alles für Ihren <span className="gradient-text">digitalen Erfolg</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Von der Konzeption bis zur Umsetzung – wir liefern ganzheitliche digitale Lösungen auf höchstem Niveau.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div
            key={s.title}
            className="reveal group relative p-6 rounded-xl border border-border bg-card hover:border-primary/40 transition-all duration-300 hover:shadow-lg"
            style={{ transitionDelay: `${i * 50}ms` }}
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <s.icon size={20} className="text-primary" />
            </div>
            <h3 className="font-heading font-semibold text-foreground mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
