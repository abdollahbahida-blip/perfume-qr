import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { ImagePlus, Pencil, Plus, Trash2 } from "lucide-react";
import { Image } from "@/components/ui/image";
import { Switch } from "@/components/ui/switch";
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
import ProductForm from "@/components/dashboard/ProductForm";
import ProductImageButton from "@/components/dashboard/ProductImageButton";
import { createProduct, deleteProduct, setProductStock, updateProduct } from "@/lib/server-fns";
import { formatPrice } from "@/lib/shop-utils";

export default function ProductsTab({ shop, products, categories = [] }) {
  const router = useRouter();
  const create = useServerFn(createProduct);
  const update = useServerFn(updateProduct);
  const remove = useServerFn(deleteProduct);
  const setStock = useServerFn(setProductStock);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [onlyMissing, setOnlyMissing] = useState(false);
  const missingPhotos = products.filter((product) => !product.image_url).length;
  const visible = onlyMissing
    ? products.filter((product) => !product.image_url)
    : products;

  const openNew = () => {
    setEditing(null);
    setOpen(true);
  };

  const openEdit = (product) => {
    setEditing(product);
    setOpen(true);
  };

  const submit = async (values) => {
    setSaving(true);
    try {
      if (editing) await update({ data: { productId: editing.id, ...values } });
      else await create({ data: { shopId: shop.id, ...values } });
      await router.invalidate();
      setOpen(false);
      setEditing(null);
      toast.success(editing ? "Parfum mis à jour." : "Parfum ajouté à votre catalogue.");
    } catch (error) {
      toast.error(error?.message || "Ce parfum n'a pas pu être enregistré.");
    } finally {
      setSaving(false);
    }
  };

  const toggleStock = async (product, in_stock) => {
    try {
      await setStock({ data: { productId: product.id, in_stock } });
      await router.invalidate();
    } catch (error) {
      toast.error(error?.message || "Le stock n'a pas pu être mis à jour.");
    }
  };

  const destroy = async (product) => {
    try {
      await remove({ data: { productId: product.id } });
      await router.invalidate();
      toast.success("Parfum retiré.");
    } catch (error) {
      toast.error(error?.message || "Ce parfum n'a pas pu être retiré.");
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-[13px] text-muted-foreground">
            {products.length === 0
              ? "Aucun parfum pour l'instant."
              : `${products.length} parfum${products.length > 1 ? "s" : ""} dans ce catalogue`}
          </p>
          {missingPhotos > 0 ? (
            <button
              type="button"
              onClick={() => setOnlyMissing((current) => !current)}
              className={`rounded-full border px-3 py-1 text-[11.5px] transition-colors ${
                onlyMissing
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {onlyMissing ? "Tout afficher" : `${missingPhotos} sans photo`}
            </button>
          ) : null}
        </div>
        <button type="button" onClick={openNew} className="btn-gold gap-2 px-4 py-2.5">
          <Plus className="size-4" strokeWidth={1.8} />
          Ajouter un parfum
        </button>
      </div>

      {products.length === 0 ? (
        <div className="mt-6 rounded-sm border border-dashed border-border px-6 py-16 text-center">
          <h3 className="text-2xl">Vos étagères sont vides.</h3>
          <p className="mx-auto mt-2 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
            Ajoutez votre premier flacon : il apparaît immédiatement dans votre catalogue.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {visible.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-4 rounded-sm border border-border bg-card p-3"
            >
              <div className="h-16 w-14 shrink-0 overflow-hidden rounded-sm bg-secondary">
                {product.image_url ? (
                  <Image
                    src={product.image_url}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center text-muted-foreground">
                    <ImagePlus className="size-4" strokeWidth={1.5} />
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                {product.brand ? <p className="label-caps">{product.brand}</p> : null}
                <p className="truncate font-heading text-lg leading-tight">{product.name}</p>
                {product.image_url ? null : (
                  <p className="mt-0.5 text-[11px] text-destructive">Photo à ajouter</p>
                )}
                <p className="mt-0.5 truncate text-[12px] text-muted-foreground">
                  {[
                    formatPrice(product.price, shop.currency, "fr"),
                    product.size,
                    product.family,
                    product.featured ? "Mis en avant" : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>

              <div className="hidden items-center gap-2 sm:flex">
                <span className="text-[11px] text-muted-foreground">En stock</span>
                <Switch
                  checked={product.in_stock !== false}
                  onCheckedChange={(checked) => toggleStock(product, checked)}
                />
              </div>

              <ProductImageButton product={product} />

              <button
                type="button"
                onClick={() => openEdit(product)}
                aria-label={`Modifier ${product.name}`}
                className="grid size-9 place-items-center rounded-sm border border-border text-muted-foreground transition-colors hover:text-foreground"
              >
                <Pencil className="size-3.5" strokeWidth={1.6} />
              </button>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <button
                    type="button"
                    aria-label={`Retirer ${product.name}`}
                    className="grid size-9 place-items-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" strokeWidth={1.6} />
                  </button>
                </AlertDialogTrigger>
                <AlertDialogContent dir="ltr" className="lang-ltr font-body">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Retirer {product.name} ?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Il disparaîtra de votre catalogue et de tout QR code qui y mène.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Garder</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => destroy(product)}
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

      <ProductForm
        open={open}
        onOpenChange={setOpen}
        initial={editing}
        onSubmit={submit}
        saving={saving}
        categories={categories}
      />
    </div>
  );
}