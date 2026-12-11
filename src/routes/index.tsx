import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import {
  Benefices,
  Enjeux,
  Expertise,
  Securite,
} from "@/components/landing/Expertise";
import {
  Credibilite,
  CtaBand,
  Processus,
} from "@/components/landing/Credibilite";
import { Contact, Faq, Footer } from "@/components/landing/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Security Documents — Conception de documents sécurisés au Maroc",
      },
      {
        name: "description",
        content:
          "Design anti-fraude, hologrammes, filigranes, encres spéciales : Security Documents conçoit et sécurise vos documents sensibles, pour banques, institutions publiques et entreprises exigeantes au Maroc.",
      },
      {
        property: "og:title",
        content: "Security Documents — Documents sécurisés, design anti-fraude",
      },
      {
        property: "og:description",
        content:
          "Conception de documents sécurisés et conseil en sécurisation documentaire pour banques, institutions publiques et entreprises exigeantes au Maroc.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:description",
        content:
          "Conception de documents sécurisés et design anti-fraude — Maroc.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Enjeux />
        <Expertise />
        <Securite />
        <Benefices />
        <Credibilite />
        <Processus />
        <CtaBand />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
