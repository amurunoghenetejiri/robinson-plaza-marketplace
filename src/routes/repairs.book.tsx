import { createFileRoute } from "@tanstack/react-router";
import { MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { BookRepairPage } from "@/components/marketplace/repair-ui";
import { pageMetadata } from "@/lib/route-metadata";

type BookSearch = { repairer?: string };

export const Route = createFileRoute("/repairs/book")({
  validateSearch: (search: Record<string, unknown>): BookSearch => ({
    ...(typeof search["repairer"] === "string" ? { repairer: search["repairer"] } : {}),
  }),
  head: () => pageMetadata("Book Repair | Robinson Plaza", "Book a device repair at Robinson Plaza."),
  component: BookRoute,
});

function BookRoute() {
  const { repairer } = Route.useSearch();
  return (
    <MarketplaceLayout>
      <BookRepairPage {...(repairer ? { presetRepairer: repairer } : {})} />
    </MarketplaceLayout>
  );
}
