import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Camera, MessageCircle, ScanLine } from "lucide-react";
import { qrImageUrl, shopUrl } from "@/lib/shop-utils";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    label: "الـ QR code",
    title: "سكان الكود وشوف المتجر الرقمي ديالك.",
    sub: "هاد الكود حقيقي وكيوجّه مباشرة للمتجر التجريبي. جرّبو بكاميرا التيليفون ديالك — الزبون كيدير نفس الحركة فالمحل.",
    steps: [
      { icon: ScanLine, title: "سكان", copy: "بكاميرا التيليفون، بلا تطبيق." },
      { icon: Camera, title: "تصفّح", copy: "الكتالوج كامل بالصور والأصناف." },
      { icon: MessageCircle, title: "اطلب", copy: "زر واتساب والرسالة كتتكتب بوحدها." },
    ],
    demo: "افتح المتجر التجريبي",
    note: "الكود كيوجّه لـ",
  },
  fr: {
    label: "Le QR code",
    title: "Scannez et découvrez votre boutique digitale.",
    sub: "Ce code est réel : il ouvre directement la boutique de démonstration. Essayez-le avec l'appareil photo de votre téléphone — c'est le geste exact de vos clients en boutique.",
    steps: [
      { icon: ScanLine, title: "Scannez", copy: "Avec l'appareil photo, sans application." },
      { icon: Camera, title: "Parcourez", copy: "Le catalogue complet, photos et catégories." },
      { icon: MessageCircle, title: "Commandez", copy: "Un bouton WhatsApp, le message s'écrit seul." },
    ],
    demo: "Ouvrir la boutique démo",
    note: "Le code pointe vers",
  },
};

export default function QrFlow({ shop }) {
  const { lang } = useLang();
  const t = COPY[lang];
  const [qr, setQr] = useState(null);
  const slug = shop?.slug ?? "lux-perfumes";

  useEffect(() => {
    setQr(qrImageUrl(shopUrl(slug), 720));
  }, [slug]);

  return (
    <section id="qr" className="relative scroll-mt-20 overflow-hidden border-t border-border/70 py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(45% 55% at 50% 0%, rgba(197,160,89,0.16) 0%, transparent 70%)",
        }}
      />

      <div className="shell relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="label-caps text-accent">{t.label}</p>
          <h2 className="mt-4 text-3xl leading-[1.25] md:text-[2.6rem]">{t.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-[13.5px] leading-relaxed text-muted-foreground">
            {t.sub}
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl items-center gap-10 md:grid-cols-[320px_1fr]">
          <div className="mx-auto w-full max-w-[320px]">
            <div className="rounded-sm border border-accent/35 bg-card p-5 shadow-[0_30px_70px_-40px_rgba(11,11,11,0.45)]">
              <div className="rounded-sm border border-border bg-white p-3">
                {qr ? (
                  <img
                    src={qr}
                    alt={t.title}
                    className="aspect-square w-full"
                    width={272}
                    height={272}
                  />
                ) : (
                  <div className="aspect-square w-full animate-pulse rounded-sm bg-secondary" />
                )}
              </div>
              <p dir="ltr" className="mt-3 text-center text-[10px] tracking-wide text-muted-foreground">
                {t.note} perfumeqr.com/s/{slug}
              </p>
            </div>
          </div>

          <div>
            <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-3">
              {t.steps.map(({ icon: Icon, title, copy }) => (
                <div key={title} className="bg-card p-5">
                  <Icon className="size-4 text-accent" strokeWidth={1.5} />
                  <h3 className="mt-3 text-base leading-snug">{title}</h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">{copy}</p>
                </div>
              ))}
            </div>

            <Link
              to="/s/$slug"
              params={{ slug }}
              className="btn-gold mt-6 w-full gap-2 px-6 py-3.5 sm:w-auto"
            >
              {t.demo}
              <ArrowUpRight className="size-4" strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}