import { createFileRoute } from "@tanstack/react-router";
import { MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { TrackRepairPage } from "@/components/marketplace/repair-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/repairs/track/$id")({
  head: ({ params }) => pageMetadata(`Booking ${params.id} | Robinson Plaza`, "Track your repair booking."),
  component: () => {
    const { id } = Route.useParams();
    return (
      <MarketplaceLayout>
        <TrackRepairPage id={id} />
      </MarketplaceLayout>
    );
  },
});
