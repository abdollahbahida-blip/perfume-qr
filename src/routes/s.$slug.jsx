import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import StorefrontView from "@/components/storefront/StorefrontView";
import { getStorefront } from "@/lib/server-fns";

const COPY = {
  notOpen: "Cette boutique n'est pas ouverte.",
  notOpenSub:
    "Le lien a peut-être changé, ou la boutique fait une pause. Demandez le nouveau QR code au propriétaire.",
  browse: "Voir les boutiques",
};

export const Route = createFileRoute("/s/$slug")({
  loader: ({ params }) => getStorefront({ data: { slug: params.slug } }),
  component: Storefront,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData ? `${loaderData.shop.name} — Perfume QR` : "Boutique — Perfume QR",
      },
      {
        name: "description",
        content:
          loaderData?.shop?.tagline ||
          "Parcourez ce catalogue de parfums et commandez directement sur WhatsApp.",
      },
    ],
  }),
});

function Storefront() {
  const data = Route.useLoaderData();

  if (!data) {
    return (
      <div className="landing-dark flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
        <Sparkles className="size-6 text-accent" strokeWidth={1.4} />
        <h1 className="mt-6 text-4xl">{COPY.notOpen}</h1>
        <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
          {COPY.notOpenSub}
        </p>
        <Link to="/shops" className="btn-gold mt-8 px-6 py-3">
          {COPY.browse}
        </Link>
      </div>
    );
  }

  return <StorefrontView shop={data.shop} products={data.products} />;
}