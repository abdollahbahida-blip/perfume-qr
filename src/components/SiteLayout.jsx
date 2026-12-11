import { Outlet } from "@tanstack/react-router";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import { dirProps, useLang } from "@/lib/i18n";

export default function SiteLayout() {
  const { lang } = useLang();
  const { dir, className } = dirProps(lang);

  return (
    <div
      dir={dir}
      className={`landing-luxe flex min-h-screen flex-col bg-background text-foreground ${className}`}
    >
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}