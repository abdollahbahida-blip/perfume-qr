import { useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2, MessageCircle } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Image } from "@/components/ui/image";
import { cartMessage, formatPrice, waLink } from "@/lib/shop-utils";
import { trackLead } from "@/components/MetaPixel";

const COPY = {
  ar: {
    title: "سلة الطلب",
    empty: "السلة خاوية.",
    emptySub: "زيد شي عطر من الكتالوج وغادي يبان هنا.",
    order: "أرسل الطلب على واتساب",
    clear: "خوّي السلة",
    note: "الطلب كيمشي مباشرة على واتساب، والبوتيك كيأكدو معاك.",
    close: "كمل التسوق",
    namePh: "الاسم الكامل",
    phonePh: "رقم الهاتف",
    required: "عمر الاسم والهاتف باش يأكدو الطلب بسرعة.",
    total: "المجموع",
  },
  fr: {
    title: "Panier",
    empty: "Votre panier est vide.",
    emptySub: "Ajoutez des parfums du catalogue pour composer votre commande.",
    order: "Envoyer la commande sur WhatsApp",
    clear: "Vider le panier",
    note: "La commande part sur WhatsApp et la boutique la confirme directement.",
    close: "Continuer mes achats",
    namePh: "Nom complet",
    phonePh: "Téléphone",
    required: "Renseignez votre nom et téléphone pour une confirmation rapide.",
    total: "Total",
  },
};

export default function CartSheet({ open, onOpenChange, cart, shop, lang }) {
  const t = COPY[lang];
  const [customer, setCustomer] = useState({ name: "", phone: "" });
  const ready = customer.name.trim().length >= 2 && customer.phone.trim().length >= 8;

  const priced = cart.items.length > 0 && cart.items.every((item) => Number(item.price) > 0);
  const total = cart.items.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * item.qty,
    0,
  );

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        dir={lang === "fr" ? "ltr" : "rtl"}
        className={`${
          shop.theme === "obsidian" ? "store-obsidian" : "store-luxe"
        } flex w-full flex-col border-border bg-background text-foreground sm:max-w-md ${
          lang === "fr" ? "lang-ltr font-body" : "font-body"
        }`}
      >
        <SheetHeader>
          <SheetTitle className="font-heading text-2xl font-normal text-foreground">
            {t.title}
          </SheetTitle>
        </SheetHeader>

        {cart.items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="size-7 text-accent/70" strokeWidth={1.3} />
            <p className="mt-4 font-heading text-2xl text-foreground">{t.empty}</p>
            <p className="mt-2 max-w-xs text-[12.5px] leading-relaxed text-muted-foreground">
              {t.emptySub}
            </p>
          </div>
        ) : (
          <div className="store-no-scrollbar flex-1 space-y-2.5 overflow-y-auto py-2">
            {cart.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-sm border border-border bg-card p-2.5"
              >
                <div className="store-arch h-16 w-14 shrink-0 overflow-hidden border border-accent/35 bg-secondary">
                  {item.image_url ? (
                    <Image
                      src={item.image_url}
                      alt=""
                      fittingType="fit"
                      className="h-full w-full object-contain p-1"
                    />
                  ) : null}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-heading text-[17px] leading-tight text-foreground">
                    {item.name}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                    {[item.brand, item.size].filter(Boolean).join(" · ")}
                  </p>
                  {Number(item.price) > 0 ? (
                    <p className="mt-0.5 text-[12px] font-medium text-foreground">
                      {formatPrice(Number(item.price) * item.qty, shop.currency, lang)}
                    </p>
                  ) : null}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => cart.setQty(item.id, item.qty - 1)}
                    aria-label="moins"
                    className="grid size-7 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    <Minus className="size-3" strokeWidth={1.8} />
                  </button>
                  <span className="w-5 text-center text-[12.5px] text-foreground">{item.qty}</span>
                  <button
                    type="button"
                    onClick={() => cart.setQty(item.id, item.qty + 1)}
                    aria-label="plus"
                    className="grid size-7 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    <Plus className="size-3" strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    onClick={() => cart.remove(item.id)}
                    aria-label="retirer"
                    className="ms-0.5 grid size-7 place-items-center text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {cart.items.length > 0 ? (
          <div className="border-t border-border pt-3.5">
            {priced ? (
              <div className="mb-3 flex items-center justify-between text-[13px]">
                <span className="text-muted-foreground">{t.total}</span>
                <span className="font-semibold text-foreground">
                  {formatPrice(total, shop.currency, lang)}
                </span>
              </div>
            ) : null}

            <div className="grid gap-2">
              <input
                value={customer.name}
                onChange={(event) => setCustomer((c) => ({ ...c, name: event.target.value }))}
                placeholder={t.namePh}
                className="h-10 w-full rounded-full border border-border bg-card px-4 text-[12.5px] text-foreground outline-none focus:border-accent/60"
              />
              <input
                value={customer.phone}
                onChange={(event) => setCustomer((c) => ({ ...c, phone: event.target.value }))}
                placeholder={t.phonePh}
                inputMode="tel"
                dir="ltr"
                className="h-10 w-full rounded-full border border-border bg-card px-4 text-[12.5px] text-foreground outline-none focus:border-accent/60"
              />
            </div>

            {ready ? (
              <a
                href={waLink(shop.whatsapp_number, cartMessage(shop, cart.items, lang, customer))}
                onClick={() =>
                  trackLead({
                    content_name: "Commande panier",
                    content_ids: cart.items.map((item) => item.id),
                  })
                }
                target="_blank"
                rel="noreferrer"
                className="store-btn store-btn-primary mt-3 w-full"
              >
                <MessageCircle className="size-4" strokeWidth={1.8} />
                {t.order}
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="store-btn mt-3 w-full cursor-not-allowed bg-accent text-accent-foreground opacity-45"
              >
                <MessageCircle className="size-4" strokeWidth={1.8} />
                {t.order}
              </button>
            )}

            {ready ? null : (
              <p className="mt-2 text-[11px] text-muted-foreground">{t.required}</p>
            )}

            <div className="mt-3 flex items-center justify-between">
              <button
                type="button"
                onClick={cart.clear}
                className="text-[11px] text-muted-foreground transition-colors hover:text-destructive"
              >
                {t.clear}
              </button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="text-[11px] text-muted-foreground transition-colors hover:text-accent"
              >
                {t.close}
              </button>
            </div>

            <p className="mt-2.5 text-[11px] leading-relaxed text-muted-foreground">{t.note}</p>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}