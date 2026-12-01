import { createFileRoute } from "@tanstack/react-router";

import { MarketplaceLayout, StoreDirectoryPage } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/stores")({
  head: () => pageMetadata("All Stores | Robinson Plaza", "Discover the stores and vendors at Robinson Plaza in Warri."),
  component: StoresRoute,
});

function StoresRoute() {
  return <MarketplaceLayout><StoreDirectoryPage /></MarketplaceLayout>;
}