import { Link } from "@tanstack/react-router";
import { Lock, Sparkles } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { contactWaLink } from "@/lib/site-config";

const COPY = {
  ar: {
    blurb:
      "متاجر عطور مستقلة، كل واحد عندو الرابط ديالو، الكتالوج ديالو و QR code خاص بيه. بلا وسطاء.",
    platform: "المنصة",
    shops: "المتاجر",
    create: "دخّل متجرك",
    login: "دخول صاحب المتجر",
    loginHint: "مساحة خاصة بأصحاب المتاجر",
    rights: "© Perfume QR. كل عطر، على بعد سكانة وحدة.",
    made: "مصمّم للعطّارين المستقلين.",
  },
  fr: {
    blurb:
      "Des boutiques de parfum indépendantes, chacune avec son lien, son catalogue et son QR code. Sans intermédiaire.",
    platform: "Plateforme",
    shops: "Boutiques",
    create: "Ouvrir une boutique",
    login: "Connexion propriétaire",
    loginHint: "Espace réservé aux propriétaires de boutique",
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

        <div className="space-y-3 text-[13px]">
          <p className="label-caps">{t.platform}</p>
          <Link to="/shops" className="block text-muted-foreground hover:text-foreground">
            {t.shops}
          </Link>
          <a
            href={contactWaLink()}
            target="_blank"
            rel="noreferrer"
            className="block text-muted-foreground hover:text-foreground"
          >
            {t.create}
          </a>
          <div className="pt-2">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-sm border border-accent/60 bg-accent/10 px-4 py-2.5 text-[13px] font-medium text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
            >
              <Lock className="size-3.5" strokeWidth={1.7} />
              {t.login}
            </Link>
            <p className="mt-2 text-[11.5px] text-muted-foreground">{t.loginHint}</p>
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