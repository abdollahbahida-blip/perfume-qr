import { Image } from "@/components/ui/image";

export default function BoutiqueGallery({ shop, title, subtitle }) {
  const photos = (shop.gallery_urls ?? []).filter(Boolean);
  if (!photos.length) return null;

  return (
    <section className="shell pt-14 md:pt-20">
      <p className="label-caps">{title}</p>
      <h2 className="mt-3 text-4xl md:text-5xl">{subtitle}</h2>
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {photos.map((url, index) => (
          <div
            key={`${url}-${index}`}
            className="aspect-[4/5] overflow-hidden rounded-sm border border-border bg-secondary"
          >
            <Image
              src={url}
              alt={`${shop.name} — photo ${index + 1}`}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}