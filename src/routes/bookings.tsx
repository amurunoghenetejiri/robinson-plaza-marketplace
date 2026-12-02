import { createFileRoute } from "@tanstack/react-router";
import { MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { BookingsPage } from "@/components/marketplace/repair-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/bookings")({
  head: () => pageMetadata("My Bookings | Robinson Plaza", "Track your repair bookings."),
  component: () => (
    <MarketplaceLayout>
      <BookingsPage />
    </MarketplaceLayout>
  ),
});
