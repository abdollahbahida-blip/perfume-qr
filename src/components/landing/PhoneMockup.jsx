import { Image } from "@/components/ui/image";
import { Search } from "lucide-react";
import { DEMO_PRODUCTS } from "@/lib/demo-products";
import { formatPrice } from "@/lib/shop-utils";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    shop: "Maison Al Aṣāla",
    tagline: "عطور أصلية · الدار البيضاء",
    search: "قلّب على عطر…",
    chips: ["رجالي", "نسائي", "مختلط"],
    order: "اطلب على واتساب",
    toast: "طلب جديد",
  },
  fr: {
    shop: "Maison Al Aṣāla",
    tagline: "Parfums authentiques · Casablanca",
    search: "Rechercher un parfum…",
    chips: ["Homme", "Femme", "Mixte"],
    order: "Commander sur WhatsApp",
    toast: "Nouvelle commande",
  },
};

export default function PhoneMockup() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <div className="relative">
      <div className="relative mx-auto w-[270px] rounded-[2.2rem] border border-border bg-card p-2.5 shadow-2xl">
        <div className="rounded-[1.7rem] border border-border/60 bg-background p-3">
          <div className="flex items-center gap-2.5 border-b border-border pb-3">
            <span className="grid size-9 place-items-center rounded-full border border-accent/40 font-heading text-sm text-accent">
              PR
            </span>
            <div className="min-w-0">
              <p className="truncate font-heading text-[15px] leading-tight">{t.shop}</p>
              <p className="truncate text-[9.5px] text-muted-foreground">{t.tagline}</p>
            </div>
          </div>

          <div className="mt-3 flex h-8 items-center gap-2 rounded-full border border-border bg-card px-3">
            <Search className="size-3 text-muted-foreground" strokeWidth={1.6} />
            <span className="text-[10px] text-muted-foreground">{t.search}</span>
          </div>

          <div className="mt-2.5 flex gap-1.5">
            {t.chips.map((chip, i) => (
              <span
                key={chip}
                className={`rounded-full px-2.5 py-1 text-[9px] ${
                  i === 0
                    ? "bg-accent text-accent-foreground"
                    : "border border-border text-muted-foreground"
                }`}
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-3 space-y-2">
            {DEMO_PRODUCTS.slice(0, 3).map((product) => (
              <div
                key={product.name}
                className="flex items-center gap-2.5 rounded-sm border border-border bg-card p-1.5"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  className="size-9 shrink-0 rounded-sm object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[10.5px] leading-tight">{product.name}</p>
                  <p className="truncate text-[9px] text-muted-foreground">{product.brand}</p>
                </div>
                <p className="shrink-0 text-[9.5px] text-accent">
                  {formatPrice(product.price, "MAD", lang)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-sm bg-accent py-2 text-center text-[10px] font-medium text-accent-foreground">
            {t.order}
          </div>
        </div>
      </div>

      <div className="absolute -bottom-4 start-0 hidden w-[190px] rounded-sm border border-border bg-card p-3 shadow-xl sm:block">
        <p className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">{t.toast}</p>
        <p className="mt-1 text-[11px] leading-tight">
          Sauvage · <span className="text-accent">1 150 د.م</span>
        </p>
      </div>
    </div>
  );
}