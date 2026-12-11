import { ArrowLeft, ArrowRight, MessageCircle, QrCode, Sparkles, Wallet } from "lucide-react";
import PhoneMockup from "@/components/landing/PhoneMockup";
import { useLang } from "@/lib/i18n";
import { contactWaLink } from "@/lib/site-config";

const COPY = {
  ar: {
    badge: "ستورات رقمية لمحلات العطور فالمغرب",
    title: "المحل ديال العطور ديالك يستاهل يكون عندو ستور رقمي احترافي!",
    sub: "وجدنا ليك حل باش تعرض العطور ديالك بطريقة عصرية ومنظمة. كل زبون يقدر يشوف المنتجات والأثمنة ديالك من تلفونو، غير بسكان ديال QR Code.",
    whatsapp: "تواصل معانا فالواتساب",
    demo: "شوف كيفاش خدام",
    perks: [
      { icon: Wallet, label: "أداء مرة واحدة، بلا اشتراك شهري" },
      { icon: Sparkles, label: "بالدارجة والفرنسية" },
      { icon: QrCode, label: "QR Code دائم ديال محلك" },
    ],
    caption: "ستور خاص بمحلك · رابط و QR Code فريد",
  },
  fr: {
    badge: "Boutiques digitales pour les parfumeries au Maroc",
    title: "Votre parfumerie mérite une boutique digitale à sa hauteur.",
    sub: "Des photos soignées, un catalogue classé, un QR code à votre nom et des commandes qui arrivent directement sur WhatsApp. Nous créons la boutique, vous la pilotez.",
    whatsapp: "Écrire sur WhatsApp",
    demo: "Voir comment ça marche",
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
    <section className="relative overflow-hidden border-b border-border/70">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 60% at 80% 0%, rgba(197,160,89,0.22) 0%, transparent 62%), radial-gradient(50% 45% at 0% 100%, rgba(232,214,178,0.55) 0%, transparent 70%)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

      <div className="shell relative grid gap-16 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-card/70 px-3.5 py-1.5 text-[11px] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-accent" />
            {t.badge}
          </p>

          <h1 className="mt-7 max-w-xl text-[2.4rem] leading-[1.18] tracking-[-0.01em] md:text-[3.2rem]">
            {t.title}
          </h1>

          <p className="mt-6 max-w-lg text-[14px] leading-relaxed text-muted-foreground">{t.sub}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={contactWaLink(lang)}
              target="_blank"
              rel="noreferrer"
              className="btn-gold gap-2 px-6 py-3.5"
            >
              <MessageCircle className="size-4" strokeWidth={1.9} />
              {t.whatsapp}
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-sm border border-foreground/20 bg-card/40 px-6 py-3.5 text-[13px] transition-colors hover:border-accent hover:text-accent"
            >
              {t.demo}
              <Arrow className="size-4" strokeWidth={1.8} />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-border pt-6">
            {t.perks.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 text-[11.5px] text-muted-foreground"
              >
                <Icon className="size-3.5 text-accent" strokeWidth={1.6} />
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 mx-auto h-[380px] w-[380px] max-w-full rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(197,160,89,0.35), transparent 70%)" }}
          />
          <div className="relative">
            <PhoneMockup />
          </div>
          <p className="mt-8 text-center text-[11px] text-muted-foreground">{t.caption}</p>
        </div>
      </div>
    </section>
  );
}