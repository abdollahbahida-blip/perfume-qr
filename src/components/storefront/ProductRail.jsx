import ProductCard from "@/components/storefront/ProductCard";

export default function ProductRail({ title, subtitle, products, shop, onOpen }) {
  if (!products.length) return null;

  return (
    <section>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h3 className="font-heading text-2xl leading-tight md:text-3xl">{title}</h3>
          {subtitle ? (
            <p className="mt-1.5 text-[11.5px] tracking-wide text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>
        <span className="hidden h-px flex-1 bg-border sm:block" />
      </div>

      <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {products.map((product) => (
          <div key={product.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[23%]">
            <ProductCard product={product} shop={shop} onOpen={() => onOpen(product)} />
          </div>
        ))}
      </div>
    </section>
  );
}