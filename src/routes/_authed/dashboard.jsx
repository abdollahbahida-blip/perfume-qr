import { createFileRoute } from "@tanstack/react-router";
import { DashboardFrame } from "@/components/dashboard/DashboardSidebar";

export const Route = createFileRoute("/_authed/dashboard")({
  ssr: false,
  component: DashboardLayout,
});

function DashboardLayout() {
  const { user } = Route.useRouteContext();
  return <DashboardFrame user={user} />;
}