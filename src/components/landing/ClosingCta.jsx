import { MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { contactWaLink } from "@/lib/site-config";

const COPY = {
  ar: {
    eyebrow: "ستور ديالك",
    title: "بغيتي حتى نتا ستور ديالك؟",
    sub: "وجد ستور رقمي احترافي خاص بمحل العطور ديالك، وخلي الزبناء يكتاشفو المنتجات ديالك بسهولة.",
    cta: "بغيت ستور ديالي",
    note: "ضغط على الزر، وغادي تتفتح ليك محادثة واتساب مباشرة.",
  },
  fr: {
    eyebrow: "Votre boutique",
    title: "Vous voulez aussi votre boutique ?",
    sub: "Nous créons une boutique digitale professionnelle pour votre parfumerie, pour que vos clients découvrent vos produits facilement.",
    cta: "Je veux ma boutique",
    note: "Un clic ouvre directement la conversation WhatsApp.",
  },
};

export default function ClosingCta() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section
      id="store"
      className="scroll-mt-24 border-t border-border/60 bg-secondary/50 py-20 md:py-28"
    >
      <div className="shell">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-sm border border-accent/40 bg-card px-6 py-14 text-center shadow-[0_40px_90px_-60px_rgba(24,16,10,0.5)] md:px-16 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 90% at 50% -10%, rgba(197,160,89,0.18) 0%, transparent 68%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
          />

          <div className="relative">
            <p className="lux-eyebrow">{t.eyebrow}</p>
            <h2 className="mx-auto mt-4 max-w-xl text-[27px] leading-[1.35] md:text-[38px]">
              {t.title}
            </h2>
            <div className="lux-rule mx-auto mt-5 w-24" />
            <p className="mx-auto mt-5 max-w-lg text-[13.5px] leading-[1.95] text-muted-foreground">
              {t.sub}
            </p>

            <a
              href={contactWaLink()}
              target="_blank"
              rel="noreferrer"
              className="btn-gold mt-8 inline-flex items-center gap-2.5 px-8 py-4 text-[13.5px]"
            >
              <MessageCircle className="size-4" strokeWidth={1.9} />
              {t.cta}
            </a>

            <p className="mt-4 text-[11.5px] text-muted-foreground">{t.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}