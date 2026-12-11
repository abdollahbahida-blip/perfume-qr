import { MessageCircle, Eye } from "lucide-react";
import { Image } from "@/components/ui/image";
import { orderMessage, waLink } from "@/lib/shop-utils";
import { categoryLabel, useLang } from "@/lib/i18n";
import { trackLead } from "@/components/MetaPixel";

const LABELS = {
  ar: {
    order: "اطلب",
    best: "الأكثر مبيعاً",
    fresh: "جديد",
    soldOut: "نفد",
    view: "عرض",
  },
  fr: {
    order: "Commander",
    best: "Best-seller",
    fresh: "Nouveauté",
    soldOut: "Épuisé",
    view: "Voir",
  },
};

export default function ProductCard({ product, shop, onOpen }) {
  const { lang } = useLang();
  const t = LABELS[lang];

  return (
    <article className="group flex h-full flex-col">
      <div className="relative overflow-hidden border border-border bg-card transition-colors duration-500 group-hover:border-accent/60">
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fittingType={product.is_pack ? "fit" : "fill"}
              className={`h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.05] ${
                product.is_pack ? "object-contain p-1" : "object-cover"
              }`}
            />
          ) : (
            <div className="grid h-full place-items-center font-heading text-4xl text-muted-foreground/40">
              {product.name.slice(0, 1)}
            </div>
          )}

          <button
            type="button"
            onClick={onOpen}
            aria-label={product.name}
            className="absolute inset-0 cursor-pointer"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <span className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 border border-accent/60 bg-background/90 px-3 py-1.5 text-[9.5px] uppercase tracking-[0.22em] text-accent">
              <Eye className="size-3" strokeWidth={1.7} />
              {t.view}
            </span>
          </span>
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2.5">
          {product.best_seller ? (
            <span className="bg-accent px-2 py-1 text-[8.5px] uppercase tracking-[0.2em] text-accent-foreground">
              {t.best}
            </span>
          ) : (
            <span />
          )}
          {product.new_arrival ? (
            <span className="border border-accent/60 bg-background/85 px-2 py-1 text-[8.5px] uppercase tracking-[0.2em] text-accent">
              {t.fresh}
            </span>
          ) : null}
        </div>

        {product.in_stock === false ? (
          <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-background/90 py-1.5 text-center text-[9.5px] uppercase tracking-[0.22em] text-accent">
            {t.soldOut}
          </span>
        ) : null}
      </div>

      <div className="mt-3.5 flex flex-1 flex-col">
        <p className="truncate text-[9.5px] uppercase tracking-[0.2em] text-accent">
          {product.brand || categoryLabel(product.family, lang)}
        </p>

        <button
          type="button"
          onClick={onOpen}
          className="mt-1.5 cursor-pointer text-start font-heading text-[17px] leading-tight text-foreground transition-colors duration-300 hover:text-accent md:text-[19px]"
        >
          {product.name}
        </button>

        <p className="mt-1 truncate text-[10.5px] tracking-wide text-muted-foreground">
          {[product.brand ? categoryLabel(product.family, lang) : "", product.size]
            .filter(Boolean)
            .join(" · ") || "\u00a0"}
        </p>

        <a
          href={waLink(shop?.whatsapp_number, orderMessage(shop, product, lang))}
          onClick={() => trackLead({ content_name: product.name, content_ids: [product.id] })}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex w-full items-center justify-center gap-2 border border-border px-3 py-2.5 text-[9.5px] uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-accent-foreground"
        >
          <MessageCircle className="size-3.5" strokeWidth={1.6} />
          {t.order}
        </a>
      </div>
    </article>
  );
}