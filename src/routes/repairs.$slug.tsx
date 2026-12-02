import { createFileRoute } from "@tanstack/react-router";
import { MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { RepairerProfilePage } from "@/components/marketplace/repair-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/repairs/$slug")({
  head: ({ params }) =>
    pageMetadata(`${params.slug} | Repairs | Robinson Plaza`, "Repairer profile at Robinson Plaza."),
  component: () => {
    const { slug } = Route.useParams();
    return (
      <MarketplaceLayout>
        <RepairerProfilePage slug={slug} />
      </MarketplaceLayout>
    );
  },
});
