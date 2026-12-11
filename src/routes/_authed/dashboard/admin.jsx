import { useState } from "react";
import { createFileRoute, Link, redirect, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import StatCard from "@/components/dashboard/StatCard";
import OwnerAssign from "@/components/dashboard/OwnerAssign";
import LinksDirectory from "@/components/LinksDirectory";
import {
  deleteShop,
  getPlatformAnalytics,
  listAllShops,
  setShopActive,
} from "@/lib/server-fns";

export const Route = createFileRoute("/_authed/dashboard/admin")({
  ssr: false,
  beforeLoad: ({ context }) => {
    if (context.user?.role !== "admin") throw redirect({ to: "/dashboard" });
  },
  loader: async () => {
    const shops = await listAllShops();
    const totals = await getPlatformAnalytics();
    return { shops, totals };
  },
  component: AdminPage,
});

function AdminPage() {
  const { shops, totals } = Route.useLoaderData();
  const router = useRouter();
  const toggle = useServerFn(setShopActive);
  const removeShop = useServerFn(deleteShop);
  const [busy, setBusy] = useState(null);

  const setActive = async (shop, active) => {
    setBusy(shop.id);
    try {
      await toggle({ data: { shopId: shop.id, active } });
      await router.invalidate();
    } catch (error) {
      toast.error(error?.message || "Cette boutique n'a pas pu être modifiée.");
    } finally {
      setBusy(null);
    }
  };

  const destroy = async (shop) => {
    setBusy(shop.id);
    try {
      await removeShop({ data: { shopId: shop.id } });
      await router.invalidate();
      toast.success(`${shop.name} supprimée.`);
    } catch (error) {
      toast.error(error?.message || "Cette boutique n'a pas pu être supprimée.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="px-6 py-10 md:px-10 md:py-14">
      <p className="label-caps">Plateforme</p>
      <h1 className="mt-3 text-4xl md:text-5xl">Toutes les boutiques</h1>
      <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-muted-foreground">
        Chaque boutique de Perfume QR avec son catalogue. Masquez une boutique pour la retirer sans
        la supprimer.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Boutiques" value={totals.shops} />
        <StatCard label="En ligne" value={totals.active} />
        <StatCard label="Parfums" value={totals.products} />
        <StatCard label="Visites" value={totals.visits} hint="Tous catalogues" />
        <StatCard label="Clics WhatsApp" value={totals.whatsapps} hint="Toutes commandes" />
      </div>

      <Link
        to="/dashboard/import"
        className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border bg-card px-5 py-4 transition-colors hover:bg-secondary/50"
      >
        <div>
          <p className="font-heading text-2xl leading-tight">استيراد صور العطور</p>
          <p className="mt-1 text-[12px] text-muted-foreground">
            Import en lot : une photo d'étagère, chaque parfum découpé et ajouté séparément.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[12.5px] text-accent">
          Ouvrir
          <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
        </span>
      </Link>

      <div className="mt-10 overflow-hidden rounded-sm border border-border bg-card">
        <div className="hidden grid-cols-[1.7fr_1.6fr_0.9fr_auto] gap-4 border-b border-border px-5 py-3 text-[11px] text-muted-foreground md:grid">
          <span>Boutique</span>
          <span>Propriétaire</span>
          <span>Visites · WhatsApp</span>
          <span className="text-right">Statut</span>
        </div>

        {shops.length === 0 ? (
          <p className="px-5 py-12 text-center text-[13px] text-muted-foreground">
            Aucune boutique n'a encore été créée.
          </p>
        ) : (
          shops.map((shop) => (
            <div
              key={shop.id}
              className="grid gap-3 border-b border-border px-5 py-4 last:border-b-0 md:grid-cols-[1.7fr_1.6fr_0.9fr_auto] md:items-center md:gap-4"
            >
              <div className="min-w-0">
                <Link
                  to="/dashboard/$shopId"
                  params={{ shopId: shop.id }}
                  className="truncate font-heading text-xl leading-snug hover:text-accent"
                >
                  {shop.name}
                </Link>
                <p className="truncate text-[11.5px] text-muted-foreground">
                  {shop.city || "Sans ville"}
                </p>
              </div>
              <div className="min-w-0">
                <p className="truncate text-[12px] text-foreground">
                  {shop.owner_email || "Non attribuée"}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <OwnerAssign shop={shop} />
                  <Link
                    to="/s/$slug"
                    params={{ slug: shop.slug }}
                    target="_blank"
                    className="text-[11px] text-muted-foreground hover:text-accent"
                  >
                    /s/{shop.slug}
                  </Link>
                </div>
              </div>
              <p className="text-[12px] text-muted-foreground">
                {shop.visits ?? 0} · {shop.whatsapps ?? 0}
                <span className="block text-[11px]">{shop.product_count} parfums</span>
              </p>
              <div className="flex items-center justify-end gap-3">
                <Switch
                  checked={Boolean(shop.active)}
                  disabled={busy === shop.id}
                  onCheckedChange={(checked) => setActive(shop, checked)}
                />
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <button
                      type="button"
                      className="text-[12px] text-muted-foreground underline decoration-border underline-offset-4 hover:text-destructive hover:decoration-destructive"
                    >
                      Supprimer
                    </button>
                  </AlertDialogTrigger>
                  <AlertDialogContent dir="ltr" className="lang-ltr font-body">
                    <AlertDialogHeader>
                      <AlertDialogTitle>Supprimer {shop.name} ?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Le catalogue, ses parfums et son QR code cesseront de fonctionner
                        définitivement.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Annuler</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => destroy(shop)}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        Supprimer
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ))
        )}
      </div>

      <section className="mt-16 border-t border-border pt-10">
        <p className="label-caps">Accès rapide</p>
        <h2 className="mt-3 text-3xl">Liens directs</h2>
        <p className="mt-2 max-w-lg text-[13px] leading-relaxed text-muted-foreground">
          Tous les liens de la plateforme, à enregistrer sur votre téléphone.
        </p>
        <div className="mt-6">
          <LinksDirectory />
        </div>
      </section>
    </div>
  );
}