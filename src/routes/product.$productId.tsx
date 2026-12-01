import { createFileRoute } from "@tanstack/react-router";

import { MarketplaceLayout, ProductDetailPage } from "@/components/marketplace/marketplace-ui";
import { getProduct } from "@/lib/marketplace-data";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/product/$productId")({
  head: ({ params }) => {
    const product = getProduct(params.productId);
    return pageMetadata(product ? `${product.name} | Robinson Plaza` : "Product | Robinson Plaza", product ? `${product.name}, listed at Robinson Plaza in Warri.` : "Browse product listings at Robinson Plaza.");
  },
  component: ProductRoute,
});

function ProductRoute() {
  const { productId } = Route.useParams();
  return <MarketplaceLayout><ProductDetailPage productId={productId} /></MarketplaceLayout>;
}