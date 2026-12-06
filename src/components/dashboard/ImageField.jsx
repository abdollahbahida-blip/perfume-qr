import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Image } from "@/components/ui/image";
import { Upload, X } from "lucide-react";
import { toast } from "sonner";

export default function ImageField({ label, value, onChange, hint, ratio = "aspect-square" }) {
  const [uploading, setUploading] = useState(false);

  const pick = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      onChange(file_url);
    } catch {
      toast.error("Cette image n'a pas pu être envoyée.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  return (
    <div>
      <p className="field-label">{label}</p>
      <div className="flex items-center gap-4">
        <div
          className={`${ratio} w-20 shrink-0 overflow-hidden rounded-sm border border-border bg-secondary`}
        >
          {value ? (
            <Image src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-[10px] text-muted-foreground">
              Aucune
            </div>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-border px-3 py-2 text-[12.5px] transition-colors hover:bg-secondary">
            <Upload className="size-3.5" strokeWidth={1.6} />
            {uploading ? "Envoi…" : value ? "Remplacer l'image" : "Ajouter une image"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={pick}
              disabled={uploading}
            />
          </label>
          {value ? (
            <button
              type="button"
              onClick={() => onChange("")}
              className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground hover:text-foreground"
            >
              <X className="size-3" />
              Retirer
            </button>
          ) : null}
        </div>
      </div>
      {hint ? <p className="mt-2 text-[11.5px] text-muted-foreground">{hint}</p> : null}
    </div>
  );
}