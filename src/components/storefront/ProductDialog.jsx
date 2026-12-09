import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { formatPrice, orderMessage, waLink } from "@/lib/shop-utils";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    notes: "النوتات",
    order: "اطلب على واتساب",
    add: "أضف إلى السلة",
    soldOut: "نفد حالياً — اسألنا عن موعد توفره.",
    inStock: "متوفر في البوتيك",
    onRequest: "السعر عند الطلب",
  },
  fr: {
    notes: "Notes",
    order: "Commander sur WhatsApp",
    add: "Ajouter au panier",
    soldOut: "Épuisé pour le moment — demandez-nous son retour.",
    inStock: "En stock en boutique",
    onRequest: "Prix sur demande",
  },
};

export default function ProductDialog({ shop, product, onClose, onAdd }) {
  const { lang } = useLang();
  const t = COPY[lang];
  const hasPrice = Number(product?.price) > 0;

  return (
    <Dialog open={Boolean(product)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        dir={lang === "fr" ? "ltr" : "rtl"}
        className={`landing-dark max-h-[92vh] overflow-y-auto bg-background text-foreground sm:max-w-2xl ${
          lang === "fr" ? "lang-ltr font-body" : ""
        }`}
      >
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
              <DialogTitle className="mt-1 font-heading text-3xl font-normal leading-snug">
                {product.name}
              </DialogTitle>
              <DialogDescription className="mt-2 text-[13px] text-muted-foreground">
                {[product.size, product.family].filter(Boolean).join(" · ")}
              </DialogDescription>

              {product.notes ? (
                <div className="mt-5 border-t border-border pt-4">
                  <p className="label-caps">{t.notes}</p>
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
                  {hasPrice &&
                  Boolean(product.old_price) &&
                  product.old_price > product.price ? (
                    <span className="me-2 text-[15px] text-muted-foreground line-through">
                      {formatPrice(product.old_price, shop.currency, lang)}
                    </span>
                  ) : null}
                  {hasPrice
                    ? formatPrice(product.price, shop.currency, lang)
                    : t.onRequest}
                </p>
                <p className="mt-1 text-[12px] text-muted-foreground">
                  {product.in_stock === false ? t.soldOut : t.inStock}
                </p>
                <button
                  type="button"
                  onClick={() => onAdd?.(product)}
                  className="btn-gold mt-4 w-full gap-2 py-3"
                >
                  <ShoppingBag className="size-4" strokeWidth={1.6} />
                  {t.add}
                </button>
                <a
                  href={waLink(shop.whatsapp_number, orderMessage(shop, product, lang))}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-sm border border-border px-4 py-2.5 text-[12.5px] transition-colors hover:bg-secondary"
                >
                  <MessageCircle className="size-3.5" strokeWidth={1.6} />
                  {t.order}
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}