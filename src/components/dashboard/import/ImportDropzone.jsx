import { useRef, useState } from "react";
import { ImagePlus, Loader2 } from "lucide-react";

export default function ImportDropzone({ onFiles, busy }) {
  const inputRef = useRef(null);
  const [over, setOver] = useState(false);

  const pick = (fileList) => {
    const files = Array.from(fileList ?? []).filter((file) => file.type.startsWith("image/"));
    if (files.length) onFiles(files);
  };

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setOver(false);
        pick(event.dataTransfer?.files);
      }}
      className={`flex flex-col items-center justify-center rounded-sm border border-dashed px-6 py-12 text-center transition-colors ${
        over ? "border-accent bg-accent/5" : "border-border bg-card"
      }`}
    >
      <span className="grid size-11 place-items-center rounded-full border border-border bg-secondary/60">
        {busy ? (
          <Loader2 className="size-4 animate-spin" strokeWidth={1.6} />
        ) : (
          <ImagePlus className="size-4" strokeWidth={1.6} />
        )}
      </span>
      <p className="mt-4 font-heading text-2xl">Déposez vos photos d'étagère</p>
      <p className="mt-2 max-w-sm text-[12.5px] leading-relaxed text-muted-foreground">
        Plusieurs photos à la fois. L'IA repère chaque parfum, l'isole et prépare sa photo de studio.
      </p>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="btn-gold mt-5 px-5 py-2.5"
      >
        Choisir des photos
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(event) => {
          pick(event.target.files);
          event.target.value = "";
        }}
      />
    </div>
  );
}