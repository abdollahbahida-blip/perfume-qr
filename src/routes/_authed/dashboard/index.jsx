import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { listMyShops } from "@/lib/server-fns";
import ShopCard from "@/components/dashboard/ShopCard";
import StatCard from "@/components/dashboard/StatCard";

export const Route = createFileRoute("/_authed/dashboard/")({
  ssr: false,
  // The Super Admin's home is the platform administration screen.
  beforeLoad: ({ context }) => {
    if (context.user?.role === "admin") throw redirect({ to: "/dashboard/admin" });
  },
  // A store owner with one assigned boutique lands straight in it instead of a list.
  loader: async ({ context }) => {
    const shops = await listMyShops();
    if (context.user?.role !== "admin" && shops.length === 1) {
      throw redirect({ to: "/dashboard/$shopId", params: { shopId: shops[0].id } });
    }
    return shops;
  },
  component: Overview,
});

function Overview() {
  const shops = Route.useLoaderData();
  const scents = shops.reduce((total, shop) => total + (shop.product_count ?? 0), 0);
  const live = shops.filter((shop) => shop.active).length;

  return (
    <div className="px-6 py-10 md:px-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label-caps">Espace pro</p>
          <h1 className="mt-3 text-4xl md:text-5xl">Vos boutiques</h1>
        </div>
        <Link to="/dashboard/new" className="btn-gold gap-2 px-5 py-3">
          <Plus className="size-4" strokeWidth={1.8} />
          Nouvelle boutique
        </Link>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <StatCard label="Boutiques" value={shops.length} />
        <StatCard label="En ligne" value={live} hint="Visibles par vos clients" />
        <StatCard label="Parfums" value={scents} hint="Tous catalogues confondus" />
      </div>

      {shops.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-sm border border-dashed border-border px-6 py-20 text-center">
          <h2 className="text-3xl">Votre première boutique commence ici.</h2>
          <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
            Ajoutez votre nom, votre WhatsApp et quelques parfums : votre QR code est prêt à
            imprimer.
          </p>
          <Link to="/dashboard/new" className="btn-gold mt-8 px-6 py-3">
            Créer une boutique
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {shops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      )}
    </div>
  );
}