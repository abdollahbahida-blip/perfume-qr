import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    blurb:
      "متاجر عطور مستقلة، كل واحد عندو الرابط ديالو، الكتالوج ديالو و QR code خاص بيه. بلا وسطاء.",
    platform: "المنصة",
    shops: "المتاجر",
    create: "دخّل متجرك",
    login: "دخول",
    owners: "لأصحاب المحلات",
    account: "سجّل حسابك",
    rights: "© Perfume QR. كل عطر، على بعد سكانة وحدة.",
    made: "مصمّم للعطّارين المستقلين.",
  },
  fr: {
    blurb:
      "Des boutiques de parfum indépendantes, chacune avec son lien, son catalogue et son QR code. Sans intermédiaire.",
    platform: "Plateforme",
    shops: "Boutiques",
    create: "Ouvrir une boutique",
    login: "Connexion",
    owners: "Pour les boutiques",
    account: "Créer un compte",
    rights: "© Perfume QR. Chaque parfum, à un scan.",
    made: "Conçu pour les parfumeurs indépendants.",
  },
};

export default function SiteFooter() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="shell flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-full border border-foreground/15 bg-primary text-primary-foreground">
              <Sparkles className="size-3.5" strokeWidth={1.4} />
            </span>
            <span className="font-heading text-xl leading-none">Perfume QR</span>
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">{t.blurb}</p>
        </div>

        <div className="flex gap-14 text-[13px]">
          <div className="space-y-3">
            <p className="label-caps">{t.platform}</p>
            <Link to="/shops" className="block text-muted-foreground hover:text-foreground">
              {t.shops}
            </Link>
            <Link to="/register" className="block text-muted-foreground hover:text-foreground">
              {t.create}
            </Link>
            <Link to="/login" className="block text-muted-foreground hover:text-foreground">
              {t.login}
            </Link>
          </div>
          <div className="space-y-3">
            <p className="label-caps">{t.owners}</p>
            <Link to="/login" className="block text-muted-foreground hover:text-foreground">
              {t.login}
            </Link>
            <Link to="/register" className="block text-muted-foreground hover:text-foreground">
              {t.account}
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-border/70">
        <div className="shell flex flex-col gap-2 py-6 text-[12px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t.rights}</p>
          <p>{t.made}</p>
        </div>
      </div>
    </footer>
  );
}