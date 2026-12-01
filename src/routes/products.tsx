import { createFileRoute } from "@tanstack/react-router";

import { MarketplaceLayout, ProductCatalogPage } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/products")({
  head: () => pageMetadata("All Products | Robinson Plaza", "Browse products from stores at Robinson Plaza in Warri."),
  component: ProductsRoute,
});

function ProductsRoute() {
  return <MarketplaceLayout><ProductCatalogPage /></MarketplaceLayout>;
}