import { createFileRoute } from "@tanstack/react-router";

import { AccountPage, MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/account")({
  head: () => pageMetadata("Account | Robinson Plaza", "Your wishlist, cart and account shortcuts for Robinson Plaza."),
  component: AccountRoute,
});

function AccountRoute() {
  return (
    <MarketplaceLayout>
      <AccountPage />
    </MarketplaceLayout>
  );
}
