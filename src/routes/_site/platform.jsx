import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import DashboardPreview from "@/components/landing/DashboardPreview";
import Benefits from "@/components/landing/Benefits";
import DemoStore from "@/components/landing/DemoStore";
import QrFlow from "@/components/landing/QrFlow";
import Pricing from "@/components/landing/Pricing";
import ClosingCta from "@/components/landing/ClosingCta";

export const Route = createFileRoute("/_site/platform")({
  component: Platform,
  head: () => ({
    meta: [
      { title: "Perfume QR — la boutique digitale de votre parfumerie" },
      {
        name: "description",
        content:
          "Boutiques digitales pour les parfumeries au Maroc : catalogue, QR code unique, espace de gestion et commandes WhatsApp. Paiement unique, sans abonnement.",
      },
    ],
  }),
});

function Platform() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <DashboardPreview />
      <Benefits />
      <DemoStore />
      <QrFlow />
      <Pricing />
      <ClosingCta />
    </>
  );
}