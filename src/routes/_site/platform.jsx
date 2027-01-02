import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/landing/Hero";
import Problems from "@/components/landing/Problems";
import Solution from "@/components/landing/Solution";
import BeforeAfter from "@/components/landing/BeforeAfter";
import Features from "@/components/landing/Features";
import DashboardPreview from "@/components/landing/DashboardPreview";
import DemoStore from "@/components/landing/DemoStore";
import QrFlow from "@/components/landing/QrFlow";
import HowItWorks from "@/components/landing/HowItWorks";
import Pricing from "@/components/landing/Pricing";
import WhatsAppBand from "@/components/landing/WhatsAppBand";
import Faq from "@/components/landing/Faq";
import ClosingCta from "@/components/landing/ClosingCta";
import { getPrimaryStorefront } from "@/lib/server-fns";
import { SITE_URL } from "@/lib/site-config";

export const Route = createFileRoute("/_site/platform")({
  loader: () => getPrimaryStorefront(),
  component: Platform,
  head: () => ({
    meta: [
      { title: "Perfume QR — متجر إلكتروني احترافي لمحل العطور ديالك بـ900 درهم" },
      {
        name: "description",
        content:
          "متجر إلكتروني خاص بمحل العطور ديالك، بالاسم واللوغو ديالك: كتالوج بالصور والأثمنة، تصنيفات، رابط و QR Code خاص بيك، وطلبات مباشرة على واتساب. 900 درهم مرة وحدة، بلا اشتراك شهري.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Perfume QR" },
      {
        property: "og:title",
        content: "Perfume QR — متجر إلكتروني احترافي لمحل العطور ديالك بـ900 درهم",
      },
      {
        property: "og:description",
        content:
          "كتالوج العطور بالصور والأثمنة، رابط و QR Code خاص بالمحل، وطلبات مباشرة على واتساب. 900 درهم مرة وحدة.",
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
      <Problems />
      <Solution />
      <BeforeAfter />
      <Features />
      <DashboardPreview />
      <DemoStore shop={data?.shop} products={data?.products} />
      <QrFlow shop={data?.shop} />
      <HowItWorks />
      <Pricing />
      <WhatsAppBand />
      <Faq />
      <ClosingCta />
    </>
  );
}