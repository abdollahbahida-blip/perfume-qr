import { MessageCircle, MapPin, Clock, ArrowDown } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    eyebrow: "دار عطور",
    explore: "اكتشف العطور",
    order: "اطلب على واتساب",
    perfumes: (n) => `${n} عطر`,
    houses: (n) => `${n} دار`,
    since: "منتخبة واحدة واحدة",
  },
  fr: {
    eyebrow: "Maison de parfum",
    explore: "Découvrir les parfums",
    order: "Commander sur WhatsApp",
    perfumes: (n) => `${n} parfums`,
    houses: (n) => `${n} maisons`,
    since: "Sélectionnés un par un",
  },
};

export default function StoreHero({ shop, productCount, houseCount, greeting, onExplore }) {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,hsl(var(--gold)/0.20),transparent_62%)]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <div className="pointer-events-none absolute inset-5 border border-accent/20 md:inset-8" />

      <div className="relative shell flex min-h-[560px] flex-col items-center justify-center py-24 text-center md:min-h-[640px]">
        {shop.logo_url ? (
          <Image
            src={shop.logo_url}
            alt={shop.name}
            className="h-24 w-24 border border-accent/40 object-cover shadow-[0_30px_80px_-40px_hsl(var(--gold)/0.7)]"
          />
        ) : (
          <span className="grid size-20 place-items-center rounded-full border border-accent/40 font-heading text-2xl text-accent">
            {shop.name.slice(0, 1)}
          </span>
        )}

        <p className="lux-eyebrow mt-8">{t.eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-5xl leading-[1.1] md:text-7xl">{shop.name}</h1>
        <div className="lux-rule mt-7 w-40" />

        {shop.tagline ? (
          <p className="mt-6 max-w-xl text-[14px] leading-relaxed text-foreground/75">
            {shop.tagline}
          </p>
        ) : (
          <p className="mt-6 max-w-xl text-[14px] leading-relaxed text-foreground/75">{t.since}</p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] tracking-wide text-foreground/60">
          {shop.city || shop.address ? (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3" strokeWidth={1.6} />
              {[shop.address, shop.city].filter(Boolean).join(" · ")}
            </span>
          ) : null}
          {shop.hours ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3" strokeWidth={1.6} />
              {shop.hours}
            </span>
          ) : null}
          {productCount > 0 ? (
            <span>
              {t.perfumes(productCount)}
              {houseCount > 0 ? ` · ${t.houses(houseCount)}` : ""}
            </span>
          ) : null}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center gap-2.5 bg-accent px-7 py-3.5 text-[10.5px] uppercase tracking-[0.24em] text-accent-foreground transition-opacity duration-300 hover:opacity-90"
          >
            {t.explore}
            <ArrowDown className="size-3.5" strokeWidth={2} />
          </button>
          <a
            href={greeting}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 border border-accent/40 px-7 py-3.5 text-[10.5px] uppercase tracking-[0.24em] text-accent transition-colors duration-300 hover:bg-accent hover:text-accent-foreground"
          >
            <MessageCircle className="size-3.5" strokeWidth={1.7} />
            {t.order}
          </a>
        </div>
      </div>
    </section>
  );
}