import { Search } from "lucide-react";
import { categoryLabel, useLang } from "@/lib/i18n";

const COPY = {
  ar: { all: "الكل", brand: "كل الدور", search: "ابحث عن عطر أو دار…", products: (n) => `${n} عطر` },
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
    `px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${
      active
        ? "bg-accent text-accent-foreground"
        : "text-muted-foreground hover:text-accent"
    }`;

  return (
    <div className="sticky top-[68px] z-20 -mx-6 border-y border-border bg-background/95 px-6 py-3 backdrop-blur-md md:-mx-10 md:px-10">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex shrink-0 items-center border border-border">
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
          <span className="hidden shrink-0 text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:block">
            {t.products(count)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {brands.length > 1 ? (
            <select
              value={brand}
              onChange={(event) => onBrand(event.target.value)}
              className="h-10 max-w-[180px] border border-border bg-card px-3 text-[11px] uppercase tracking-[0.1em] text-muted-foreground outline-none focus:border-accent/60"
            >
              <option value="all">{t.brand}</option>
              {brands.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          ) : null}

          <div className="relative min-w-0 flex-1 lg:w-64 lg:flex-none">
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
              className={`h-10 w-full border border-border bg-card text-[12.5px] text-foreground outline-none focus:border-accent/60 ${
                lang === "fr" ? "pl-9 pr-4" : "pr-9 pl-4"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}