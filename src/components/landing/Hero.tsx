import heroImg from "@/assets/hero-security.jpg";

function LockIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 text-primary" fill="none" aria-hidden="true">
      <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

const AUDIENCES = [
  "Banques",
  "Institutions publiques",
  "Grandes entreprises",
  "Imprimeurs",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="guilloche-lines absolute inset-0" aria-hidden="true" />
      <div className="hero-glow absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-32 lg:pb-28 lg:pt-44">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Sécurité documentaire · Maroc</p>
            <h1 className="mt-6 font-display text-4xl font-medium leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]">
              Chaque document sensible mérite une protection à la hauteur de
              vos enjeux.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Security Documents conçoit des documents et supports sensibles
              intégrant des éléments de sécurité avancés — pour les banques,
              les institutions publiques et les entreprises qui n'ont pas
              droit à l'erreur.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#contact" className="btn-primary">
                Demander une consultation
              </a>
              <a href="#expertise" className="btn-outline">
                Découvrir notre expertise
              </a>
            </div>

            <p className="mt-7 flex items-center gap-2.5 text-sm text-muted-foreground">
              <LockIcon />
              <span>
                Échanges strictement confidentiels · Accord de confidentialité
                sur demande
              </span>
            </p>
          </div>

          <div className="lg:col-span-5">
            <figure className="relative mx-auto max-w-md lg:max-w-none">
              <span className="absolute -left-2.5 -top-2.5 h-5 w-5 border-l-2 border-t-2 border-primary/70" aria-hidden="true" />
              <span className="absolute -right-2.5 -top-2.5 h-5 w-5 border-r-2 border-t-2 border-primary/70" aria-hidden="true" />
              <span className="absolute -bottom-2.5 -left-2.5 h-5 w-5 border-b-2 border-l-2 border-primary/70" aria-hidden="true" />
              <span className="absolute -bottom-2.5 -right-2.5 h-5 w-5 border-b-2 border-r-2 border-primary/70" aria-hidden="true" />
              <img
                src={heroImg}
                width={1216}
                height={896}
                alt="Document sécurisé : guilloches, filigrane et hologramme de sécurité"
                className="w-full rounded-lg border border-border object-cover"
              />
              <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Spécimen illustratif — dispositifs de sécurité
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-20 border-t border-border pt-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
            Nous travaillons avec
          </p>
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
            {AUDIENCES.map((a) => (
              <span
                key={a}
                className="font-display text-sm font-medium tracking-wide text-foreground/80"
              >
                {a}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
