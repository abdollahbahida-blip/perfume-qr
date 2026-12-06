import { Link2, MessageCircle, QrCode, Palette, Package, LayoutDashboard } from "lucide-react";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    label: "ما تحصل عليه",
    title: "كل ما تحتاجه دار عطور، ولا شيء زائد.",
    items: [
      {
        icon: Link2,
        title: "رابطك الخاص",
        copy: "رابط نظيف على اسمك — /s/nom-de-votre-maison — وليس إعلاناً مشتركاً مع أحد.",
      },
      {
        icon: Package,
        title: "كتالوج محدَّث دائماً",
        copy: "الدار، النوتات، الأحجام، الأسعار والمخزون، تُعدّلها في ثوانٍ من لوحة التحكم.",
      },
      {
        icon: MessageCircle,
        title: "الطلبات على واتساب",
        copy: "العميل ينقر مرة واحدة ويصل إلى محادثتك، والعطر والحجم مكتوبان سلفاً.",
      },
      {
        icon: QrCode,
        title: "رمز QR لكل طاولة",
        copy: "حمّل الرمز كصورة أو اطبعه على بطاقة للرف وللقنينات.",
      },
      {
        icon: Palette,
        title: "هويتك، لا هويتنا",
        copy: "شعارك، ألوانك، كلماتك. البوتيك يبدو بوتيكك أنت.",
      },
      {
        icon: LayoutDashboard,
        title: "خصوصية بالتصميم",
        copy: "لوحة التحكم لك وحدك. العملاء لا يرون إلا الكتالوج الذي تنشره.",
      },
    ],
  },
  fr: {
    label: "Ce que vous obtenez",
    title: "Tout ce qu'une maison de parfum attend, et rien de plus.",
    items: [
      {
        icon: Link2,
        title: "Votre adresse",
        copy: "Un lien propre sur votre nom — /s/votre-maison — jamais une annonce partagée.",
      },
      {
        icon: Package,
        title: "Un catalogue toujours à jour",
        copy: "Maison, notes, formats, prix et stock, modifiés en quelques secondes depuis votre espace.",
      },
      {
        icon: MessageCircle,
        title: "Les commandes sur WhatsApp",
        copy: "Un clic et le client arrive dans votre conversation, le parfum et le format déjà écrits.",
      },
      {
        icon: QrCode,
        title: "Un QR pour chaque comptoir",
        copy: "Téléchargez le code en image ou imprimez-le sur une carte pour l'étagère et les flacons.",
      },
      {
        icon: Palette,
        title: "Votre identité, pas la nôtre",
        copy: "Votre logo, vos couleurs, vos mots. La boutique ressemble à votre boutique.",
      },
      {
        icon: LayoutDashboard,
        title: "Privé par conception",
        copy: "L'espace de gestion est à vous seul. Les clients ne voient que le catalogue publié.",
      },
    ],
  },
};

export default function Features() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section className="border-t border-border/70 bg-secondary/30 py-20 md:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="label-caps">{t.label}</p>
          <h2 className="mt-4 text-4xl leading-[1.25] md:text-5xl">{t.title}</h2>
        </div>

        <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="border-t border-border pt-6">
              <Icon className="size-5 text-accent" strokeWidth={1.4} />
              <h3 className="mt-5 text-xl leading-snug">{title}</h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}