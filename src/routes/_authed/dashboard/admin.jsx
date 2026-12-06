import { useState } from "react";
import { createFileRoute, Link, redirect, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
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
import { deleteShop, listAllShops, setShopActive } from "@/lib/server-fns";

export const Route = createFileRoute("/_authed/dashboard/admin")({
  ssr: false,
  beforeLoad: ({ context }) => {
    if (context.user?.role !== "admin") throw redirect({ to: "/dashboard" });
  },
  loader: () => listAllShops(),
  component: AdminPage,
});

function AdminPage() {
  const shops = Route.useLoaderData();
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
      toast.error(error?.message || "ما قدرناش نبدلو هاد البوتيك.");
    } finally {
      setBusy(null);
    }
  };

  const destroy = async (shop) => {
    setBusy(shop.id);
    try {
      await removeShop({ data: { shopId: shop.id } });
      await router.invalidate();
      toast.success(`${shop.name} تحيد.`);
    } catch (error) {
      toast.error(error?.message || "ما قدرناش نمسحو هاد البوتيك.");
    } finally {
      setBusy(null);
    }
  };

  const scents = shops.reduce((total, shop) => total + (shop.product_count ?? 0), 0);
  const live = shops.filter((shop) => shop.active).length;

  return (
    <div className="px-6 py-10 md:px-10 md:py-14">
      <p className="label-caps">المنصة</p>
      <h1 className="mt-3 text-4xl md:text-5xl">كل البوتيكات</h1>
      <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-muted-foreground">
        كل بوتيك فـ Perfume QR، مع الكاتالوج ديالو. خبّي بوتيك باش تحيدو بلا ما تمسحو.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <StatCard label="البوتيكات" value={shops.length} />
        <StatCard label="خدّام" value={live} />
        <StatCard label="العطور" value={scents} />
      </div>

      <div className="mt-10 overflow-hidden rounded-sm border border-border bg-card">
        <div className="hidden grid-cols-[2fr_1fr_1fr_auto] gap-4 border-b border-border px-5 py-3 text-[11px] text-muted-foreground md:grid">
          <span>البوتيك</span>
          <span>الرابط</span>
          <span>العطور</span>
          <span className="text-end">الحالة</span>
        </div>

        {shops.length === 0 ? (
          <p className="px-5 py-12 text-center text-[13px] text-muted-foreground">
            مازال ما تصاوب حتى بوتيك.
          </p>
        ) : (
          shops.map((shop) => (
            <div
              key={shop.id}
              className="grid gap-3 border-b border-border px-5 py-4 last:border-b-0 md:grid-cols-[2fr_1fr_1fr_auto] md:items-center md:gap-4"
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
                  {shop.city || "بلا مدينة"}
                </p>
              </div>
              <p className="truncate text-[12.5px] text-muted-foreground" dir="ltr">
                /s/{shop.slug}
              </p>
              <p className="text-[12.5px] text-muted-foreground">{shop.product_count} عطر</p>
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
                      حذف
                    </button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>تحذف {shop.name}؟</AlertDialogTitle>
                      <AlertDialogDescription>
                        الكاتالوج، العطور و الكود QR غادي يوقفو نهائياً.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>إلغاء</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => destroy(shop)}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        حذف
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}