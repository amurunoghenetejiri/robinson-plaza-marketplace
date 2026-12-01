import { createFileRoute } from "@tanstack/react-router";

import { InformationPage, MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/about")({
  head: () => pageMetadata("About Robinson Plaza", "Learn about the Robinson Plaza marketplace in Warri, Delta State."),
  component: () => <MarketplaceLayout><InformationPage kind="about" /></MarketplaceLayout>,
});