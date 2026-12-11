import ProductCard from "@/components/storefront/ProductCard";

export default function ProductRail({ title, subtitle, products, shop, onOpen }) {
  if (!products.length) return null;

  return (
    <section>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h3 className="font-heading text-2xl leading-tight text-foreground md:text-[30px]">{title}</h3>
          {subtitle ? (
            <p className="mt-1 text-[12px] text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>
        <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent via-border to-transparent sm:block" />
      </div>

      <div className="store-no-scrollbar -mx-6 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 md:-mx-10 md:gap-4 md:px-10">
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[58%] shrink-0 snap-start sm:w-[34%] lg:w-[23%]"
          >
            <ProductCard product={product} shop={shop} onOpen={() => onOpen(product)} />
          </div>
        ))}
      </div>
    </section>
  );
}