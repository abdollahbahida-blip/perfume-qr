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
          <p className="label-caps">الداشبورد</p>
          <h1 className="mt-3 text-4xl md:text-5xl">البوتيكات ديالك</h1>
        </div>
        <Link to="/dashboard/new" className="btn-gold gap-2 px-5 py-3">
          <Plus className="size-4" strokeWidth={1.8} />
          بوتيك جديد
        </Link>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <StatCard label="البوتيكات" value={shops.length} />
        <StatCard label="خدّام" value={live} hint="كيبان للكليان" />
        <StatCard label="العطور" value={scents} hint="فكل الكاتالوجات" />
      </div>

      {shops.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-sm border border-dashed border-border px-6 py-20 text-center">
          <h2 className="text-3xl">أول بوتيك كيبدا من هنا.</h2>
          <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
            زيد السمية، الواتساب و شي عطور، و الكود QR ديالك كيولي واجد للطبع.
          </p>
          <Link to="/dashboard/new" className="btn-gold mt-8 px-6 py-3">
            دير بوتيك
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