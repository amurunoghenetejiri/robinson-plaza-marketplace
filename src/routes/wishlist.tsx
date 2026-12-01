import { createFileRoute } from "@tanstack/react-router";

import { MarketplaceLayout, WishlistPage } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/wishlist")({
  head: () => pageMetadata("Wishlist | Robinson Plaza", "Review products saved from Robinson Plaza stores."),
  component: WishlistRoute,
});

function WishlistRoute() {
  return <MarketplaceLayout><WishlistPage /></MarketplaceLayout>;
}