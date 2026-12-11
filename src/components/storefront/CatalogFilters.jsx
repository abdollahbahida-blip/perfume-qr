import { Search } from "lucide-react";
import { categoryLabel, useLang } from "@/lib/i18n";

const COPY = {
  ar: { all: "الكل", brand: "كل الدور", search: "ابحث على عطر ولا دار…", products: (n) => `${n} عطر` },
  fr: {
    all: "Tout",
    brand: "Toutes les maisons",
    search: "Rechercher un parfum, une maison…",
    products: (n) => `${n} parfum${n > 1 ? "s" : ""}`,
  },
};

export default function CatalogFilters({
  genders,
  brands,
  family,
  brand,
  query,
  count,
  onFamily,
  onBrand,
  onQuery,
}) {
  const { lang } = useLang();
  const t = COPY[lang];

  const tab = (active) =>
    `shrink-0 rounded-full px-3.5 py-1.5 text-[11.5px] transition-colors duration-300 ${
      active
        ? "bg-accent text-accent-foreground"
        : "text-muted-foreground hover:text-accent"
    }`;

  return (
    <div className="sticky top-[100px] z-20 -mx-6 border-y border-border/80 bg-background/95 px-6 py-3 backdrop-blur-md md:-mx-10 md:px-10 lg:top-[60px]">
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="store-no-scrollbar flex items-center gap-2 overflow-x-auto">
          <div className="flex shrink-0 items-center gap-1 rounded-full border border-border bg-card/70 p-1">
            <button type="button" onClick={() => onFamily("all")} className={tab(family === "all")}>
              {t.all}
            </button>
            {genders.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => onFamily(name)}
                className={tab(family === name)}
              >
                {categoryLabel(name, lang)}
              </button>
            ))}
          </div>
          <span className="hidden shrink-0 ps-1 text-[11px] text-muted-foreground sm:block">
            {t.products(count)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {brands.length > 1 ? (
            <select
              value={brand}
              onChange={(event) => onBrand(event.target.value)}
              className="h-9 max-w-[170px] rounded-full border border-border bg-card px-3 text-[11.5px] text-muted-foreground outline-none focus:border-accent/60"
            >
              <option value="all">{t.brand}</option>
              {brands.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          ) : null}

          <div className="relative min-w-0 flex-1 lg:w-60 lg:flex-none">
            <Search
              className={`absolute top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground ${
                lang === "fr" ? "left-3" : "right-3"
              }`}
              strokeWidth={1.6}
            />
            <input
              value={query}
              onChange={(event) => onQuery(event.target.value)}
              placeholder={t.search}
              className={`h-9 w-full rounded-full border border-border bg-card text-[12px] text-foreground outline-none transition-colors focus:border-accent/60 ${
                lang === "fr" ? "pl-9 pr-4" : "pr-9 pl-4"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}