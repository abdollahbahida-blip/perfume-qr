import { useState } from "react";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductsTab from "@/components/dashboard/ProductsTab";
import CategoriesTab from "@/components/dashboard/CategoriesTab";
import SettingsTab from "@/components/dashboard/SettingsTab";
import QrPanel from "@/components/dashboard/QrPanel";
import AnalyticsTab from "@/components/dashboard/AnalyticsTab";
import { getShopDetail } from "@/lib/server-fns";

export const Route = createFileRoute("/_authed/dashboard/$shopId")({
  ssr: false,
  validateSearch: (search) => ({
    tab: typeof search.tab === "string" ? search.tab : "products",
  }),
  // A store owner who signs in from another boutique's link is sent to their own
  // space instead of being shown a shop they may not manage.
  loader: async ({ params }) => {
    try {
      return await getShopDetail({ data: { shopId: params.shopId } });
    } catch (error) {
      if (error?.status === 403) throw redirect({ to: "/dashboard" });
      throw error;
    }
  },
  component: ManageShop,
});

function ManageShop() {
  const { shop, products, categories, analytics } = Route.useLoaderData();
  const { tab } = Route.useSearch();
  const [current, setCurrent] = useState(tab);

  return (
    <div className="px-6 py-10 md:px-10 md:py-14">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1.5 text-[12.5px] text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" strokeWidth={1.6} />
        Retour à vos boutiques
      </Link>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="label-caps">Boutique</span>
            <span className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground">
              {shop.active ? "En ligne" : "Masquée"}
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
          Ouvrir le catalogue
          <ArrowUpRight className="size-3.5" strokeWidth={1.6} />
        </Link>
      </div>

      <Tabs value={current} onValueChange={setCurrent} className="mt-10">
        <TabsList className="w-full justify-start gap-1 border-b border-border bg-transparent p-0">
          <TabsTrigger
            value="products"
            className="rounded-none border-b-2 border-transparent px-4 pb-3 text-[13px] data-[state=active]:border-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            Parfums
          </TabsTrigger>
          <TabsTrigger
            value="categories"
            className="rounded-none border-b-2 border-transparent px-4 pb-3 text-[13px] data-[state=active]:border-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            Catégories
          </TabsTrigger>
          <TabsTrigger
            value="analytics"
            className="rounded-none border-b-2 border-transparent px-4 pb-3 text-[13px] data-[state=active]:border-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none"
          >
            Statistiques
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
            Réglages
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="mt-8">
          <ProductsTab shop={shop} products={products} categories={categories} />
        </TabsContent>
        <TabsContent value="categories" className="mt-8">
          <CategoriesTab shop={shop} categories={categories} products={products} />
        </TabsContent>
        <TabsContent value="analytics" className="mt-8">
          <AnalyticsTab analytics={analytics} />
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