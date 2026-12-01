import { createFileRoute } from "@tanstack/react-router";

import { InformationPage, MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/returns")({
  head: () => pageMetadata("Returns and Exchanges | Robinson Plaza", "Review return information for Robinson Plaza marketplace listings."),
  component: () => <MarketplaceLayout><InformationPage kind="returns" /></MarketplaceLayout>,
});