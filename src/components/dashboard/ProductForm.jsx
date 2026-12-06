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
  description: "",
  price: "",
  size: "",
  image_url: "",
  in_stock: true,
  featured: false,
};

export default function ProductForm({ open, onOpenChange, initial, onSubmit, saving }) {
  const [values, setValues] = useState(EMPTY);

  useEffect(() => {
    if (open) setValues({ ...EMPTY, ...(initial ?? {}), price: initial?.price ?? "" });
  }, [open, initial]);

  const set = (key) => (event) => setValues((c) => ({ ...c, [key]: event.target.value }));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl font-normal">
            {initial ? "تعديل عطر" : "عطر جديد"}
          </DialogTitle>
          <DialogDescription>
            كلشي هنا كيبان فالمات الكاتالوج ديالك دغيا.
          </DialogDescription>
        </DialogHeader>

        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit({ ...values, price: Number(values.price || 0) });
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="السمية">
              <input
                required
                value={values.name}
                onChange={set("name")}
                placeholder="عود ملكي"
                className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
              />
            </Field>
            <Field label="الماركة">
              <input
                value={values.brand}
                onChange={set("brand")}
                placeholder="دار العود"
                className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
              />
            </Field>
            <Field label="العائلة" hint="كتستعمل كفلتر فالمات الكاتالوج">
              <input
                value={values.family}
                onChange={set("family")}
                placeholder="خشبي"
                className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
              />
            </Field>
            <Field label="الحجم">
              <input
                value={values.size}
                onChange={set("size")}
                placeholder="100 مل"
                className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
              />
            </Field>
            <Field label="الثمن">
              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={values.price}
                onChange={set("price")}
                placeholder="450"
                className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
              />
            </Field>
          </div>

          <Field label="النوتات" hint="الرأس، القلب و القاعدة فسطر وحد">
            <input
              value={values.notes}
              onChange={set("notes")}
              placeholder="زعفران · ورد · عود، عنبر، مسك"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>

          <Field label="الوصف">
            <textarea
              value={values.description}
              onChange={set("description")}
              rows={3}
              placeholder="عود دافي و راتنجي لليل."
              className="w-full rounded-sm border border-input bg-card px-3 py-2 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>

          <ImageField
            label="صورة العطرة"
            value={values.image_url}
            onChange={(url) => setValues((c) => ({ ...c, image_url: url }))}
            hint="مخزّنة عمومياً — أي واحد عندو الرابط يقدر يفتحها"
            ratio="aspect-[4/5]"
          />

          <div className="flex flex-wrap gap-5 text-[13px]">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={values.in_stock}
                onChange={(event) => setValues((c) => ({ ...c, in_stock: event.target.checked }))}
              />
              متوفر
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={values.featured}
                onChange={(event) => setValues((c) => ({ ...c, featured: event.target.checked }))}
              />
              مميّز
            </label>
          </div>

          <div className="flex justify-end gap-3 border-t border-border pt-4">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded-sm px-4 py-2 text-[13px] text-muted-foreground hover:text-foreground"
            >
              إلغاء
            </button>
            <button type="submit" disabled={saving} className="btn-gold px-5 py-2.5 disabled:opacity-60">
              {saving ? "كنسجّل…" : initial ? "سجّل العطر" : "زيد العطر"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}