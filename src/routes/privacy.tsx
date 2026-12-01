import { createFileRoute } from "@tanstack/react-router";

import { InformationPage, MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/privacy")({
  head: () => pageMetadata("Privacy | Robinson Plaza", "Read how browsing state works in the Robinson Plaza Phase 1 storefront."),
  component: () => <MarketplaceLayout><InformationPage kind="privacy" /></MarketplaceLayout>,
});