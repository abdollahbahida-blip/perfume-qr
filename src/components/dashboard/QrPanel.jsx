import { useState } from "react";
import { Image } from "@/components/ui/image";
import { Check, Copy, ExternalLink, Printer } from "lucide-react";
import { qrImageUrl, shopUrl } from "@/lib/shop-utils";
import PrintCard from "@/components/dashboard/PrintCard";

export default function QrPanel({ shop }) {
  const [copied, setCopied] = useState(false);
  const link = shopUrl(shop.slug);
  const qr = qrImageUrl(link);

  const copy = async () => {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div>
      <div className="grid gap-8 md:grid-cols-[260px_1fr] md:items-start">
        <div className="rounded-sm border border-border bg-card p-4">
          <Image src={qr} alt={`كود QR ديال ${shop.name}`} className="h-auto w-full" />
        </div>

        <div>
          <h2 className="text-2xl">كود QR ديالك</h2>
          <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-muted-foreground">
            طبعو على الكونتوار، على العطرات ولا على كارت فالشباك. كل مسحة كتحل الكاتالوج ديالك.
          </p>

          <div className="mt-6 flex items-center gap-2 rounded-sm border border-border bg-card px-3 py-2">
            <span className="truncate text-[13px]" dir="ltr">
              {link}
            </span>
            <button
              type="button"
              onClick={copy}
              className="mr-auto inline-flex shrink-0 items-center gap-1.5 text-[12px] text-muted-foreground hover:text-foreground"
            >
              {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              {copied ? "تنسخ" : "نسخ"}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={qr}
              target="_blank"
              rel="noreferrer"
              className="btn-gold px-5 py-2.5"
            >
              حمّل صورة QR
            </a>
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-2.5 text-[13px] transition-colors hover:bg-secondary"
            >
              <ExternalLink className="size-3.5" strokeWidth={1.6} />
              فتح الكاتالوج
            </a>
          </div>

          <p className="mt-6 text-[11.5px] text-muted-foreground">
            تبديل الرابط كيبدل الكود QR. حمّلو من جديد من بعد كل تبديل.
          </p>
        </div>
      </div>

      <div className="mt-12 border-t border-border pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="text-2xl">كارت الكونتوار</h3>
            <p className="mt-2 max-w-md text-[13px] leading-relaxed text-muted-foreground">
              كارت A6 بالدارجة، واجد للطابعة. حطو حدا العطرات.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-gold gap-2 px-5 py-2.5"
          >
            <Printer className="size-4" strokeWidth={1.6} />
            طبع الكارت
          </button>
        </div>

        <div className="mt-8 flex justify-center rounded-sm border border-dashed border-border bg-secondary/30 p-8">
          <PrintCard shop={shop} />
        </div>
      </div>
    </div>
  );
}