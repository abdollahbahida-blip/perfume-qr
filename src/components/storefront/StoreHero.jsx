import { MessageCircle, ShoppingBag, ArrowLeft, Sparkles } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    eyebrow: "دار عطور",
    title: "لقى العطر اللي كيمثلك",
    sub: "كتالوج كامل ديال العطور، مصور واحد بواحد. عيّن اللي عجبك وأمر مباشرة على واتساب، بلا تسجيل وبلا تعقيد.",
    shop: "تسوق دابا",
    discover: "اكتشف العطور",
    order: "اطلب على واتساب",
    perfumes: (n) => `${n} عطر`,
    houses: (n) => `${n} دار`,
    chosen: "مختار من الدار",
  },
  fr: {
    eyebrow: "Maison de parfum",
    title: "Trouvez le parfum qui vous ressemble",
    sub: "Un catalogue complet, chaque parfum photographié un par un. Choisissez, puis commandez sur WhatsApp.",
    shop: "Je découvre",
    discover: "Explorer les parfums",
    order: "Commander sur WhatsApp",
    perfumes: (n) => `${n} parfums`,
    houses: (n) => `${n} maisons`,
    chosen: "Sélection de la maison",
  },
};

export default function StoreHero({
  shop,
  productCount,
  houseCount,
  greeting,
  heroImage,
  onShop,
  onDiscover,
}) {
  const { lang } = useLang();
  const t = COPY[lang];
  const obsidian = shop.theme === "obsidian";
  const meta = [shop.city, shop.hours].filter(Boolean).join(" · ");
  const [hookLead, hookTail] = shop.tagline ? shop.tagline.split("…") : [];

  return (
    <section className="store-hero relative isolate overflow-hidden border-b border-border/70">
      <div className="shell grid items-center gap-10 py-10 md:py-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:py-16">
        <div className="text-center lg:text-start">
          {obsidian && shop.logo_url ? (
            <div className="flex flex-col items-center lg:items-start">
              <Image
                src={shop.logo_url}
                alt={shop.name}
                loading="eager"
                className="h-auto w-full max-w-[280px] object-contain sm:max-w-[340px] lg:max-w-[400px]"
              />
              <div className="lux-rule mt-5 w-28" />
              {meta ? (
                <p className="mt-3 text-[11.5px] tracking-[0.16em] text-muted-foreground">
                  {meta}
                </p>
              ) : null}
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3 lg:justify-start">
              {shop.logo_url ? (
                <Image
                  src={shop.logo_url}
                  alt={shop.name}
                  className="size-12 shrink-0 rounded-full border border-accent/40 object-cover"
                />
              ) : (
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-accent/40 font-heading text-lg text-accent">
                  {shop.name.slice(0, 1)}
                </span>
              )}
              <div className="text-start">
                <p className="font-heading text-[16px] leading-tight tracking-[0.1em] text-foreground">
                  {shop.name}
                </p>
                {meta ? (
                  <p className="mt-0.5 text-[11.5px] text-muted-foreground">{meta}</p>
                ) : null}
              </div>
            </div>
          )}

          <h1 className="mt-6 text-[33px] leading-[1.28] text-foreground sm:text-[42px] lg:text-[54px]">
            {hookLead || t.title}
            {hookTail ? (
              <span className="mt-2 block text-[0.58em] leading-[1.4] text-accent">
                {hookTail.trim()}
              </span>
            ) : null}
          </h1>
          <div className="lux-rule mx-auto mt-5 w-24 lg:mx-0" />
          <p className="mx-auto mt-5 max-w-md text-[13.5px] leading-[1.95] text-muted-foreground lg:mx-0">
            {t.sub}
          </p>

          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:justify-center lg:justify-start">
            <button type="button" onClick={onShop} className="store-btn store-btn-primary w-full sm:w-auto">
              <ShoppingBag className="size-4" strokeWidth={1.7} />
              {t.shop}
            </button>
            <button type="button" onClick={onDiscover} className="store-btn store-btn-ghost w-full sm:w-auto">
              {t.discover}
              <ArrowLeft className="size-4" strokeWidth={1.8} />
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11.5px] text-muted-foreground lg:justify-start">
            {productCount > 0 ? (
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1 rounded-full bg-accent" />
                {t.perfumes(productCount)}
              </span>
            ) : null}
            {houseCount > 0 ? (
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1 rounded-full bg-accent" />
                {t.houses(houseCount)}
              </span>
            ) : null}
            <a
              href={greeting}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-accent transition-colors hover:text-primary"
            >
              <MessageCircle className="size-3.5" strokeWidth={1.8} />
              {t.order}
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[380px] pb-6 lg:max-w-[420px]">
          <div className="store-photo-surface relative overflow-hidden rounded-sm">
            {heroImage ? (
              <Image
                src={heroImage}
                alt={shop.name}
                loading="eager"
                className={`h-[330px] w-full sm:h-[400px] lg:h-[480px] ${
                  obsidian ? "object-contain p-4" : "object-cover"
                }`}
              />
            ) : (
              <div className="grid h-[330px] w-full place-items-center bg-gradient-to-b from-secondary to-card sm:h-[400px] lg:h-[480px]">
                <span className="font-heading text-6xl text-accent/40">{shop.name.slice(0, 1)}</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-primary/45 to-transparent" />
          </div>

          <div className="absolute inset-x-0 -bottom-1 mx-auto flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-2 shadow-[0_18px_40px_-28px_hsl(24_30%_18%/0.8)]">
            <Sparkles className="size-3.5 text-accent" strokeWidth={1.7} />
            <span className="text-[11.5px] tracking-wide text-foreground">{t.chosen}</span>
          </div>
        </div>
      </div>
    </section>
  );
}