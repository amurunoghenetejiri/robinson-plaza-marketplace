import { createFileRoute } from "@tanstack/react-router";
import { SignupPage, MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/signup")({
  head: () => pageMetadata("Sign up | Robinson Plaza", "Create your Robinson Plaza account."),
  component: () => (
    <MarketplaceLayout>
      <SignupPage />
    </MarketplaceLayout>
  ),
});
