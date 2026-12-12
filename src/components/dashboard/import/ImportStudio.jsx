import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Loader2, Sparkles, TriangleAlert } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { analyzeShelfPhoto, getShopDetail, importPerfumes, studioProductShot } from "@/lib/server-fns";
import { cropPerfume } from "@/lib/perfume-crop";
import ImportDropzone from "@/components/dashboard/import/ImportDropzone";
import ImportFileList from "@/components/dashboard/import/ImportFileList";
import ImportCard from "@/components/dashboard/import/ImportCard";

const uid = () => Math.random().toString(36).slice(2, 10);

const normalize = (value) =>
  String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff]/g, "");

export default function ImportStudio({ shops }) {
  const analyze = useServerFn(analyzeShelfPhoto);
  const studio = useServerFn(studioProductShot);
  const loadShop = useServerFn(getShopDetail);
  const importAll = useServerFn(importPerfumes);

  const [shopId, setShopId] = useState(shops[0]?.id ?? "");
  const [existingNames, setExistingNames] = useState([]);
  const [files, setFiles] = useState([]);
  const [items, setItems] = useState([]);
  const [failures, setFailures] = useState([]);
  const [busy, setBusy] = useState(false);
  const [importing, setImporting] = useState(false);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    let active = true;
    setExistingNames([]);
    if (!shopId) return undefined;
    loadShop({ data: { shopId } })
      .then((detail) => {
        if (active) setExistingNames((detail?.products ?? []).map((product) => product.name));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shopId]);

  const patchFile = (id, patch) =>
    setFiles((prev) => prev.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)));
  const patchItem = (id, patch) =>
    setItems((prev) => prev.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)));
  const noteFailure = (name, reason) => setFailures((prev) => [...prev, { name, reason }]);

  const enhanceItems = async (list) => {
    const queue = [...list];
    const worker = async () => {
      while (queue.length) {
        const item = queue.shift();
        if (!item) return;
        try {
          const result = await studio({ data: { image_url: item.cropUrl, name: item.name } });
          patchItem(item.id, result?.url ? { imageUrl: result.url, status: "ready" } : { status: "ready", studioFailed: true });
        } catch {
          patchItem(item.id, { status: "ready", studioFailed: true });
        }
      }
    };
    await Promise.all([worker(), worker()]);
  };

  const processEntry = async (entry) => {
    patchFile(entry.id, { status: "analyzing" });
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file: entry.file });
      const { perfumes } = await analyze({ data: { image_url: file_url } });

      if (!perfumes.length) {
        patchFile(entry.id, { status: "empty", error: "Aucun parfum repéré" });
        noteFailure(entry.name, "Aucun parfum repéré sur cette photo");
        return;
      }

      const extracted = [];
      for (const perfume of perfumes) {
        try {
          const crop = await cropPerfume(entry.file, perfume.box);
          const { file_url: cropUrl } = await base44.integrations.Core.UploadPublicFile({ file: crop });
          extracted.push({
            id: uid(),
            name: perfume.name || "",
            brand: perfume.brand || "",
            readable: perfume.readable,
            cropUrl,
            imageUrl: cropUrl,
            status: "crop",
            studioFailed: false,
            source: entry.name,
          });
        } catch (error) {
          noteFailure(perfume.name || entry.name, error?.message || "Découpe impossible");
        }
      }

      setItems((prev) => [...prev, ...extracted]);
      patchFile(entry.id, { status: "done", found: extracted.length });
      await enhanceItems(extracted);
    } catch (error) {
      patchFile(entry.id, { status: "error", error: error?.message || "Analyse impossible" });
      noteFailure(entry.name, error?.message || "Analyse impossible");
    }
  };

  const runEntries = async (entries) => {
    setBusy(true);
    for (const entry of entries) {
      await processEntry(entry);
    }
    setBusy(false);
  };

  const addFiles = (incoming) => {
    const entries = incoming.map((file) => ({
      id: uid(),
      file,
      name: file.name,
      status: "queued",
      found: 0,
      error: "",
    }));
    setFiles((prev) => [...prev, ...entries]);
    setSummary(null);
    runEntries(entries);
  };

  const replaceImage = async (item, file) => {
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      patchItem(item.id, { imageUrl: file_url, status: "ready", studioFailed: false });
    } catch (error) {
      toast.error(error?.message || "Cette image n'a pas pu être envoyée.");
    }
  };

  const takenNames = new Set(existingNames.map(normalize));
  const importable = items.filter((item) => item.name.trim() && !takenNames.has(normalize(item.name)));

  const runImport = async () => {
    if (!importable.length) {
      toast.error("Ajoutez un nom à au moins un parfum.");
      return;
    }
    setImporting(true);
    try {
      const result = await importAll({
        data: {
          shopId,
          items: importable.map((item) => ({
            name: item.name.trim(),
            brand: item.brand.trim(),
            image_url: item.imageUrl,
          })),
        },
      });
      setSummary(result);
      setExistingNames((prev) => [...prev, ...importable.map((item) => item.name)]);
      const done = new Set(importable.map((item) => item.id));
      setItems((prev) => prev.filter((item) => !done.has(item.id)));
      toast.success(`${result.created} parfum(s) importé(s) dans le catalogue.`);
    } catch (error) {
      toast.error(error?.message || "L'import a échoué.");
    } finally {
      setImporting(false);
    }
  };

  if (!shops.length) {
    return (
      <p className="rounded-sm border border-border bg-card px-5 py-10 text-center text-[13px] text-muted-foreground">
        Créez d'abord une boutique : les parfums importés y seront rattachés.
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-sm border border-border bg-card px-5 py-4">
        <div>
          <p className="text-[13px]">Boutique de destination</p>
          <p className="text-[11.5px] text-muted-foreground">
            {existingNames.length} parfum(s) déjà au catalogue
          </p>
        </div>
        <select
          value={shopId}
          onChange={(event) => setShopId(event.target.value)}
          className="h-10 min-w-[220px] rounded-sm border border-input bg-background px-3 text-[13px] outline-none focus:border-foreground/40"
        >
          {shops.map((shop) => (
            <option key={shop.id} value={shop.id}>
              {shop.name}
            </option>
          ))}
        </select>
      </div>

      <ImportDropzone onFiles={addFiles} busy={busy} />
      <ImportFileList files={files} />

      {items.length ? (
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl">Parfums détectés</h2>
            <p className="text-[12px] text-muted-foreground">
              {items.length} extrait(s) · {importable.length} prêt(s) à importer
            </p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <ImportCard
                key={item.id}
                item={item}
                duplicate={takenNames.has(normalize(item.name))}
                onChange={(patch) => patchItem(item.id, patch)}
                onRemove={() => setItems((prev) => prev.filter((entry) => entry.id !== item.id))}
                onReplace={(file) => replaceImage(item, file)}
              />
            ))}
          </div>

          <div className="sticky bottom-4 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border bg-card px-5 py-4 shadow-sm">
            <p className="text-[12px] text-muted-foreground">
              Les doublons déjà au catalogue sont ignorés automatiquement.
            </p>
            <button
              type="button"
              onClick={runImport}
              disabled={importing || !importable.length}
              className="btn-gold px-5 py-2.5 disabled:cursor-not-allowed disabled:opacity-55"
            >
              {importing ? (
                <>
                  <Loader2 className="size-3.5 animate-spin" strokeWidth={2} />
                  Import en cours…
                </>
              ) : (
                <>
                  <Sparkles className="size-3.5" strokeWidth={1.8} />
                  Importer tous les parfums ({importable.length})
                </>
              )}
            </button>
          </div>
        </section>
      ) : null}

      {failures.length ? (
        <section className="rounded-sm border border-border bg-card p-5">
          <p className="inline-flex items-center gap-2 text-[13px]">
            <TriangleAlert className="size-3.5 text-destructive" strokeWidth={1.8} />
            À vérifier à la main ({failures.length})
          </p>
          <ul className="mt-3 space-y-1.5">
            {failures.map((failure, index) => (
              <li key={`${failure.name}-${index}`} className="text-[12px] text-muted-foreground">
                <span className="text-foreground">{failure.name}</span> — {failure.reason}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {summary ? (
        <p className="rounded-sm border border-border bg-secondary/40 px-5 py-4 text-[12.5px]">
          {summary.created} parfum(s) ajouté(s) au catalogue.
          {summary.skipped?.length ? ` ${summary.skipped.length} doublon(s) ignoré(s).` : ""}
        </p>
      ) : null}
    </div>
  );
}