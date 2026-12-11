import { Outlet } from "@tanstack/react-router";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import { LanguageScope } from "@/lib/i18n";

export default function SiteLayout() {
  return (
    <LanguageScope lang="ar">
      <div
        dir="rtl"
        className="landing-luxe flex min-h-screen flex-col bg-background text-foreground font-body"
      >
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
        <WhatsAppFab />
      </div>
    </LanguageScope>
  );
}