import { useState } from "react";
import { Image } from "@/components/ui/image";
import ProductDialog from "@/components/storefront/ProductDialog";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    eyebrow: "العلب",
    title: "علب و مجموعات",
    sub: "مجموعات كاملة، بصورتها الأصلية، للهدايا والمناسبات.",
  },
  fr: {
    eyebrow: "Les coffrets",
    title: "Coffrets & collections",
    sub: "Nos ensembles complets, photographiés tels quels.",
  },
};

export default function PackGallery({ shop, packs, onAdd }) {
  const { lang } = useLang();
  const t = COPY[lang];
  const [selected, setSelected] = useState(null);

  if (!packs?.length) return null;

  return (
    <section id="coffrets" className="shell scroll-mt-24 border-t border-border/70 pt-12 md:pt-16">
      <div className="flex flex-col items-center pb-8 text-center">
        <p className="lux-eyebrow">{t.eyebrow}</p>
        <h2 className="mt-2.5 text-[26px] text-foreground md:text-[34px]">{t.title}</h2>
        <p className="mt-2.5 max-w-md text-[12.5px] leading-relaxed text-muted-foreground">{t.sub}</p>
        <div className="lux-rule mt-4 w-20" />
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {packs.map((pack) => (
          <button
            key={pack.id}
            type="button"
            onClick={() => setSelected(pack)}
            className="group flex flex-col text-start"
          >
            <span className="store-card block p-2">
              <span className="store-arch relative block aspect-[4/5] w-full overflow-hidden border border-accent/35 bg-secondary">
                <Image
                  src={pack.image_url}
                  alt={pack.name}
                  loading="lazy"
                  fittingType="fit"
                  className="h-full w-full object-contain p-2 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </span>
            </span>
            <span className="mt-2.5 block truncate text-[10px] text-accent">
              {pack.brand || t.eyebrow}
            </span>
            <span className="mt-0.5 block font-heading text-[15px] leading-tight text-foreground transition-colors duration-300 group-hover:text-accent md:text-[17px]">
              {pack.name}
            </span>
          </button>
        ))}
      </div>

      <ProductDialog
        shop={shop}
        product={selected}
        onClose={() => setSelected(null)}
        onAdd={(pack) => {
          onAdd?.(pack);
          setSelected(null);
        }}
      />
    </section>
  );
}