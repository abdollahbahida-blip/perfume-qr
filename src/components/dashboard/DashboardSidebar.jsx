import { Link, Outlet } from "@tanstack/react-router";
import { Images, LayoutGrid, Plus, ShieldCheck, Sparkles, Store } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

export default function DashboardSidebar({ user }) {
  const { logout } = useAuth();

  const navClass =
    "flex items-center gap-3 rounded-sm px-3 py-2 text-[13px] text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground";
  const activeClass = "bg-secondary text-foreground";

  return (
    <aside className="border-b border-border bg-secondary/30 lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:w-[248px] lg:border-b-0 lg:border-r">
      <div className="flex h-16 items-center gap-3 px-5">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full border border-foreground/15 bg-primary text-primary-foreground">
            <Sparkles className="size-3.5" strokeWidth={1.5} />
          </span>
          <span className="font-heading text-xl leading-none">Perfume QR</span>
        </Link>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto px-3 pb-3 lg:flex-col lg:items-stretch lg:gap-1 lg:pb-0">
        {user?.role === "admin" ? (
          <Link
            to="/dashboard/admin"
            className={navClass}
            activeProps={{ className: `${navClass} ${activeClass}` }}
          >
            <ShieldCheck className="size-4" strokeWidth={1.6} />
            Administration
          </Link>
        ) : (
          <Link
            to="/dashboard"
            className={navClass}
            activeProps={{ className: `${navClass} ${activeClass}` }}
          >
            <LayoutGrid className="size-4" strokeWidth={1.6} />
            Ma boutique
          </Link>
        )}
        <Link
          to="/dashboard/new"
          className={navClass}
          activeProps={{ className: `${navClass} ${activeClass}` }}
        >
          <Plus className="size-4" strokeWidth={1.6} />
          Nouvelle boutique
        </Link>
        {user?.role === "admin" ? (
          <Link
            to="/dashboard/import"
            className={navClass}
            activeProps={{ className: `${navClass} ${activeClass}` }}
          >
            <Images className="size-4" strokeWidth={1.6} />
            استيراد صور العطور
          </Link>
        ) : null}
        <Link to="/shops" className={navClass}>
          <Store className="size-4" strokeWidth={1.6} />
          Boutiques
        </Link>
      </div>

      <div className="hidden lg:absolute lg:inset-x-0 lg:bottom-0 lg:block lg:border-t lg:border-border lg:p-4">
        <p className="text-[10px] uppercase tracking-[0.14em] text-accent">
          {user?.role === "admin" ? "Super Admin" : "Propriétaire"}
        </p>
        <p className="mt-1 truncate text-[12px] text-muted-foreground">{user?.email}</p>
        <button
          type="button"
          onClick={() => logout()}
          className="mt-2 text-[12px] text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
        >
          Déconnexion
        </button>
      </div>
    </aside>
  );
}

export function DashboardFrame({ user }) {
  return (
    <div dir="ltr" className="lang-ltr min-h-screen bg-background font-body">
      <DashboardSidebar user={user} />
      <div className="lg:pl-[248px]">
        <Outlet />
      </div>
    </div>
  );
}