import { createFileRoute } from "@tanstack/react-router";

import { HomePage, MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/")({
  head: () => pageMetadata("Robinson Plaza | Shop Stores in Warri", "Discover products and stores from Robinson Plaza in Warri, Delta State."),
  component: HomeRoute,
});

function HomeRoute() {
  return <MarketplaceLayout><HomePage /></MarketplaceLayout>;
}