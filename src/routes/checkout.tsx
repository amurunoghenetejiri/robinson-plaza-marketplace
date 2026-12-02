import { createFileRoute } from "@tanstack/react-router";
import { CheckoutPage, MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

export const Route = createFileRoute("/checkout")({
  head: () => pageMetadata("Checkout | Robinson Plaza", "Review your cart and complete your order at Robinson Plaza."),
  component: () => (
    <MarketplaceLayout>
      <CheckoutPage />
    </MarketplaceLayout>
  ),
});
