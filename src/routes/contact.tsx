import { createFileRoute } from "@tanstack/react-router";

import { InformationPage, MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/contact")({
  head: () => pageMetadata("Contact Robinson Plaza", "Find Robinson Plaza in Warri, Delta State."),
  component: () => <MarketplaceLayout><InformationPage kind="contact" /></MarketplaceLayout>,
});