import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import ProductCard from "@/components/storefront/ProductCard";
import ProductDialog from "@/components/storefront/ProductDialog";
import CartSheet from "@/components/storefront/CartSheet";
import { useCart } from "@/hooks/useCart";
import { categoryLabel, useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    label: "المتجر التجريبي — متجر حقيقي",
    title: "جرّب المتجر بنفسك، بلا ما تخرج من الصفحة.",
    sub: "المتجر اللي لتحت هو متجر حقيقي كامل، ماشي صورة. قلّب فالعطور، فلتر، حلّ بطاقة عطر، وجرّب زر واتساب — نفس التجربة اللي غادي يعيشها الزبون ديالك.",
    live: "ديمو حي",
    full: "افتح المتجر كامل",
    all: "الكل",
    cart: "السلة",
    note: "هاد الجزء هو المتجر التجريبي فقط — صفحة البيع هي اللي كنت فيها.",
  },
  fr: {
    label: "Boutique démo — une vraie boutique",
    title: "Essayez la boutique ici, sans quitter la page.",
    sub: "La boutique ci-dessous est une vraie boutique complète, pas une capture d'écran. Parcourez les parfums, filtrez, ouvrez une fiche, testez le bouton WhatsApp : c'est exactement l'expérience de vos clients.",
    live: "Démo live",
    full: "Ouvrir la boutique complète",
    all: "Tout",
    cart: "Panier",
    note: "Cette zone est la boutique de démonstration — la page de vente reste celle-ci.",
  },
};

const FAMILIES = ["Parfums Homme", "Parfums Femme"];
const LIMIT = 8;

export default function DemoStore({ shop, products }) {
  const { lang } = useLang();
  const t = COPY[lang];
  const cart = useCart(shop?.slug ?? "demo");
  const [family, setFamily] = useState("all");
  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);

  const families = useMemo(
    () => FAMILIES.filter((name) => (products ?? []).some((product) => product.family === name)),
    [products],
  );

  const shown = useMemo(() => {
    const pool = (products ?? []).filter((product) => product.image_url);
    const list = family === "all" ? pool : pool.filter((product) => product.family === family);
    return list.slice(0, LIMIT);
  }, [products, family]);

  if (!shop) return null;

  return (
    <section id="demo" className="scroll-mt-20 border-t border-border/60 bg-secondary/40 py-20 md:py-28">
      <div className="shell">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="label-caps text-accent">{t.label}</p>
            <h2 className="mt-4 text-3xl leading-[1.3] md:text-4xl">{t.title}</h2>
            <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">{t.sub}</p>
          </div>
          <Link
            to="/s/$slug"
            params={{ slug: shop.slug }}
            className="btn-gold shrink-0 gap-2 px-5 py-2.5"
          >
            {t.full}
            <ArrowUpRight className="size-4" strokeWidth={1.8} />
          </Link>
        </div>

        <div className="landing-dark relative mt-10 overflow-hidden rounded-sm border border-accent/40 bg-background shadow-[0_40px_90px_-50px_rgba(11,11,11,0.5)]">
          <span className="absolute end-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-background/90 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-accent">
            <span className="size-1.5 rounded-full bg-accent" />
            {t.live}
          </span>

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3.5 pe-28 md:pe-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-accent/40 font-heading text-[10px] text-accent">
                {shop.name.slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="truncate font-heading text-[15px] leading-tight">{shop.name}</p>
                <p dir="ltr" className="truncate text-[10px] text-muted-foreground">
                  perfumeqr.com/s/{shop.slug}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 rounded-sm border border-border px-3 py-1.5 text-[11px] text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              <ShoppingBag className="size-3.5" strokeWidth={1.6} />
              {t.cart} ({cart.count})
            </button>
          </div>

          <div className="px-4 pb-6 pt-4 md:px-6 md:pb-8">
            <div className="flex flex-wrap items-center gap-2">
              {["all", ...families].map((name) => {
                const active = family === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setFamily(name)}
                    className={`rounded-sm border px-3 py-1.5 text-[10.5px] uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border text-muted-foreground hover:border-accent/50 hover:text-accent"
                    }`}
                  >
                    {name === "all" ? t.all : categoryLabel(name, lang)}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-4">
              {shown.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  shop={shop}
                  onOpen={() => setSelected(product)}
                />
              ))}
            </div>

            <p className="mt-7 border-t border-border pt-4 text-[11px] leading-relaxed text-muted-foreground">
              {t.note}
            </p>
          </div>
        </div>
      </div>

      <ProductDialog
        shop={shop}
        product={selected}
        onClose={() => setSelected(null)}
        onAdd={(product) => {
          cart.add(product);
          setSelected(null);
          setCartOpen(true);
        }}
      />

      <CartSheet
        open={cartOpen}
        onOpenChange={setCartOpen}
        cart={cart}
        shop={shop}
        lang={lang}
      />
    </section>
  );
}