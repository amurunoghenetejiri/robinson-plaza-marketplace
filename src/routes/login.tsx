import { createFileRoute } from "@tanstack/react-router";
import { LoginPage, MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/login")({
  head: () => pageMetadata("Log in | Robinson Plaza", "Log in to your Robinson Plaza account."),
  component: () => (
    <MarketplaceLayout>
      <LoginPage />
    </MarketplaceLayout>
  ),
});
