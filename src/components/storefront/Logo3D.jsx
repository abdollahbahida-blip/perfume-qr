import { Image } from "@/components/ui/image";

// The shop's own logo, untouched, turned into a slow floating 3D emblem with a
// travelling gold sheen. Every layer is the same source image, so the artwork,
// its lettering and its proportions stay exactly as uploaded.
export default function Logo3D({ src, alt, className = "" }) {
  return (
    <div className={`logo3d w-[210px] sm:w-[250px] lg:w-[300px] ${className}`}>
      <span className="logo3d-halo" aria-hidden="true" />

      <div className="logo3d-float">
        <div className="logo3d-turn">
          <span className="logo3d-layer logo3d-depth logo3d-depth-far" aria-hidden="true">
            <Image src={src} alt="" fittingType="fit" className="logo3d-fill" />
          </span>
          <span className="logo3d-layer logo3d-depth logo3d-depth-near" aria-hidden="true">
            <Image src={src} alt="" fittingType="fit" className="logo3d-fill" />
          </span>

          <span className="logo3d-layer logo3d-front">
            <Image
              src={src}
              alt={alt}
              loading="eager"
              fittingType="fit"
              className="logo3d-fill"
            />
          </span>

          <span className="logo3d-layer logo3d-sheen" aria-hidden="true">
            <Image src={src} alt="" fittingType="fit" className="logo3d-fill" />
          </span>
        </div>
      </div>
    </div>
  );
}