import { Image } from "@/components/ui/image";
import { formatPrice } from "@/lib/shop-utils";
import { useLang } from "@/lib/i18n";

const LABELS = {
  ar: { featured: "مفضّل", best: "الأكثر مبيعاً", soldOut: "نفد" },
  fr: { featured: "Coup de cœur", best: "Best-seller", soldOut: "Épuisé" },
};

export default function ProductCard({ product, currency, onOpen }) {
  const { lang } = useLang();
  const t = LABELS[lang];
  const hasOld = Boolean(product.old_price) && product.old_price > product.price;

  return (
    <button type="button" onClick={onOpen} className="group block text-start">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-secondary">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-secondary">
            <span className="font-heading text-4xl text-foreground/25">
              {product.name.slice(0, 1)}
            </span>
          </div>
        )}

        <div className="absolute start-3 top-3 flex flex-col items-start gap-1.5">
          {product.featured ? (
            <span className="rounded-full bg-accent px-2.5 py-1 text-[9.5px] text-accent-foreground">
              {t.featured}
            </span>
          ) : null}
          {product.best_seller ? (
            <span className="rounded-full bg-foreground px-2.5 py-1 text-[9.5px] text-background">
              {t.best}
            </span>
          ) : null}
        </div>

        {product.in_stock === false ? (
          <span className="absolute inset-x-0 bottom-0 bg-primary/85 py-1.5 text-center text-[10px] text-primary-foreground">
            {t.soldOut}
          </span>
        ) : null}
      </div>

      <div className="mt-3">
        {product.brand ? <p className="label-caps">{product.brand}</p> : null}
        <h3 className="mt-1 font-heading text-xl leading-snug">{product.name}</h3>
        <p className="mt-1 text-[13px] text-muted-foreground">
          {hasOld ? (
            <span className="line-through opacity-60">
              {formatPrice(product.old_price, currency, lang)}{" "}
            </span>
          ) : null}
          {formatPrice(product.price, currency, lang)}
          {product.size ? ` · ${product.size}` : ""}
        </p>
      </div>
    </button>
  );
}