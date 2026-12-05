import {
  getStoreBySlug,
  getStoreProducts,
  type MarketplaceProduct,
  type MarketplaceStore,
} from "@/lib/marketplace-data";
import {
  createProduct,
  deleteProduct as apiDeleteProduct,
  fetchShopOrders,
  fetchShopProducts,
  resolveShopUuid,
  updateOrderStatus as apiUpdateOrderStatus,
  updateProduct,
  uploadProductImage,
} from "@/lib/catalog-api";

export type SellerOrderStatus = "new" | "processing" | "ready" | "shipped" | "delivered" | "cancelled";

export interface SellerOrder {
  id: string;
  productName: string;
  productImage: string;
  customer: string;
  phone?: string;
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

const PRODUCTS_KEY = "rp-seller-products-v1";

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
        productImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=200&q=60",
        customer: "Sample Customer",
        amount: 85000,
        status: "new",
        date: new Date().toISOString().slice(0, 10),
      },
    ];
  }
  return products.map((p, i) => ({
    id: `ORD-${1000 + i}`,
    productName: p.name,
    productImage: p.image,
    customer: names[i % names.length],
    amount: p.price,
    status: statuses[i % statuses.length],
    date: new Date(Date.now() - i * 86400000).toISOString().slice(0, 10),
  }));
}

/** Live orders from Supabase when available */
export async function getSellerOrdersLive(store: MarketplaceStore): Promise<SellerOrder[]> {
  const uuid = await resolveShopUuid(store);
  if (!uuid) return getSellerOrders(store);
  const rows = await fetchShopOrders(uuid);
  if (!rows.length) return getSellerOrders(store);
  return rows.map((row: Record<string, unknown>) => ({
    id: String(row.id),
    productName: String(row.product_name || "Product"),
    productImage: "",
    customer: String(row.customer_name || "Customer"),
    phone: row.customer_phone ? String(row.customer_phone) : undefined,
    amount: Number(row.amount_ngn) || 0,
    status: (row.status as SellerOrderStatus) || "new",
    date: String(row.created_at || "").slice(0, 10),
  }));
}

export function formatNairaShort(amount: number) {
  if (amount >= 1_000_000) return `₦${(amount / 1_000_000).toFixed(2)}M`;
  if (amount >= 1_000) return `₦${Math.round(amount / 1000)}k`;
  return `₦${amount.toLocaleString()}`;
}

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
    localStorage.setItem(
      PRODUCTS_KEY,
      JSON.stringify(all.filter((p) => p.id !== productId)),
    );
  } catch {
    /* ignore */
  }
  // Also attempt remote delete
  void apiDeleteProduct(productId);
}

export function getAllSellerProducts(storeId: string): MarketplaceProduct[] {
  const base = getStoreProducts(storeId);
  const extra = loadSellerExtraProducts(storeId);
  const map = new Map<string, MarketplaceProduct>();
  for (const p of base) map.set(p.id, p);
  for (const p of extra) map.set(p.id, p);
  return Array.from(map.values());
}

/** Live list from Supabase + local extras */
export async function getAllSellerProductsLive(
  store: MarketplaceStore,
): Promise<MarketplaceProduct[]> {
  const uuid = (await resolveShopUuid(store)) || store.id;
  const live = await fetchShopProducts(uuid);
  const local = loadSellerExtraProducts(store.id);
  const map = new Map<string, MarketplaceProduct>();
  for (const p of getStoreProducts(store.id)) map.set(p.id, p);
  for (const p of local) map.set(p.id, p);
  for (const p of live) map.set(p.id, p);
  return Array.from(map.values());
}

/**
 * Publish product: upload images to Storage when File objects are provided,
 * insert into public.products, and mirror to localStorage for offline demo.
 */
export async function publishSellerProduct(opts: {
  store: MarketplaceStore;
  product: MarketplaceProduct & {
    stock?: number;
    tags?: string[];
    specs?: Record<string, string>;
    description?: string;
  };
  imageFiles?: File[];
}): Promise<MarketplaceProduct> {
  const { store, product, imageFiles } = opts;
  const uuid = (await resolveShopUuid(store)) || store.id;

  let images = product.images?.length ? [...product.images] : product.image ? [product.image] : [];

  if (imageFiles && imageFiles.length > 0) {
    const uploaded: string[] = [];
    for (const file of imageFiles) {
      const url = await uploadProductImage(file, uuid);
      if (url) uploaded.push(url);
    }
    if (uploaded.length) images = uploaded;
  }

  // Prefer real DB insert when UUID is valid
  if (/^[0-9a-f-]{36}$/i.test(uuid)) {
    const created = await createProduct({
      shopId: uuid,
      name: product.name,
      brand: product.brand,
      category: product.category,
      condition: product.condition,
      price: product.price,
      oldPrice: product.oldPrice,
      negotiable: product.negotiable,
      stock: product.stock ?? 0,
      images,
      tags: product.tags,
      specs: product.specs,
      description: product.description,
      videoUrl: product.video,
    });
    if (created) {
      saveSellerProduct(created);
      return created;
    }
  }

  // Fallback local-only
  const localProduct: MarketplaceProduct = {
    ...product,
    image: images[0] || product.image,
    images,
    storeId: store.id,
  };
  saveSellerProduct(localProduct);
  return localProduct;
}

export async function setSellerOrderStatus(
  orderId: string,
  status: SellerOrderStatus,
): Promise<boolean> {
  if (orderId.startsWith("ORD-")) return true; // demo order
  return apiUpdateOrderStatus(orderId, status);
}

export async function toggleProductActive(
  productId: string,
  isActive: boolean,
): Promise<boolean> {
  return updateProduct(productId, { isActive, isDraft: !isActive });
}

export { uploadProductImage };
