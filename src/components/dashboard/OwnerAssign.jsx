import { useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { assignShopOwner } from "@/lib/server-fns";

export default function OwnerAssign({ shop }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState(shop.owner_email ?? "");
  const [invite, setInvite] = useState(true);
  const [saving, setSaving] = useState(false);
  const save = useServerFn(assignShopOwner);
  const router = useRouter();

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const result = await save({ data: { shopId: shop.id, email, invite } });
      await router.invalidate();
      setOpen(false);
      toast.success(
        result.invited
          ? "Boutique attribuée et invitation envoyée."
          : "Boutique attribuée à ce compte.",
      );
    } catch (error) {
      toast.error(error?.message || "L'attribution n'a pas pu être enregistrée.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="text-[11px] text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
        >
          {shop.owner_email ? "Changer" : "Attribuer"}
        </button>
      </DialogTrigger>
      <DialogContent dir="ltr" className="lang-ltr font-body sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl font-normal">
            Propriétaire de {shop.name}
          </DialogTitle>
          <DialogDescription>
            Ce compte n'aura accès qu'à cette boutique : son catalogue, ses parfums, son QR code
            et ses statistiques.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label htmlFor="owner-email" className="field-label">
              E-mail du propriétaire
            </label>
            <input
              id="owner-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="proprietaire@exemple.com"
              className="h-10 w-full rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:border-foreground/40"
            />
          </div>

          <label className="flex items-start gap-2.5 text-[12.5px] text-muted-foreground">
            <input
              type="checkbox"
              checked={invite}
              onChange={(event) => setInvite(event.target.checked)}
              className="mt-0.5"
            />
            Envoyer une invitation pour créer le compte propriétaire
          </label>

          <div className="flex justify-end gap-3 border-t border-border pt-4">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-sm px-4 py-2 text-[13px] text-muted-foreground hover:text-foreground"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-gold px-5 py-2.5 disabled:opacity-60"
            >
              {saving ? "Enregistrement…" : "Attribuer la boutique"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}