import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";

const TITLE = "Every perfume, one scan away";

const PHOTOS = [
  {
    src: "https://media.base44.com/images/public/6b15e7bf00a45c6ed186de5f/a084f399d0d998e81af5e9ad99bc1f52_generated_image.png",
    alt: "Amber glass perfume bottle with a gold cap on a warm sand backdrop",
  },
  {
    src: "https://media.base44.com/images/public/6b15e7bf00a45c6ed186de5f/b0cc7598310927a7418afb5b1e0f48e9_generated_image.png",
    alt: "Dark espresso perfume flacon with a brushed gold cap resting on ivory silk",
  },
  {
    src: "https://media.base44.com/images/public/6b15e7bf00a45c6ed186de5f/3f230f75159a813b0c1d253462a516f2_generated_image.png",
    alt: "Three perfume vials on a marble ledge beside a dried rose and oud wood",
  },
];

export default function Hero() {
  let letterIndex = 0;

  return (
    <section className="hs5-section" aria-label="Perfume QR">
      <div className="hs5-inner">
        <div className="hs5-head">
          <p className="hs5-eyebrow">Catalogues that scan</p>

          <h1 className="hs5-title">
            {TITLE.split("").map((char, i) => {
              if (char === " ") return " ";
              const index = letterIndex;
              letterIndex += 1;
              return (
                <span key={`${char}-${i}`} className="hs5-letter" style={{ "--hs5-i": index }}>
                  {char}
                </span>
              );
            })}
          </h1>

          <p className="hs5-sub">
            A private dashboard for your boutique, a live catalogue your clients can browse, and a
            QR code that turns every tester bottle into a sale on WhatsApp.
          </p>

          <div className="hs5-actions">
            <Link to="/register" className="hs5-btn">
              <span className="hs5-btn-label">Open a boutique</span>
              <span className="hs5-btn-divider" aria-hidden="true" />
              <span className="hs5-btn-arrow" aria-hidden="true">
                <svg viewBox="0 0 17.4 17.4" fill="none" xmlns="http://www.w3.org/2000/svg">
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
              Browse boutiques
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