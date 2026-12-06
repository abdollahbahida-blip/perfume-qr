import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";

const TITLE = "كل عطر، بمسحة وحدة";

const PHOTOS = [
  {
    src: "https://media.base44.com/images/public/6b15e7bf00a45c6ed186de5f/a084f399d0d998e81af5e9ad99bc1f52_generated_image.png",
    alt: "قنينة عطر زجاجية بلون العنبر بغطاء ذهبي على خلفية رملية دافئة",
  },
  {
    src: "https://media.base44.com/images/public/6b15e7bf00a45c6ed186de5f/b0cc7598310927a7418afb5b1e0f48e9_generated_image.png",
    alt: "قنينة عطر داكنة بغطاء ذهبي على حرير عاجي",
  },
  {
    src: "https://media.base44.com/images/public/6b15e7bf00a45c6ed186de5f/3f230f75159a813b0c1d253462a516f2_generated_image.png",
    alt: "ثلاث قنينات عطر على رخام بجانب وردة يابسة و خشب العود",
  },
];

export default function Hero() {
  return (
    <section className="hs5-section" aria-label="Perfume QR">
      <div className="hs5-inner">
        <div className="hs5-head">
          <p className="hs5-eyebrow">كاتالوجات كتقرا بالكود</p>

          <h1 className="hs5-title">{TITLE}</h1>

          <p className="hs5-sub">
            داشبورد خاص بالبوتيك ديالك، كاتالوج مباشر الكليان كيقلبو فيه، و كود QR كيخلي كل عطرة
            فالبلاصة تتحول لطلب على الواتساب.
          </p>

          <div className="hs5-actions">
            <Link to="/register" className="hs5-btn">
              <span className="hs5-btn-label">دير البوتيك ديالك</span>
              <span className="hs5-btn-divider" aria-hidden="true" />
              <span className="hs5-btn-arrow" aria-hidden="true">
                <svg
                  viewBox="0 0 17.4 17.4"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ transform: "scaleX(-1)" }}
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
              شوف البوتيكات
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