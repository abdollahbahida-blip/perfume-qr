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
  gallery_urls: [],
  whatsapp_number: "",
  city: "",
  address: "",
  hours: "",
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
        <h2 className="text-2xl">La maison</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nom de la boutique">
            <input
              required
              value={values.name}
              onChange={set("name")}
              placeholder="Maison Oud"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>
          <Field label="Lien" hint="Votre catalogue est à /s/votre-lien">
            <div className="flex items-center rounded-sm border border-input bg-card focus-within:border-foreground/40">
              <span className="pl-3 text-[13px] text-muted-foreground">/s/</span>
              <input
                required
                value={values.slug}
                onChange={(event) => {
                  setSlugTouched(true);
                  setValues((current) => ({ ...current, slug: slugify(event.target.value) }));
                }}
                placeholder="maison-oud"
                className="h-10 w-full bg-transparent px-1 pr-3 text-[13.5px] outline-none"
              />
            </div>
          </Field>
        </div>
        <Field label="Accroche" hint="Une ligne sous votre nom">
          <input
            value={values.tagline}
            onChange={set("tagline")}
            placeholder="Oud rare, composé à Fès"
            className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
          />
        </Field>
        <Field label="À propos">
          <textarea
            value={values.description}
            onChange={set("description")}
            rows={3}
            placeholder="Quelques mots sur votre boutique et sur ce que vous aimez composer."
            className="w-full rounded-sm border border-input bg-card px-3 py-2 text-[13.5px] outline-none focus:border-foreground/40"
          />
        </Field>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl">Identité</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <ImageField
            label="Logo"
            value={values.logo_url}
            onChange={(url) => setValues((current) => ({ ...current, logo_url: url }))}
            hint="Format carré recommandé (stocké publiquement — toute personne ayant le lien peut l'ouvrir)"
          />
          <ImageField
            label="Couverture"
            value={values.cover_url}
            onChange={(url) => setValues((current) => ({ ...current, cover_url: url }))}
            hint="Image large pour le haut de votre catalogue"
            ratio="aspect-[4/3]"
          />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl">Photos de la boutique</h2>
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          Vos vraies photos du point de vente, affichées en bandeau sur le catalogue.
        </p>
        <div className="grid gap-5 sm:grid-cols-2">
          {[0, 1, 2, 3].map((index) => (
            <ImageField
              key={index}
              label={`Photo ${index + 1}`}
              value={values.gallery_urls?.[index] ?? ""}
              onChange={(url) =>
                setValues((current) => {
                  const next = [0, 1, 2, 3].map((slot) => current.gallery_urls?.[slot] ?? "");
                  next[index] = url;
                  return { ...current, gallery_urls: next.filter(Boolean) };
                })
              }
              ratio="aspect-[4/3]"
            />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl">Commandes</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Numéro WhatsApp" hint="Avec l'indicatif, ex. 212612345678">
            <input
              required
              value={values.whatsapp_number}
              onChange={set("whatsapp_number")}
              placeholder="212612345678"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>
          <Field label="Devise">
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
          <Field label="Ville">
            <input
              value={values.city}
              onChange={set("city")}
              placeholder="Fès"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>
          <Field label="Adresse">
            <input
              value={values.address}
              onChange={set("address")}
              placeholder="12 rue des Parfumeurs"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>
          <Field label="Horaires" hint="Affichés sur la boutique, ex. 9H — 21H">
            <input
              value={values.hours}
              onChange={set("hours")}
              placeholder="9H — 21H"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>
          <Field label="Instagram">
            <input
              value={values.instagram}
              onChange={set("instagram")}
              placeholder="@maisonoud"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </Field>
          {showStatus ? (
            <Field label="Visibilité">
              <label className="flex h-10 items-center gap-2.5 rounded-sm border border-input bg-card px-3 text-[13px]">
                <input
                  type="checkbox"
                  checked={values.active}
                  onChange={(event) =>
                    setValues((current) => ({ ...current, active: event.target.checked }))
                  }
                />
                La boutique est en ligne
              </label>
            </Field>
          ) : null}
        </div>
      </section>

      <div className="flex items-center gap-3 border-t border-border pt-6">
        <button type="submit" disabled={saving} className="btn-gold px-6 py-3 disabled:opacity-60">
          {saving ? "Enregistrement…" : submitLabel}
        </button>
      </div>
    </form>
  );
}