import { useMemo, useState } from "react";
import ProductCard from "@/components/storefront/ProductCard";
import ProductDialog from "@/components/storefront/ProductDialog";
import ProductRail from "@/components/storefront/ProductRail";
import CatalogFilters from "@/components/storefront/CatalogFilters";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    featured: "مختارات الدار",
    featuredSub: "العطور اللي كنرشحو ليك أولاً.",
    catalog: "الكتالوج الكامل",
    catalogSub: "كل عطر بصورة خاصة بيه. عيّن وأمر على واتساب.",
    emptyTitle: "ما لقيناش نتائج.",
    emptySub: "جرّب كلمة أخرى أو مجموعة مختلفة.",
    shelves: "الرفوف قيد التحضير.",
    shelvesSub: "هاد البوتيك مازال ما نشرش العطور ديالو. راسلو على واتساب.",
  },
  fr: {
    featured: "Sélection de la maison",
    featuredSub: "Les parfums que nous conseillons en premier.",
    catalog: "Le catalogue",
    catalogSub: "Chaque parfum, photographié un par un.",
    emptyTitle: "Aucun résultat.",
    emptySub: "Essayez un autre mot ou une autre collection.",
    shelves: "Les étagères se préparent.",
    shelvesSub: "Cette boutique n'a pas encore publié ses parfums. Écrivez-lui sur WhatsApp.",
  },
};

const ORDER = ["Parfums Homme", "Parfums Femme", "Parfums Mixte"];

export default function ShopCatalog({ shop, products, onAdd, family = "all", onFamily = () => {} }) {
  const { lang } = useLang();
  const t = COPY[lang];
  const [brand, setBrand] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const singles = useMemo(
    () => products.filter((product) => !product.is_pack),
    [products],
  );

  const genders = useMemo(
    () =>
      ORDER.filter((name) => singles.some((product) => product.family === name)).concat(
        [...new Set(singles.map((product) => product.family).filter(Boolean))].filter(
          (name) => !ORDER.includes(name),
        ),
      ),
    [singles],
  );

  const brands = useMemo(
    () => [...new Set(singles.map((product) => product.brand).filter(Boolean))].sort(),
    [singles],
  );

  const featured = useMemo(
    () => singles.filter((product) => product.featured || product.best_seller),
    [singles],
  );

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return singles.filter((product) => {
      if (family !== "all" && product.family !== family) return false;
      if (brand !== "all" && product.brand !== brand) return false;
      if (!term) return true;
      return [product.name, product.brand, product.notes, product.family]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
  }, [singles, family, brand, query]);

  if (singles.length === 0) {
    return (
      <div className="mt-10 rounded-sm border border-dashed border-border bg-card/60 px-6 py-16 text-center">
        <h2 className="font-heading text-2xl text-foreground">{t.shelves}</h2>
        <p className="mx-auto mt-2 max-w-sm text-[12.5px] leading-relaxed text-muted-foreground">
          {t.shelvesSub}
        </p>
      </div>
    );
  }

  const browsing = family === "all" && brand === "all" && query.trim() === "";

  return (
    <div>
      {browsing && featured.length ? (
        <div className="mb-12">
          <ProductRail
            title={t.featured}
            subtitle={t.featuredSub}
            products={featured}
            shop={shop}
            onOpen={setSelected}
          />
        </div>
      ) : null}

      <div className="flex flex-wrap items-end justify-between gap-3 pb-5">
        <div>
          <h3 className="font-heading text-[26px] text-foreground md:text-[34px]">{t.catalog}</h3>
          <p className="mt-1 text-[12px] text-muted-foreground">{t.catalogSub}</p>
        </div>
      </div>

      <CatalogFilters
        genders={genders}
        brands={brands}
        family={family}
        brand={brand}
        query={query}
        count={visible.length}
        onFamily={onFamily}
        onBrand={setBrand}
        onQuery={setQuery}
      />

      {visible.length === 0 ? (
        <div className="mt-10 rounded-sm border border-dashed border-border bg-card/60 px-6 py-14 text-center">
          <h3 className="font-heading text-xl text-foreground">{t.emptyTitle}</h3>
          <p className="mx-auto mt-2 max-w-xs text-[12.5px] leading-relaxed text-muted-foreground">
            {t.emptySub}
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 md:gap-x-5 md:gap-y-10 lg:grid-cols-4">
          {visible.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              shop={shop}
              onOpen={() => setSelected(product)}
            />
          ))}
        </div>
      )}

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