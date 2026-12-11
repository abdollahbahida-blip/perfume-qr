import { useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2, MessageCircle } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Image } from "@/components/ui/image";
import { cartMessage, waLink } from "@/lib/shop-utils";
import { trackLead } from "@/components/MetaPixel";

const COPY = {
  ar: {
    title: "سلة الطلب",
    empty: "سلتك فارغة.",
    emptySub: "أضف عطوراً من الكتالوج لتكوين طلبك.",
    order: "أرسل الطلب على واتساب",
    clear: "إفراغ السلة",
    note: "الطلب يُرسل عبر واتساب، ويؤكده البوتيك مباشرة.",
    close: "متابعة التسوق",
    namePh: "الاسم الكامل",
    phonePh: "رقم الهاتف",
    required: "املأ الاسم والهاتف لتأكيد الطلب بسرعة.",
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
  },
};

export default function CartSheet({ open, onOpenChange, cart, shop, lang }) {
  const t = COPY[lang];
  const [customer, setCustomer] = useState({ name: "", phone: "" });
  const ready = customer.name.trim().length >= 2 && customer.phone.trim().length >= 8;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        dir={lang === "fr" ? "ltr" : "rtl"}
        className={`landing-dark flex w-full flex-col border-accent/25 bg-background text-foreground sm:max-w-md ${
          lang === "fr" ? "lang-ltr font-body" : "font-body"
        }`}
      >
        <SheetHeader>
          <SheetTitle className="font-heading text-2xl font-normal uppercase tracking-[0.18em]">
            {t.title}
          </SheetTitle>
        </SheetHeader>

        {cart.items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="size-7 text-accent/70" strokeWidth={1.3} />
            <p className="mt-4 font-heading text-2xl">{t.empty}</p>
            <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              {t.emptySub}
            </p>
          </div>
        ) : (
          <div className="flex-1 space-y-3 overflow-y-auto py-2">
            {cart.items.map((item) => (
              <div key={item.id} className="flex items-center gap-3 border border-border bg-card p-3">
                <div className="h-16 w-14 shrink-0 overflow-hidden border border-border bg-secondary">
                  {item.image_url ? (
                    <Image src={item.image_url} alt="" className="h-full w-full object-cover" />
                  ) : null}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-heading text-lg leading-tight">{item.name}</p>
                  <p className="mt-0.5 truncate text-[11.5px] text-muted-foreground">
                    {[item.brand, item.size].filter(Boolean).join(" · ")}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => cart.setQty(item.id, item.qty - 1)}
                    aria-label="moins"
                    className="grid size-7 place-items-center border border-border text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    <Minus className="size-3" strokeWidth={1.8} />
                  </button>
                  <span className="w-6 text-center text-[12.5px]">{item.qty}</span>
                  <button
                    type="button"
                    onClick={() => cart.setQty(item.id, item.qty + 1)}
                    aria-label="plus"
                    className="grid size-7 place-items-center border border-border text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    <Plus className="size-3" strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    onClick={() => cart.remove(item.id)}
                    aria-label="retirer"
                    className="ms-1 grid size-7 place-items-center text-muted-foreground transition-colors hover:text-destructive"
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
                onChange={(event) => setCustomer((c) => ({ ...c, name: event.target.value }))}
                placeholder={t.namePh}
                className="h-10 w-full border border-border bg-card px-3 text-[13px] text-foreground outline-none focus:border-accent/60"
              />
              <input
                value={customer.phone}
                onChange={(event) => setCustomer((c) => ({ ...c, phone: event.target.value }))}
                placeholder={t.phonePh}
                inputMode="tel"
                dir="ltr"
                className="h-10 w-full border border-border bg-card px-3 text-[13px] text-foreground outline-none focus:border-accent/60"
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
                className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-accent py-3 text-[10.5px] uppercase tracking-[0.22em] text-accent-foreground transition-opacity hover:opacity-90"
              >
                <MessageCircle className="size-4" strokeWidth={1.7} />
                {t.order}
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="mt-4 inline-flex w-full cursor-not-allowed items-center justify-center gap-2 bg-accent py-3 text-[10.5px] uppercase tracking-[0.22em] text-accent-foreground opacity-50"
              >
                <MessageCircle className="size-4" strokeWidth={1.7} />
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
                className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-destructive"
              >
                {t.clear}
              </button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-accent"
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