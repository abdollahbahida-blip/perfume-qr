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
      toast.success("Boutique mise à jour.");
    } catch (error) {
      toast.error(error?.message || "Cette modification n'a pas pu être enregistrée.");
    } finally {
      setSaving(false);
    }
  };

  const destroy = async () => {
    setDeleting(true);
    try {
      await removeShop({ data: { shopId: shop.id } });
      await router.invalidate();
      toast.success("Boutique supprimée.");
      navigate({ to: "/dashboard" });
    } catch (error) {
      toast.error(error?.message || "Cette boutique n'a pas pu être supprimée.");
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
          submitLabel="Enregistrer les modifications"
          showStatus
        />
      </div>

      <div className="max-w-3xl rounded-sm border border-destructive/30 bg-destructive/5 p-6">
        <h2 className="text-2xl">Supprimer cette boutique</h2>
        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
          Le catalogue, ses parfums et le QR code cessent de fonctionner immédiatement. Action
          irréversible.
        </p>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button
              type="button"
              className="mt-5 rounded-sm border border-destructive/40 px-4 py-2 text-[12.5px] text-destructive transition-colors hover:bg-destructive hover:text-destructive-foreground"
            >
              Supprimer la boutique
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent dir="ltr" className="lang-ltr font-body">
            <AlertDialogHeader>
              <AlertDialogTitle>Supprimer {shop.name} ?</AlertDialogTitle>
              <AlertDialogDescription>
                Tous les parfums de ce catalogue seront retirés et le QR code cessera de
                fonctionner.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Garder</AlertDialogCancel>
              <AlertDialogAction
                onClick={destroy}
                disabled={deleting}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {deleting ? "Suppression…" : "Supprimer"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}