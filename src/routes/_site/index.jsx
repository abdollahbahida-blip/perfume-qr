import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Features from "@/components/landing/Features";
import ClosingCta from "@/components/landing/ClosingCta";

export const Route = createFileRoute("/_site/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Perfume QR — a scannable catalogue for every perfume boutique" },
      {
        name: "description",
        content:
          "Give your perfume boutique its own link, catalogue and QR code. Clients browse your scents and order on WhatsApp in one tap.",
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
      <ClosingCta />
    </>
  );
}