import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";

import { useMarketplace } from "@/components/marketplace/marketplace-provider";

interface FlyEventDetail {
  image: string;
  x: number;
  y: number;
}

export function FloatingCartFab() {
  const { cartCount } = useMarketplace();
  const fabRef = useRef<HTMLAnchorElement>(null);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const onFly = (event: Event) => {
      const detail = (event as CustomEvent<FlyEventDetail>).detail;
      if (!detail || !fabRef.current) return;

      const fabRect = fabRef.current.getBoundingClientRect();
      const targetX = fabRect.left + fabRect.width / 2;
      const targetY = fabRect.top + fabRect.height / 2;

      const flyer = document.createElement("img");
      flyer.src = detail.image;
      flyer.alt = "";
      flyer.className = "rp-fly-item";
      flyer.style.left = `${detail.x - 22}px`;
      flyer.style.top = `${detail.y - 22}px`;
      document.body.appendChild(flyer);

      requestAnimationFrame(() => {
        flyer.style.transform = `translate(${targetX - detail.x}px, ${targetY - detail.y}px) scale(0.25)`;
        flyer.style.opacity = "0.15";
      });

      window.setTimeout(() => {
        flyer.remove();
        setPulse(true);
        window.setTimeout(() => setPulse(false), 420);
      }, 620);
    };

    window.addEventListener("rp-fly-to-cart", onFly);
    return () => window.removeEventListener("rp-fly-to-cart", onFly);
  }, []);

  return (
    <Link
      ref={fabRef}
      to="/cart"
      aria-label={`Open cart${cartCount > 0 ? ` (${cartCount} items)` : ""}`}
      className={`floating-cart-fab${pulse ? " is-pulse" : ""}`}
    >
      <ShoppingCart aria-hidden="true" />
      {cartCount > 0 && <span className="floating-cart-badge">{cartCount > 99 ? "99+" : cartCount}</span>}
    </Link>
  );
}
