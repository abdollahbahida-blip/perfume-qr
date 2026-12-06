import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    label: "الأسعار",
    title: "خطط واضحة، بلا مفاجآت.",
    sub: "كل الخطط تشمل الكتالوج ورمز QR والطلبات على واتساب. بدون عمولة على مبيعاتك.",
    per: "درهم / شهر",
    popular: "الأكثر اختياراً",
    plans: [
      {
        name: "البداية",
        price: "0",
        features: ["بوتيك واحد", "حتى 20 عطراً", "رمز QR وبطاقة الطاولة", "طلبات على واتساب"],
        cta: "ابدأ مجاناً",
        highlight: false,
      },
      {
        name: "الدار",
        price: "149",
        features: [
          "عطور غير محدودة",
          "شعار وصورة غلاف",
          "ظهور في دليل البوتيكات",
          "دعم بالأولوية",
        ],
        cta: "اختر الدار",
        highlight: true,
      },
      {
        name: "المجموعة",
        price: "349",
        features: [
          "ثلاثة بوتيكات",
          "عطور غير محدودة لكل بوتيك",
          "ظهور مميّز في الدليل",
          "مرافقة مخصّصة",
        ],
        cta: "تواصل معنا",
        highlight: false,
      },
    ],
  },
  fr: {
    label: "Tarifs",
    title: "Des formules claires, sans surprise.",
    sub: "Toutes les formules incluent le catalogue, le QR code et les commandes WhatsApp. Aucune commission sur vos ventes.",
    per: "MAD / mois",
    popular: "Le plus choisi",
    plans: [
      {
        name: "Découverte",
        price: "0",
        features: ["1 boutique", "Jusqu'à 20 parfums", "QR code et carte comptoir", "Commandes WhatsApp"],
        cta: "Commencer",
        highlight: false,
      },
      {
        name: "Maison",
        price: "149",
        features: [
          "Parfums illimités",
          "Logo et image de couverture",
          "Présence dans l'annuaire",
          "Support prioritaire",
        ],
        cta: "Choisir Maison",
        highlight: true,
      },
      {
        name: "Collection",
        price: "349",
        features: [
          "3 boutiques",
          "Parfums illimités par boutique",
          "Mise en avant dans l'annuaire",
          "Accompagnement dédié",
        ],
        cta: "Nous contacter",
        highlight: false,
      },
    ],
  },
};

export default function Pricing() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section className="border-t border-border/70 py-20 md:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="label-caps">{t.label}</p>
          <h2 className="mt-4 text-4xl leading-[1.25] md:text-5xl">{t.title}</h2>
          <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">{t.sub}</p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {t.plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-sm border p-8 ${
                plan.highlight
                  ? "border-accent/50 bg-card shadow-sm"
                  : "border-border bg-card/60"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-2xl">{plan.name}</h3>
                {plan.highlight ? (
                  <span className="rounded-full bg-accent/15 px-2.5 py-1 text-[10.5px] text-accent">
                    {t.popular}
                  </span>
                ) : null}
              </div>

              <p className="mt-6 flex items-baseline gap-2">
                <span className="font-heading text-5xl leading-none">{plan.price}</span>
                <span className="text-[12px] text-muted-foreground">{t.per}</span>
              </p>

              <ul className="mt-7 space-y-3 text-[13px]">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={2} />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/register"
                className={`mt-8 inline-flex justify-center rounded-sm px-5 py-3 text-[13px] transition-colors ${
                  plan.highlight
                    ? "btn-gold"
                    : "border border-border hover:bg-secondary"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}