import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import ShopCatalog from "@/components/storefront/ShopCatalog";
import CartSheet from "@/components/storefront/CartSheet";
import StoreHeader from "@/components/storefront/StoreHeader";
import StoreHero from "@/components/storefront/StoreHero";
import CategoryNav from "@/components/storefront/CategoryNav";
import { useCart } from "@/hooks/useCart";
import { orderMessage, waLink } from "@/lib/shop-utils";
import { dirProps, useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    order: "اطلب على واتساب",
    catalog: "الكتالوج",
    scents: "العطور",
    about: "عن البوتيك",
    by: "Catalogue par Perfume QR",
    contact: "سؤال، هدية، أو رغبة في الاكتشاف؟ راسلنا مباشرة.",
  },
  fr: {
    order: "Commander sur WhatsApp",
    catalog: "Le catalogue",
    scents: "Les parfums",
    about: "La maison",
    by: "Catalogue par Perfume QR",
    contact: "Une question, un cadeau, une envie de découvrir ? Écrivez-nous.",
  },
};

export default function StorefrontView({ shop, products }) {
  const { lang } = useLang();
  const t = COPY[lang];
  const { dir, className } = dirProps(lang);
  const cart = useCart(shop.slug);
  const [cartOpen, setCartOpen] = useState(false);
  const [family, setFamily] = useState("all");

  const greeting = waLink(shop.whatsapp_number, orderMessage(shop, null, lang));
  const houses = new Set(products.map((product) => product.brand).filter(Boolean)).size;

  const categories = useMemo(() => {
    const order = ["Parfums Homme", "Parfums Femme", "Parfums Unisex"];
    const counts = new Map();
    for (const product of products) {
      if (!product.family) continue;
      counts.set(product.family, (counts.get(product.family) || 0) + 1);
    }
    return [...counts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));
  }, [products]);

  const scrollToCatalog = () => {
    if (typeof document !== "undefined") {
      document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const pickFamily = (name) => {
    setFamily((current) => (current === name ? "all" : name));
    scrollToCatalog();
  };

  return (
    <div dir={dir} className={`landing-dark min-h-screen bg-background text-foreground ${className}`}>
      <StoreHeader
        shop={shop}
        cartCount={cart.count}
        onCart={() => setCartOpen(true)}
        onPick={pickFamily}
      />

      <StoreHero
        shop={shop}
        productCount={products.length}
        houseCount={houses}
        greeting={greeting}
        onExplore={scrollToCatalog}
      />

      <CategoryNav items={categories} active={family} onPick={pickFamily} />

      <section id="catalogue" className="shell scroll-mt-24 pb-16 md:pb-24">
        <div className="flex flex-col items-center text-center">
          <p className="lux-eyebrow">{t.catalog}</p>
          <h2 className="mt-3 text-4xl md:text-5xl">{t.scents}</h2>
          <div className="lux-rule mt-5 w-24" />
        </div>

        <div className="mt-12">
          <ShopCatalog
            shop={shop}
            products={products}
            onAdd={cart.add}
            family={family}
            onFamily={setFamily}
          />
        </div>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="shell flex flex-col items-center gap-5 py-14 text-center md:flex-row md:justify-between md:text-start">
          <div className="max-w-xl">
            <p className="lux-eyebrow">{t.about}</p>
            <p className="mt-3 font-heading text-2xl leading-snug md:text-3xl">
              {shop.description || shop.tagline || t.contact}
            </p>
            {shop.instagram ? (
              <p dir="ltr" className="mt-3 text-[11.5px] tracking-wide text-muted-foreground">
                {shop.instagram}
              </p>
            ) : null}
          </div>
          <a
            href={greeting}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2.5 bg-accent px-7 py-3.5 text-[10.5px] uppercase tracking-[0.24em] text-accent-foreground transition-opacity duration-300 hover:opacity-90"
          >
            <MessageCircle className="size-4" strokeWidth={1.7} />
            {t.order}
          </a>
        </div>
      </section>

      <footer className="py-12">
        <div className="shell flex flex-col items-center gap-3 text-center">
          <p className="font-heading text-xl uppercase tracking-[0.28em]">{shop.name}</p>
          <div className="lux-rule w-24" />
          <Link
            to="/platform"
            className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-accent"
          >
            {t.by}
          </Link>
        </div>
      </footer>

      <a
        href={greeting}
        target="_blank"
        rel="noreferrer"
        aria-label={t.order}
        className="fixed inset-x-4 bottom-4 z-40 inline-flex items-center justify-center gap-2 bg-accent py-3.5 text-[10.5px] uppercase tracking-[0.24em] text-accent-foreground shadow-[0_20px_50px_-20px_hsl(var(--gold)/0.8)] sm:hidden"
      >
        <MessageCircle className="size-4" strokeWidth={1.7} />
        {t.order}
      </a>

      <CartSheet open={cartOpen} onOpenChange={setCartOpen} cart={cart} shop={shop} lang={lang} />
    </div>
  );
}