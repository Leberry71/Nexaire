import { Shield, Rocket, HeartHandshake, Code2, Clock, Award } from 'lucide-react';

const benefits = [
  { icon: Award, title: 'Premium-Qualität', desc: 'Jedes Projekt wird mit höchsten Ansprüchen an Design und Technik umgesetzt.' },
  { icon: Rocket, title: 'Schnelle Umsetzung', desc: 'Effiziente Prozesse für eine termingerechte Lieferung ohne Kompromisse.' },
  { icon: Code2, title: 'Modernste Technologie', desc: 'Wir setzen auf aktuelle Frameworks und Best Practices der Branche.' },
  { icon: HeartHandshake, title: 'Persönliche Betreuung', desc: 'Ein fester Ansprechpartner begleitet Sie von der Idee bis zum Launch.' },
  { icon: Shield, title: 'DSGVO-konform', desc: 'Datenschutz und rechtliche Sicherheit sind bei uns von Anfang an integriert.' },
  { icon: Clock, title: 'Langfristiger Support', desc: 'Auch nach dem Launch stehen wir Ihnen mit Wartung und Optimierung zur Seite.' },
];

const Benefits = () => (
  <section id="vorteile" className="section-padding">
    <div className="container-tight">
      <div className="text-center mb-16 reveal">
        <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">Vorteile</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
          Warum <span className="gradient-text">Nexaire</span>?
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Wir verbinden Ästhetik mit Funktionalität – für digitale Erlebnisse, die überzeugen.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {benefits.map((b, i) => (
          <div
            key={b.title}
            className="reveal flex gap-4 p-5 rounded-xl hover:bg-card/60 transition-colors duration-300"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <b.icon size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-1">{b.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Benefits;
