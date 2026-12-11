import { MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { contactWaLink } from "@/lib/site-config";

const COPY = {
  ar: {
    title: "سؤال قبل ما تبدا؟",
    sub: "صيفط لينا رسالة على واتساب، ونجاوبوك مباشرة — بلا استمارات وبلا انتظار.",
    cta: "تواصل معانا فالواتساب",
  },
  fr: {
    title: "Une question avant de vous lancer ?",
    sub: "Écrivez-nous sur WhatsApp : nous répondons directement, sans formulaire et sans attente.",
    cta: "Écrire sur WhatsApp",
  },
};

export default function WhatsAppBand() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section className="border-y border-border/70 bg-primary text-primary-foreground">
      <div className="shell flex flex-col items-center gap-6 py-12 text-center md:flex-row md:justify-between md:text-start">
        <div className="max-w-xl">
          <h2 className="text-2xl leading-snug text-primary-foreground md:text-3xl">{t.title}</h2>
          <p className="mt-2 text-[13px] leading-relaxed text-primary-foreground/70">{t.sub}</p>
        </div>
        <a
          href={contactWaLink(lang)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-sm bg-accent px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.16em] text-accent-foreground transition-opacity hover:opacity-90"
        >
          <MessageCircle className="size-4" strokeWidth={1.9} />
          {t.cta}
        </a>
      </div>
    </section>
  );
}