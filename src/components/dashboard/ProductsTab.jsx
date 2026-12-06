import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Pencil, Plus, Trash2 } from "lucide-react";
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
import { createProduct, deleteProduct, setProductStock, updateProduct } from "@/lib/server-fns";
import { formatPrice } from "@/lib/shop-utils";

export default function ProductsTab({ shop, products }) {
  const router = useRouter();
  const create = useServerFn(createProduct);
  const update = useServerFn(updateProduct);
  const remove = useServerFn(deleteProduct);
  const setStock = useServerFn(setProductStock);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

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
      toast.success(editing ? "العطر تبدل." : "العطر تزاد فالكاتالوج ديالك.");
    } catch (error) {
      toast.error(error?.message || "ما قدرناش نسجلو هاد العطر.");
    } finally {
      setSaving(false);
    }
  };

  const toggleStock = async (product, in_stock) => {
    try {
      await setStock({ data: { productId: product.id, in_stock } });
      await router.invalidate();
    } catch (error) {
      toast.error(error?.message || "ما قدرناش نبدلو الستوك.");
    }
  };

  const destroy = async (product) => {
    try {
      await remove({ data: { productId: product.id } });
      await router.invalidate();
      toast.success("العطر تحيد.");
    } catch (error) {
      toast.error(error?.message || "ما قدرناش نحيّدو هاد العطر.");
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-muted-foreground">
          {products.length === 0
            ? "ما كاين حتى عطر."
            : `${products.length} عطر فهاد الكاتالوج`}
        </p>
        <button type="button" onClick={openNew} className="btn-gold gap-2 px-4 py-2.5">
          <Plus className="size-4" strokeWidth={1.8} />
          زيد عطر
        </button>
      </div>

      {products.length === 0 ? (
        <div className="mt-6 rounded-sm border border-dashed border-border px-6 py-16 text-center">
          <h3 className="text-2xl">الرفوف خاوية.</h3>
          <p className="mx-auto mt-2 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
            زيد أول عطرة و كتبان فالمات الكاتالوج ديالك.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {products.map((product) => (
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
                ) : null}
              </div>

              <div className="min-w-0 flex-1">
                {product.brand ? <p className="label-caps">{product.brand}</p> : null}
                <p className="truncate font-heading text-lg leading-tight">{product.name}</p>
                <p className="mt-0.5 truncate text-[12px] text-muted-foreground">
                  {[
                    formatPrice(product.price, shop.currency),
                    product.size,
                    product.family,
                    product.featured ? "مميّز" : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>

              <div className="hidden items-center gap-2 sm:flex">
                <span className="text-[11px] text-muted-foreground">متوفر</span>
                <Switch
                  checked={product.in_stock !== false}
                  onCheckedChange={(checked) => toggleStock(product, checked)}
                />
              </div>

              <button
                type="button"
                onClick={() => openEdit(product)}
                aria-label={`تعديل ${product.name}`}
                className="grid size-9 place-items-center rounded-sm border border-border text-muted-foreground transition-colors hover:text-foreground"
              >
                <Pencil className="size-3.5" strokeWidth={1.6} />
              </button>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <button
                    type="button"
                    aria-label={`حذف ${product.name}`}
                    className="grid size-9 place-items-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" strokeWidth={1.6} />
                  </button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>تحيد {product.name}؟</AlertDialogTitle>
                    <AlertDialogDescription>
                      غادي يختفي من الكاتالوج ديالك و من أي كود QR كيشير ليه.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>خليه</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => destroy(product)}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                      حيّد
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
      />
    </div>
  );
}