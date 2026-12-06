import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Features from "@/components/landing/Features";
import Pricing from "@/components/landing/Pricing";
import ClosingCta from "@/components/landing/ClosingCta";

export const Route = createFileRoute("/_site/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Perfume QR — le catalogue de votre boutique, à un scan" },
      {
        name: "description",
        content:
          "Donnez à votre boutique de parfums son lien, son catalogue et son QR code. Vos clients parcourent et commandent sur WhatsApp en un geste.",
      },
    ],
  }),
});

function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Features />
      <Pricing />
      <ClosingCta />
    </>
  );
}