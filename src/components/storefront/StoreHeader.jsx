import { MessageCircle, ShoppingBag } from "lucide-react";
import { Image } from "@/components/ui/image";
import { orderMessage, waLink } from "@/lib/shop-utils";
import { useLang } from "@/lib/i18n";

const NAV = [
  { family: "all", ar: "الكل", fr: "Tout" },
  { family: "Parfums Homme", ar: "رجالي", fr: "Homme" },
  { family: "Parfums Femme", ar: "نسائي", fr: "Femme" },
];

export default function StoreHeader({ shop, cartCount, onCart, onPick, active = "all" }) {
  const { lang } = useLang();
  const greeting = waLink(shop.whatsapp_number, orderMessage(shop, null, lang));

  const chip = (selected) =>
    `shrink-0 rounded-full border px-3.5 py-1.5 text-[11.5px] transition-colors duration-300 ${
      selected
        ? "border-accent bg-accent text-accent-foreground"
        : "border-border bg-card/70 text-muted-foreground hover:border-accent/50 hover:text-accent"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/92 backdrop-blur-md">
      <div className="shell flex h-[60px] items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onPick("all")}
          className="flex min-w-0 cursor-pointer items-center gap-2.5 text-start"
        >
          {shop.logo_url ? (
            <Image
              src={shop.logo_url}
              alt={shop.name}
              className="size-9 shrink-0 rounded-full border border-accent/40 object-cover"
            />
          ) : (
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-accent/40 font-heading text-base text-accent">
              {shop.name.slice(0, 1)}
            </span>
          )}
          <span className="truncate font-heading text-[16px] leading-none tracking-[0.1em]">
            {shop.name}
          </span>
        </button>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <button
              key={item.family}
              type="button"
              onClick={() => onPick(item.family)}
              className={`cursor-pointer border-b pb-1 text-[11.5px] transition-colors duration-300 ${
                active === item.family
                  ? "border-accent text-accent"
                  : "border-transparent text-muted-foreground hover:text-accent"
              }`}
            >
              {item[lang]}
            </button>
          ))}
          <a
            href="#coffrets"
            className="border-b border-transparent pb-1 text-[11.5px] text-muted-foreground transition-colors duration-300 hover:text-accent"
          >
            {lang === "ar" ? "العلب" : "Coffrets"}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCart}
            aria-label={lang === "ar" ? "سلة الطلب" : "Panier"}
            className="relative grid size-10 cursor-pointer place-items-center rounded-full border border-border bg-card/70 text-foreground transition-colors duration-300 hover:border-accent/60 hover:text-accent"
          >
            <ShoppingBag className="size-4" strokeWidth={1.6} />
            {cartCount > 0 ? (
              <span className="absolute -end-1 -top-1 grid min-w-4 place-items-center rounded-full bg-accent px-1 text-[9.5px] font-medium text-accent-foreground">
                {cartCount}
              </span>
            ) : null}
          </button>
          <a
            href={greeting}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full border border-accent/50 bg-card/70 px-4 py-2 text-[11.5px] text-accent transition-colors duration-300 hover:bg-accent hover:text-accent-foreground sm:inline-flex"
          >
            <MessageCircle className="size-3.5" strokeWidth={1.8} />
            واتساب
          </a>
        </div>
      </div>

      <div className="shell store-no-scrollbar flex items-center gap-2 overflow-x-auto pb-2.5 lg:hidden">
        {NAV.map((item) => (
          <button
            key={item.family}
            type="button"
            onClick={() => onPick(item.family)}
            className={chip(active === item.family)}
          >
            {item[lang]}
          </button>
        ))}
        <a href="#coffrets" className={chip(false)}>
          {lang === "ar" ? "العلب" : "Coffrets"}
        </a>
      </div>
    </header>
  );
}