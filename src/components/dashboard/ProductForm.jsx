import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import Field from "@/components/dashboard/Field";
import ImageField from "@/components/dashboard/ImageField";

const EMPTY = {
  name: "",
  brand: "",
  family: "",
  notes: "",
  notes_fr: "",
  notes_ar: "",
  description: "",
  price: "",
  old_price: "",
  size: "",
  image_url: "",
  in_stock: true,
  featured: false,
  best_seller: false,
  new_arrival: false,
};

export default function ProductForm({
  open,
  onOpenChange,
  initial,
  onSubmit,
  saving,
  categories = [],
}) {
  const [values, setValues] = useState(EMPTY);
  const familyOptions = (() => {
    const names = categories.map((category) => category.name);
    return values.family && !names.includes(values.family) ? [...names, values.family] : names;
  })();

  useEffect(() => {
    if (open)
      setValues({ ...EMPTY, ...(initial ?? {}) });
  }, [open, initial]);

  const set = (key) => (event) => setValues((c) => ({ ...c, [key]: event.target.value }));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="ltr" className="lang-ltr max-h-[90vh] overflow-y-auto font-body sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl font-normal">
            {initial ? "Modifier le parfum" : "Nouveau parfum"}
          </DialogTitle>
          <DialogDescription>
            Tout ce qui figure ici apparaît immédiatement dans votre catalogue public.
          </DialogDescription>
        </DialogHeader>

        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit({
              ...values,
              price: values.price === "" ? undefined : Number(values.price),
              old_price:
                values.old_price === "" || values.old_price == null
                  ? undefined
                  : Number(values.old_price),
            });
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nom">
              <input
                required
                value={values.name}
                onChange={set("name")}
                placeholder="Oud Royal"
                className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
              />
            </Field>
            <Field label="Maison">
              <input
                value={values.brand}
                onChange={set("brand")}
                placeholder="Maison Oud"
                className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
              />
            </Field>
            <Field label="Catégorie" hint="Gérez vos catégories dans l'onglet Catégories">
              <select
                value={values.family}
                onChange={set("family")}
                className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
              >
                <option value="">Sans catégorie</option>
                {familyOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Format">
              <input
                value={values.size}
                onChange={set("size")}
                placeholder="100 ml"
                className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
              />
            </Field>
            <Field label="Prix" hint="Enregistré pour vous, jamais affiché sur le catalogue public">
              <input
                type="number"
                min="0"
                step="0.01"
                inputMode="decimal"
                value={values.price ?? ""}
                onChange={set("price")}
                placeholder="350"
                className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
              />
            </Field>
            <Field label="Ancien prix" hint="Pour votre remise (non affiché publiquement)">
              <input
                type="number"
                min="0"
                step="0.01"
                inputMode="decimal"
                value={values.old_price ?? ""}
                onChange={set("old_price")}
                placeholder="450"
                className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
              />
            </Field>
          </div>

          <Field
            label="Notes — Français"
            hint="Séparées par des virgules, affichées avec des points ( • )"
          >
            <input
              value={values.notes_fr}
              onChange={set("notes_fr")}
              placeholder="Safran, Rose, Oud, Ambre, Musc"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>

          <Field
            label="المكوّنات — العربية"
            hint="مفصولة بفاصلة، وكتظهر بنقاط ( • ) فالستور"
          >
            <input
              dir="rtl"
              value={values.notes_ar}
              onChange={set("notes_ar")}
              placeholder="الزعفران، الورد، العود، العنبر، المسك"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>

          <Field label="Description">
            <textarea
              value={values.description}
              onChange={set("description")}
              rows={3}
              placeholder="Un oud chaleureux et résineux pour le soir."
              className="w-full rounded-sm border border-input bg-card px-3 py-2 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>

          <ImageField
            label="Photo du flacon"
            value={values.image_url}
            onChange={(url) => setValues((c) => ({ ...c, image_url: url }))}
            hint="Stockée publiquement — toute personne ayant le lien peut l'ouvrir"
            ratio="aspect-[4/5]"
          />

          <div className="flex flex-wrap gap-5 text-[13px]">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={values.in_stock}
                onChange={(event) => setValues((c) => ({ ...c, in_stock: event.target.checked }))}
              />
              En stock
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={values.featured}
                onChange={(event) => setValues((c) => ({ ...c, featured: event.target.checked }))}
              />
              Mis en avant
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={values.best_seller}
                onChange={(event) => setValues((c) => ({ ...c, best_seller: event.target.checked }))}
              />
              Best-seller
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={values.new_arrival}
                onChange={(event) =>
                  setValues((c) => ({ ...c, new_arrival: event.target.checked }))
                }
              />
              Nouveauté
            </label>
          </div>

          <div className="flex justify-end gap-3 border-t border-border pt-4">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded-sm px-4 py-2 text-[13px] text-muted-foreground hover:text-foreground"
            >
              Annuler
            </button>
            <button type="submit" disabled={saving} className="btn-gold px-5 py-2.5 disabled:opacity-60">
              {saving ? "Enregistrement…" : initial ? "Enregistrer le parfum" : "Ajouter le parfum"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}