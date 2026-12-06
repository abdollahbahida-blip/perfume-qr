import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import ProductCard from "@/components/storefront/ProductCard";
import ProductDialog from "@/components/storefront/ProductDialog";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    all: "الكل",
    search: "ابحث عن عطر، دار أو نوتة…",
    emptyTitle: "لا نتائج.",
    emptySub: "جرّب كلمة أخرى أو اختر عائلة عطرية مختلفة.",
    shelves: "الرفوف قيد التحضير.",
    shelvesSub: "هذا البوتيك لم ينشر عطوره بعد. راسله على واتساب واسأله عما هو متوفر.",
  },
  fr: {
    all: "Tous",
    search: "Rechercher un parfum, une maison, une note…",
    emptyTitle: "Aucun résultat.",
    emptySub: "Essayez un autre mot ou une autre famille olfactive.",
    shelves: "Les étagères se préparent.",
    shelvesSub:
      "Cette boutique n'a pas encore publié ses parfums. Écrivez-lui sur WhatsApp pour découvrir ce qui est disponible.",
  },
};

export default function ShopCatalog({ shop, products, onAdd }) {
  const { lang } = useLang();
  const t = COPY[lang];
  const [family, setFamily] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const families = useMemo(
    () => [...new Set(products.map((product) => product.family).filter(Boolean))],
    [products],
  );

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = products.filter((product) => {
      const inFamily = family === "all" || product.family === family;
      if (!inFamily) return false;
      if (!term) return true;
      return [product.name, product.brand, product.notes, product.family]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [products, family, query]);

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

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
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
              {t.all}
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

        <div className="relative w-full md:max-w-xs">
          <Search
            className={`absolute top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground ${
              lang === "fr" ? "left-3" : "right-3"
            }`}
            strokeWidth={1.6}
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.search}
            className={`h-9 w-full rounded-full border border-border bg-card text-[12.5px] outline-none focus:border-foreground/40 ${
              lang === "fr" ? "pl-9 pr-4" : "pr-9 pl-4"
            }`}
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="mt-12 rounded-sm border border-dashed border-border px-6 py-16 text-center">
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