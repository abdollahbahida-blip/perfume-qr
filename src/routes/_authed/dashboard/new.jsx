import { useState } from "react";
import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import ShopForm from "@/components/dashboard/ShopForm";
import { createShop } from "@/lib/server-fns";

export const Route = createFileRoute("/_authed/dashboard/new")({
  ssr: false,
  component: NewShop,
});

function NewShop() {
  const save = useServerFn(createShop);
  const navigate = useNavigate();
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const submit = async (values) => {
    setSaving(true);
    try {
      const shop = await save({ data: values });
      await router.invalidate();
      toast.success("Boutique created — your QR code is ready.");
      navigate({ to: "/dashboard/$shopId", params: { shopId: shop.id }, search: { tab: "qr" } });
    } catch (error) {
      toast.error(error?.message || "That boutique could not be created.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="px-6 py-10 md:px-10 md:py-14">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1.5 text-[12.5px] text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" strokeWidth={1.6} />
        Back to your boutiques
      </Link>
      <h1 className="mt-5 text-4xl md:text-5xl">Open a boutique</h1>
      <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-muted-foreground">
        This becomes your public catalogue: your name, your scents, your WhatsApp. You can change
        everything later.
      </p>

      <div className="mt-10 max-w-3xl">
        <ShopForm onSubmit={submit} saving={saving} submitLabel="Create boutique" />
      </div>
    </div>
  );
}