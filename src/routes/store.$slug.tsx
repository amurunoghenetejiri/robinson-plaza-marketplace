import { createFileRoute } from "@tanstack/react-router";

import { StorefrontPage } from "@/components/marketplace/marketplace-ui";
import { stores } from "@/lib/marketplace-data";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/store/$slug")({
  head: ({ params }) => {
    const store = stores.find((item) => item.slug === params.slug);
    return pageMetadata(
      store ? `${store.name} | Robinson Plaza` : "Store | Robinson Plaza",
      store
        ? `${store.description} Browse products from ${store.name} at Robinson Plaza.`
        : "Browse stores at Robinson Plaza in Warri.",
    );
  },
  component: StoreRoute,
});

function StoreRoute() {
  const { slug } = Route.useParams();
  // Immersive store experience (no plaza category chrome)
  return <StorefrontPage storeSlug={slug} />;
}
