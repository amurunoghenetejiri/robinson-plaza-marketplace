import { getStoreBySlug, getStoreProducts, type MarketplaceProduct, type MarketplaceStore } from "@/lib/marketplace-data";

export type SellerOrderStatus = "new" | "processing" | "ready" | "shipped" | "delivered" | "cancelled";

export interface SellerOrder {
  id: string;
  productName: string;
  productImage: string;
  customer: string;
  amount: number;
  status: SellerOrderStatus;
  date: string;
}

export interface SellerStats {
  totalProducts: number;
  totalOrders: number;
  totalSales: number;
  rating: number;
}

const SALES_SERIES: Record<string, { label: string; value: number }[]> = {
  "30d": [
    { label: "Mar 1", value: 120000 },
    { label: "Mar 5", value: 180000 },
    { label: "Mar 10", value: 150000 },
    { label: "Mar 15", value: 220000 },
    { label: "Mar 20", value: 190000 },
    { label: "Mar 25", value: 260000 },
    { label: "Mar 30", value: 320000 },
    { label: "Apr 4", value: 280000 },
    { label: "Apr 9", value: 300000 },
    { label: "Apr 14", value: 250000 },
    { label: "Apr 19", value: 310000 },
    { label: "Apr 24", value: 320000 },
  ],
  "7d": [
    { label: "Mon", value: 45000 },
    { label: "Tue", value: 62000 },
    { label: "Wed", value: 51000 },
    { label: "Thu", value: 78000 },
    { label: "Fri", value: 90000 },
    { label: "Sat", value: 110000 },
    { label: "Sun", value: 85000 },
  ],
};

export function getSellerStore(slug: string): MarketplaceStore | undefined {
  return getStoreBySlug(slug);
}

export function getSellerStats(store: MarketplaceStore): SellerStats {
  const products = getStoreProducts(store.id);
  return {
    totalProducts: Math.max(products.length, store.productCount || products.length),
    totalOrders: Math.round(store.reviews * 0.4),
    totalSales: Math.round(store.reviews * 4200),
    rating: store.rating,
  };
}

export function getSellerSalesSeries(range: "7d" | "30d" = "30d") {
  return SALES_SERIES[range] ?? SALES_SERIES["30d"];
}

export function getSellerOrders(store: MarketplaceStore): SellerOrder[] {
  const products = getStoreProducts(store.id).slice(0, 6);
  const names = ["Chidi Okafor", "Amaka Nwosu", "Tunde Bello", "Blessing Eze", "Ibrahim Musa", "Ruth S."];
  const statuses: SellerOrderStatus[] = ["new", "processing", "delivered", "shipped", "ready", "new"];
  if (products.length === 0) {
    return [
      {
        id: "ORD-1001",
        productName: "Sample product",
        productImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=200&q=80",
        customer: names[0] ?? "Customer",
        amount: 45000,
        status: "new",
        date: "2026-04-24",
      },
    ];
  }
  return products.map((p, i) => ({
    id: `ORD-${1200 + i}`,
    productName: p.name,
    productImage: p.image,
    customer: names[i % names.length] ?? "Customer",
    amount: p.price,
    status: statuses[i % statuses.length] ?? "new",
    date: `2026-04-${String(20 + (i % 8)).padStart(2, "0")}`,
  }));
}

export function formatNairaShort(amount: number) {
  if (amount >= 1_000_000) return `₦${(amount / 1_000_000).toFixed(2)}M`;
  if (amount >= 1_000) return `₦${Math.round(amount / 1000)}k`;
  return `₦${amount.toLocaleString()}`;
}

const PRODUCTS_KEY = "rp-seller-products-v1";

export function loadSellerExtraProducts(storeId: string): MarketplaceProduct[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (!raw) return [];
    const all = JSON.parse(raw) as MarketplaceProduct[];
    return all.filter((p) => p.storeId === storeId);
  } catch {
    return [];
  }
}

export function saveSellerProduct(product: MarketplaceProduct) {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    const all: MarketplaceProduct[] = raw ? JSON.parse(raw) : [];
    const idx = all.findIndex((p) => p.id === product.id);
    if (idx >= 0) all[idx] = product;
    else all.unshift(product);
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
}

export function deleteSellerProduct(productId: string) {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (!raw) return;
    const all: MarketplaceProduct[] = JSON.parse(raw);
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(all.filter((p) => p.id !== productId)));
  } catch {
    /* ignore */
  }
}

export function getAllSellerProducts(storeId: string): MarketplaceProduct[] {
  const base = getStoreProducts(storeId);
  const extra = typeof window !== "undefined" ? loadSellerExtraProducts(storeId) : [];
  const ids = new Set(extra.map((p) => p.id));
  return [...extra, ...base.filter((p) => !ids.has(p.id))];
}
