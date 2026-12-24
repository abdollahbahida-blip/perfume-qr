import { Clock, MapPin, Navigation } from "lucide-react";
import { useLang } from "@/lib/i18n";

const COPY = {
  ar: {
    eyebrow: "الموقع",
    title: "فين تلقانا",
    note: "دخل شوف العطور على الطبيعة، ونصاحبك يخدمك بكل سرور.",
    cta: "افتح فالخريطة",
    mapTitle: "موقع البوتيك على الخريطة",
  },
  fr: {
    eyebrow: "Nous trouver",
    title: "Où nous trouver",
    note: "Passez découvrir les parfums en boutique, vous serez reçu avec plaisir.",
    cta: "Ouvrir dans Google Maps",
    mapTitle: "Emplacement de la boutique sur la carte",
  },
};

export default function StoreLocation({ shop }) {
  const { lang } = useLang();
  const t = COPY[lang];
  const place = [shop.address, shop.city].filter(Boolean).join(", ");

  if (!shop.map_url && !place) return null;

  const query = [shop.name, shop.address, shop.city].filter(Boolean).join(", ");
  const embed = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&hl=${lang}&output=embed`;

  return (
    <section id="location" className="shell mt-14 scroll-mt-28 md:mt-20">
      <div className="grid items-stretch gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
        <div className="flex flex-col justify-center text-center lg:text-start">
          <p className="lux-eyebrow">{t.eyebrow}</p>
          <h2 className="mt-2.5 text-[28px] leading-snug text-foreground md:text-[36px]">
            {t.title}
          </h2>
          <div className="lux-rule mx-auto mt-4 w-20 lg:mx-0" />

          <div className="mt-6 space-y-2.5 text-[13px] text-foreground">
            {place ? (
              <p className="flex items-center justify-center gap-2 lg:justify-start">
                <MapPin className="size-4 shrink-0 text-accent" strokeWidth={1.7} />
                {shop.map_url ? (
                  <a
                    href={shop.map_url}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent"
                  >
                    {place}
                  </a>
                ) : (
                  <span>{place}</span>
                )}
              </p>
            ) : null}
            {shop.hours ? (
              <p className="flex items-center justify-center gap-2 text-muted-foreground lg:justify-start">
                <Clock className="size-4 shrink-0 text-accent" strokeWidth={1.7} />
                <span>{shop.hours}</span>
              </p>
            ) : null}
          </div>

          <p className="mt-4 max-w-md text-[12.5px] leading-relaxed text-muted-foreground lg:mx-0 mx-auto">
            {t.note}
          </p>

          {shop.map_url ? (
            <a
              href={shop.map_url}
              target="_blank"
              rel="noreferrer"
              className="store-btn store-btn-primary mt-6 w-full sm:w-auto lg:self-start"
            >
              <Navigation className="size-4" strokeWidth={1.8} />
              {t.cta}
            </a>
          ) : null}
        </div>

        {place ? (
          <div className="store-card group relative overflow-hidden rounded-sm p-0">
            <iframe
              title={t.mapTitle}
              src={embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="pointer-events-none h-[260px] w-full border-0 sm:h-[320px] lg:h-full lg:min-h-[340px]"
            />
            {shop.map_url ? (
              <a
                href={shop.map_url}
                target="_blank"
                rel="noreferrer"
                aria-label={t.cta}
                className="absolute inset-0 flex items-end justify-center bg-foreground/0 p-4 transition-colors duration-300 group-hover:bg-foreground/10"
              >
                <span className="store-btn store-btn-primary pointer-events-none px-5 text-[12px] shadow-[0_18px_40px_-20px_hsl(24_30%_12%/0.7)]">
                  <Navigation className="size-3.5" strokeWidth={1.8} />
                  {t.cta}
                </span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}