import { ArrowLeft } from "lucide-react";
import { Image } from "@/components/ui/image";
import { categoryLabel, useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    eyebrow: "المجموعات",
    title: "رجالي ولا نسائي؟",
    sub: "جوج عوالم، كل واحد بذوقو. دخل على المجموعة اللي كتحس بها.",
    count: (n) => `${n} عطر`,
    browse: "تصفح المجموعة",
  },
  fr: {
    eyebrow: "Collections",
    title: "Homme ou femme ?",
    sub: "Deux univers, deux caractères. Entrez dans celui qui vous ressemble.",
    count: (n) => `${n} parfums`,
    browse: "Explorer",
  },
};

export default function CategoryNav({ items, active, onPick, heading, subheading }) {
  const { lang } = useLang();
  const t = COPY[lang];
  if (!items.length) return null;

  return (
    <section id="collections" className="shell scroll-mt-28 py-12 md:py-20">
      <div className="flex flex-col items-center text-center">
        <p className="lux-eyebrow">{t.eyebrow}</p>
        <h2 className="mt-2.5 text-3xl text-foreground md:text-[42px]">{heading || t.title}</h2>
        <div className="lux-rule mt-4 w-20" />
        <p className="mt-3.5 max-w-md text-[12.5px] leading-relaxed text-muted-foreground">
          {subheading || t.sub}
        </p>
      </div>

      <div
        className={`mt-8 grid gap-4 sm:grid-cols-2 md:mt-10 ${
          items.length > 2 ? "lg:grid-cols-3" : ""
        }`}
      >
        {items.map((item) => {
          const selected = active === item.name;
          const feminine = /femme/i.test(item.name);
          const overlay = feminine
            ? "bg-gradient-to-t from-accent via-accent/75 to-accent/10"
            : "bg-gradient-to-t from-primary via-primary/70 to-primary/5";
          const heading = feminine ? "text-primary" : "text-primary-foreground";
          const meta = feminine ? "text-primary/75" : "text-primary-foreground/75";

          return (
            <button
              key={item.name}
              type="button"
              onClick={() => onPick(item.name)}
              className={`group relative aspect-[16/11] cursor-pointer overflow-hidden rounded-sm border bg-card text-start transition-all duration-500 sm:aspect-[4/5] ${
                selected
                  ? "border-accent ring-2 ring-accent/40"
                  : "border-border hover:border-accent/60 hover:shadow-[0_30px_60px_-40px_hsl(24_30%_18%/0.6)]"
              }`}
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                />
              ) : null}
              <div className={`absolute inset-0 ${overlay}`} />

              <div className="relative flex h-full flex-col justify-end p-5 md:p-7">
                <span className={`text-[11px] ${meta}`}>{t.count(item.count)}</span>
                <span className={`mt-1.5 font-heading text-3xl leading-none md:text-[38px] ${heading}`}>
                  {categoryLabel(item.name, lang)}
                </span>
                <span
                  className={`mt-4 inline-flex items-center gap-2 text-[11.5px] transition-opacity duration-300 ${heading} opacity-90 group-hover:opacity-100`}
                >
                  {t.browse}
                  <ArrowLeft
                    className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1"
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