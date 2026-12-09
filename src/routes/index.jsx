import { createFileRoute, Link } from "@tanstack/react-router";
import StorefrontView from "@/components/storefront/StorefrontView";
import { getPrimaryStorefront } from "@/lib/server-fns";

export const Route = createFileRoute("/")({
  loader: () => getPrimaryStorefront(),
  component: Home,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData?.shop
          ? `${loaderData.shop.name} — Parfumerie`
          : "Perfume QR — boutiques de parfums",
      },
      {
        name: "description",
        content:
          loaderData?.shop?.tagline ||
          "Découvrez notre catalogue de parfums et commandez directement sur WhatsApp.",
      },
    ],
  }),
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