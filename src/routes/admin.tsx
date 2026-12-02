import { createFileRoute } from "@tanstack/react-router";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/admin")({
  head: () => pageMetadata("Admin | Robinson Plaza", "Manage shops, products and marketplace users."),
  component: AdminDashboard,
});
