import { createFileRoute } from "@tanstack/react-router";

import { MarketplaceLayout, ProductCatalogPage } from "@/components/marketplace/marketplace-ui";
import { categories } from "@/lib/marketplace-data";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/category/$category")({
  head: ({ params }) => {
    const category = categories.find((item) => item.slug === params.category);
    const title = category?.label ?? "Category";
    return pageMetadata(`${title} | Robinson Plaza`, `Browse ${title.toLowerCase()} products from stores at Robinson Plaza.`);
  },
  component: CategoryRoute,
});

function CategoryRoute() {
  const { category: categorySlug } = Route.useParams();
  const category = categories.find((item) => item.slug === categorySlug);
  return <MarketplaceLayout><ProductCatalogPage title={category?.label ?? "Category"} description={category ? `Browse ${category.label.toLowerCase()} from stores at Robinson Plaza.` : "Browse products from stores at Robinson Plaza."} initialFilters={{ category: categorySlug }} /></MarketplaceLayout>;
}