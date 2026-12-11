import { useState } from "react";
import { Image } from "@/components/ui/image";
import ProductDialog from "@/components/storefront/ProductDialog";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    eyebrow: "العلب",
    title: "علب و مجموعات",
    sub: "مجموعاتنا الكاملة، بصورتها الأصلية.",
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
    <section id="coffrets" className="shell scroll-mt-20 border-t border-border pt-14 md:pt-20">
      <div className="flex flex-col items-center pb-10 text-center">
        <p className="lux-eyebrow">{t.eyebrow}</p>
        <h2 className="mt-3 text-4xl md:text-5xl">{t.title}</h2>
        <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted-foreground">{t.sub}</p>
        <div className="lux-rule mt-5 w-24" />
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {packs.map((pack) => (
          <button
            key={pack.id}
            type="button"
            onClick={() => setSelected(pack)}
            className="group flex flex-col text-start"
          >
            <span className="relative block aspect-[4/5] w-full overflow-hidden border border-border bg-card transition-colors duration-500 group-hover:border-accent/60">
              <Image
                src={pack.image_url}
                alt={pack.name}
                fittingType="fit"
                className="h-full w-full object-contain p-1.5 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </span>
            <span className="mt-2.5 block truncate text-[9.5px] uppercase tracking-[0.2em] text-accent">
              {pack.brand || t.eyebrow}
            </span>
            <span className="mt-1 block font-heading text-[15px] leading-tight text-foreground transition-colors duration-300 group-hover:text-accent md:text-[17px]">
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