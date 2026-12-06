import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { useLang } from "@/lib/i18n";

const PHOTOS = [
  {
    src: "https://media.base44.com/images/public/6b15e7bf00a45c6ed186de5f/a084f399d0d998e81af5e9ad99bc1f52_generated_image.png",
    alt: "Flacon de parfum ambré à bouchon doré sur fond sable",
  },
  {
    src: "https://media.base44.com/images/public/6b15e7bf00a45c6ed186de5f/b0cc7598310927a7418afb5b1e0f48e9_generated_image.png",
    alt: "Flacon sombre à bouchon doré sur soie ivoire",
  },
  {
    src: "https://media.base44.com/images/public/6b15e7bf00a45c6ed186de5f/3f230f75159a813b0c1d253462a516f2_generated_image.png",
    alt: "Trois flacons sur un rebord de marbre, rose séchée et bois d'oud",
  },
];

const COPY = {
  ar: {
    eyebrow: "كتالوجات تُقرأ بالمسح",
    title: "كل عطر، على بعد مسحة واحدة",
    sub: "لوحة تحكم خاصة ببوتيكك، كتالوج حيّ يتصفّحه عملاؤك، ورمز QR يحوّل كل قنينة معروضة إلى طلب على واتساب.",
    cta: "أنشئ بوتيكك",
    link: "تصفّح البوتيكات",
  },
  fr: {
    eyebrow: "Des catalogues qui se scannent",
    title: "Chaque parfum, à un scan",
    sub: "Un espace privé pour votre boutique, un catalogue vivant pour vos clients, et un QR code qui transforme chaque flacon en commande WhatsApp.",
    cta: "Ouvrir ma boutique",
    link: "Voir les boutiques",
  },
};

export default function Hero() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section className="hs5-section" aria-label="Perfume QR">
      <div className="hs5-inner">
        <div className="hs5-head">
          <p className="hs5-eyebrow">{t.eyebrow}</p>

          <h1 className="hs5-title">{t.title}</h1>

          <p className="hs5-sub">{t.sub}</p>

          <div className="hs5-actions">
            <Link to="/register" className="hs5-btn">
              <span className="hs5-btn-label">{t.cta}</span>
              <span className="hs5-btn-divider" aria-hidden="true" />
              <span className="hs5-btn-arrow" aria-hidden="true">
                <svg
                  viewBox="0 0 17.4 17.4"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={lang === "ar" ? { transform: "scaleX(-1)" } : undefined}
                >
                  <path
                    d="M11.3517 1.52148L14.1053 4.6806C15.9753 6.82906 15.9753 10.3126 14.1053 12.4611L11.3517 15.6202"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeMiterlimit="10"
                    opacity="0.97"
                  />
                  <path
                    d="M15.5039 8.62988L1.07414 8.62988"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeMiterlimit="10"
                  />
                </svg>
              </span>
            </Link>
            <Link to="/shops" className="hs5-textlink">
              {t.link}
            </Link>
          </div>
        </div>

        <div className="hs5-gallery">
          {PHOTOS.map((photo, i) => (
            <div key={photo.src} className={`hs5-photo hs5-photo--${i + 1}`}>
              <figure className="hs5-photo-frame">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fittingType="fill"
                  className="hs5-img"
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}