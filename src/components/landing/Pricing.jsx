import { Check } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { contactWaLink } from "@/lib/site-config";

const COPY = {
  ar: {
    label: "الثمن",
    title: "أداء مرة واحدة. بلا اشتراك شهري.",
    sub: "كنوجدو ليك المتجر كامل وكنسلّموه ليك. ما كاينش اشتراك إجباري، وما كايناش عمولة على البيوع. الثمن كيتحدد مع الفريق حسب عدد العطور فالمحل.",
    plan: "باكاج محل العطور",
    planNote: "إعداد وتسليم مرة واحدة",
    features: [
      "متجر رقمي مخصص باسم محلك ولوغوك وألوانك",
      "إعداد كتالوج العطور كامل بالصور والأثمنة",
      "صور المنتجات وتنسيقها فبطاقات احترافية",
      "QR code فريد جاهز للطباعة",
      "لوحة تحكم خاصة بالمالك",
      "ربط واتساب للطلبات",
    ],
    cta: "تواصل معانا فالواتساب",
    note: "بلا عمولة على البيوع",
  },
  fr: {
    label: "Tarif",
    title: "Paiement unique. Sans abonnement mensuel.",
    sub: "Nous préparons la boutique complète et vous la livrons. Aucun abonnement obligatoire, aucune commission sur les ventes. Le tarif est défini avec l'équipe selon le nombre de parfums.",
    plan: "Pack parfumerie",
    planNote: "Mise en place et livraison uniques",
    features: [
      "Boutique à votre nom, logo et couleurs",
      "Catalogue complet avec photos et prix",
      "Mise en page professionnelle des visuels",
      "QR code unique prêt à imprimer",
      "Espace de gestion pour le propriétaire",
      "Connexion WhatsApp pour les commandes",
    ],
    cta: "Commander ma boutique",
    note: "Aucune commission sur vos ventes",
  },
};

export default function Pricing() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section id="pricing" className="scroll-mt-20 border-t border-border/60 py-20 md:py-28">
      <div className="shell mx-auto max-w-2xl">
        <div className="text-center">
          <p className="label-caps text-accent">{t.label}</p>
          <h2 className="mt-4 text-3xl leading-[1.3] md:text-4xl">{t.title}</h2>
          <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">{t.sub}</p>
        </div>

        <div className="mx-auto mt-12 max-w-xl rounded-sm border border-accent/40 bg-card p-8 shadow-[0_30px_70px_-50px_rgba(11,11,11,0.45)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-2xl">{t.plan}</h3>
            <span className="rounded-full bg-accent/15 px-3 py-1 text-[10.5px] text-accent">
              {t.note}
            </span>
          </div>
          <p className="mt-1 text-[12px] text-muted-foreground">{t.planNote}</p>

          <ul className="mt-6 space-y-2.5">
            {t.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-[13px]">
                <Check className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={2} />
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>

          <a
            href={contactWaLink(lang)}
            target="_blank"
            rel="noreferrer"
            className="btn-gold mt-8 w-full py-3"
          >
            {t.cta}
          </a>
        </div>
      </div>
    </section>
  );
}