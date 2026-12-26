import { MessageCircle, Eye } from "lucide-react";
import { Image } from "@/components/ui/image";
import { formatPrice, orderMessage, waLink } from "@/lib/shop-utils";
import { categoryLabel, useLang } from "@/lib/i18n";
import { trackLead } from "@/components/MetaPixel";
import { notesLine } from "@/lib/perfume-notes";

const LABELS = {
  ar: {
    order: "اطلب على واتساب",
    best: "الأكثر طلباً",
    fresh: "جديد",
    soldOut: "نفد",
    view: "شوف التفاصيل",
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
  const amount = Number(product.price);
  const hasPrice = Number.isFinite(amount) && amount > 0;
  const notes = notesLine(product, lang);

  return (
    <article className="group flex h-full flex-col overflow-hidden bg-card transition-shadow duration-500 hover:shadow-[0_30px_60px_-38px_hsl(24_30%_18%/0.55)]">
      <div className="store-photo-surface relative aspect-[4/5] w-full overflow-hidden">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            fittingType="fit"
            className="h-full w-full object-contain p-2 transition-transform duration-[900ms] ease-out group-hover:scale-[1.04] md:p-3"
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

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <span className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-card/95 px-3 py-1.5 text-[10px] text-accent">
            <Eye className="size-3" strokeWidth={1.7} />
            {t.view}
          </span>
        </span>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2">
          {product.best_seller ? (
            <span className="rounded-full bg-accent px-2.5 py-1 text-[9.5px] font-medium text-accent-foreground">
              {t.best}
            </span>
          ) : (
            <span />
          )}
          {product.new_arrival ? (
            <span className="rounded-full border border-accent/50 bg-card/90 px-2 py-1 text-[9.5px] text-accent">
              {t.fresh}
            </span>
          ) : null}
        </div>

        {product.in_stock === false ? (
          <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-primary/90 py-1.5 text-center text-[10px] text-primary-foreground">
            {t.soldOut}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-3 md:p-4">
        <p className="truncate text-[10px] text-accent">
          {product.brand || categoryLabel(product.family, lang)}
        </p>

        <button
          type="button"
          onClick={onOpen}
          className="mt-1 cursor-pointer text-start font-heading text-[16px] leading-snug text-foreground transition-colors duration-300 hover:text-accent md:text-[18px]"
        >
          {product.name}
        </button>

        <p className="mt-0.5 truncate text-[10.5px] text-muted-foreground">
          {[product.brand ? categoryLabel(product.family, lang) : "", product.size]
            .filter(Boolean)
            .join(" · ") || "\u00a0"}
        </p>

        {notes ? (
          <p className="mt-1 truncate text-[10.5px] text-accent/85">{notes}</p>
        ) : null}

        {hasPrice ? (
          <p className="mt-1.5 text-[14px] font-semibold text-foreground md:text-[15px]">
            {formatPrice(amount, shop?.currency || "MAD", lang)}
          </p>
        ) : null}

        <a
          href={waLink(shop?.whatsapp_number, orderMessage(shop, product, lang))}
          onClick={() => trackLead({ content_name: product.name, content_ids: [product.id] })}
          target="_blank"
          rel="noreferrer"
          className="mt-2.5 inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-full bg-accent px-3 text-[11px] font-medium text-accent-foreground transition-colors duration-300 hover:bg-primary hover:text-primary-foreground md:mt-3 md:text-[11.5px]"
        >
          <MessageCircle className="size-3.5" strokeWidth={1.8} />
          {t.order}
        </a>
      </div>
    </article>
  );
}