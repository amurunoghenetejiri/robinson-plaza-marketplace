import { createFileRoute } from "@tanstack/react-router";

import { MarketplaceLayout, ProductCatalogPage } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/search")({
  head: () => pageMetadata("Search Products | Robinson Plaza", "Search products across stores at Robinson Plaza."),
  component: SearchRoute,
});

function SearchRoute() {
  return <MarketplaceLayout><ProductCatalogPage title="Search Results" description="Search products across stores at Robinson Plaza." /></MarketplaceLayout>;
}