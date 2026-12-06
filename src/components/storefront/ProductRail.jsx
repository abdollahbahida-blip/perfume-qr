import ProductCard from "@/components/storefront/ProductCard";

export default function ProductRail({ title, subtitle, products, currency, onOpen }) {
  if (!products.length) return null;

  return (
    <section>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h3 className="text-2xl md:text-3xl">{title}</h3>
          {subtitle ? (
            <p className="mt-1 text-[12px] text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {products.map((product) => (
          <div key={product.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[23%]">
            <ProductCard
              product={product}
              currency={currency}
              onOpen={() => onOpen(product)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}