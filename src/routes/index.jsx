import { createFileRoute, Link } from "@tanstack/react-router";
import StorefrontView from "@/components/storefront/StorefrontView";
import { getPrimaryStorefront } from "@/lib/server-fns";
import { SITE_URL } from "@/lib/site-config";

export const Route = createFileRoute("/")({
  loader: () => getPrimaryStorefront(),
  component: Home,
  head: ({ loaderData }) => {
    const shop = loaderData?.shop;
    const name = shop ? `${shop.name} — Parfumerie` : "Perfume QR — boutiques de parfums";
    const description =
      shop?.tagline ||
      "Découvrez notre catalogue de parfums et commandez directement sur WhatsApp.";
    const image = shop?.cover_url || shop?.logo_url || "";

    return {
      meta: [
        { title: name },
        { name: "description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Perfume QR" },
        { property: "og:title", content: name },
        { property: "og:description", content: description },
        { property: "og:url", content: SITE_URL },
        ...(image ? [{ property: "og:image", content: image }] : []),
        { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
      ],
      links: [{ rel: "canonical", href: SITE_URL }],
    };
  },
});

function Home() {
  const data = Route.useLoaderData();

  if (!data) {
    return (
      <div className="landing-dark flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
        <h1 className="text-4xl">Aucune boutique en ligne pour le moment.</h1>
        <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
          Créez votre boutique depuis l'espace de gestion, elle apparaîtra ici.
        </p>
        <Link to="/platform" className="btn-gold mt-8 px-6 py-3">
          Découvrir Perfume QR
        </Link>
      </div>
    );
  }

  return <StorefrontView shop={data.shop} products={data.products} />;
}