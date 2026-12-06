import { useMemo, useState } from "react";
import ProductCard from "@/components/storefront/ProductCard";
import ProductDialog from "@/components/storefront/ProductDialog";

export default function ShopCatalog({ shop, products }) {
  const [family, setFamily] = useState("all");
  const [selected, setSelected] = useState(null);

  const families = useMemo(
    () => [...new Set(products.map((product) => product.family).filter(Boolean))],
    [products],
  );

  const visible = useMemo(() => {
    const list = family === "all" ? products : products.filter((p) => p.family === family);
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [products, family]);

  if (products.length === 0) {
    return (
      <div className="mt-12 rounded-sm border border-dashed border-border px-6 py-20 text-center">
        <h2 className="text-3xl">The shelves are being prepared.</h2>
        <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
          This boutique has not published its scents yet. Write to them on WhatsApp to ask what is
          in store.
        </p>
      </div>
    );
  }

  return (
    <div>
      {families.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFamily("all")}
            className={`rounded-full border px-4 py-1.5 text-[12px] transition-colors ${
              family === "all"
                ? "border-foreground bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            All
          </button>
          {families.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setFamily(name)}
              className={`rounded-full border px-4 py-1.5 text-[12px] transition-colors ${
                family === name
                  ? "border-foreground bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      ) : null}

      <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            currency={shop.currency}
            onOpen={() => setSelected(product)}
          />
        ))}
      </div>

      <ProductDialog shop={shop} product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}