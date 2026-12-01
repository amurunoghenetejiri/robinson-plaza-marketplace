import { createFileRoute } from "@tanstack/react-router";

import { CartPage, MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/cart")({
  head: () => pageMetadata("Shopping Cart | Robinson Plaza", "Review your Robinson Plaza product selections."),
  component: CartRoute,
});

function CartRoute() {
  return <MarketplaceLayout><CartPage /></MarketplaceLayout>;
}