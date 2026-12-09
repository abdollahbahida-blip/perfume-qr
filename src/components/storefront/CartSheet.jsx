import { useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Image } from "@/components/ui/image";
import { cartMessage, formatPrice, waLink } from "@/lib/shop-utils";

const COPY = {
  ar: {
    title: "سلة الطلب",
    empty: "سلتك فارغة.",
    emptySub: "أضف عطوراً من الكتالوج لتكوين طلبك.",
    total: "المجموع",
    onRequest: "السعر عند الطلب",
    order: "أرسل الطلب على واتساب",
    clear: "إفراغ السلة",
    note: "الطلب يُرسل عبر واتساب، ويؤكده البوتيك مباشرة.",
    close: "متابعة التسوق",
    name: "الاسم الكامل",
    namePh: "مثال: يوسف العلمي",
    phone: "رقم الهاتف",
    phonePh: "06 12 34 56 78",
    required: "املأ الاسم والهاتف لتأكيد الطلب بسرعة.",
  },
  fr: {
    title: "Panier",
    empty: "Votre panier est vide.",
    emptySub: "Ajoutez des parfums du catalogue pour composer votre commande.",
    total: "Total",
    onRequest: "Prix sur demande",
    order: "Envoyer la commande sur WhatsApp",
    clear: "Vider le panier",
    note: "La commande part sur WhatsApp et la boutique la confirme directement.",
    close: "Continuer mes achats",
    name: "Nom complet",
    namePh: "Ex : Youssef Alami",
    phone: "Téléphone",
    phonePh: "06 12 34 56 78",
    required: "Renseignez votre nom et téléphone pour une confirmation rapide.",
  },
};

export default function CartSheet({ open, onOpenChange, cart, shop, lang }) {
  const t = COPY[lang];
  const dir = lang === "fr" ? "ltr" : "rtl";
  const [customer, setCustomer] = useState({ name: "", phone: "" });

  const ready = customer.name.trim().length >= 2 && customer.phone.trim().length >= 8;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        dir={dir}
        className={`landing-dark flex w-full flex-col bg-background text-foreground sm:max-w-md ${
          lang === "fr" ? "lang-ltr font-body" : "font-body"
        }`}
      >
        <SheetHeader>
          <SheetTitle className="font-heading text-2xl font-normal">{t.title}</SheetTitle>
        </SheetHeader>

        {cart.items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="size-7 text-muted-foreground" strokeWidth={1.3} />
            <p className="mt-4 font-heading text-2xl">{t.empty}</p>
            <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              {t.emptySub}
            </p>
          </div>
        ) : (
          <div className="flex-1 space-y-3 overflow-y-auto py-2">
            {cart.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-sm border border-border bg-card p-3"
              >
                <div className="h-16 w-14 shrink-0 overflow-hidden rounded-sm bg-secondary">
                  {item.image_url ? (
                    <Image src={item.image_url} alt="" className="h-full w-full object-cover" />
                  ) : null}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-heading text-lg leading-tight">{item.name}</p>
                  <p className="mt-0.5 truncate text-[12px] text-muted-foreground">
                    {[item.brand, item.size].filter(Boolean).join(" · ")}
                  </p>
                  <p className="mt-1 text-[12.5px]">
                    {formatPrice(item.price, shop.currency, lang)}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => cart.setQty(item.id, item.qty - 1)}
                    aria-label="−"
                    className="grid size-7 place-items-center rounded-sm border border-border text-muted-foreground hover:text-foreground"
                  >
                    <Minus className="size-3" strokeWidth={1.8} />
                  </button>
                  <span className="w-6 text-center text-[12.5px]">{item.qty}</span>
                  <button
                    type="button"
                    onClick={() => cart.setQty(item.id, item.qty + 1)}
                    aria-label="+"
                    className="grid size-7 place-items-center rounded-sm border border-border text-muted-foreground hover:text-foreground"
                  >
                    <Plus className="size-3" strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    onClick={() => cart.remove(item.id)}
                    aria-label="remove"
                    className="ml-1 grid size-7 place-items-center text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {cart.items.length > 0 ? (
          <div className="border-t border-border pt-4">
            <div className="grid gap-2">
              <input
                value={customer.name}
                onChange={(event) =>
                  setCustomer((current) => ({ ...current, name: event.target.value }))
                }
                placeholder={t.namePh}
                aria-label={t.name}
                className="h-10 w-full rounded-sm border border-border bg-card px-3 text-[13px] outline-none focus:border-foreground/40"
              />
              <input
                value={customer.phone}
                onChange={(event) =>
                  setCustomer((current) => ({ ...current, phone: event.target.value }))
                }
                placeholder={t.phonePh}
                aria-label={t.phone}
                inputMode="tel"
                dir="ltr"
                className="h-10 w-full rounded-sm border border-border bg-card px-3 text-[13px] outline-none focus:border-foreground/40"
              />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-[12px] text-muted-foreground">{t.total}</span>
              <span className="font-heading text-2xl">
                {cart.total > 0 ? formatPrice(cart.total, shop.currency, lang) : t.onRequest}
              </span>
            </div>

            {ready ? (
              <a
                href={waLink(
                  shop.whatsapp_number,
                  cartMessage(shop, cart.items, lang, customer),
                )}
                target="_blank"
                rel="noreferrer"
                className="btn-gold mt-4 w-full py-3"
              >
                {t.order}
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="btn-gold mt-4 w-full cursor-not-allowed py-3 opacity-55"
              >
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
                className="text-[11.5px] text-muted-foreground hover:text-destructive"
              >
                {t.clear}
              </button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="text-[11.5px] text-muted-foreground hover:text-foreground"
              >
                {t.close}
              </button>
            </div>

            <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">{t.note}</p>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}