import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { orderMessage, waLink } from "@/lib/shop-utils";
import { categoryLabel, useLang } from "@/lib/i18n";
import { trackLead } from "@/components/MetaPixel";

const COPY = {
  ar: {
    notes: "النوتات",
    order: "اطلب على واتساب",
    add: "أضف إلى السلة",
    soldOut: "نفد حالياً — اسألنا عن موعد توفره.",
    inStock: "متوفر في البوتيك",
  },
  fr: {
    notes: "Notes",
    order: "Commander sur WhatsApp",
    add: "Ajouter au panier",
    soldOut: "Épuisé pour le moment — demandez-nous son retour.",
    inStock: "En stock en boutique",
  },
};

export default function ProductDialog({ shop, product, onClose, onAdd }) {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <Dialog open={Boolean(product)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        dir={lang === "fr" ? "ltr" : "rtl"}
        className={`landing-dark max-h-[92vh] overflow-y-auto border-accent/25 bg-background text-foreground sm:max-w-2xl ${
          lang === "fr" ? "lang-ltr font-body" : ""
        }`}
      >
        {product ? (
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden border border-border bg-card">
              {product.image_url ? (
                <Image
                  src={product.image_url}
                  alt={product.name}
                  fittingType={product.is_pack ? "fit" : "fill"}
                  className={`h-full w-full ${product.is_pack ? "object-contain" : "object-cover"}`}
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <span className="font-heading text-5xl text-muted-foreground/30">
                    {product.name.slice(0, 1)}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col">
              {product.family ? (
                <p className="lux-eyebrow">{categoryLabel(product.family, lang)}</p>
              ) : null}
              <DialogTitle className="mt-2 font-heading text-3xl font-normal leading-snug">
                {product.name}
              </DialogTitle>
              <DialogDescription className="mt-1 text-[12px] tracking-wide text-muted-foreground">
                {[product.brand, product.size].filter(Boolean).join(" · ")}
              </DialogDescription>

              <div className="lux-rule mt-5" />

              {product.notes ? (
                <div className="mt-5">
                  <p className="lux-eyebrow">{t.notes}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed">{product.notes}</p>
                </div>
              ) : null}

              {product.description ? (
                <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
                  {product.description}
                </p>
              ) : null}

              <div className="mt-auto pt-6">
                <p className="text-[12px] text-muted-foreground">
                  {product.in_stock === false ? t.soldOut : t.inStock}
                </p>
                <a
                  href={waLink(shop.whatsapp_number, orderMessage(shop, product, lang))}
                  onClick={() => trackLead({ content_name: product.name, content_ids: [product.id] })}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-accent px-4 py-3 text-[11px] uppercase tracking-[0.22em] text-accent-foreground transition-opacity duration-300 hover:opacity-90"
                >
                  <MessageCircle className="size-4" strokeWidth={1.7} />
                  {t.order}
                </a>
                <button
                  type="button"
                  onClick={() => onAdd?.(product)}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 border border-border px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:border-accent/50 hover:text-accent"
                >
                  <ShoppingBag className="size-3.5" strokeWidth={1.6} />
                  {t.add}
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}