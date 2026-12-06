import { createFileRoute } from "@tanstack/react-router";
import LinksDirectory from "@/components/LinksDirectory";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/_site/links")({
  component: LinksPage,
  head: () => ({ meta: [{ title: "Liens directs — Perfume QR" }] }),
});

function LinksPage() {
  const { lang } = useLang();

  return (
    <div className="shell py-16 md:py-24">
      <p className="label-caps text-accent">{lang === "ar" ? "روابط مباشرة" : "Liens directs"}</p>
      <h1 className="mt-4 text-4xl md:text-5xl">
        {lang === "ar" ? "كل ما تحتاجه في مكان واحد." : "Tous vos accès au même endroit."}
      </h1>
      <p className="mt-4 max-w-xl text-[13.5px] leading-relaxed text-muted-foreground">
        {lang === "ar"
          ? "احفظ هذه الصفحة في الهاتف. لوحات التحكم محمية بتسجيل الدخول، وكل مالك يدير متجره فقط."
          : "Enregistrez cette page sur votre téléphone. Les espaces de gestion restent protégés par la connexion, et chaque propriétaire ne gère que sa boutique."}
      </p>

      <div className="mt-12">
        <LinksDirectory />
      </div>
    </div>
  );
}