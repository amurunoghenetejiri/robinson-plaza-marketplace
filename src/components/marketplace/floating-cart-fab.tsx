import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";

import { useMarketplace } from "@/components/marketplace/marketplace-provider";

export function FloatingCartFab() {
  const { cartCount } = useMarketplace();

  return (
    <Link
      to="/cart"
      aria-label={`Open cart${cartCount > 0 ? ` (${cartCount} items)` : ""}`}
      className="floating-cart-fab"
    >
      <ShoppingCart aria-hidden="true" />
      {cartCount > 0 && <span className="floating-cart-badge">{cartCount > 99 ? "99+" : cartCount}</span>}
    </Link>
  );
}
