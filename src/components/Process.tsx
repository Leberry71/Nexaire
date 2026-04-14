import { MessageSquare, Palette, Code, Rocket } from 'lucide-react';

const steps = [
  { icon: MessageSquare, num: '01', title: 'Beratung & Analyse', desc: 'Wir lernen Ihr Unternehmen und Ihre Ziele kennen und entwickeln eine klare digitale Strategie.' },
  { icon: Palette, num: '02', title: 'Design & Konzept', desc: 'Ein maßgeschneidertes Design entsteht – modern, markenkonform und auf Conversion optimiert.' },
  { icon: Code, num: '03', title: 'Entwicklung', desc: 'Ihr Projekt wird mit modernster Technologie umgesetzt – performant, sicher und responsiv.' },
  { icon: Rocket, num: '04', title: 'Launch & Support', desc: 'Nach gründlichem Testing geht Ihre Website live. Wir bleiben Ihr Partner für Wartung und Wachstum.' },
];

const Process = () => (
  <section id="ablauf" className="section-padding">
    <div className="container-tight">
      <div className="text-center mb-16 reveal">
        <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">Ablauf</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
          In 4 Schritten zum <span className="gradient-text">Ergebnis</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Ein strukturierter Prozess für maximale Effizienz und Qualität.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <div
            key={s.num}
            className="reveal relative p-6 rounded-xl border border-border bg-card text-center group hover:border-primary/40 transition-all duration-300"
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <span className="text-5xl font-bold text-primary/10 absolute top-4 right-4 font-heading group-hover:text-primary/20 transition-colors">
              {s.num}
            </span>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
              <s.icon size={22} className="text-primary" />
            </div>
            <h3 className="font-heading font-semibold text-foreground mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
