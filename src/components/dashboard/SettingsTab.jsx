import { useState } from "react";
import { useNavigate, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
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
import ShopForm from "@/components/dashboard/ShopForm";
import { deleteShop, updateShop } from "@/lib/server-fns";

export default function SettingsTab({ shop }) {
  const save = useServerFn(updateShop);
  const removeShop = useServerFn(deleteShop);
  const router = useRouter();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const submit = async (values) => {
    setSaving(true);
    try {
      await save({ data: { ...values, shopId: shop.id } });
      await router.invalidate();
      toast.success("البوتيك تبدل.");
    } catch (error) {
      toast.error(error?.message || "ما قدرناش نسجلو هاد التبديل.");
    } finally {
      setSaving(false);
    }
  };

  const destroy = async () => {
    setDeleting(true);
    try {
      await removeShop({ data: { shopId: shop.id } });
      await router.invalidate();
      toast.success("البوتيك تحيد.");
      navigate({ to: "/dashboard" });
    } catch (error) {
      toast.error(error?.message || "ما قدرناش نمسحو هاد البوتيك.");
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-14">
      <div className="max-w-3xl">
        <ShopForm
          initial={shop}
          onSubmit={submit}
          saving={saving}
          submitLabel="سجّل التبديلات"
          showStatus
        />
      </div>

      <div className="max-w-3xl rounded-sm border border-destructive/30 bg-destructive/5 p-6">
        <h2 className="text-2xl">حذف هاد البوتيك</h2>
        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
          الكاتالوج، العطور و الكود QR غادي يوقفو دغيا. ما تقدرش ترجع من بعد.
        </p>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button
              type="button"
              className="mt-5 rounded-sm border border-destructive/40 px-4 py-2 text-[12.5px] text-destructive transition-colors hover:bg-destructive hover:text-destructive-foreground"
            >
              حذف البوتيك
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>تحذف {shop.name}؟</AlertDialogTitle>
              <AlertDialogDescription>
                كل عطر فهاد الكاتالوج غادي يتحيد و الكود QR غادي يوقف.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>خليه</AlertDialogCancel>
              <AlertDialogAction
                onClick={destroy}
                disabled={deleting}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {deleting ? "كنحيد…" : "حذف"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}