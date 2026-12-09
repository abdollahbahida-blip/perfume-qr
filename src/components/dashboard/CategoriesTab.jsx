import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Check, Plus, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { createCategory, deleteCategory, renameCategory } from "@/lib/server-fns";

export default function CategoriesTab({ shop, categories, products }) {
  const router = useRouter();
  const create = useServerFn(createCategory);
  const rename = useServerFn(renameCategory);
  const remove = useServerFn(deleteCategory);
  const [name, setName] = useState("");
  const [drafts, setDrafts] = useState({});
  const [busy, setBusy] = useState(false);

  const countFor = (label) => products.filter((product) => product.family === label).length;

  const add = async (event) => {
    event.preventDefault();
    const value = name.trim();
    if (!value) return;
    setBusy(true);
    try {
      await create({ data: { shopId: shop.id, name: value } });
      setName("");
      await router.invalidate();
      toast.success("Catégorie ajoutée.");
    } catch (error) {
      toast.error(error?.message || "Cette catégorie n'a pas pu être ajoutée.");
    } finally {
      setBusy(false);
    }
  };

  const save = async (category) => {
    const value = (drafts[category.id] ?? category.name).trim();
    if (!value || value === category.name) return;
    try {
      await rename({ data: { categoryId: category.id, name: value } });
      await router.invalidate();
      toast.success("Catégorie renommée, parfums mis à jour.");
    } catch (error) {
      toast.error(error?.message || "Cette catégorie n'a pas pu être renommée.");
    }
  };

  const destroy = async (category) => {
    try {
      await remove({ data: { categoryId: category.id } });
      await router.invalidate();
      toast.success("Catégorie retirée.");
    } catch (error) {
      toast.error(error?.message || "Cette catégorie n'a pas pu être retirée.");
    }
  };

  return (
    <div className="max-w-3xl">
      <p className="text-[13px] leading-relaxed text-muted-foreground">
        Les catégories organisent votre catalogue public. Renommer une catégorie met à jour tous
        les parfums qui y sont rangés.
      </p>

      <form onSubmit={add} className="mt-6 flex flex-wrap gap-2">
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Parfums Homme, Parfums Femme, Unisex…"
          className="h-10 min-w-0 flex-1 rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
        />
        <button type="submit" disabled={busy} className="btn-gold gap-2 px-4 py-2.5 disabled:opacity-60">
          <Plus className="size-4" strokeWidth={1.8} />
          Ajouter
        </button>
      </form>

      {categories.length === 0 ? (
        <div className="mt-6 rounded-sm border border-dashed border-border px-6 py-12 text-center">
          <h3 className="text-2xl">Aucune catégorie pour l'instant.</h3>
          <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
            Ajoutez-en une ci-dessus, puis choisissez-la dans la fiche de chaque parfum.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-2">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex flex-wrap items-center gap-3 rounded-sm border border-border bg-card p-3"
            >
              <input
                value={drafts[category.id] ?? category.name}
                onChange={(event) =>
                  setDrafts((current) => ({ ...current, [category.id]: event.target.value }))
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    save(category);
                  }
                }}
                className="h-9 min-w-0 flex-1 rounded-sm border border-transparent bg-transparent px-2 font-heading text-lg outline-none hover:border-input focus:border-input"
              />

              <span className="text-[11.5px] text-muted-foreground">
                {countFor(category.name)} parfum{countFor(category.name) > 1 ? "s" : ""}
              </span>

              <button
                type="button"
                onClick={() => save(category)}
                className="grid size-9 place-items-center rounded-sm border border-border text-muted-foreground transition-colors hover:text-foreground"
                aria-label={`Enregistrer ${category.name}`}
              >
                <Check className="size-3.5" strokeWidth={1.8} />
              </button>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <button
                    type="button"
                    aria-label={`Retirer ${category.name}`}
                    className="grid size-9 place-items-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" strokeWidth={1.6} />
                  </button>
                </AlertDialogTrigger>
                <AlertDialogContent dir="ltr" className="lang-ltr font-body">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Retirer la catégorie {category.name} ?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Les parfums restent dans le catalogue, sans catégorie.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Garder</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => destroy(category)}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                      Retirer
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}