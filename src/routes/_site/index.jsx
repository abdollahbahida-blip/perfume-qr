import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Features from "@/components/landing/Features";
import ClosingCta from "@/components/landing/ClosingCta";

export const Route = createFileRoute("/_site/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Perfume QR — كاتالوج العطور ديالك بمسحة وحدة" },
      {
        name: "description",
        content:
          "عطي للبوتيك ديالك الرابط، الكاتالوج و الكود QR ديالو. الكليان كيقلبو فالعطور و كيطلبو على الواتساب بدقة وحدة.",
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