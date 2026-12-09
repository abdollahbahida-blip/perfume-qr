import { useRef, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ImagePlus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { setProductImage } from "@/lib/server-fns";

export default function ProductImageButton({ product }) {
  const router = useRouter();
  const saveImage = useServerFn(setProductImage);
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);

  const pick = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      await saveImage({ data: { productId: product.id, image_url: file_url } });
      await router.invalidate();
      toast.success(`Photo de ${product.name} enregistrée.`);
    } catch (error) {
      toast.error(error?.message || "Cette photo n'a pas pu être envoyée.");
    } finally {
      setBusy(false);
      event.target.value = "";
    }
  };

  return (
    <>
      <input ref={inputRef} type="file" accept="image/*" onChange={pick} className="hidden" />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={busy}
        aria-label={`Photo de ${product.name}`}
        title={product.image_url ? "Remplacer la photo" : "Ajouter une photo"}
        className="grid size-9 place-items-center rounded-sm border border-border text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
      >
        {busy ? (
          <Loader2 className="size-3.5 animate-spin" />
        ) : (
          <ImagePlus className="size-3.5" strokeWidth={1.6} />
        )}
      </button>
    </>
  );
}