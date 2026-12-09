import { Search } from "lucide-react";
import { categoryLabel, useLang } from "@/lib/i18n";

const COPY = {
  ar: { all: "الكل", brand: "كل الدور", search: "ابحث عن عطر أو دار…" },
  fr: { all: "Tous", brand: "Toutes les maisons", search: "Rechercher un parfum, une maison…" },
};

export default function CatalogFilters({
  families,
  brands,
  family,
  brand,
  query,
  onFamily,
  onBrand,
  onQuery,
}) {
  const { lang } = useLang();
  const t = COPY[lang];

  const chip = (active) =>
    `border px-4 py-2 text-[10.5px] uppercase tracking-[0.18em] transition-colors duration-300 ${
      active
        ? "border-accent bg-accent text-accent-foreground"
        : "border-border text-muted-foreground hover:border-accent/50 hover:text-accent"
    }`;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => onFamily("all")} className={chip(family === "all")}>
            {t.all}
          </button>
          {families.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => onFamily(name)}
              className={chip(family === name)}
            >
              {categoryLabel(name, lang)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {brands.length > 1 ? (
            <select
              value={brand}
              onChange={(event) => onBrand(event.target.value)}
              className="h-10 max-w-[190px] border border-border bg-card px-3 text-[11.5px] uppercase tracking-[0.12em] text-muted-foreground outline-none focus:border-accent/60"
            >
              <option value="all">{t.brand}</option>
              {brands.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          ) : null}

          <div className="relative w-full lg:w-64">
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