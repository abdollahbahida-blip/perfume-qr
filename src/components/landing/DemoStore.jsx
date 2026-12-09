import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { DEMO_PRODUCTS } from "@/lib/demo-products";
import { formatPrice } from "@/lib/shop-utils";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    label: "المتجر التجريبي",
    title: "هكذا كيشوف الزبون محلك.",
    sub: "متجر تجريبي حقيقي وعامر بالعطور. قلّب فيه، شوف الصور والأثمنة، وجرّب زر واتساب — نفس التجربة اللي غادي يعيشها زبونك.",
    shop: "Maison Al Aṣāla",
    tagline: "عطور أصلية · الدار البيضاء",
    cta: "افتح المتجر التجريبي",
    meta: "13 عطر · 5 أصناف · بحث وفلترة · طلب على واتساب",
  },
  fr: {
    label: "Boutique démo",
    title: "Voici ce que voit votre client.",
    sub: "Une vraie boutique remplie de parfums. Parcourez-la, regardez les photos et les prix, essayez le bouton WhatsApp — exactement l'expérience de vos clients.",
    shop: "Maison Al Aṣāla",
    tagline: "Parfums authentiques · Casablanca",
    cta: "Voir les boutiques",
    meta: "13 parfums · 5 catégories · recherche et filtres · commande WhatsApp",
  },
};

export default function DemoStore() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section id="demo" className="scroll-mt-20 border-t border-border/60 py-20 md:py-28">
      <div className="shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="label-caps text-accent">{t.label}</p>
            <h2 className="mt-4 text-3xl leading-[1.3] md:text-4xl">{t.title}</h2>
            <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">{t.sub}</p>
          </div>
          <Link to="/s/$slug" params={{ slug: "lux-perfumes" }} className="btn-gold shrink-0 px-5 py-2.5">
            {t.cta}
          </Link>
        </div>

        <div className="mt-12 overflow-hidden rounded-sm border border-border bg-card">
          <div className="flex items-center gap-3 border-b border-border px-5 py-4">
            <span className="grid size-9 place-items-center rounded-full border border-accent/40 font-heading text-[11px] text-accent">
              PR
            </span>
            <div>
              <p className="font-heading text-lg leading-tight">{t.shop}</p>
              <p className="text-[11px] text-muted-foreground">{t.tagline}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-3 lg:grid-cols-6">
            {DEMO_PRODUCTS.slice(0, 6).map((product) => (
              <div key={product.name} className="bg-card p-3">
                <div className="aspect-[4/5] overflow-hidden rounded-sm bg-secondary">
                  <Image
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2 truncate text-[12px] leading-tight">{product.name}</p>
                <p className="truncate text-[10px] text-muted-foreground">{product.brand}</p>
                <p className="mt-1 text-[11px] text-accent">
                  {formatPrice(product.price, "MAD", lang)}
                </p>
              </div>
            ))}
          </div>

          <p className="border-t border-border px-5 py-3 text-[11px] text-muted-foreground">
            {t.meta}
          </p>
        </div>
      </div>
    </section>
  );
}