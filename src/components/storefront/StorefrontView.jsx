import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { MessageCircle, MapPin, Clock, LogIn } from "lucide-react";
import ShopCatalog from "@/components/storefront/ShopCatalog";
import PackGallery from "@/components/storefront/PackGallery";
import CartSheet from "@/components/storefront/CartSheet";
import StoreHeader from "@/components/storefront/StoreHeader";
import StoreHero from "@/components/storefront/StoreHero";
import CategoryNav from "@/components/storefront/CategoryNav";
import TrustStrip from "@/components/storefront/TrustStrip";
import StoreLocation from "@/components/storefront/StoreLocation";
import { useCart } from "@/hooks/useCart";
import { orderMessage, waLink } from "@/lib/shop-utils";
import { recordStoreEvent } from "@/lib/server-fns";
import { categoryLabel, dirProps, useLang } from "@/lib/i18n";
import { trackLead } from "@/components/MetaPixel";

const COPY = {
  ar: {
    order: "اطلب على واتساب",
    catalog: "الكتالوج",
    scents: "كل العطور",
    about: "عن البوتيك",
    by: "كاتالوج من Perfume QR",
    contact: "سؤال، هدية، ولا بغيتي تكتشف أكثر؟ راسلنا مباشرة.",
    service: "خدمة الزبناء",
    serviceTitle: "واش عندك شي سؤال؟",
    serviceSub: "سؤال على عطر، على هدية، ولا على التوفر؟ راسلنا على واتساب ونجاوبوك دغيا.",
    serviceCta: "تواصل معانا على واتساب",
    shopNow: "تسوق دابا",
    ownerLogin: "دخول صاحب المتجر",
  },
  fr: {
    order: "Commander sur WhatsApp",
    catalog: "Le catalogue",
    scents: "Tous les parfums",
    about: "La maison",
    by: "Catalogue par Perfume QR",
    contact: "Une question, un cadeau, une envie de découvrir ? Écrivez-nous.",
    service: "Service client",
    serviceTitle: "Une question ?",
    serviceSub: "Un parfum, un cadeau, une disponibilité ? Écrivez-nous sur WhatsApp.",
    serviceCta: "Écrire sur WhatsApp",
    shopNow: "Je découvre",
    ownerLogin: "Owner Login",
  },
};

const LEGACY_COLLECTIONS = ["Parfums Homme", "Parfums Femme"];

