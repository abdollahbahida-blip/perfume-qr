import { ArrowUpRight } from "lucide-react";
import { categoryLabel, useLang } from "@/lib/i18n";

const COPY = {
  ar: { eyebrow: "الأقسام", title: "ثلاثة عوالم", sub: "رجالي، نسائي، وللجنسين." },
  fr: { eyebrow: "Catégories", title: "Trois univers", sub: "Homme, femme et mixte." },
};

export default function CategoryNav({ items, active, onPick }) {
  const { lang } = useLang();
  const t = COPY[lang];
  if (!items.length) return null;

  return (
    <section className="shell py-16 md:py-20">
      <div className="flex flex-col items-center text-center">
        <p className="lux-eyebrow">{t.eyebrow}</p>
        <h2 className="mt-3 text-4xl md:text-5xl">{t.title}</h2>
        <div className="lux-rule mt-5 w-24" />
        <p className="mt-4 text-[12px] tracking-wide text-muted-foreground">{t.sub}</p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {items.map((item) => {
          const selected = active === item.name;
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => onPick(item.name)}
              className={`lux-card group flex items-center justify-between px-7 py-9 text-start ${
                selected ? "border-accent/70" : ""
              }`}
            >
              <span>
                <span className="block font-heading text-2xl leading-snug text-foreground">
                  {categoryLabel(item.name, lang)}
                </span>
                <span className="mt-2 block text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">
                  {item.count} {lang === "ar" ? "عطر" : `parfum${item.count > 1 ? "s" : ""}`}
                </span>
              </span>
              <ArrowUpRight
                className="size-5 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.4}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}