import { MessageCircle } from "lucide-react";
import { Image } from "@/components/ui/image";
import { orderMessage, waLink } from "@/lib/shop-utils";
import { categoryLabel, useLang } from "@/lib/i18n";

const LABELS = {
  ar: { order: "اطلب على واتساب", best: "الأكثر مبيعاً", fresh: "جديد", soldOut: "نفد" },
  fr: { order: "Commander", best: "Best-seller", fresh: "Nouveauté", soldOut: "Épuisé" },
};

export default function ProductCard({ product, shop, onOpen }) {
  const { lang } = useLang();
  const t = LABELS[lang];

  return (
    <article className="group flex flex-col">
      <button type="button" onClick={onOpen} className="block w-full text-start">
        <div className="relative aspect-[4/5] overflow-hidden border border-border bg-card transition-colors duration-500 group-hover:border-accent/60">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
            />
          ) : (
            <div className="grid h-full place-items-center font-heading text-4xl text-muted-foreground/40">
              {product.name.slice(0, 1)}
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-70" />

          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
            {product.best_seller ? (
              <span className="border border-accent/50 bg-background/80 px-2 py-1 text-[9px] uppercase tracking-[0.22em] text-accent">
                {t.best}
              </span>
            ) : (
              <span />
            )}
            {product.new_arrival ? (
              <span className="border border-accent/50 bg-background/80 px-2 py-1 text-[9px] uppercase tracking-[0.22em] text-accent">
                {t.fresh}
              </span>
            ) : null}
          </div>

          {product.in_stock === false ? (
            <span className="absolute inset-x-0 bottom-0 bg-background/85 py-1.5 text-center text-[10px] uppercase tracking-[0.22em] text-accent">
              {t.soldOut}
            </span>
          ) : null}
        </div>
      </button>

      <div className="mt-4 flex flex-1 flex-col">
        {product.family ? <p className="lux-eyebrow">{categoryLabel(product.family, lang)}</p> : null}
        <button
          type="button"
          onClick={onOpen}
          className="mt-1.5 text-start font-heading text-[19px] leading-snug text-foreground transition-colors duration-300 hover:text-accent"
        >
          {product.name}
        </button>
        {product.brand ? (
          <p className="mt-0.5 text-[11.5px] tracking-wide text-muted-foreground">{product.brand}</p>
        ) : null}

        <a
          href={waLink(shop?.whatsapp_number, orderMessage(shop, product, lang))}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-accent/35 px-3 py-2 text-[10.5px] uppercase tracking-[0.2em] text-accent transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-accent-foreground"
        >
          <MessageCircle className="size-3.5" strokeWidth={1.6} />
          {t.order}
        </a>
      </div>
    </article>
  );
}