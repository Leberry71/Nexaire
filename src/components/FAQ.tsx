import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  { q: 'Wie lange dauert die Erstellung einer Website?', a: 'Je nach Umfang zwischen 2–6 Wochen. Ein Onepager kann innerhalb weniger Tage fertig sein, während komplexere Projekte entsprechend mehr Zeit benötigen.' },
  { q: 'Was kostet eine Website bei Nexaire?', a: 'Unsere Pakete starten ab 799 €. Der finale Preis hängt von Ihren individuellen Anforderungen ab – wir erstellen Ihnen gerne ein unverbindliches Angebot.' },
  { q: 'Kann ich meine bestehende Website redesignen lassen?', a: 'Ja, wir analysieren Ihren aktuellen Auftritt und entwickeln ein modernes Redesign, das Ihre Marke optimal präsentiert und Conversions steigert.' },
  { q: 'Sind die Websites DSGVO-konform?', a: 'Selbstverständlich. Datenschutz ist bei uns Standard – von Cookie-Consent über Impressum bis hin zu datenschutzkonformer Analyse.' },
  { q: 'Bieten Sie auch laufende Wartung an?', a: 'Ja, mit unserem Wartungs- und Hosting-Paket ab 59 € monatlich kümmern wir uns um Updates, Sicherheit, Backups und Performance.' },
  { q: 'Welche Technologien verwenden Sie?', a: 'Wir nutzen moderne Frameworks und Tools wie React, Next.js, Tailwind CSS und headless CMS-Systeme – je nach Projektanforderung.' },
  { q: 'Wie läuft die Zusammenarbeit ab?', a: 'Nach einem kostenlosen Erstgespräch erstellen wir ein Konzept, entwickeln das Design und setzen Ihr Projekt um. Sie erhalten regelmäßige Updates und können jederzeit Feedback geben.' },
];

const FAQ = () => (
  <section id="faq" className="section-padding">
    <div className="container-tight max-w-3xl">
      <div className="text-center mb-16 reveal">
        <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">FAQ</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
          Häufig gestellte <span className="gradient-text">Fragen</span>
        </h2>
      </div>

      <Accordion type="single" collapsible className="reveal space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="border border-border rounded-xl px-5 bg-card data-[state=open]:border-primary/30 transition-colors"
          >
            <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline py-4">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQ;
