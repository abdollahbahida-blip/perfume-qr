import { useState } from "react";
import { Image } from "@/components/ui/image";
import { Check, Copy, ExternalLink } from "lucide-react";
import { qrImageUrl, shopUrl } from "@/lib/shop-utils";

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
    <div className="grid gap-8 md:grid-cols-[260px_1fr] md:items-start">
      <div className="rounded-sm border border-border bg-card p-4">
        <Image src={qr} alt={`QR code for ${shop.name}`} className="h-auto w-full" />
      </div>

      <div>
        <h2 className="text-2xl">Your QR code</h2>
        <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-muted-foreground">
          Print it on the counter, on a tester strip or on a card in the window. Every scan opens
          your catalogue.
        </p>

        <div className="mt-6 flex items-center gap-2 rounded-sm border border-border bg-card px-3 py-2">
          <span className="truncate text-[13px]">{link}</span>
          <button
            type="button"
            onClick={copy}
            className="ml-auto inline-flex shrink-0 items-center gap-1.5 text-[12px] text-muted-foreground hover:text-foreground"
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={qr}
            target="_blank"
            rel="noreferrer"
            className="btn-gold px-5 py-2.5"
          >
            Save QR image
          </a>
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-2.5 text-[13px] transition-colors hover:bg-secondary"
          >
            <ExternalLink className="size-3.5" strokeWidth={1.6} />
            Open catalogue
          </a>
        </div>

        <p className="mt-6 text-[11.5px] text-muted-foreground">
          Changing your link changes the QR code. Re-download it after any change.
        </p>
      </div>
    </div>
  );
}