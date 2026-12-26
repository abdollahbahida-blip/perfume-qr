import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Image } from "@/components/ui/image";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { formatPrice, orderMessage, waLink } from "@/lib/shop-utils";
import { categoryLabel, useLang } from "@/lib/i18n";
import { trackLead } from "@/components/MetaPixel";
import { productNotes } from "@/lib/perfume-notes";

const COPY = {
  ar: {
    notes: "النوتات",
    order: "اطلب على واتساب",
    add: "أضف إلى السلة",
    soldOut: "نفد حالياً، سولنا على موعد توفرو.",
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
  const amount = Number(product?.price);
  const hasPrice = Number.isFinite(amount) && amount > 0;
  const notes = productNotes(product, lang);

  return (
    <Dialog open={Boolean(product)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        dir={lang === "fr" ? "ltr" : "rtl"}
        className={`${
          shop?.theme === "obsidian" ? "store-obsidian" : "store-luxe"
        } max-h-[92vh] overflow-y-auto rounded-sm border-border bg-background text-foreground sm:max-w-3xl ${
          lang === "fr" ? "lang-ltr font-body" : "font-body"
        }`}
      >
        {product ? (
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
            <div className="store-photo-surface relative aspect-[4/5] overflow-hidden rounded-sm">
              {product.image_url ? (
                <Image
                  src={product.image_url}
                  alt={product.name}
                  fittingType="fit"
                  className="h-full w-full object-contain p-3"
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
              <DialogTitle className="mt-1.5 font-heading text-[28px] font-normal leading-snug text-foreground">
                {product.name}
              </DialogTitle>
              <DialogDescription className="mt-1 text-[12px] text-muted-foreground">
                {[product.brand, product.size].filter(Boolean).join(" · ")}
              </DialogDescription>

              {hasPrice ? (
                <p className="mt-3 text-[20px] font-semibold text-foreground">
                  {formatPrice(amount, shop?.currency || "MAD", lang)}
                </p>
              ) : null}

              <div className="lux-rule mt-4" />

              {notes.length ? (
                <div className="mt-4">
                  <p className="lux-eyebrow">{t.notes}</p>
                  <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] leading-relaxed text-foreground">
                    {notes.map((note, index) => (
                      <span key={`${note}-${index}`} className="inline-flex items-center gap-1.5">
                        {index > 0 ? <span className="text-accent">•</span> : null}
                        {note}
                      </span>
                    ))}
                  </p>
                </div>
              ) : null}

              {product.description ? (
                <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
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
                  className="store-btn store-btn-primary mt-3 w-full"
                >
                  <MessageCircle className="size-4" strokeWidth={1.8} />
                  {t.order}
                </a>
                <button
                  type="button"
                  onClick={() => onAdd?.(product)}
                  className="store-btn store-btn-ghost mt-2 w-full"
                >
                  <ShoppingBag className="size-3.5" strokeWidth={1.7} />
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