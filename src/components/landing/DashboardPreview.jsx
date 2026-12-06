import { Check } from "lucide-react";
import { Image } from "@/components/ui/image";
import { DEMO_PRODUCTS } from "@/lib/demo-products";
import { formatPrice } from "@/lib/shop-utils";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    label: "لوحة تحكم المالك",
    title: "كتسيّر المتجر ديالك من التيليفون، فدقيقة.",
    sub: "كل مالك عطور عندو حساب خاص ديالو. كيدخل للوحة التحكم، كيلقى منتجاتو، وكيدير أي تعديل بغا — بلا ما يحتاج مبرمج ولا معرفة تقنية.",
    bullets: [
      "زيد عطر جديد بالصورة والوصف والثمن",
      "حمّل الصور مباشرة من التيليفون",
      "بدّل الاسم، الوصف ولا الثمن فاش بغيت",
      "مسح المنتجات وتحديث التوفر بضغطة",
    ],
    note: "حساب خاص لكل مالك · كل واحد كيسيّر غير المتجر ديالو",
    stats: ["المنتجات", "متوفر", "الطلبات"],
    add: "زيد عطر",
    inStock: "متوفر",
    outStock: "نافد",
  },
  fr: {
    label: "Espace propriétaire",
    title: "Pilotez votre boutique depuis votre téléphone, en une minute.",
    sub: "Chaque propriétaire dispose de son propre compte. Il ouvre son espace, retrouve ses produits et fait ses modifications — sans développeur.",
    bullets: [
      "Ajouter un parfum avec photo, description et prix",
      "Envoyer les photos directement depuis le téléphone",
      "Modifier le nom, la description ou le prix à tout moment",
      "Mettre à jour le stock ou retirer un produit",
    ],
    note: "Un compte par propriétaire · chacun gère sa boutique",
    stats: ["Produits", "En stock", "Demandes"],
    add: "Ajouter",
    inStock: "En stock",
    outStock: "Épuisé",
  },
};

export default function DashboardPreview() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section id="dashboard" className="scroll-mt-20 border-t border-border/60 py-20 md:py-28">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="label-caps text-accent">{t.label}</p>
          <h2 className="mt-4 text-3xl leading-[1.3] md:text-4xl">{t.title}</h2>
          <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-muted-foreground">{t.sub}</p>

          <ul className="mt-7 space-y-3">
            {t.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-[13px]">
                <Check className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={2} />
                <span className="text-muted-foreground">{bullet}</span>
              </li>
            ))}
          </ul>

          <p className="mt-7 border-t border-border pt-5 text-[11.5px] text-muted-foreground">
            {t.note}
          </p>
        </div>

        <div className="rounded-sm border border-border bg-card p-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-full border border-accent/40 font-heading text-[11px] text-accent">
                PR
              </span>
              <p className="font-heading text-[15px]">Mes parfums</p>
            </div>
            <span className="rounded-sm bg-accent px-2.5 py-1 text-[10px] text-accent-foreground">
              {t.add}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {t.stats.map((stat, i) => (
              <div key={stat} className="rounded-sm border border-border px-3 py-2">
                <p className="text-[9.5px] text-muted-foreground">{stat}</p>
                <p className="mt-1 font-heading text-xl leading-none">{[18, 16, 3][i]}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 space-y-1.5">
            {DEMO_PRODUCTS.slice(0, 4).map((product, i) => (
              <div
                key={product.name}
                className="flex items-center gap-2.5 rounded-sm border border-border px-2 py-1.5"
              >
                <Image
                  src={product.image}
                  alt=""
                  className="size-7 shrink-0 rounded-sm object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[10.5px] leading-tight">{product.name}</p>
                  <p className="truncate text-[9px] text-muted-foreground">{product.brand}</p>
                </div>
                <p className="text-[9.5px] text-muted-foreground">
                  {formatPrice(product.price, "MAD", lang)}
                </p>
                <span
                  className={`rounded-full px-2 py-0.5 text-[8.5px] ${
                    i === 2
                      ? "bg-destructive/15 text-destructive"
                      : "bg-accent/15 text-accent"
                  }`}
                >
                  {i === 2 ? t.outStock : t.inStock}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}