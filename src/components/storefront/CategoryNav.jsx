import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { categoryLabel, useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    eyebrow: "المجموعات",
    title: "مجموعتان",
    sub: "اختر عالمك: عطور رجالية أو نسائية.",
    count: (n) => `${n} عطر`,
    browse: "تصفح",
  },
  fr: {
    eyebrow: "Collections",
    title: "Deux collections",
    sub: "Choisissez votre univers : parfums homme ou femme.",
    count: (n) => `${n} parfum${n > 1 ? "s" : ""}`,
    browse: "Explorer",
  },
};

export default function CategoryNav({ items, active, onPick }) {
  const { lang } = useLang();
  const t = COPY[lang];
  if (!items.length) return null;

  return (
    <section className="shell py-14 md:py-20">
      <div className="flex flex-col items-center text-center">
        <p className="lux-eyebrow">{t.eyebrow}</p>
        <h2 className="mt-3 text-3xl md:text-5xl">{t.title}</h2>
        <div className="lux-rule mt-5 w-24" />
        <p className="mt-4 max-w-md text-[12px] leading-relaxed tracking-wide text-muted-foreground">
          {t.sub}
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {items.map((item) => {
          const selected = active === item.name;
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => onPick(item.name)}
              className={`group relative aspect-[16/11] cursor-pointer overflow-hidden border bg-card text-start transition-colors duration-500 sm:aspect-[4/3] ${
                selected ? "border-accent" : "border-border hover:border-accent/60"
              }`}
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

              <div className="relative flex h-full flex-col justify-end p-6 md:p-8">
                <span className="lux-eyebrow">{t.count(item.count)}</span>
                <span className="mt-2 font-heading text-3xl leading-none text-white md:text-4xl">
                  {categoryLabel(item.name, lang)}
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-[9.5px] uppercase tracking-[0.24em] text-white/80 transition-colors duration-300 group-hover:text-accent">
                  {t.browse}
                  <ArrowRight
                    className="size-3.5 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    strokeWidth={1.8}
                  />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}