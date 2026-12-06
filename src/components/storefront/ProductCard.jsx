import { Image } from "@/components/ui/image";
import { formatPrice } from "@/lib/shop-utils";

export default function ProductCard({ product, currency, onOpen }) {
  return (
    <button type="button" onClick={onOpen} className="group block text-left">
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
        {product.featured ? (
          <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[9.5px] uppercase tracking-[0.18em]">
            Signature
          </span>
        ) : null}
        {product.in_stock === false ? (
          <span className="absolute inset-x-0 bottom-0 bg-primary/85 py-1.5 text-center text-[10px] uppercase tracking-[0.18em] text-primary-foreground">
            Sold out
          </span>
        ) : null}
      </div>

      <div className="mt-3">
        {product.brand ? <p className="label-caps">{product.brand}</p> : null}
        <h3 className="mt-1 font-heading text-xl leading-snug">{product.name}</h3>
        <p className="mt-1 text-[13px] text-muted-foreground">
          {formatPrice(product.price, currency)}
          {product.size ? ` · ${product.size}` : ""}
        </p>
      </div>
    </button>
  );
}