import { Image } from "@/components/ui/image";
import { qrImageUrl, shopUrl } from "@/lib/shop-utils";

export default function PrintCard({ shop }) {
  const link = shopUrl(shop.slug);
  const qr = qrImageUrl(link, 800);

  return (
    <div className="print-card" dir="rtl">
      <div className="flex flex-col items-center text-center">
        {shop.logo_url ? (
          <Image
            src={shop.logo_url}
            alt={shop.name}
            className="size-14 rounded-full border border-border object-cover"
          />
        ) : (
          <span className="grid size-14 place-items-center rounded-full border border-accent/40 font-arabic text-2xl text-foreground/70">
            {shop.name.slice(0, 1)}
          </span>
        )}

        <p className="mt-4 font-arabic text-[11px] text-muted-foreground">كتالوج العطور</p>
        <h3 className="mt-1.5 font-arabic text-[27px] leading-tight text-foreground">
          {shop.name}
        </h3>
        <p className="mt-1.5 font-arabic text-[12px] leading-relaxed text-muted-foreground">
          {shop.tagline || shop.city || "عطور مختارة بعناية"}
        </p>

        <span className="mt-5 h-px w-full bg-accent/40" />

        <img
          src={qr}
          alt={`QR ${shop.name}`}
          width={150}
          height={150}
          className="print-qr mt-5 size-[150px]"
        />

        <p className="mt-5 font-arabic text-[15px] leading-relaxed text-foreground">
          امسح الرمز لاكتشاف عطورنا
        </p>
        <p className="mt-1 font-body text-[11px] leading-relaxed text-muted-foreground">
          Scannez pour découvrir nos parfums
        </p>
        <p className="mt-1.5 font-arabic text-[11.5px] leading-relaxed text-muted-foreground">
          الطلب يتم مباشرة على واتساب
        </p>

        <span className="mt-5 h-px w-full bg-accent/40" />

        <p dir="ltr" className="mt-3 font-body text-[9.5px] tracking-[0.12em] text-muted-foreground">
          {link.replace(/^https?:\/\//, "")}
        </p>
      </div>
    </div>
  );
}