import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";
import LanguageToggle from "@/components/LanguageToggle";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    nav: [
      { href: "/platform#features", label: "المميزات" },
      { href: "/platform#how", label: "كيفاش كتخدم" },
      { href: "/platform#demo", label: "المتجر التجريبي" },
      { href: "/platform#qr", label: "الـ QR" },
      { href: "/platform#pricing", label: "الثمن" },
    ],
    login: "دخول أصحاب المحلات",
    cta: "بغيت الستور ديالك",
  },
  fr: {
    nav: [
      { href: "/platform#features", label: "Fonctionnalités" },
      { href: "/platform#how", label: "Comment ça marche" },
      { href: "/platform#demo", label: "Boutique démo" },
      { href: "/platform#qr", label: "QR code" },
      { href: "/platform#pricing", label: "Tarif" },
    ],
    login: "Connexion commerçants",
    cta: "Créer ma boutique",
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
          <span className="font-heading text-lg tracking-[0.18em] uppercase">Perfume QR</span>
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
          <LanguageToggle className="hidden sm:inline-flex" />
          <Link
            to="/login"
            className="hidden text-[12.5px] text-muted-foreground transition-colors hover:text-foreground md:block"
          >
            {t.login}
          </Link>
          <Link to="/register" className="btn-gold px-4 py-2 text-[12.5px]">
            {t.cta}
          </Link>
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
            <Link
              to="/login"
              className="rounded-sm px-2 py-2 text-[13px] text-muted-foreground hover:text-foreground"
            >
              {t.login}
            </Link>
            <div className="px-2 py-2">
              <LanguageToggle />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}