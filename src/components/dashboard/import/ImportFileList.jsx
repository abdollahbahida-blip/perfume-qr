import { AlertTriangle, Check, Loader2 } from "lucide-react";

const LABELS = {
  queued: "En attente",
  analyzing: "Analyse IA…",
  done: "Terminé",
  empty: "Aucun parfum repéré",
  error: "Échec",
};

export default function ImportFileList({ files }) {
  if (!files.length) return null;

  return (
    <div className="mt-6 overflow-hidden rounded-sm border border-border bg-card">
      {files.map((file) => {
        const working = file.status === "queued" || file.status === "analyzing";
        const failed = file.status === "error" || file.status === "empty";
        return (
          <div
            key={file.id}
            className="flex items-center gap-3 border-b border-border px-4 py-3 last:border-b-0"
          >
            <span className="grid size-6 shrink-0 place-items-center">
              {working ? (
                <Loader2 className="size-3.5 animate-spin text-muted-foreground" strokeWidth={1.8} />
              ) : failed ? (
                <AlertTriangle className="size-3.5 text-destructive" strokeWidth={1.8} />
              ) : (
                <Check className="size-3.5 text-accent" strokeWidth={1.8} />
              )}
            </span>
            <p className="min-w-0 flex-1 truncate text-[12.5px]">{file.name}</p>
            <p className="text-[11.5px] text-muted-foreground">
              {failed ? file.error || LABELS[file.status] : LABELS[file.status]}
              {file.status === "done" ? ` · ${file.found} parfum(s)` : ""}
            </p>
          </div>
        );
      })}
    </div>
  );
}