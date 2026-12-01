import { createFileRoute } from "@tanstack/react-router";

import { CollectionPage, MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/collections/$collection")({
  head: ({ params }) => {
    const labels: Record<string, string> = { "new-arrivals": "New Arrivals", "best-sellers": "Best Sellers", recommended: "Recommended Products", "near-you": "Products Near You", deals: "Deals and Discounts", "flash-sales": "Flash Sales", "uk-used": "UK Used Products", secondhand: "Secondhand Products", trending: "Trending Products" };
    const title = labels[params.collection] ?? "Product Collection";
    return pageMetadata(`${title} | Robinson Plaza`, `Explore ${title.toLowerCase()} at Robinson Plaza in Warri.`);
  },
  component: CollectionRoute,
});

function CollectionRoute() {
  const { collection } = Route.useParams();
  return <MarketplaceLayout><CollectionPage collection={collection} /></MarketplaceLayout>;
}