import { UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/AuthContext";
import { AuthLayout } from "./AuthLayout";

// Signed in to Base44, but not a user of this app (invite-only apps).
export function UserNotRegistered() {
  const { logout } = useAuth();
  return (
    <AuthLayout icon={UserX} title="ما عندكش إذن" subtitle="الحساب ديالك ماشي مسجّل فهاد التطبيق.">
      <p className="mb-6 text-center text-sm text-foreground">طلب من مولّف التطبيق دعوة، ولا دخل بحساب آخر.</p>
      <Button variant="outline" className="h-12 w-full font-medium" onClick={logout}>
        خروج
      </Button>
    </AuthLayout>
  );
}