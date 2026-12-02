import { createFileRoute } from "@tanstack/react-router";
import { SellerDashboardPage } from "@/components/seller/seller-dashboard";
import { stores } from "@/lib/marketplace-data";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/seller/$slug")({
  head: ({ params }) => {
    const store = stores.find((s) => s.slug === params.slug);
    return pageMetadata(
      store ? `${store.name} Dashboard | Robinson Plaza` : "Store Dashboard | Robinson Plaza",
      "Manage your Robinson Plaza store products, orders and settings.",
    );
  },
  component: () => {
    const { slug } = Route.useParams();
    return <SellerDashboardPage storeSlug={slug} />;
  },
});