export default function StorefrontView({ shop, products, categories = [] }) {
  const { lang } = useLang();
  const t = COPY[lang];
  const { dir, className } = dirProps(lang);
  // Curated boutiques (YP PARFUMES) run their own collection shelves; every other
  // boutique keeps the classic Homme / Femme presentation.
  const obsidian = shop.theme === "obsidian";
  const themeClass = obsidian ? "store-obsidian" : "store-luxe";
  const collectionNames =
    obsidian && categories.length
      ? categories.map((category) => category.name)
      : LEGACY_COLLECTIONS;
  const cart = useCart(shop.slug);
  const [cartOpen, setCartOpen] = useState(false);
  const [family, setFamily] = useState("all");
  const record = useServerFn(recordStoreEvent);

  // Store analytics: one visit per browsing session, and every WhatsApp order
  // click anywhere in this storefront.
  useEffect(() => {
    const key = `pq_seen_${shop.id}`;
    let first = true;
    try {
      first = !sessionStorage.getItem(key);
      if (first) sessionStorage.setItem(key, "1");
    } catch {
      first = true;
    }
    if (first) record({ data: { slug: shop.slug, type: "visit" } }).catch(() => {});

    const onClick = (event) => {
      const link =
        event.target instanceof Element ? event.target.closest('a[href*="wa.me"]') : null;
      if (link) record({ data: { slug: shop.slug, type: "whatsapp" } }).catch(() => {});
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [record, shop.id, shop.slug]);

  const greeting = waLink(shop.whatsapp_number, orderMessage(shop, null, lang));
  const houses = new Set(products.map((product) => product.brand).filter(Boolean)).size;

  const packs = useMemo(() => products.filter((product) => product.is_pack), [products]);

  const heroImage = useMemo(() => {
    const featured = products.find((product) => product.featured && product.image_url);
    return featured?.image_url || products.find((product) => product.image_url)?.image_url || "";
  }, [products]);

  const collections = useMemo(
    () =>
      collectionNames.map((name) => {
        const items = products.filter(
          (product) => !product.is_pack && product.family === name,
        );
        const photo =
          items.find((product) => product.featured && product.image_url) ??
          items.find((product) => product.image_url);
        return { name, count: items.length, image: photo?.image_url ?? "" };
      }).filter((collection) => collection.count > 0),
    [products, collectionNames],
  );

  const scrollTo = (id) => {
    if (typeof document !== "undefined") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const pickFamily = (name) => {
    setFamily((current) => (current === name ? "all" : name));
    scrollTo("catalogue");
  };

  return (
    <div dir={dir} className={`${themeClass} min-h-screen bg-background font-body text-foreground ${className}`}>
      <StoreHeader
        shop={shop}
        cartCount={cart.count}
        onCart={() => setCartOpen(true)}
        onPick={pickFamily}
        active={family}
        nav={
          obsidian
            ? [
                { key: "all", label: lang === "ar" ? "الكل" : "Tout" },
                ...collectionNames.map((name) => ({
                  key: name,
                  label: categoryLabel(name, lang),
                })),
              ]
            : null
        }
      />

      <StoreHero
        shop={shop}
        productCount={products.length}
        houseCount={houses}
        greeting={greeting}
        heroImage={heroImage}
        onShop={() => scrollTo("catalogue")}
        onDiscover={() => scrollTo("collections")}
      />

      <TrustStrip />

      <CategoryNav
        items={collections}
        active={family}
        onPick={pickFamily}
        heading={
          obsidian
            ? lang === "ar"
              ? `${collections.length} مجموعات`
              : `${collections.length} collections`
            : undefined
        }
        subheading={
          obsidian
            ? lang === "ar"
              ? "عطور نسائية، عطور رجالية، كوليكسيون بريفي والباكيات: كل واحدة بعالمها."
              : "Parfums Femme, Parfums Homme, Collection Privée et Packs — chaque univers à part."
            : undefined
        }
      />

      <section id="catalogue" className="shell scroll-mt-28 border-t border-border/70 pt-12 md:pt-16">
        <div className="flex flex-col items-center pb-8 text-center">
          <p className="lux-eyebrow">{t.catalog}</p>
          <h2 className="mt-2.5 text-[28px] text-foreground md:text-[38px]">{t.scents}</h2>
          <div className="lux-rule mt-4 w-20" />
        </div>

        <ShopCatalog
          shop={shop}
          products={products}
          onAdd={cart.add}
          family={family}
          onFamily={setFamily}
        />
      </section>

      <PackGallery shop={shop} packs={packs} onAdd={cart.add} />

      <StoreLocation shop={shop} />

      <section className="mt-14 border-y border-border/70 bg-secondary/70 md:mt-20">
        <div className="shell flex flex-col items-center gap-6 py-12 text-center md:flex-row md:justify-between md:text-start">
          <div className="max-w-xl">
            <p className="lux-eyebrow">{t.service}</p>
            <p className="mt-2.5 font-heading text-[26px] leading-snug text-foreground md:text-[32px]">
              {t.serviceTitle}
            </p>
            <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted-foreground">{t.serviceSub}</p>
            {shop.instagram ? (
              <p dir="ltr" className="mt-2 text-[11.5px] text-muted-foreground">
                {shop.instagram}
              </p>
            ) : null}
          </div>
          <a
            href={greeting}
            onClick={() => trackLead({ content_name: shop.name })}
            target="_blank"
            rel="noreferrer"
            className="store-btn store-btn-primary w-full shrink-0 sm:w-auto"
          >
            <MessageCircle className="size-4" strokeWidth={1.8} />
            {t.serviceCta}
          </a>
        </div>
      </section>

      <footer className="pb-28 pt-12 sm:pb-12">
        <div className="shell flex flex-col items-center gap-3 text-center">
          <p className="font-heading text-[20px] tracking-[0.14em] text-foreground">{shop.name}</p>
          <div className="lux-rule w-24" />
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11.5px] text-muted-foreground">
            {shop.address || shop.city ? (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3" strokeWidth={1.7} />
                {[shop.address, shop.city].filter(Boolean).join(" · ")}
              </span>
            ) : null}
            {shop.hours ? (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3" strokeWidth={1.7} />
                {shop.hours}
              </span>
            ) : null}
          </div>
          {shop.description ? (
            <p className="mt-1 max-w-md text-[12px] leading-relaxed text-muted-foreground">
              {shop.description}
            </p>
          ) : null}
          <Link
            to="/platform"
            className="mt-2 text-[10.5px] text-muted-foreground transition-colors hover:text-accent"
          >
            {t.by}
          </Link>
        </div>

        <div className="shell mt-8 border-t border-border/60 pt-5 text-center">
          <Link
            to="/login"
            search={{ returnTo: `/dashboard/${shop.id}`, shop: shop.slug }}
            aria-label={t.ownerLogin}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3.5 py-1.5 text-[11.5px] text-muted-foreground transition-colors hover:border-accent/60 hover:text-accent"
          >
            <LogIn className="size-3.5" strokeWidth={1.7} aria-hidden="true" />
            {t.ownerLogin}
          </Link>
        </div>
      </footer>

      <a
        href={greeting}
        onClick={() => trackLead({ content_name: shop.name })}
        target="_blank"
        rel="noreferrer"
        className="fixed inset-x-4 bottom-4 z-40 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-accent text-[12.5px] font-medium text-accent-foreground shadow-[0_20px_45px_-18px_hsl(24_30%_12%/0.7)] sm:hidden"
      >
        <MessageCircle className="size-4" strokeWidth={1.8} />
        {t.order}
      </a>

      <CartSheet open={cartOpen} onOpenChange={setCartOpen} cart={cart} shop={shop} lang={lang} />
    </div>
  );
}