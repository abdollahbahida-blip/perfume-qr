import { UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/AuthContext";
import { AuthLayout } from "./AuthLayout";

// Signed in to Base44, but not a user of this app (invite-only apps).
export function UserNotRegistered() {
  const { logout } = useAuth();
  return (
    <AuthLayout icon={UserX} title="Accès non accordé" subtitle="Votre compte n'est pas enregistré pour cette application.">
      <p className="mb-6 text-center text-sm text-foreground">Demandez une invitation au propriétaire de l'application, ou connectez-vous avec un autre compte.</p>
      <Button variant="outline" className="h-12 w-full font-medium" onClick={logout}>
        Se déconnecter
      </Button>
    </AuthLayout>
  );
}