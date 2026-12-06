import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full border border-foreground/15 bg-primary text-primary-foreground">
            <Sparkles className="size-4" strokeWidth={1.4} />
          </span>
          <span className="font-heading text-[22px] leading-none tracking-tight">Perfume QR</span>
        </Link>

        <nav className="flex items-center gap-5 text-[13px] sm:gap-7">
          <Link
            to="/shops"
            className="hidden text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            Boutiques
          </Link>
          <Link
            to="/dashboard"
            className="hidden text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            Dashboard
          </Link>
          <Link to="/register" className="btn-gold">
            Open a boutique
          </Link>
        </nav>
      </div>
    </header>
  );
}