import { createFileRoute } from "@tanstack/react-router";

import { InformationPage, MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/terms")({
  head: () => pageMetadata("Terms of Use | Robinson Plaza", "Read the terms for browsing Robinson Plaza sample listings."),
  component: () => <MarketplaceLayout><InformationPage kind="terms" /></MarketplaceLayout>,
});