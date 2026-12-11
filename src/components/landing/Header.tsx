const NAV = [
  { label: "Enjeux", href: "#enjeux" },
  { label: "Expertise", href: "#expertise" },
  { label: "Sécurité", href: "#securite" },
  { label: "Processus", href: "#processus" },
  { label: "FAQ", href: "#faq" },
];

function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 text-primary" aria-hidden="true" fill="none">
      <rect x="1.25" y="1.25" width="29.5" height="29.5" rx="7" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="8.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="16" cy="16" r="5" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <circle cx="16" cy="16" r="1.75" fill="currentColor" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="/" className="flex items-center gap-3">
          <LogoMark />
          <span className="font-display text-base font-semibold tracking-wide">
            Security <span className="text-primary">Documents</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className="btn-primary hidden sm:inline-flex">
            Nous contacter
          </a>
          <a href="#contact" className="btn-outline sm:hidden">
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
