import { useEffect, useState } from "react";
import { Camera, MessageCircle, PackageCheck, ScanLine } from "lucide-react";
import { qrImageUrl } from "@/lib/shop-utils";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    label: "الـ QR والطلب",
    title: "من السكان… حتى الطلب على واتساب.",
    sub: "ما كاين لا تطبيق لا حساب لا سلة معقدة. الزبون كيسكان الكود اللي كيكون فالمحل، كيتفرج فالعطور، وكيصيفط ليك الطلب على واتساب.",
    steps: [
      { icon: ScanLine, title: "الزبون كيسكان الـ QR", copy: "بالكاميرا ديال التيليفون، بلا ما ينزّل شي تطبيق." },
      { icon: Camera, title: "كيختار العطر", copy: "كيشوف الصورة، الوصف، الحجم والثمن بالدرهم." },
      { icon: MessageCircle, title: "كيدير زر واتساب", copy: "الرسالة كتتكتب بوحدها: اسم العطر، الثمن ورابط المتجر." },
      { icon: PackageCheck, title: "الطلب كيوصلك", copy: "كتجاوب الزبون، كتأكد التوفر، وكتسلّم العطر." },
    ],
    caption: "امسح الكود بكاميرا التيليفون وجرّب المتجر التجريبي",
  },
  fr: {
    label: "QR et commande",
    title: "Du scan… à la commande sur WhatsApp.",
    sub: "Pas d'application, pas de compte, pas de panier compliqué. Le client scanne le code en boutique, parcourt les parfums et vous envoie sa commande sur WhatsApp.",
    steps: [
      { icon: ScanLine, title: "Le client scanne", copy: "Avec l'appareil photo du téléphone, sans rien installer." },
      { icon: Camera, title: "Il choisit son parfum", copy: "Photo, description, format et prix en dirhams." },
      { icon: MessageCircle, title: "Il touche WhatsApp", copy: "Le message s'écrit seul : parfum, prix et lien de la boutique." },
      { icon: PackageCheck, title: "La commande vous arrive", copy: "Vous répondez, confirmez la disponibilité et remettez le parfum." },
    ],
    caption: "Scannez le code avec votre téléphone pour essayer",
  },
};

export default function QrFlow() {
  const { lang } = useLang();
  const t = COPY[lang];
  const [qr, setQr] = useState(null);

  useEffect(() => {
    setQr(qrImageUrl(`${window.location.origin}/s/lux-perfumes`, 480));
  }, []);

  return (
    <section className="border-t border-border/60 bg-secondary/40 py-20 md:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="label-caps text-accent">{t.label}</p>
          <h2 className="mt-4 text-3xl leading-[1.3] md:text-4xl">{t.title}</h2>
          <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">{t.sub}</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[260px_1fr] lg:items-center">
          <div className="mx-auto text-center">
            <div className="rounded-sm border border-border bg-card p-4">
              {qr ? (
                <img src={qr} alt="QR" className="size-52" width={208} height={208} />
              ) : (
                <div className="size-52 animate-pulse rounded-sm bg-secondary" />
              )}
            </div>
            <p className="mt-3 max-w-[220px] text-[11px] leading-relaxed text-muted-foreground">
              {t.caption}
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
            {t.steps.map(({ icon: Icon, title, copy }) => (
              <div key={title} className="bg-card p-6">
                <Icon className="size-4 text-accent" strokeWidth={1.5} />
                <h3 className="mt-4 text-base leading-snug">{title}</h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}