import { createFileRoute } from "@tanstack/react-router";

import { MarketplaceLayout, ProductCatalogPage } from "@/components/marketplace/marketplace-ui";
import { products } from "@/lib/marketplace-data";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/electronics")({
  head: () => pageMetadata("Electronics | Robinson Plaza", "Browse electronics from Robinson Plaza stores in Warri."),
  component: ElectronicsRoute,
});

function ElectronicsRoute() {
  const electronics = products.filter((product) => ["phones", "laptops", "desktops", "accessories", "gaming", "appliances"].includes(product.category));
  return <MarketplaceLayout><ProductCatalogPage description="Phones, computers, gadgets and more from stores at Robinson Plaza." productList={electronics} title="Electronics" /></MarketplaceLayout>;
}