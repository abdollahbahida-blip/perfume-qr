import { Link } from "@tanstack/react-router";
import { Menu, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { contactWaLink } from "@/lib/site-config";

const COPY = {
  ar: {
    nav: [
      { href: "/platform#problems", label: "المشاكل" },
      { href: "/platform#features", label: "المميزات" },
      { href: "/platform#demo", label: "الستور التجريبي" },
      { href: "/platform#how", label: "كيفاش كنخدمو" },
      { href: "/platform#pricing", label: "الثمن" },
      { href: "/platform#faq", label: "الأسئلة" },
    ],
    cta: "بغيت المتجر ديالي",
  },
  fr: {
    nav: [
      { href: "/platform#features", label: "Fonctionnalités" },
      { href: "/platform#how", label: "Comment ça marche" },
      { href: "/platform#demo", label: "Boutique démo" },
      { href: "/platform#qr", label: "QR code" },
      { href: "/platform#pricing", label: "Tarif" },
    ],
    cta: "Je veux ma boutique",
  },
};

export default function SiteHeader() {
  const { lang } = useLang();
  const t = COPY[lang];
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link to="/platform" className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full border border-accent/40 text-accent">
            <span className="size-2 rotate-45 bg-accent" />
          </span>
          <span className="font-heading text-lg uppercase tracking-[0.18em]">Perfume QR</span>
        </Link>

        <nav className="hidden items-center gap-6 text-[12.5px] lg:flex">
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={contactWaLink()}
            target="_blank"
            rel="noreferrer"
            className="btn-gold gap-1.5 px-4 py-2 text-[12.5px]"
          >
            <MessageCircle className="size-3.5" strokeWidth={1.9} />
            {t.cta}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="menu"
            className="grid size-9 place-items-center rounded-sm border border-border text-muted-foreground lg:hidden"
          >
            <Menu className="size-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border bg-card lg:hidden">
          <div className="shell flex flex-col gap-1 py-3">
            {t.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-sm px-2 py-2 text-[13px] text-muted-foreground hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}