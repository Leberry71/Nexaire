import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success('Nachricht gesendet! Wir melden uns in Kürze.');
      (e.target as HTMLFormElement).reset();
    }, 1200);
  };

  return (
    <section id="kontakt" className="section-padding">
      <div className="container-tight max-w-2xl">
        <div className="text-center mb-12 reveal">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">Kontakt</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Lassen Sie uns <span className="gradient-text">sprechen</span>
          </h2>
          <p className="text-muted-foreground">
            Erzählen Sie uns von Ihrem Projekt – wir melden uns innerhalb von 24 Stunden.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="reveal space-y-5 p-8 rounded-xl border border-border bg-card">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">Name *</label>
              <input
                id="name"
                name="name"
                required
                maxLength={100}
                className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                placeholder="Max Mustermann"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">E-Mail *</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={255}
                className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                placeholder="info@firma.de"
              />
            </div>
          </div>
          <div>
            <label htmlFor="company" className="block text-sm font-medium text-foreground mb-1.5">Unternehmen</label>
            <input
              id="company"
              name="company"
              maxLength={100}
              className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
              placeholder="Firma GmbH"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">Nachricht *</label>
            <textarea
              id="message"
              name="message"
              required
              maxLength={2000}
              rows={5}
              className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
              placeholder="Beschreiben Sie kurz Ihr Projekt..."
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Mit dem Absenden stimmen Sie unserer{' '}
            <a href="/datenschutz" className="underline hover:text-foreground transition-colors">Datenschutzerklärung</a> zu.
          </p>
          <button
            type="submit"
            disabled={sending}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg font-medium text-sm text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
            style={{ background: 'var(--gradient-primary)' }}
          >
            {sending ? 'Wird gesendet...' : 'Nachricht senden'}
            <Send size={16} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
