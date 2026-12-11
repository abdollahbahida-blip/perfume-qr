import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { contactWaLink } from "@/lib/site-config";

const COPY = {
  ar: {
    title: "بغيتي حتى المحل ديالك يكون عندو ستور رقمي؟",
    sub: "صيفط لينا رسالة فالواتساب، وكنوجدو ليك الستور بالاسم واللوغو والألوان ديال محلك.",
    whatsapp: "تواصل معانا دابا فالواتساب",
    register: "سجّل حسابك",
    login: "عندك ستور ديجا؟",
    loginLink: "دخل للوحة التحكم",
  },
  fr: {
    title: "Prêt à ouvrir votre boutique ?",
    sub: "Écrivez-nous sur WhatsApp : nous préparons votre boutique avec le nom, le logo et les couleurs de votre maison.",
    whatsapp: "Contacter sur WhatsApp",
    register: "Créer mon compte",
    login: "Vous avez déjà une boutique ?",
    loginLink: "Accéder à l'espace pro",
  },
};

export default function ClosingCta() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section className="border-t border-border/60 py-20 md:py-24">
      <div className="shell">
        <div className="relative overflow-hidden rounded-sm border border-accent/30 bg-card px-8 py-14 text-center md:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(60% 80% at 50% 0%, rgba(197,160,89,0.16) 0%, transparent 70%)",
            }}
          />
          <div className="relative mx-auto max-w-xl">
            <h2 className="text-3xl leading-[1.3] md:text-4xl">{t.title}</h2>
            <p className="mx-auto mt-4 max-w-md text-[13.5px] leading-relaxed text-muted-foreground">
              {t.sub}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={contactWaLink(lang)}
                target="_blank"
                rel="noreferrer"
                className="btn-gold gap-2 px-6 py-3"
              >
                <MessageCircle className="size-4" strokeWidth={1.7} />
                {t.whatsapp}
              </a>
              <Link
                to="/register"
                className="rounded-sm border border-border px-6 py-3 text-[13px] transition-colors hover:bg-secondary"
              >
                {t.register}
              </Link>
            </div>

            <p className="mt-6 text-[12px] text-muted-foreground">
              {t.login}{" "}
              <Link to="/login" className="text-accent underline underline-offset-4">
                {t.loginLink}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}