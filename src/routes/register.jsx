import { createFileRoute, redirect } from "@tanstack/react-router";

// Public registration is closed: store-owner accounts are created by the Super
// Admin only. The route stays (the auth suite links to it) and sends visitors to
// the shared login page.
export const Route = createFileRoute("/register")({
  ssr: false,
  beforeLoad: () => {
    throw redirect({ to: "/login" });
  },
});