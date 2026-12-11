import { useEffect, useState } from "react";
import { Check, Copy, ExternalLink, Lock, ShieldCheck, Store } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site-config";

const DEMO_SHOP_ID = "6b15ee2ea47d2913dc68d857";

const GROUPS = [
  {
    key: "public",
    icon: Store,
    ar: "روابط عمومية",
    fr: "Liens publics",
    links: [
      { path: "/", ar: "الصفحة الرئيسية", fr: "Page d'accueil" },
      { path: "/s/lux-perfumes", ar: "المتجر", fr: "Boutique LUX" },
      { path: "/shops", ar: "كل المتاجر", fr: "Toutes les boutiques" },
      { path: "/login", ar: "دخول", fr: "Connexion" },
      { path: "/register", ar: "إنشاء حساب", fr: "Créer un compte" },
    ],
  },
  {
    key: "owner",
    icon: Lock,
    ar: "لوحة المالك",
    fr: "Espace propriétaire",
    links: [
      { path: "/dashboard", ar: "لوحة التحكم", fr: "Tableau de bord" },
      { path: "/dashboard/new", ar: "متجر جديد", fr: "Nouvelle boutique" },
      {
        path: `/dashboard/${DEMO_SHOP_ID}?tab=products`,
        ar: "إدارة العطور",
        fr: "Gestion des parfums",
      },
      {
        path: `/dashboard/${DEMO_SHOP_ID}?tab=settings`,
        ar: "إعدادات المتجر (واتساب، الشعار)",
        fr: "Réglages boutique (WhatsApp, logo)",
      },
      { path: `/dashboard/${DEMO_SHOP_ID}?tab=qr`, ar: "رمز QR", fr: "QR code" },
    ],
  },
  {
    key: "admin",
    icon: ShieldCheck,
    ar: "الإدارة العامة",
    fr: "Super Admin",
    links: [
      { path: "/dashboard/admin", ar: "إدارة كل المتاجر", fr: "Gestion de toutes les boutiques" },
    ],
  },
];

export default function LinksDirectory() {
  const { lang } = useLang();
  const [origin, setOrigin] = useState("");
  const [copied, setCopied] = useState("");

  useEffect(() => {
    setOrigin(SITE_URL);
  }, []);

  const copy = async (path) => {
    try {
      await navigator.clipboard.writeText(`${SITE_URL}${path}`);
      setCopied(path);
      setTimeout(() => setCopied(""), 1600);
    } catch {
      setCopied("");
    }
  };

  return (
    <div className="space-y-9">
      {GROUPS.map(({ key, icon: Icon, ar, fr, links }) => (
        <section key={key}>
          <div className="flex items-center gap-2.5">
            <Icon className="size-4 text-accent" strokeWidth={1.6} />
            <h3 className="text-xl">{lang === "ar" ? ar : fr}</h3>
          </div>

          <div className="mt-3 overflow-hidden rounded-sm border border-border bg-card">
            {links.map((link) => (
              <div
                key={link.path}
                className="flex flex-col gap-3 border-b border-border px-5 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-[13.5px]">{lang === "ar" ? link.ar : link.fr}</p>
                  <p dir="ltr" className="truncate text-[11.5px] text-muted-foreground">
                    {origin}
                    {link.path}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copy(link.path)}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-1.5 text-[12px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {copied === link.path ? (
                      <Check className="size-3.5" strokeWidth={2} />
                    ) : (
                      <Copy className="size-3.5" strokeWidth={1.6} />
                    )}
                    {copied === link.path
                      ? lang === "ar"
                        ? "تم النسخ"
                        : "Copié"
                      : lang === "ar"
                        ? "نسخ"
                        : "Copier"}
                  </button>
                  <a
                    href={link.path}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-accent px-3 py-1.5 text-[12px] text-accent-foreground transition-opacity hover:opacity-90"
                  >
                    {lang === "ar" ? "افتح" : "Ouvrir"}
                    <ExternalLink className="size-3.5" strokeWidth={1.8} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}