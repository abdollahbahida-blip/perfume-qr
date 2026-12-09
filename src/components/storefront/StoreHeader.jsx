import { MessageCircle, ShoppingBag } from "lucide-react";
import { Image } from "@/components/ui/image";
import LanguageToggle from "@/components/LanguageToggle";
import { orderMessage, waLink } from "@/lib/shop-utils";
import { useLang } from "@/lib/i18n";

const NAV = [
  { family: "Parfums Homme", ar: "رجالي", fr: "Homme" },
  { family: "Parfums Femme", ar: "نسائي", fr: "Femme" },
  { family: "Parfums Unisex", ar: "للجنسين", fr: "Mixte" },
];

export default function StoreHeader({ shop, cartCount, onCart, onPick }) {
  const { lang } = useLang();
  const greeting = waLink(shop.whatsapp_number, orderMessage(shop, null, lang));

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="shell flex h-[68px] items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          {shop.logo_url ? (
            <Image
              src={shop.logo_url}
              alt={shop.name}
              className="size-9 shrink-0 border border-accent/40 object-cover"
            />
          ) : (
            <span className="grid size-9 shrink-0 place-items-center border border-accent/40 font-heading text-base text-accent">
              {shop.name.slice(0, 1)}
            </span>
          )}
          <span className="truncate font-heading text-lg uppercase tracking-[0.24em] leading-none">
            {shop.name}
          </span>
        </div>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <button
              key={item.family}
              type="button"
              onClick={() => onPick(item.family)}
              className="text-[10.5px] uppercase tracking-[0.24em] text-muted-foreground transition-colors duration-300 hover:text-accent"
            >
              {item[lang]}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <button
            type="button"
            onClick={onCart}
            aria-label="panier"
            className="relative grid size-9 place-items-center border border-border text-foreground transition-colors duration-300 hover:border-accent/60 hover:text-accent"
          >
            <ShoppingBag className="size-4" strokeWidth={1.5} />
            {cartCount > 0 ? (
              <span className="absolute -end-1.5 -top-1.5 grid size-4 place-items-center rounded-full bg-accent text-[9px] text-accent-foreground">
                {cartCount}
              </span>
            ) : null}
          </button>
          <a
            href={greeting}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 border border-accent/40 px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-accent transition-colors duration-300 hover:bg-accent hover:text-accent-foreground sm:inline-flex"
          >
            <MessageCircle className="size-3.5" strokeWidth={1.7} />
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}