import { useState, useEffect } from 'react';

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'all');
    setVisible(false);
  };

  const reject = () => {
    localStorage.setItem('cookie-consent', 'essential');
    setVisible(false);
  };

  const saveSettings = () => {
    const val = [analytics && 'analytics', marketing && 'marketing'].filter(Boolean).join(',') || 'essential';
    localStorage.setItem('cookie-consent', val);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[100] animate-fade-in-up sm:left-auto sm:right-6 sm:max-w-md">
      <div className="glass-surface rounded-xl p-5 shadow-2xl">
        <p className="text-sm text-foreground font-medium mb-1">Cookie-Einstellungen</p>
        <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
          Wir verwenden Cookies, um Ihnen die beste Erfahrung zu bieten. Weitere Infos in unserer{' '}
          <a href="/datenschutz" className="underline hover:text-foreground transition-colors">Datenschutzerklärung</a>.
        </p>

        {showSettings && (
          <div className="space-y-3 mb-4 p-3 rounded-lg bg-secondary/50">
            <label className="flex items-center gap-3 text-xs text-foreground">
              <input type="checkbox" checked disabled className="accent-primary" />
              Notwendig (immer aktiv)
            </label>
            <label className="flex items-center gap-3 text-xs text-foreground cursor-pointer">
              <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="accent-primary" />
              Analyse-Cookies
            </label>
            <label className="flex items-center gap-3 text-xs text-foreground cursor-pointer">
              <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="accent-primary" />
              Marketing-Cookies
            </label>
          </div>
        )}

        <div className="flex gap-2">
          {showSettings ? (
            <button onClick={saveSettings} className="flex-1 py-2 rounded-lg text-xs font-medium text-primary-foreground hover:opacity-90 transition-opacity" style={{ background: 'var(--gradient-primary)' }}>
              Speichern
            </button>
          ) : (
            <>
              <button onClick={reject} className="flex-1 py-2 rounded-lg text-xs font-medium border border-border text-foreground hover:bg-secondary transition-colors">
                Ablehnen
              </button>
              <button onClick={() => setShowSettings(true)} className="flex-1 py-2 rounded-lg text-xs font-medium border border-border text-foreground hover:bg-secondary transition-colors">
                Einstellungen
              </button>
              <button onClick={accept} className="flex-1 py-2 rounded-lg text-xs font-medium text-primary-foreground hover:opacity-90 transition-opacity" style={{ background: 'var(--gradient-primary)' }}>
                Akzeptieren
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
