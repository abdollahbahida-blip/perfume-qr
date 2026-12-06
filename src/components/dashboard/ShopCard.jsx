import { Image } from "@/components/ui/image";
import { Link } from "@tanstack/react-router";
import { ArrowUpLeft, QrCode } from "lucide-react";

export default function ShopCard({ shop }) {
  return (
    <div className="flex flex-col rounded-sm border border-border bg-card">
      <div className="relative aspect-[16/9] overflow-hidden rounded-t-sm bg-secondary">
        {shop.cover_url ? (
          <Image src={shop.cover_url} alt={shop.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center bg-primary">
            <span className="font-heading text-2xl text-primary-foreground/70">{shop.name}</span>
          </div>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[10px]">
          {shop.active ? "خدّام" : "مخفي"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-3">
          {shop.logo_url ? (
            <Image src={shop.logo_url} alt="" className="size-10 rounded-full border border-border object-cover" />
          ) : (
            <span className="grid size-10 place-items-center rounded-full border border-border font-heading">
              {shop.name.slice(0, 1)}
            </span>
          )}
          <div className="min-w-0">
            <h3 className="truncate font-heading text-xl leading-snug">{shop.name}</h3>
            <p className="truncate text-[12px] text-muted-foreground" dir="ltr">
              /s/{shop.slug}
            </p>
          </div>
        </div>

        <p className="mt-4 text-[12.5px] text-muted-foreground">
          {[shop.city, `${shop.product_count} عطر`].filter(Boolean).join(" · ")}
        </p>

        <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
          <Link
            to="/dashboard/$shopId"
            params={{ shopId: shop.id }}
            className="rounded-sm bg-primary px-4 py-2 text-[12.5px] text-primary-foreground transition-opacity hover:opacity-90"
          >
            تحكّم
          </Link>
          <Link
            to="/dashboard/$shopId"
            params={{ shopId: shop.id }}
            search={{ tab: "qr" }}
            className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-2 text-[12.5px] transition-colors hover:bg-secondary"
          >
            <QrCode className="size-3.5" strokeWidth={1.6} />
            QR
          </Link>
          <Link
            to="/s/$slug"
            params={{ slug: shop.slug }}
            target="_blank"
            className="mr-auto inline-flex items-center gap-1 text-[12.5px] text-muted-foreground hover:text-foreground"
          >
            فتح
            <ArrowUpLeft className="size-3.5" strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </div>
  );
}