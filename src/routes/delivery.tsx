import { createFileRoute } from "@tanstack/react-router";

import { InformationPage, MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/delivery")({
  head: () => pageMetadata("Delivery Information | Robinson Plaza", "Review delivery information for Robinson Plaza marketplace listings."),
  component: () => <MarketplaceLayout><InformationPage kind="delivery" /></MarketplaceLayout>,
});