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
          <Image src={qr} alt={`QR code de ${shop.name}`} className="h-auto w-full" />
        </div>

        <div>
          <h2 className="text-2xl">Votre QR code</h2>
          <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-muted-foreground">
            Imprimez-le sur le comptoir, sur les testeurs ou sur une carte en vitrine. Chaque scan
            ouvre votre catalogue.
          </p>

          <div className="mt-6 flex items-center gap-2 rounded-sm border border-border bg-card px-3 py-2">
            <span className="truncate text-[13px]">{link}</span>
            <button
              type="button"
              onClick={copy}
              className="ml-auto inline-flex shrink-0 items-center gap-1.5 text-[12px] text-muted-foreground hover:text-foreground"
            >
              {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              {copied ? "Copié" : "Copier"}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={qr}
              target="_blank"
              rel="noreferrer"
              className="btn-gold px-5 py-2.5"
            >
              Télécharger le QR
            </a>
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-2.5 text-[13px] transition-colors hover:bg-secondary"
            >
              <ExternalLink className="size-3.5" strokeWidth={1.6} />
              Ouvrir le catalogue
            </a>
          </div>

          <p className="mt-6 text-[11.5px] text-muted-foreground">
            Changer votre lien change le QR code. Retéléchargez-le après chaque modification.
          </p>
        </div>
      </div>

      <div className="mt-12 border-t border-border pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="text-2xl">Carte comptoir</h3>
            <p className="mt-2 max-w-md text-[13px] leading-relaxed text-muted-foreground">
              Carte A6 bilingue (arabe / français), prête à imprimer. Placez-la à côté des testeurs.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-gold gap-2 px-5 py-2.5"
          >
            <Printer className="size-4" strokeWidth={1.6} />
            Imprimer la carte
          </button>
        </div>

        <div className="mt-8 flex justify-center rounded-sm border border-dashed border-border bg-secondary/30 p-8">
          <PrintCard shop={shop} />
        </div>
      </div>
    </div>
  );
}