import heroMockup from '@/assets/hero-mockup.jpg';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center section-padding pt-28 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--gradient-glow)' }} />
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl bg-primary" />

      <div className="container-tight relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-secondary/50 text-xs text-muted-foreground">
              <Sparkles size={14} className="text-primary" />
              Premium Webdesign & Digitalagentur
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-foreground text-balance">
              Websites, die{' '}
              <span className="gradient-text">Eindruck</span>{' '}
              hinterlassen.
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Wir entwickeln hochwertige Business-Websites, Landingpages und digitale Lösungen –
              modern, performant und conversion-optimiert.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#kontakt"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-medium text-sm text-primary-foreground transition-all duration-300 hover:opacity-90 animate-pulse-glow"
                style={{ background: 'var(--gradient-primary)' }}
              >
                Projekt starten
                <ArrowRight size={16} />
              </a>
              <a
                href="#leistungen"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-medium text-sm border border-border text-foreground hover:bg-secondary transition-colors duration-300"
              >
                Leistungen entdecken
              </a>
            </div>

            <div className="flex items-center gap-8 pt-4">
              {[
                { value: '100+', label: 'Projekte' },
                { value: '5★', label: 'Bewertung' },
                { value: '24h', label: 'Antwortzeit' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl opacity-30 blur-2xl bg-primary" />
            <img
              src={heroMockup}
              alt="Nexaire Premium Webdesign Mockup"
              width={1280}
              height={800}
              className="relative rounded-2xl shadow-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
