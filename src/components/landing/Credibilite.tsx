import { SectionHead } from "./SectionHead";

/* ------------------------------- Crédibilité ------------------------------- */

const REFS = [
  {
    tag: "Secteur bancaire",
    title: "Programme de chèques sécurisés",
    text: "Refonte complète des dispositifs graphiques d'une gamme de chèques et coordination technique avec l'imprimeur partenaire.",
  },
  {
    tag: "Institution publique",
    title: "Titres d'accréditation",
    text: "Conception de badges et titres à contrôle d'authenticité multi-niveaux pour un opérateur national.",
  },
  {
    tag: "Impression de sécurité",
    title: "Ligne de certificats",
    text: "Développement d'une gamme de certificats à révélage progressif pour un imprimeur spécialisé.",
  },
];

export function Credibilite() {
  return (
    <section id="credibilite" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <SectionHead
          eyebrow="Crédibilité"
          title="Un partenaire pour les environnements les plus exigeants."
          lead="Nous intervenons auprès d'acteurs pour qui la moindre faille documentaire a des conséquences réelles. Nos références sont présentées de manière anonymisée, conformément à nos engagements de confidentialité."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {REFS.map((r) => (
            <article
              key={r.title}
              className="flex flex-col rounded-xl border border-border bg-card p-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
                {r.tag}
              </p>
              <h3 className="mt-4 font-display text-lg font-medium leading-snug">
                {r.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {r.text}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-primary/25 bg-primary/5 p-6 sm:p-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
            Cadre de travail
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Notre démarche s'appuie sur les principes des référentiels reconnus
            en impression de sécurité (ISO 14298) et en management de la
            sécurité de l'information (ISO/IEC 27001), ainsi que sur des
            règles internes strictes : accès restreint aux fichiers de
            production, traçabilité des épreuves et destruction contrôlée des
            supports sensibles.
          </p>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Processus -------------------------------- */

const STEPS = [
  {
    num: "01",
    title: "Analyse",
    text: "Compréhension de vos documents, de vos risques et de vos contraintes réglementaires. Premier échange sous confidentialité.",
  },
  {
    num: "02",
    title: "Conception",
    text: "Développement du design et de la stratégie de sécurité : chaque dispositif a une fonction précise et documentée.",
  },
  {
    num: "03",
    title: "Sécurisation",
    text: "Intégration des éléments de sécurité, essais d'impression et protocoles de contrôle qualité avant validation.",
  },
  {
    num: "04",
    title: "Livraison & accompagnement",
    text: "Transmission à la production, formation de vos équipes de contrôle et suivi du programme dans la durée.",
  },
];

export function Processus() {
  return (
    <section id="processus" className="border-t border-paper-border bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <SectionHead
          tone="paper"
          eyebrow="Processus"
          title="Une méthode rigoureuse, en quatre étapes."
          lead="Un cadre de travail clair, de la première rencontre à la mise en production — sans zone d'ombre sur les responsabilités et les délais."
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.num} className="border-t-2 border-paper-accent/40 pt-5">
              <p className="font-mono text-sm text-paper-accent">{s.num}</p>
              <h3 className="mt-3 font-display text-lg font-medium text-paper-foreground">
                {s.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-paper-muted">
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- CTA band -------------------------------- */

export function CtaBand() {
  return (
    <section className="relative overflow-hidden border-t border-border">
      <div className="guilloche-lines absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-6 py-20 text-center lg:py-24">
        <p className="eyebrow">Prochaine étape</p>
        <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-balance sm:text-4xl">
          Vos documents sensibles méritent une réponse sur mesure.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
          Présentez-nous votre contexte en quelques lignes. Nous vous
          répondons sous 48 heures ouvrées, avec la plus grande discrétion.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#contact" className="btn-primary">
            Demander une consultation
          </a>
          <a href="#faq" className="btn-outline">
            Consulter la FAQ
          </a>
        </div>
      </div>
    </section>
  );
}
