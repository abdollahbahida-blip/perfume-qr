import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductsTab from "@/components/dashboard/ProductsTab";
import SettingsTab from "@/components/dashboard/SettingsTab";
import QrPanel from "@/components/dashboard/QrPanel";
import { getShopDetail } from "@/lib/server-fns";

export const Route = createFileRoute("/_authed/dashboard/$shopId")({
  ssr: false,
  validateSearch: (search) => ({
    tab: typeof search.tab === "string" ? search.tab : "products",
  }),
  loader: ({ params }) => getShopDetail({ data: { shopId: params.shopId } }),
  component: ManageShop,
});

function ManageShop() {
  const { shop, products } = Route.useLoaderData();
  const { tab } = Route.useSearch();
  const [current, setCurrent] = useState(tab);

  return (
    <div className="px-6 py-10 md:px-10 md:py-14">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1.5 text-[12.5px] text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" strokeWidth={1.6} />
        Back to your boutiques
      </Link>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="label-caps">Boutique</span>
            <span className="rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              {shop.active ? "Live" : "Hidden"}
            </span>
          </div>
          <h1 className="mt-2 text-4xl md:text-5xl">{shop.name}</h1>
          <p className="mt-2 text-[13px] text-muted-foreground">
            /s/{shop.slug}
            {shop.city ? ` · ${shop.city}` : ""}
          </p>
        </div>
        <Link
          to="/s/$slug"
          params={{ slug: shop.slug }}
          target="_blank"
          className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2.5 text-[13px] transition-colors hover:bg-secondary"
        >
          Open catalogue
          <ArrowUpRight className="size-3.5" strokeWidth={1.6} />
        </Link>
      </div>

      <Tabs value={current} onValueChange={setCurrent} className="mt-10">
        <TabsList className="w-full justify-start gap-1 border-b border-border bg-transparent p-0">
          <TabsTrigger
            value="products"
            className="rounded-none border-b-2 border-transparent px-4 pb-3 text-[13px] data-[state=active]:border-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            Scents
          </TabsTrigger>
          <TabsTrigger
            value="qr"
            className="rounded-none border-b-2 border-transparent px-4 pb-3 text-[13px] data-[state=active]:border-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            QR code
          </TabsTrigger>
          <TabsTrigger
            value="settings"
            className="rounded-none border-b-2 border-transparent px-4 pb-3 text-[13px] data-[state=active]:border-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="mt-8">
          <ProductsTab shop={shop} products={products} />
        </TabsContent>
        <TabsContent value="qr" className="mt-8">
          <QrPanel shop={shop} />
        </TabsContent>
        <TabsContent value="settings" className="mt-8">
          <SettingsTab shop={shop} />
        </TabsContent>
      </Tabs>
    </div>
  );
}