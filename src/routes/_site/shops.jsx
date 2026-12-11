import { createFileRoute, Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { listPublicShops } from "@/lib/server-fns";
import { Sparkles } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { contactWaLink } from "@/lib/site-config";

const COPY = {
  ar: {
    label: "الستورات",
    title: "الستورات",
    sub: "كل ستور هنا عندو الكتالوج ديالو، الواتساب ديالو و QR Code خاص بيه.",
    emptyTitle: "مازال ما فتح حتى ستور.",
    emptySub: "كون نتا أول محل عطور على Perfume QR وحط الكتالوج ديالك ورا سكانة وحدة.",
    cta: "دخّل الستور ديالك",
    scents: (n) => `${n} عطر`,
  },
  fr: {
    label: "Les maisons",
    title: "Boutiques",
    sub: "Chaque boutique conserve son catalogue, son WhatsApp et son propre QR code.",
    emptyTitle: "Aucune boutique n'a encore ouvert ses portes.",
    emptySub: "Soyez la première maison sur Perfume QR et placez votre catalogue derrière un scan.",
    cta: "Ouvrir une boutique",
    scents: (n) => `${n} parfum${n > 1 ? "s" : ""}`,
  },
};

export const Route = createFileRoute("/_site/shops")({
  component: ShopsPage,
  loader: () => listPublicShops(),
  head: () => ({
    meta: [
      { title: "الستورات — Perfume QR" },
      {
        name: "description",
        content: "دخل شوف الستورات ديال محلات العطور والكتالوجات ديالهم على Perfume QR.",
      },
    ],
  }),
});

function ShopsPage() {
  const shops = Route.useLoaderData();
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <div className="shell py-16 md:py-24">
      <p className="label-caps">{t.label}</p>
      <h1 className="mt-4 max-w-2xl text-5xl leading-[1.2] md:text-6xl">{t.title}</h1>
      <p className="mt-5 max-w-md text-[14px] leading-relaxed text-muted-foreground">{t.sub}</p>

      {shops.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center rounded-sm border border-dashed border-border px-6 py-20 text-center">
          <span className="grid size-11 place-items-center rounded-full border border-foreground/15 text-accent">
            <Sparkles className="size-5" strokeWidth={1.4} />
          </span>
          <h2 className="mt-6 text-3xl">{t.emptyTitle}</h2>
          <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
            {t.emptySub}
          </p>
          <a
            href={contactWaLink()}
            target="_blank"
            rel="noreferrer"
            className="btn-gold mt-8 px-6 py-3"
          >
            {t.cta}
          </a>
        </div>
      ) : (
        <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {shops.map((shop) => (
            <Link
              key={shop.id}
              to="/s/$slug"
              params={{ slug: shop.slug }}
              className="group block"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-secondary">
                {shop.cover_url ? (
                  <Image
                    src={shop.cover_url}
                    alt={shop.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-primary">
                    <span className="font-heading text-3xl text-primary-foreground/70">
                      {shop.name}
                    </span>
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-start gap-3">
                {shop.logo_url ? (
                  <Image
                    src={shop.logo_url}
                    alt=""
                    className="size-10 rounded-full border border-border object-cover"
                  />
                ) : (
                  <span className="grid size-10 place-items-center rounded-full border border-border font-heading text-sm">
                    {shop.name.slice(0, 1)}
                  </span>
                )}
                <div>
                  <h2 className="font-heading text-2xl leading-snug">{shop.name}</h2>
                  <p className="mt-0.5 text-[12.5px] text-muted-foreground">
                    {[shop.city, t.scents(shop.product_count)].filter(Boolean).join(" · ")}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}