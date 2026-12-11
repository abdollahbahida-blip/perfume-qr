import { Store, Images, QrCode, MessageCircle, LayoutDashboard, Layers } from "lucide-react";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    label: "شنو كاين فالستور",
    title: "كل اللي كيحتاجو محل عطور باش يبيع أونلاين — بلا تعقيد.",
    sub: "ماشي غير QR code. حنا كنبنيو ليك ستور رقمي كامل: الكتالوج، الصور، الأثمنة، لوحة التحكم والطلبات — كلشي مربوط فبلاصة وحدة.",
    items: [
      {
        icon: Store,
        title: "ستور رقمي ديالك",
        bullets: ["ستور مستقل خاص بكل محل عطور", "اسم المحل، اللوغو والألوان ديالك", "رابط عمومي خاص كتشاركو مع الزبناء"],
      },
      {
        icon: Images,
        title: "كتالوج عطور احترافي",
        bullets: ["صور عطور بجودة عالية", "الاسم، الماركة، الثمن والوصف", "أصناف رجالي، نسائي ومختلط", "بطاقات منتجات مرتبة + بحث وفلترة"],
      },
      {
        icon: QrCode,
        title: "QR code خاص بيك",
        bullets: ["كود فريد لكل متجر", "الزبون كيسكان وكيوصل للكتالوج دغيا", "جاهز للطباعة والعرض فالمحل"],
      },
      {
        icon: MessageCircle,
        title: "الطلب عبر واتساب",
        bullets: ["زر واتساب فكل عطر", "الزبون كيتواصل مع المحل مباشرة", "الرسالة فيها اسم العطر والتفاصيل والثمن"],
      },
      {
        icon: LayoutDashboard,
        title: "لوحة تحكم المالك",
        bullets: ["زيد عطور جديدة", "حمّل الصور من التيليفون", "عدّل الاسم، الوصف والثمن", "مسح المنتجات وتحديث التوفر"],
      },
      {
        icon: Layers,
        title: "تصريف كامل للمتاجر",
        bullets: ["كل متجر عندو كتالوج مستقل", "كل مالك كيسيّر غير المتجر ديالو", "الإدارة كتسيّر جميع المتاجر من لوحة واحدة"],
      },
    ],
  },
  fr: {
    label: "Fonctionnalités",
    title: "Tout ce qu'une parfumerie attend pour vendre en ligne — sans complexité.",
    sub: "Pas seulement un QR code. Nous construisons une boutique complète : catalogue, photos, prix, espace de gestion et commandes — réunis au même endroit.",
    items: [
      {
        icon: Store,
        title: "Votre boutique digitale",
        bullets: ["Une boutique indépendante par parfumerie", "Nom, logo et couleurs de votre maison", "Un lien public à partager"],
      },
      {
        icon: Images,
        title: "Un catalogue soigné",
        bullets: ["Photos de parfums de qualité", "Nom, marque, prix et description", "Catégories : homme, femme, mixte", "Recherche et filtres"],
      },
      {
        icon: QrCode,
        title: "Votre QR code",
        bullets: ["Un code unique par boutique", "Le client scanne et arrive au catalogue", "Prêt à imprimer pour le comptoir"],
      },
      {
        icon: MessageCircle,
        title: "Commande sur WhatsApp",
        bullets: ["Un bouton WhatsApp sur chaque parfum", "Le client vous écrit directement", "Le message contient le parfum et le prix"],
      },
      {
        icon: LayoutDashboard,
        title: "L'espace du propriétaire",
        bullets: ["Ajoutez de nouveaux parfums", "Envoyez les photos depuis le téléphone", "Modifiez nom, description et prix", "Mettez à jour le stock"],
      },
      {
        icon: Layers,
        title: "Gestion multi-boutiques",
        bullets: ["Chaque boutique a son catalogue", "Chaque propriétaire gère la sienne", "L'administration pilote toutes les boutiques"],
      },
    ],
  },
};

export default function Features() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section id="features" className="scroll-mt-20 border-t border-border/60 bg-secondary/40 py-20 md:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="label-caps text-accent">{t.label}</p>
          <h2 className="mt-4 text-3xl leading-[1.3] md:text-4xl">{t.title}</h2>
          <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">{t.sub}</p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map(({ icon: Icon, title, bullets }, i) => (
            <div
              key={title}
              className="rounded-sm border border-border bg-card p-6 transition-colors hover:border-accent/40"
            >
              <div className="flex items-center justify-between">
                <Icon className="size-5 text-accent" strokeWidth={1.4} />
                <span className="font-heading text-sm text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-xl leading-snug">{title}</h3>
              <ul className="mt-3 space-y-1.5">
                {bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2 text-[12.5px] leading-relaxed text-muted-foreground">
                    <span className="mt-[7px] size-1 shrink-0 rounded-full bg-accent/70" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}