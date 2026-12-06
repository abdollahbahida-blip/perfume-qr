import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    eyebrow: "بوتيكات عطور مستقلة",
    title: "افتح بوتيكك قبل أن يدخل عميلك القادم.",
    sub: "جهّز كتالوجك ورمز QR في دقائق. عطورك، اسمك، واتسابك.",
    cta: "أنشئ بوتيكي",
    link: "شاهد البوتيكات",
  },
  fr: {
    eyebrow: "Boutiques de parfum indépendantes",
    title: "Ouvrez votre boutique avant le prochain client.",
    sub: "Préparez votre catalogue et votre QR code en quelques minutes. Vos parfums, votre nom, votre WhatsApp.",
    cta: "Créer ma boutique",
    link: "Voir les boutiques",
  },
};

export default function ClosingCta() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section className="border-t border-border/70 py-20 md:py-24">
      <div className="shell">
        <div className="relative overflow-hidden rounded-sm bg-primary px-8 py-16 text-center text-primary-foreground md:px-16 md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            style={{
              background:
                "radial-gradient(60% 70% at 50% 0%, #B08D57 0%, transparent 65%), radial-gradient(50% 60% at 85% 100%, #B08D57 0%, transparent 60%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <p className="text-[11px] font-medium text-primary-foreground/60">{t.eyebrow}</p>
            <h2 className="mt-5 text-4xl leading-[1.25] md:text-[3.25rem]">{t.title}</h2>
            <p className="mx-auto mt-5 max-w-md text-[14px] leading-relaxed text-primary-foreground/70">
              {t.sub}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link to="/register" className="btn-gold px-6 py-3 text-[13px]">
                {t.cta}
              </Link>
              <Link
                to="/shops"
                className="text-[13px] text-primary-foreground/70 underline decoration-primary-foreground/30 underline-offset-4 transition-colors hover:text-primary-foreground"
              >
                {t.link}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}