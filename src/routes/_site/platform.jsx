import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Benefits from "@/components/landing/Benefits";
import DemoStore from "@/components/landing/DemoStore";
import WhatsAppBand from "@/components/landing/WhatsAppBand";
import DashboardPreview from "@/components/landing/DashboardPreview";
import Features from "@/components/landing/Features";
import QrFlow from "@/components/landing/QrFlow";
import Pricing from "@/components/landing/Pricing";
import ClosingCta from "@/components/landing/ClosingCta";
import { getPrimaryStorefront } from "@/lib/server-fns";
import { SITE_URL } from "@/lib/site-config";

export const Route = createFileRoute("/_site/platform")({
  loader: () => getPrimaryStorefront(),
  component: Platform,
  head: () => ({
    meta: [
      { title: "Perfume QR — la boutique digitale de votre parfumerie" },
      {
        name: "description",
        content:
          "Boutiques digitales pour les parfumeries au Maroc : catalogue, QR code unique, espace de gestion et commandes WhatsApp. Paiement unique, sans abonnement.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Perfume QR" },
      { property: "og:title", content: "Perfume QR — la boutique digitale de votre parfumerie" },
      {
        property: "og:description",
        content:
          "Catalogue, QR code, espace de gestion et commandes WhatsApp pour les parfumeries au Maroc.",
      },
      { property: "og:url", content: `${SITE_URL}/platform` },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/platform` }],
  }),
});

function Platform() {
  const data = Route.useLoaderData();

  return (
    <>
      <Hero />
      <HowItWorks />
      <Benefits />
      <DemoStore shop={data?.shop} products={data?.products} />
      <WhatsAppBand />
      <QrFlow shop={data?.shop} />
      <DashboardPreview />
      <Features />
      <Pricing />
      <ClosingCta />
    </>
  );
}