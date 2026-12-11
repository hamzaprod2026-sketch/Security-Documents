import { SectionHead } from "./SectionHead";
import hologramImg from "@/assets/hologram-detail.jpg";

/* ---------------------------------- Enjeux --------------------------------- */

const RISKS = [
  {
    title: "Une fraude en expansion",
    text: "Tentatives de falsification de chèques, certificats, titres et accréditations : les documents sensibles sont une cible privilégiée, y compris au Maroc.",
  },
  {
    title: "Des documents trop faciles à copier",
    text: "Un document mal conçu se reproduit avec un simple scanner et une imprimante grand public. La sécurité ne s'improvise pas en surface.",
  },
  {
    title: "Un risque de crédibilité",
    text: "Un seul document falsifié suffit à fragiliser la confiance de vos partenaires, de vos clients ou des autorités de contrôle.",
  },
  {
    title: "Une exposition réglementaire",
    text: "Les environnements réglementés imposent des garanties documentaires précises, traçables et défendables en cas de contrôle.",
  },
];

export function Enjeux() {
  return (
    <section id="enjeux" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <SectionHead
          eyebrow="Les enjeux"
          title="La fraude documentaire n'épargne aucun secteur."
          lead="Falsification, contrefaçon, usurpation : pour un décideur, l'enjeu dépasse la perte matérielle. C'est la crédibilité de l'institution tout entière qui est exposée."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {RISKS.map((r, i) => (
            <article key={r.title} className="bg-card p-6">
              <span className="font-mono text-xs text-primary">
                0{i + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-medium leading-snug">
                {r.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {r.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Expertise -------------------------------- */

const SERVICES = [
  {
    title: "Conception de documents sécurisés",
    text: "Chèques, certificats, titres d'accès, cartes, coupons : de la structure graphique au choix des substrats, chaque document est conçu pour être difficile à imiter et facile à authentifier.",
    bullets: [
      "Documents financiers, administratifs et titres",
      "Architecture graphique orientée sécurité",
      "Choix des papiers et supports adaptés",
    ],
  },
  {
    title: "Design anti-fraude",
    text: "Les dispositifs de contrôle graphiques sont pensés dès la première esquisse — jamais ajoutés après coup. Le design devient lui-même un dispositif de protection.",
    bullets: [
      "Guilloches, micro-textes, motifs réactifs",
      "Hiérarchisation visible / discret / forensic",
      "Résistance à la copie, au scan et à la retouche",
    ],
  },
  {
    title: "Intégration d'éléments de sécurité",
    text: "Nous coordonnons l'intégration des dispositifs avec vos imprimeurs et fournisseurs, dans le respect des procédés de production réels.",
    bullets: [
      "Hologrammes, filigranes, encres spéciales",
      "Numérotation et marquage sécurisés",
      "Essais d'impression et protocoles de contrôle",
    ],
  },
  {
    title: "Conseil en sécurisation documentaire",
    text: "Audit de vos documents existants et définition d'une politique de sécurité proportionnée à vos risques réels et à vos contraintes budgétaires.",
    bullets: [
      "Audit des documents et points d'entrée",
      "Recommandations hiérarchisées par risque",
      "Accompagnement dans la durée",
    ],
  },
];

export function Expertise() {
  return (
    <section id="expertise" className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <SectionHead
          eyebrow="Expertise & solutions"
          title="Une spécialisation unique : la sécurité par le design."
          lead="Nous ne sommes pas un imprimeur ni une agence générale : nous concevons la sécurité de vos documents, du cahier des charges à la coordination de la production."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              className="rounded-xl border border-border bg-card p-7"
            >
              <span className="font-mono text-xs text-primary">0{i + 1}</span>
              <h3 className="mt-4 font-display text-xl font-medium">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {s.text}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5">
                    <span className="text-primary" aria-hidden="true">—</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Sécurité -------------------------------- */

const LEVELS = [
  {
    num: "01",
    title: "Dissuasion visible",
    text: "Éléments immédiatement perceptibles : hologrammes, encres iridescentes, motifs guillochés. Ils découragent la tentative avant qu'elle n'ait lieu.",
  },
  {
    num: "02",
    title: "Contrôle discret",
    text: "Dispositifs vérifiables à l'œil nu ou avec un outil simple : filigranes, micro-impression, encres à réaction. Un agent formé authentifie un document en quelques secondes.",
  },
  {
    num: "03",
    title: "Preuve d'authenticité",
    text: "Marquages et structures destinés à l'expertise : ils permettent d'établir formellement qu'un document est authentique — ou qu'une copie ne l'est pas.",
  },
];

export function Securite() {
  return (
    <section id="securite" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="Technologies & savoir-faire"
              title="Trois niveaux de protection, une logique : le contrôle."
              lead="Nous organisons chaque dispositif de sécurité selon sa fonction — sans jamais exposer publiquement les détails techniques d'un document en production."
            />
            <div className="mt-10 space-y-8">
              {LEVELS.map((l) => (
                <div key={l.num} className="border-l-2 border-primary/40 pl-5">
                  <p className="font-mono text-xs text-primary">{l.num}</p>
                  <h3 className="mt-2 font-display text-lg font-medium">
                    {l.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {l.text}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-10 rounded-lg border border-primary/25 bg-primary/5 p-5 text-sm leading-relaxed text-muted-foreground">
              La nature exacte des dispositifs retenus reste confidentielle et
              spécifique à chaque programme. Elle n'est partagée qu'avec les
              parties habilitées.
            </p>
          </div>

          <figure className="relative mx-auto max-w-md lg:max-w-none">
            <span className="absolute -left-2.5 -top-2.5 h-5 w-5 border-l-2 border-t-2 border-primary/70" aria-hidden="true" />
            <span className="absolute -right-2.5 -top-2.5 h-5 w-5 border-r-2 border-t-2 border-primary/70" aria-hidden="true" />
            <span className="absolute -bottom-2.5 -left-2.5 h-5 w-5 border-b-2 border-l-2 border-primary/70" aria-hidden="true" />
            <span className="absolute -bottom-2.5 -right-2.5 h-5 w-5 border-b-2 border-r-2 border-primary/70" aria-hidden="true" />
            <img
              src={hologramImg}
              width={1024}
              height={896}
              loading="lazy"
              alt="Détail d'un hologramme de sécurité avec micro-texte gravé"
              className="w-full rounded-lg border border-border object-cover"
            />
            <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              Hologramme — contrôle visuel immédiat
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Bénéfices -------------------------------- */

const BENEFITS = [
  {
    title: "Fiabilité",
    text: "Des documents dont l'authenticité se vérifie sans ambiguïté, par vos équipes comme par des tiers.",
  },
  {
    title: "Confidentialité",
    text: "Une collaboration sous accord de confidentialité dès le premier échange, et une discrétion absolue sur vos dispositifs.",
  },
  {
    title: "Personnalisation",
    text: "Aucune solution standard : chaque programme est conçu pour vos risques réels, vos procédés et vos volumes.",
  },
  {
    title: "Conformité",
    text: "Des dispositifs alignés sur les exigences de vos secteurs et de vos autorités de contrôle.",
  },
  {
    title: "Réduction des risques",
    text: "Moins de fraude, moins de litiges, moins de coûts cachés : la sécurité documentaire est un investissement, pas une dépense.",
  },
];

export function Benefices() {
  return (
    <section className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <SectionHead
          eyebrow="Bénéfices"
          title="Ce que vous gagnez, concrètement."
        />
        <div className="mt-12 divide-y divide-border border-y border-border">
          {BENEFITS.map((b, i) => (
            <div
              key={b.title}
              className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline"
            >
              <span className="font-mono text-xs text-primary sm:col-span-1">
                0{i + 1}
              </span>
              <h3 className="font-display text-lg font-medium sm:col-span-4">
                {b.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground sm:col-span-7">
                {b.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
