import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { MarketplaceProduct } from "@/lib/marketplace-data";

interface MarketplaceContextValue {
  cart: Record<string, number>;
  cartCount: number;
  searchQuery: string;
  searchHistory: string[];
  wishlist: string[];
  /** Snapshot of products added to cart so cart page can render even if catalogue changes */
  cartProducts: Record<string, MarketplaceProduct>;
  addToCart: (product: MarketplaceProduct, quantity?: number) => void;
  setCartQuantity: (productId: string, quantity: number) => void;
  setSearchQuery: (query: string) => void;
  toggleWishlist: (productId: string) => void;
  rememberSearch: (query: string) => void;
  getCartProduct: (productId: string) => MarketplaceProduct | undefined;
}

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

const CART_KEY = "rp-cart-v1";
const CART_PRODUCTS_KEY = "rp-cart-products-v1";
const WISHLIST_KEY = "rp-wishlist-v1";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartProducts, setCartProducts] = useState<Record<string, MarketplaceProduct>>({});
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCart(readJson(CART_KEY, {}));
    setCartProducts(readJson(CART_PRODUCTS_KEY, {}));
    setWishlist(readJson(WISHLIST_KEY, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      localStorage.setItem(CART_PRODUCTS_KEY, JSON.stringify(cartProducts));
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      /* ignore quota */
    }
  }, [cart, cartProducts, wishlist, hydrated]);

  const addToCart = useCallback((product: MarketplaceProduct, quantity = 1) => {
    if (!product?.id) return;
    setCart((current) => ({
      ...current,
      [product.id]: (current[product.id] ?? 0) + quantity,
    }));
    setCartProducts((current) => ({
      ...current,
      [product.id]: product,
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
    if (quantity <= 0) {
      setCartProducts((current) => {
        const next = { ...current };
        delete next[productId];
        return next;
      });
    }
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

  const getCartProduct = useCallback(
    (productId: string) => cartProducts[productId],
    [cartProducts],
  );

  const cartCount = useMemo(
    () => Object.values(cart).reduce((total, quantity) => total + quantity, 0),
    [cart],
  );

  const value = useMemo(
    () => ({
      cart,
      cartCount,
      searchQuery,
      searchHistory,
      wishlist,
      cartProducts,
      addToCart,
      setCartQuantity,
      setSearchQuery,
      toggleWishlist,
      rememberSearch,
      getCartProduct,
    }),
    [
      cart,
      cartCount,
      searchQuery,
      searchHistory,
      wishlist,
      cartProducts,
      addToCart,
      setCartQuantity,
      toggleWishlist,
      rememberSearch,
      getCartProduct,
    ],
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
