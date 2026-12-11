import { createFileRoute } from "@tanstack/react-router";
import LinksDirectory from "@/components/LinksDirectory";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/_site/links")({
  component: LinksPage,
  head: () => ({ meta: [{ title: "روابط مباشرة — Perfume QR" }] }),
});

function LinksPage() {
  const { lang } = useLang();

  return (
    <div className="shell py-16 md:py-24">
      <p className="label-caps text-accent">روابط مباشرة</p>
      <h1 className="mt-4 text-4xl md:text-5xl">كلشي فبلاصة وحدة.</h1>
      <p className="mt-4 max-w-xl text-[13.5px] leading-relaxed text-muted-foreground">
        حفظ هاد الصفحة فالتيليفون ديالك. لوحات التحكم محمية بتسجيل الدخول، وكل مالك كيسيّر غير الستور ديالو.
      </p>

      <div className="mt-12">
        <LinksDirectory />
      </div>
    </div>
  );
}