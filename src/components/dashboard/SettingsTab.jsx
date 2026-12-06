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
      toast.success("Boutique updated.");
    } catch (error) {
      toast.error(error?.message || "That change could not be saved.");
    } finally {
      setSaving(false);
    }
  };

  const destroy = async () => {
    setDeleting(true);
    try {
      await removeShop({ data: { shopId: shop.id } });
      await router.invalidate();
      toast.success("Boutique deleted.");
      navigate({ to: "/dashboard" });
    } catch (error) {
      toast.error(error?.message || "That boutique could not be deleted.");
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
          submitLabel="Save changes"
          showStatus
        />
      </div>

      <div className="max-w-3xl rounded-sm border border-destructive/30 bg-destructive/5 p-6">
        <h2 className="text-2xl">Delete this boutique</h2>
        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
          The catalogue, its scents and the QR code stop working immediately. This cannot be undone.
        </p>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button
              type="button"
              className="mt-5 rounded-sm border border-destructive/40 px-4 py-2 text-[12.5px] text-destructive transition-colors hover:bg-destructive hover:text-destructive-foreground"
            >
              Delete boutique
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete {shop.name}?</AlertDialogTitle>
              <AlertDialogDescription>
                Every scent in this catalogue will be removed and the QR code will stop working.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep it</AlertDialogCancel>
              <AlertDialogAction
                onClick={destroy}
                disabled={deleting}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {deleting ? "Deleting…" : "Delete"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}