import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import type { MarketplaceProduct } from "@/lib/marketplace-data";

interface MarketplaceContextValue {
  cart: Record<string, number>;
  cartCount: number;
  searchQuery: string;
  searchHistory: string[];
  wishlist: string[];
  addToCart: (product: MarketplaceProduct, quantity?: number) => void;
  setCartQuantity: (productId: string, quantity: number) => void;
  setSearchQuery: (query: string) => void;
  toggleWishlist: (productId: string) => void;
  rememberSearch: (query: string) => void;
}

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  const addToCart = useCallback((product: MarketplaceProduct, quantity = 1) => {
    setCart((current) => ({
      ...current,
      [product.id]: (current[product.id] ?? 0) + quantity,
    }));
  }, []);

  const setCartQuantity = useCallback((productId: string, quantity: number) => {
    setCart((current) => {
      if (quantity <= 0) {
        const next = { ...current };
        delete next[productId];
        return next;
      }
      return { ...current, [productId]: quantity };
    });
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((current) =>
      current.includes(productId)
        ? current.filter((savedId) => savedId !== productId)
        : [...current, productId],
    );
  }, []);

  const rememberSearch = useCallback((query: string) => {
    const normalized = query.trim();
    if (!normalized) return;
    setSearchHistory((current) => [normalized, ...current.filter((item) => item !== normalized)].slice(0, 5));
  }, []);

  const cartCount = useMemo(
    () => Object.values(cart).reduce((total, quantity) => total + quantity, 0),
    [cart],
  );

  const value = useMemo(
    () => ({ cart, cartCount, searchQuery, searchHistory, wishlist, addToCart, setCartQuantity, setSearchQuery, toggleWishlist, rememberSearch }),
    [cart, cartCount, searchQuery, searchHistory, wishlist, addToCart, setCartQuantity, toggleWishlist, rememberSearch],
  );

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
}

export function useMarketplace(): MarketplaceContextValue {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error("useMarketplace must be used inside MarketplaceProvider");
  }
  return context;
}