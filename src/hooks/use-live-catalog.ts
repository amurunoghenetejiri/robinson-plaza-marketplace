import { useEffect, useState } from "react";
import type { MarketplaceProduct } from "@/lib/marketplace-data";
import { products as seedProducts } from "@/lib/marketplace-data";
import { getHybridProducts } from "@/lib/catalog-api";

/**
 * Live hybrid catalog: seed products + Supabase products.
 * Refreshes on mount and when `refreshKey` changes.
 */
export function useLiveCatalog(refreshKey = 0) {
  const [items, setItems] = useState<MarketplaceProduct[]>(seedProducts);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getHybridProducts()
      .then((list) => {
        if (!cancelled) {
          setItems(list);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load catalog");
          setItems(seedProducts);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  return { products: items, loading, error };
}
