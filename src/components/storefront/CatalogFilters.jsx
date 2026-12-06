import { Search } from "lucide-react";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    all: "الكل",
    brand: "كل الدور",
    search: "ابحث عن عطر، دار أو نوتة…",
  },
  fr: {
    all: "Tous",
    brand: "Toutes les maisons",
    search: "Rechercher un parfum, une maison, une note…",
  },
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
    `rounded-full border px-4 py-1.5 text-[12px] transition-colors ${
      active
        ? "border-foreground bg-primary text-primary-foreground"
        : "border-border text-muted-foreground hover:text-foreground"
    }`;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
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
              {name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {brands.length > 1 ? (
            <select
              value={brand}
              onChange={(event) => onBrand(event.target.value)}
              className="h-9 max-w-[180px] rounded-full border border-border bg-card px-3 text-[12px] text-foreground outline-none focus:border-foreground/40"
            >
              <option value="all">{t.brand}</option>
              {brands.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          ) : null}

          <div className="relative w-full md:w-64">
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
              className={`h-9 w-full rounded-full border border-border bg-card text-[12.5px] outline-none focus:border-foreground/40 ${
                lang === "fr" ? "pl-9 pr-4" : "pr-9 pl-4"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}