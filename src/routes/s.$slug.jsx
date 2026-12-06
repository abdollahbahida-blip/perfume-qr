import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, MapPin, ShoppingBag, Sparkles, Clock } from "lucide-react";
import { Image } from "@/components/ui/image";
import ShopCatalog from "@/components/storefront/ShopCatalog";
import CartSheet from "@/components/storefront/CartSheet";
import { useCart } from "@/hooks/useCart";
import LanguageToggle from "@/components/LanguageToggle";
import { getStorefront } from "@/lib/server-fns";
import { orderMessage, waLink } from "@/lib/shop-utils";
import { dirProps, useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    notOpen: "هذا البوتيك غير مفتوح.",
    notOpenSub: "قد يكون الرابط تغيّر أو أن البوتيك متوقف مؤقتاً. اطلب من صاحبه الرمز الجديد.",
    browse: "تصفّح البوتيكات",
    whatsapp: "واتساب",
    order: "اطلب على واتساب",
    catalog: "الكتالوج",
    scents: "العطور",
    eyebrow: "عطور",
    tap: "انقر على عطر لعرض نوتاته",
    defaultIntro: "سؤال، هدية، أو رغبة في اكتشاف العطور؟ راسلنا مباشرة.",
    cart: "السلة",
    by: "كتالوج من Perfume QR",
  },
  fr: {
    notOpen: "Cette boutique n'est pas ouverte.",
    notOpenSub: "Le lien a peut-être changé, ou la boutique fait une pause. Demandez le nouveau QR code au propriétaire.",
    browse: "Voir les boutiques",
    whatsapp: "WhatsApp",
    order: "Commander sur WhatsApp",
    catalog: "Le catalogue",
    scents: "Parfums",
    eyebrow: "PARFUMERIE",
    tap: "Touchez un parfum pour voir ses notes",
    defaultIntro: "Une question, un cadeau, une envie de découvrir ? Écrivez-nous directement.",
    cart: "Panier",
    by: "Catalogue par Perfume QR",
  },
};

export const Route = createFileRoute("/s/$slug")({
  loader: ({ params }) => getStorefront({ data: { slug: params.slug } }),
  component: Storefront,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData ? `${loaderData.shop.name} — Perfume QR` : "Boutique — Perfume QR",
      },
      {
        name: "description",
        content:
          loaderData?.shop?.tagline ||
          "Parcourez ce catalogue de parfums et commandez directement sur WhatsApp.",
      },
    ],
  }),
});

function Storefront() {
  const data = Route.useLoaderData();
  const { lang } = useLang();
  const t = COPY[lang];
  const { dir, className } = dirProps(lang);
  const cart = useCart(data?.shop?.slug ?? "");
  const [cartOpen, setCartOpen] = useState(false);

  if (!data) {
    return (
      <div
        dir={dir}
        className={`landing-dark flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground ${className}`}
      >
        <Sparkles className="size-6 text-accent" strokeWidth={1.4} />
        <h1 className="mt-6 text-4xl">{t.notOpen}</h1>
        <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
          {t.notOpenSub}
        </p>
        <Link to="/shops" className="btn-gold mt-8 px-6 py-3">
          {t.browse}
        </Link>
      </div>
    );
  }

  const { shop, products } = data;
  const greeting = waLink(shop.whatsapp_number, orderMessage(shop, null, lang));

  return (
    <div dir={dir} className={`landing-dark min-h-screen bg-background pb-24 text-foreground sm:pb-0 ${className}`}>
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="shell flex h-16 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {shop.logo_url ? (
              <Image
                src={shop.logo_url}
                alt={shop.name}
                className="size-9 rounded-full border border-border object-cover"
              />
            ) : (
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border font-heading">
                {shop.name.slice(0, 1)}
              </span>
            )}
            <span className="truncate font-heading text-xl leading-none">{shop.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={t.cart}
              className="relative grid size-9 place-items-center rounded-full border border-border transition-colors hover:bg-secondary"
            >
              <ShoppingBag className="size-4" strokeWidth={1.6} />
              {cart.count > 0 ? (
                <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-primary text-[9.5px] text-primary-foreground">
                  {cart.count}
                </span>
              ) : null}
            </button>
            <a
              href={greeting}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-sm bg-primary px-4 py-2 text-[12.5px] text-primary-foreground transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <MessageCircle className="size-3.5" strokeWidth={1.7} />
              {t.whatsapp}
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-card">
        {shop.cover_url ? (
          <Image
            src={shop.cover_url}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/30 to-black/75" />

        <div className="relative shell flex min-h-[360px] flex-col items-center justify-center py-16 text-center text-foreground">
          {shop.logo_url ? (
            <Image
              src={shop.logo_url}
              alt={shop.name}
              className="size-20 rounded-full border border-white/25 object-cover shadow-lg"
            />
          ) : (
            <span className="grid size-20 place-items-center rounded-full border border-white/25 font-heading text-3xl">
              {shop.name.slice(0, 1)}
            </span>
          )}
          <p className="mt-6 text-[10.5px] uppercase tracking-[0.32em] text-foreground/60">
            {t.eyebrow}
          </p>
          <h1 className="mt-3 text-5xl leading-[1.2] md:text-6xl">{shop.name}</h1>
          {shop.tagline ? (
            <p className="mt-3 max-w-md text-[14px] leading-relaxed text-foreground/80">
              {shop.tagline}
            </p>
          ) : null}
          {shop.city || shop.address || shop.hours ? (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-[11.5px] text-foreground/70">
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
            </div>
          ) : null}
        </div>
      </section>

      <div className="shell relative -mt-8">
        <div className="flex flex-col items-center justify-between gap-4 rounded-sm border border-border bg-card px-5 py-4 sm:flex-row">
          <p className="text-[13px] text-muted-foreground">{shop.description || t.defaultIntro}</p>
          <a href={greeting} target="_blank" rel="noreferrer" className="btn-gold shrink-0 px-5 py-2.5">
            {t.order}
          </a>
        </div>
      </div>

      <section className="shell py-14 md:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="label-caps">{t.catalog}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">{t.scents}</h2>
          </div>
          <p className="hidden text-[12px] text-muted-foreground sm:block">{t.tap}</p>
        </div>

        <div className="mt-10">
          <ShopCatalog shop={shop} products={products} onAdd={cart.add} />
        </div>
      </section>

      <footer className="border-t border-border py-10">
        <div className="shell flex flex-col items-center gap-2 text-center text-[12px] text-muted-foreground">
          {shop.instagram ? <p dir="ltr">{shop.instagram}</p> : null}
          <Link
            to="/"
            className="underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            {t.by}
          </Link>
        </div>
      </footer>

      <a
        href={greeting}
        target="_blank"
        rel="noreferrer"
        className="btn-gold fixed inset-x-4 bottom-4 z-40 gap-2 py-3 shadow-xl sm:hidden"
      >
        <MessageCircle className="size-4" strokeWidth={1.7} />
        {t.order}
      </a>

      <CartSheet
        open={cartOpen}
        onOpenChange={setCartOpen}
        cart={cart}
        shop={shop}
        lang={lang}
      />
    </div>
  );
}