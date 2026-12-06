import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { listMyShops } from "@/lib/server-fns";
import ShopCard from "@/components/dashboard/ShopCard";
import StatCard from "@/components/dashboard/StatCard";

export const Route = createFileRoute("/_authed/dashboard/")({
  ssr: false,
  loader: () => listMyShops(),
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
          <p className="label-caps">Dashboard</p>
          <h1 className="mt-3 text-4xl md:text-5xl">Your boutiques</h1>
        </div>
        <Link to="/dashboard/new" className="btn-gold gap-2 px-5 py-3">
          <Plus className="size-4" strokeWidth={1.8} />
          New boutique
        </Link>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <StatCard label="Boutiques" value={shops.length} />
        <StatCard label="Live" value={live} hint="Visible to your clients" />
        <StatCard label="Scents" value={scents} hint="Across every catalogue" />
      </div>

      {shops.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-sm border border-dashed border-border px-6 py-20 text-center">
          <h2 className="text-3xl">Your first boutique starts here.</h2>
          <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
            Add your name, your WhatsApp and a few scents, and your QR code is ready to print.
          </p>
          <Link to="/dashboard/new" className="btn-gold mt-8 px-6 py-3">
            Create a boutique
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