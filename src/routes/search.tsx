import { createFileRoute } from "@tanstack/react-router";
import { MarketplaceLayout, ProductCatalogPage } from "@/components/marketplace/marketplace-ui";
import { useLiveCatalog } from "@/hooks/use-live-catalog";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/search")({
  head: () =>
    pageMetadata(
      "Search Products | Robinson Plaza",
      "Search products across stores at Robinson Plaza.",
    ),
  component: SearchRoute,
});

function SearchRoute() {
  const { products: liveProducts, loading } = useLiveCatalog();

  return (
    <MarketplaceLayout>
      <ProductCatalogPage
        title="Search Results"
        description={
          loading
            ? "Loading the latest products from Robinson Plaza stores…"
            : "Search products across stores at Robinson Plaza."
        }
        productList={liveProducts}
      />
    </MarketplaceLayout>
  );
}
