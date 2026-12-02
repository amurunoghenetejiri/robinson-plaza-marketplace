import { createFileRoute } from "@tanstack/react-router";
import { MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { RepairerDashboardPage } from "@/components/marketplace/repair-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/repairs/dashboard")({
  head: () => pageMetadata("Repairer Dashboard | Robinson Plaza", "Manage repair bookings and earnings."),
  component: () => (
    <MarketplaceLayout>
      <RepairerDashboardPage />
    </MarketplaceLayout>
  ),
});
