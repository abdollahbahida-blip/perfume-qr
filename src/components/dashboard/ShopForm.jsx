import { useEffect, useState } from "react";
import ImageField from "@/components/dashboard/ImageField";
import Field from "@/components/dashboard/Field";
import { slugify } from "@/lib/shop-utils";

const CURRENCIES = ["MAD", "EUR", "USD", "GBP", "AED"];

const EMPTY = {
  name: "",
  slug: "",
  tagline: "",
  description: "",
  logo_url: "",
  cover_url: "",
  whatsapp_number: "",
  city: "",
  address: "",
  instagram: "",
  currency: "MAD",
  active: true,
};

export default function ShopForm({ initial, onSubmit, saving, submitLabel, showStatus = false }) {
  const [values, setValues] = useState({ ...EMPTY, ...(initial ?? {}) });
  const [slugTouched, setSlugTouched] = useState(Boolean(initial?.slug));

  useEffect(() => {
    if (initial) {
      setValues({ ...EMPTY, ...initial });
      setSlugTouched(Boolean(initial.slug));
    }
  }, [initial]);

  const set = (key) => (event) => {
    const value = event.target.value;
    setValues((current) => {
      const next = { ...current, [key]: value };
      if (key === "name" && !slugTouched) next.slug = slugify(value);
      return next;
    });
  };

  return (
    <form
      className="space-y-8"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({ ...values, slug: slugify(values.slug || values.name) });
      }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl">البيت</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="سمية البوتيك">
            <input
              required
              value={values.name}
              onChange={set("name")}
              placeholder="دار العود"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>
          <Field label="الرابط" hint="الكاتالوج ديالك كيكون فـ /s/الرابط-ديالك">
            <div className="flex items-center rounded-sm border border-input bg-card focus-within:border-foreground/40">
              <span className="pl-3 text-[13px] text-muted-foreground" dir="ltr">
                /s/
              </span>
              <input
                required
                dir="ltr"
                value={values.slug}
                onChange={(event) => {
                  setSlugTouched(true);
                  setValues((current) => ({ ...current, slug: slugify(event.target.value) }));
                }}
                placeholder="dar-al-oud"
                className="h-10 w-full bg-transparent px-1 pr-3 text-[13.5px] outline-none"
              />
            </div>
          </Field>
        </div>
        <Field label="الجملة التعريفية" hint="سطر وحد تحت السمية">
          <input
            value={values.tagline}
            onChange={set("tagline")}
            placeholder="عود أصيل، مركّب ففاس"
            className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
          />
        </Field>
        <Field label="على البوتيك">
          <textarea
            value={values.description}
            onChange={set("description")}
            rows={3}
            placeholder="شي كلمات على البوتيك ديالك و على اللي كتحب تركب."
            className="w-full rounded-sm border border-input bg-card px-3 py-2 text-[13.5px] outline-none focus:border-foreground/40"
          />
        </Field>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl">الهوية</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <ImageField
            label="اللوگو"
            value={values.logo_url}
            onChange={(url) => setValues((current) => ({ ...current, logo_url: url }))}
            hint="المربّع كيخدم أكثر (مخزّن عمومياً — أي واحد عندو الرابط يقدر يفتحو)"
          />
          <ImageField
            label="صورة الغلاف"
            value={values.cover_url}
            onChange={(url) => setValues((current) => ({ ...current, cover_url: url }))}
            hint="صورة عريضة لفوق الكاتالوج ديالك"
            ratio="aspect-[4/3]"
          />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl">الطلبات</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="رقم الواتساب" hint="بالكود الدولي، مثلاً 212612345678">
            <input
              required
              dir="ltr"
              value={values.whatsapp_number}
              onChange={set("whatsapp_number")}
              placeholder="212612345678"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>
          <Field label="العملة">
            <select
              value={values.currency}
              onChange={set("currency")}
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            >
              {CURRENCIES.map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
            </select>
          </Field>
          <Field label="المدينة">
            <input
              value={values.city}
              onChange={set("city")}
              placeholder="فاس"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>
          <Field label="العنوان">
            <input
              value={values.address}
              onChange={set("address")}
              placeholder="12 زنقة العطارين"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>
          <Field label="إنستغرام">
            <input
              value={values.instagram}
              onChange={set("instagram")}
              dir="ltr"
              placeholder="@daraloud"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>
          {showStatus ? (
            <Field label="الظهور">
              <label className="flex h-10 items-center gap-2.5 rounded-sm border border-input bg-card px-3 text-[13px]">
                <input
                  type="checkbox"
                  checked={values.active}
                  onChange={(event) =>
                    setValues((current) => ({ ...current, active: event.target.checked }))
                  }
                />
                البوتيك خدّام
              </label>
            </Field>
          ) : null}
        </div>
      </section>

      <div className="flex items-center gap-3 border-t border-border pt-6">
        <button type="submit" disabled={saving} className="btn-gold px-6 py-3 disabled:opacity-60">
          {saving ? "كنسجّل…" : submitLabel}
        </button>
      </div>
    </form>
  );
}