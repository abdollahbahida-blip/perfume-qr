import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import { MessageCircle } from "lucide-react";
import { formatPrice, orderMessage, waLink } from "@/lib/shop-utils";

export default function ProductDialog({ shop, product, onClose }) {
  return (
    <Dialog open={Boolean(product)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
        {product ? (
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-secondary">
              {product.image_url ? (
                <Image
                  src={product.image_url}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <span className="font-heading text-5xl text-foreground/20">
                    {product.name.slice(0, 1)}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col">
              {product.brand ? <p className="label-caps">{product.brand}</p> : null}
              <DialogTitle className="mt-1 font-heading text-3xl font-normal leading-tight">
                {product.name}
              </DialogTitle>
              <DialogDescription className="mt-2 text-[13px] text-muted-foreground">
                {[product.size, product.family].filter(Boolean).join(" · ")}
              </DialogDescription>

              {product.notes ? (
                <div className="mt-5 border-t border-border pt-4">
                  <p className="label-caps">Notes</p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed">{product.notes}</p>
                </div>
              ) : null}

              {product.description ? (
                <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
                  {product.description}
                </p>
              ) : null}

              <div className="mt-auto pt-6">
                <p className="font-heading text-2xl">
                  {formatPrice(product.price, shop.currency)}
                </p>
                {product.in_stock === false ? (
                  <p className="mt-3 text-[12.5px] text-muted-foreground">
                    Currently sold out — ask us when it returns.
                  </p>
                ) : null}
                <a
                  href={waLink(shop.whatsapp_number, orderMessage(shop, product))}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold mt-4 w-full gap-2 py-3"
                >
                  <MessageCircle className="size-4" strokeWidth={1.6} />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}