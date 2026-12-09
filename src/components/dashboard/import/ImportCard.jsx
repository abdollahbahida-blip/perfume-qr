import { useRef } from "react";
import { Image } from "@/components/ui/image";
import { ImageUp, Loader2, Trash2, TriangleAlert } from "lucide-react";

export default function ImportCard({ item, duplicate, onChange, onRemove, onReplace }) {
  const inputRef = useRef(null);

  return (
    <div className="overflow-hidden rounded-sm border border-border bg-card">
      <div className="relative aspect-[4/5] bg-secondary">
        {item.imageUrl ? (
          <Image src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
        ) : null}
        {item.status !== "ready" ? (
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-[10px] text-muted-foreground">
            <Loader2 className="size-3 animate-spin" strokeWidth={2} />
            Studio IA…
          </span>
        ) : null}
        {item.studioFailed ? (
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-[10px] text-muted-foreground">
            <TriangleAlert className="size-3" strokeWidth={2} />
            Photo d'origine
          </span>
        ) : null}
        {duplicate ? (
          <span className="absolute right-2 top-2 rounded-full bg-primary px-2 py-1 text-[10px] text-primary-foreground">
            Déjà au catalogue
          </span>
        ) : null}
      </div>

      <div className="space-y-2 p-3">
        <input
          value={item.name}
          onChange={(event) => onChange({ name: event.target.value })}
          placeholder="Nom du parfum"
          className="h-9 w-full rounded-sm border border-input bg-background px-2 text-[12.5px] outline-none focus:border-foreground/40"
        />
        <input
          value={item.brand}
          onChange={(event) => onChange({ brand: event.target.value })}
          placeholder="Maison"
          className="h-9 w-full rounded-sm border border-input bg-background px-2 text-[12.5px] outline-none focus:border-foreground/40"
        />

        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground hover:text-foreground"
          >
            <ImageUp className="size-3.5" strokeWidth={1.7} />
            Remplacer l'image
          </button>
          <button
            type="button"
            onClick={onRemove}
            aria-label="Supprimer"
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="size-3.5" strokeWidth={1.7} />
          </button>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (file) onReplace(file);
          }}
        />
      </div>
    </div>
  );
}