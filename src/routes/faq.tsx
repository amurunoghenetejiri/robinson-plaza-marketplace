import { createFileRoute } from "@tanstack/react-router";

import { MarketplaceLayout } from "@/components/marketplace/marketplace-ui";
import { pageMetadata } from "@/lib/route-metadata";

const questions = [
  ["How do I find a product?", "Search by product, brand or store, or browse a category and refine the results with filters."],
  ["Can I save products?", "Yes. Select the heart on a product card to add it to your wishlist for this browsing session."],
  ["Can I place an order?", "Checkout and payment are not active in this Phase 1 storefront. The cart is a local browsing preview."],
  ["Are the prices current?", "The product catalogue is sample data. Confirm current price and availability with the store before purchase."],
];

export const Route = createFileRoute("/faq")({
  head: () => pageMetadata("Frequently Asked Questions | Robinson Plaza", "Answers to common questions about browsing the Robinson Plaza marketplace."),
  component: FaqRoute,
});

function FaqRoute() {
  return <MarketplaceLayout><div className="information-page"><p className="eyebrow">Help centre</p><h1>Frequently Asked Questions</h1><p className="information-intro">Helpful answers about browsing products and stores at Robinson Plaza.</p><div className="information-sections">{questions.map(([question, answer]) => <section key={question}><h2>{question}</h2><p>{answer}</p></section>)}</div></div></MarketplaceLayout>;
}