import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import LanguageToggle from "@/components/LanguageToggle";
import { useLang } from "@/lib/i18n";

const NAV = {
  ar: { shops: "البوتيكات", dashboard: "لوحة التحكم", cta: "أنشئ بوتيكاً" },
  fr: { shops: "Boutiques", dashboard: "Espace pro", cta: "Ouvrir une boutique" },
};

export default function SiteHeader() {
  const { lang } = useLang();
  const t = NAV[lang];

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full border border-foreground/15 bg-primary text-primary-foreground">
            <Sparkles className="size-4" strokeWidth={1.4} />
          </span>
          <span className="font-heading text-[22px] leading-none tracking-tight">Perfume QR</span>
        </Link>

        <nav className="flex items-center gap-4 text-[13px] sm:gap-6">
          <Link
            to="/shops"
            className="hidden text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            {t.shops}
          </Link>
          <Link
            to="/dashboard"
            className="hidden text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            {t.dashboard}
          </Link>
          <LanguageToggle />
          <Link to="/register" className="btn-gold">
            {t.cta}
          </Link>
        </nav>
      </div>
    </header>
  );
}