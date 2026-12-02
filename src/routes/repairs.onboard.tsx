import { createFileRoute } from "@tanstack/react-router";
import { MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { RepairerOnboardPage } from "@/components/marketplace/repair-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/repairs/onboard")({
  head: () => pageMetadata("Become a Repairer | Robinson Plaza", "Create a repairer profile at Robinson Plaza."),
  component: () => (
    <MarketplaceLayout>
      <RepairerOnboardPage />
    </MarketplaceLayout>
  ),
});
