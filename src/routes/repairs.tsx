import { createFileRoute } from "@tanstack/react-router";
import { MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { RepairsHomePage } from "@/components/marketplace/repair-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/repairs")({
  head: () => pageMetadata("Repairs | Robinson Plaza", "Book phone and laptop repairs at Robinson Plaza, Warri."),
  component: () => (
    <MarketplaceLayout>
      <RepairsHomePage />
    </MarketplaceLayout>
  ),
});
