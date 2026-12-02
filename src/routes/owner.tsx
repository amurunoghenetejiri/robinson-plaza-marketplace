import { createFileRoute } from "@tanstack/react-router";
import { SellerDashboard } from "@/components/seller/seller-dashboard";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/owner")({
  head: () => pageMetadata("Shop Owner | Robinson Plaza", "Manage your store, products and orders."),
  component: SellerDashboard,
});
