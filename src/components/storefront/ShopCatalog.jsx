import { useMemo, useState } from "react";
import ProductCard from "@/components/storefront/ProductCard";
import ProductDialog from "@/components/storefront/ProductDialog";
import ProductRail from "@/components/storefront/ProductRail";
import CatalogFilters from "@/components/storefront/CatalogFilters";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    all: "الكل",
    featured: "مختارات الدار",
    featuredSub: "العطور التي نرشحها أولاً.",
    best: "الأكثر مبيعاً",
    bestSub: "ما يطلبه زبناؤنا كل أسبوع.",
    new: "وصل حديثاً",
    newSub: "آخر ما دخل الرفوف.",
    offers: "عروض خاصة",
    offersSub: "أسعار مخفّضة إلى حين نفاد الكمية.",
    catalog: "الكتالوج الكامل",
    catalogSub: "كل العطور المتوفرة في البوتيك.",
    emptyTitle: "لا نتائج.",
    emptySub: "جرّب كلمة أخرى أو اختر عائلة عطرية مختلفة.",
    shelves: "الرفوف قيد التحضير.",
    shelvesSub: "هذا البوتيك لم ينشر عطوره بعد. راسله على واتساب واسأله عما هو متوفر.",
    count: (n) => `${n} عطر`,
  },
  fr: {
    all: "Tous",
    featured: "Sélection de la maison",
    featuredSub: "Les parfums que nous conseillons en premier.",
    best: "Best-sellers",
    bestSub: "Ce que nos clients demandent chaque semaine.",
    new: "Nouveautés",
    newSub: "Les dernières arrivées en boutique.",
    offers: "Offres spéciales",
    offersSub: "Prix réduits jusqu'à épuisement du stock.",
    catalog: "Le catalogue complet",
    catalogSub: "Tous les parfums disponibles en boutique.",
    emptyTitle: "Aucun résultat.",
    emptySub: "Essayez un autre mot ou une autre famille olfactive.",
    shelves: "Les étagères se préparent.",
    shelvesSub:
      "Cette boutique n'a pas encore publié ses parfums. Écrivez-lui sur WhatsApp pour découvrir ce qui est disponible.",
    count: (n) => `${n} parfums`,
  },
};

export default function ShopCatalog({ shop, products, onAdd }) {
  const { lang } = useLang();
  const t = COPY[lang];
  const [family, setFamily] = useState("all");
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

  const shelves = useMemo(() => {
    const byOrder = (list) =>
      [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    return {
      featured: byOrder(products.filter((product) => product.featured)),
      best: products.filter((product) => product.best_seller),
      fresh: products.filter((product) => product.new_arrival),
      offers: products.filter(
        (product) => Boolean(product.old_price) && product.old_price > product.price,
      ),
    };
  }, [products]);

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = products.filter((product) => {
      if (family !== "all" && product.family !== family) return false;
      if (brand !== "all" && product.brand !== brand) return false;
      if (!term) return true;
      return [product.name, product.brand, product.notes, product.family]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [products, family, brand, query]);

  if (products.length === 0) {
    return (
      <div className="mt-12 rounded-sm border border-dashed border-border px-6 py-20 text-center">
        <h2 className="text-3xl">{t.shelves}</h2>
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
        <div className="space-y-12">
          <ProductRail
            title={t.featured}
            subtitle={t.featuredSub}
            products={shelves.featured}
            currency={shop.currency}
            onOpen={setSelected}
          />
          <ProductRail
            title={t.best}
            subtitle={t.bestSub}
            products={shelves.best}
            currency={shop.currency}
            onOpen={setSelected}
          />
          <ProductRail
            title={t.new}
            subtitle={t.newSub}
            products={shelves.fresh}
            currency={shop.currency}
            onOpen={setSelected}
          />
          <ProductRail
            title={t.offers}
            subtitle={t.offersSub}
            products={shelves.offers}
            currency={shop.currency}
            onOpen={setSelected}
          />
        </div>
      ) : null}

      <div className={browsing ? "mt-16 border-t border-border pt-10" : ""}>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="text-2xl md:text-3xl">{t.catalog}</h3>
            <p className="mt-1 text-[12px] text-muted-foreground">{t.catalogSub}</p>
          </div>
          <span className="hidden text-[11.5px] text-muted-foreground sm:block">
            {t.count(visible.length)}
          </span>
        </div>

        <div className="mt-6">
          <CatalogFilters
            families={families}
            brands={brands}
            family={family}
            brand={brand}
            query={query}
            onFamily={setFamily}
            onBrand={setBrand}
            onQuery={setQuery}
          />
        </div>

        {visible.length === 0 ? (
          <div className="mt-10 rounded-sm border border-dashed border-border px-6 py-16 text-center">
            <h3 className="text-2xl">{t.emptyTitle}</h3>
            <p className="mx-auto mt-2 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              {t.emptySub}
            </p>
          </div>
        ) : (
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