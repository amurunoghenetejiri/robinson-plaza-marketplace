import { createFileRoute } from "@tanstack/react-router";

import { InformationPage, MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/help")({
  head: () => pageMetadata("Help Centre | Robinson Plaza", "Find help with browsing products and stores at Robinson Plaza."),
  component: () => <MarketplaceLayout><InformationPage kind="help" /></MarketplaceLayout>,
});