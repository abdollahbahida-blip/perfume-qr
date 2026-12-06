import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, QrCode, Sparkles, Wallet } from "lucide-react";
import PhoneMockup from "@/components/landing/PhoneMockup";
import { useLang } from "@/lib/i18n";
import { contactWaLink } from "@/lib/site-config";

const COPY = {
  ar: {
    badge: "خدمة متاجر رقمية لمحلات العطور فالمغرب",
    title: "محل العطور ديالك كيستاهل متجر رقمي ديالو.",
    sub: "عرض عطورك بصور احترافية، سييّر المنتجات ديالك بسهولة، وتوصّل بالطلبات مباشرة على واتساب. حنا كنوجدو ليك المتجر كامل — نتا غير كتسيّرو.",
    primary: "شوف المتجر التجريبي",
    secondary: "خذ المتجر الرقمي ديالك",
    perks: [
      { icon: Wallet, label: "أداء مرة واحدة، بلا اشتراك شهري" },
      { icon: Sparkles, label: "عربي وفرنسي" },
      { icon: QrCode, label: "QR code دائم" },
    ],
    caption: "متجر خاص بمحلك · رابط و QR code فريد",
  },
  fr: {
    badge: "Boutiques digitales pour les parfumeries au Maroc",
    title: "Votre parfumerie mérite sa propre boutique en ligne.",
    sub: "Présentez vos parfums avec des photos soignées, gérez vos produits sans effort et recevez les commandes directement sur WhatsApp. Nous préparons la boutique, vous la pilotez.",
    primary: "Voir les boutiques",
    secondary: "Commander ma boutique",
    perks: [
      { icon: Wallet, label: "Paiement unique, sans abonnement" },
      { icon: Sparkles, label: "Arabe et français" },
      { icon: QrCode, label: "QR code permanent" },
    ],
    caption: "Une boutique à votre nom · lien et QR code uniques",
  },
};

export default function Hero() {
  const { lang } = useLang();
  const t = COPY[lang];
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(55% 55% at 70% 0%, rgba(197,160,89,0.18) 0%, transparent 65%)",
        }}
      />

      <div className="shell relative grid gap-14 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-[11px] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-accent" />
            {t.badge}
          </p>

          <h1 className="mt-6 max-w-xl text-4xl leading-[1.25] md:text-5xl lg:text-[3.4rem]">
            {t.title}
          </h1>

          <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-muted-foreground">
            {t.sub}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/shops" className="btn-gold gap-2 px-6 py-3">
              {t.primary}
              <Arrow className="size-4" strokeWidth={1.8} />
            </Link>
            <a
              href={contactWaLink(lang)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-border px-6 py-3 text-[13px] transition-colors hover:bg-secondary"
            >
              {t.secondary}
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6">
            {t.perks.map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2 text-[11.5px] text-muted-foreground">
                <Icon className="size-3.5 text-accent" strokeWidth={1.6} />
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="relative">
          <PhoneMockup />
          <p className="mt-8 text-center text-[11px] text-muted-foreground">{t.caption}</p>
        </div>
      </div>
    </section>
  );
}