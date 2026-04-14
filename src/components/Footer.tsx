const Footer = () => (
  <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
    <div className="container-tight">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <a href="#" className="font-heading text-lg font-bold text-foreground">
            Nexaire<span className="gradient-text">.</span>
          </a>
          <p className="text-xs text-muted-foreground mt-1">Premium Webdesign & Digitalagentur</p>
        </div>

        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <a href="/datenschutz" className="hover:text-foreground transition-colors">Datenschutz</a>
          <a href="/impressum" className="hover:text-foreground transition-colors">Impressum</a>
          <a href="#kontakt" className="hover:text-foreground transition-colors">Kontakt</a>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Nexaire. Alle Rechte vorbehalten.
      </div>
    </div>
  </footer>
);

export default Footer;
