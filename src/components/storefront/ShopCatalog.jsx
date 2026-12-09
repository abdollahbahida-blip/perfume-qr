import { useMemo, useState } from "react";
import ProductCard from "@/components/storefront/ProductCard";
import ProductDialog from "@/components/storefront/ProductDialog";
import ProductRail from "@/components/storefront/ProductRail";
import CatalogFilters from "@/components/storefront/CatalogFilters";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    featured: "مختارات الدار",
    featuredSub: "العطور التي نرشحها أولاً.",
    best: "الأكثر مبيعاً",
    bestSub: "ما يطلبه زبناؤنا كل أسبوع.",
    fresh: "وصل حديثاً",
    freshSub: "آخر ما دخل الرفوف.",
    catalog: "الكتالوج الكامل",
    catalogSub: "كل عطر في البوتيك، بصورة خاصة به.",
    emptyTitle: "لا نتائج.",
    emptySub: "جرّب كلمة أخرى أو قسماً مختلفاً.",
    shelves: "الرفوف قيد التحضير.",
    shelvesSub: "هذا البوتيك لم ينشر عطوره بعد. راسله على واتساب.",
    count: (n) => `${n} عطر`,
  },
  fr: {
    featured: "Sélection de la maison",
    featuredSub: "Les parfums que nous conseillons en premier.",
    best: "Best-sellers",
    bestSub: "Ce que nos clients demandent chaque semaine.",
    fresh: "Nouveautés",
    freshSub: "Les dernières arrivées en boutique.",
    catalog: "Le catalogue",
    catalogSub: "Chaque parfum, photographié un par un.",
    emptyTitle: "Aucun résultat.",
    emptySub: "Essayez un autre mot ou une autre catégorie.",
    shelves: "Les étagères se préparent.",
    shelvesSub: "Cette boutique n'a pas encore publié ses parfums. Écrivez-lui sur WhatsApp.",
    count: (n) => `${n} parfum${n > 1 ? "s" : ""}`,
  },
};

export default function ShopCatalog({ shop, products, onAdd, family = "all", onFamily = () => {} }) {
  const { lang } = useLang();
  const t = COPY[lang];
  const [brand, setBrand] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const families = useMemo(
    () => [...new Set(products.map((product) => product.family).filter(Boolean))],
    [products],
  );
  const brands = useMemo(
    () => [...new Set(products.map((product) => product.brand).filter(Boolean))].sort(),
    [products],
  );

  const shelves = useMemo(
    () => ({
      featured: products.filter((product) => product.featured),
      best: products.filter((product) => product.best_seller),
      fresh: products.filter((product) => product.new_arrival),
    }),
    [products],
  );

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return products.filter((product) => {
      if (family !== "all" && product.family !== family) return false;
      if (brand !== "all" && product.brand !== brand) return false;
      if (!term) return true;
      return [product.name, product.brand, product.notes, product.family]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
  }, [products, family, brand, query]);

  if (products.length === 0) {
    return (
      <div className="mt-12 border border-dashed border-border px-6 py-20 text-center">
        <h2 className="font-heading text-3xl">{t.shelves}</h2>
        <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
          {t.shelvesSub}
        </p>
      </div>
    );
  }

  const browsing = family === "all" && brand === "all" && query.trim() === "";

  return (
    <div>
      {browsing ? (
        <div className="space-y-14">
          <ProductRail title={t.featured} subtitle={t.featuredSub} products={shelves.featured} shop={shop} onOpen={setSelected} />
          <ProductRail title={t.best} subtitle={t.bestSub} products={shelves.best} shop={shop} onOpen={setSelected} />
          <ProductRail title={t.fresh} subtitle={t.freshSub} products={shelves.fresh} shop={shop} onOpen={setSelected} />
        </div>
      ) : null}

      <div className={browsing ? "mt-16 border-t border-border pt-12" : ""}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="font-heading text-3xl md:text-4xl">{t.catalog}</h3>
            <p className="mt-1.5 text-[12px] tracking-wide text-muted-foreground">{t.catalogSub}</p>
          </div>
          <span className="text-[10.5px] uppercase tracking-[0.22em] text-accent">
            {t.count(visible.length)}
          </span>
        </div>

        <div className="mt-7">
          <CatalogFilters
            families={families}
            brands={brands}
            family={family}
            brand={brand}
            query={query}
            onFamily={onFamily}
            onBrand={setBrand}
            onQuery={setQuery}
          />
        </div>

        {visible.length === 0 ? (
          <div className="mt-10 border border-dashed border-border px-6 py-16 text-center">
            <h3 className="font-heading text-2xl">{t.emptyTitle}</h3>
            <p className="mx-auto mt-2 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              {t.emptySub}
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} shop={shop} onOpen={() => setSelected(product)} />
            ))}
          </div>
        )}
      </div>

      <ProductDialog
        shop={shop}
        product={selected}
        onClose={() => setSelected(null)}
        onAdd={(product) => {
          onAdd(product);
          setSelected(null);
        }}
      />
    </div>
  );
}