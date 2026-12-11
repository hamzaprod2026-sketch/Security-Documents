import { useState } from "react";
import { SectionHead } from "./SectionHead";

/* ----------------------------------- FAQ ----------------------------------- */

const FAQ_ITEMS = [
  {
    q: "Comment garantissez-vous la confidentialité de nos échanges ?",
    a: "Chaque mission démarre sous accord de confidentialité (NDA). Les spécifications de sécurité d'un document ne sont partagées qu'entre les parties habilitées, et nous ne divulguons jamais nos références sans l'accord préalable de nos clients.",
  },
  {
    q: "Quels types de documents sécurisez-vous ?",
    a: "Chèques et instruments financiers, certificats et attestations, diplômes, titres d'accès et accréditations, cartes, coupons et bons, documents fiscaux et administratifs. Si votre document est sensible, nous pouvons l'étudier.",
  },
  {
    q: "Quels sont les délais types ?",
    a: "Un audit initial peut être réalisé en quelques jours. La conception complète d'un document sécurisé prend généralement de 2 à 6 semaines, selon la complexité des dispositifs et les validations requises par vos instances internes.",
  },
  {
    q: "Travaillez-vous avec nos imprimeurs ?",
    a: "Oui. Nous concevons de manière indépendante et collaborons avec l'imprimeur de votre choix. Si nécessaire, nous pouvons vous orienter vers des partenaires spécialisés en impression de sécurité.",
  },
  {
    q: "Faut-il réimprimer tous nos documents existants ?",
    a: "Non. Selon votre niveau d'exposition au risque, nous pouvons soit renforcer vos documents actuels, soit préparer une transition progressive vers une nouvelle génération de documents — sans rupture de service.",
  },
  {
    q: "Intervenez-vous en dehors du Maroc ?",
    a: "Notre base est à Casablanca, mais nous accompagnons des clients dans toute l'Afrique du Nord et de l'Ouest pour des programmes documentaires sensibles, y compris avec des déplacements sur site.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-3xl px-6 py-20 lg:py-28">
        <SectionHead
          eyebrow="FAQ"
          title="Les questions que nos clients posent en premier."
          align="center"
        />
        <div className="mt-12">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-b border-border first:border-t">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-display text-base font-medium sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={`font-mono text-lg leading-none text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-8 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Contact --------------------------------- */

const CONTACT_EMAIL = "contact@securitydocuments.ma";
const CONTACT_PHONE = "+212 (0)5 22 00 00 00";

function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `Demande de consultation — ${data.get("organisation")}`;
    const body = [
      `Nom : ${data.get("nom")}`,
      `Organisation : ${data.get("organisation")}`,
      `Email : ${data.get("email")}`,
      `Téléphone : ${data.get("telephone") || "—"}`,
      `Type d'organisation : ${data.get("typeOrganisation")}`,
      `Type de document : ${data.get("typeDocument")}`,
      `Volume estimé : ${data.get("volume")}`,
      "",
      "Contexte :",
      `${data.get("message")}`,
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-border bg-card p-7 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className="label-field">Nom & prénom *</label>
          <input id="nom" name="nom" required className="input-field" placeholder="Votre nom" />
        </div>
        <div>
          <label htmlFor="organisation" className="label-field">Organisation *</label>
          <input id="organisation" name="organisation" required className="input-field" placeholder="Nom de votre organisation" />
        </div>
        <div>
          <label htmlFor="email" className="label-field">Email professionnel *</label>
          <input id="email" name="email" type="email" required className="input-field" placeholder="vous@organisation.ma" />
        </div>
        <div>
          <label htmlFor="telephone" className="label-field">Téléphone</label>
          <input id="telephone" name="telephone" type="tel" className="input-field" placeholder="+212 ..." />
        </div>
        <div>
          <label htmlFor="typeOrganisation" className="label-field">Type d'organisation</label>
          <select id="typeOrganisation" name="typeOrganisation" className="input-field" defaultValue="Entreprise privée">
            <option>Banque</option>
            <option>Institution publique</option>
            <option>Entreprise privée</option>
            <option>Imprimeur</option>
            <option>Autre</option>
          </select>
        </div>
        <div>
          <label htmlFor="typeDocument" className="label-field">Type de document concerné</label>
          <select id="typeDocument" name="typeDocument" className="input-field" defaultValue="À définir">
            <option>Chèques / instruments financiers</option>
            <option>Certificats / attestations</option>
            <option>Titres d'accès / accréditations</option>
            <option>Cartes</option>
            <option>Coupons / bons</option>
            <option>À définir</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="volume" className="label-field">Volume annuel estimé</label>
          <select id="volume" name="volume" className="input-field" defaultValue="À définir">
            <option>Moins de 1 000 exemplaires</option>
            <option>1 000 – 10 000 exemplaires</option>
            <option>10 000 – 100 000 exemplaires</option>
            <option>Plus de 100 000 exemplaires</option>
            <option>À définir</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="label-field">Votre contexte *</label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className="input-field resize-none"
            placeholder="Décrivez brièvement vos documents, vos préoccupations en matière de sécurité et vos échéances."
          />
        </div>
      </div>

      <button type="submit" className="btn-primary mt-6 w-full">
        Envoyer la demande de consultation
      </button>

      {sent ? (
        <p className="mt-4 text-sm text-primary" role="status">
          Votre logiciel de messagerie s'est ouvert avec votre demande
          pré-remplie. Il ne reste qu'à l'envoyer — nous répondons sous 48
          heures ouvrées.
        </p>
      ) : (
        <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
          Vos informations restent strictement confidentielles et ne servent
          qu'à préparer notre réponse. Un accord de confidentialité peut être
          signé avant tout échange détaillé.
        </p>
      )}
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHead
              eyebrow="Contact"
              title="Parlons de vos documents sensibles."
              lead="Une demande précise appelle une réponse précise. Décrivez-nous votre contexte : nous reviendrons vers vous avec une première analyse et les prochaines étapes."
            />

            <dl className="mt-10 space-y-6">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  Email
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-display text-lg font-medium text-foreground transition-colors hover:text-primary"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  Téléphone
                </dt>
                <dd className="mt-1.5 font-display text-lg font-medium">
                  {CONTACT_PHONE}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  Localisation
                </dt>
                <dd className="mt-1.5 font-display text-lg font-medium">
                  Casablanca, Maroc
                </dd>
                <dd className="mt-1 text-sm text-muted-foreground">
                  Déplacements possibles sur site, au Maroc et dans la région.
                </dd>
              </div>
            </dl>

            <p className="mt-10 rounded-lg border border-primary/25 bg-primary/5 p-5 text-sm leading-relaxed text-muted-foreground">
              Toute demande est traitée de manière confidentielle. Nous signons
              volontiers un accord de confidentialité avant tout échange
              détaillé sur vos documents.
            </p>
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Footer ---------------------------------- */

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          © 2026 Security Documents — Conception de documents sécurisés.
          Casablanca, Maroc.
        </p>
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
          Discrétion & confidentialité garantis
        </p>
      </div>
    </footer>
  );
}
