/**
 * Robinson Plaza — Live catalog API (Supabase hybrid layer)
 * Merges database products/shops with the static seed catalog so
 * seller-created items appear instantly on the customer storefront.
 */
import { supabase } from "@/integrations/supabase/client";
import type { MarketplaceCondition, MarketplaceProduct, MarketplaceStore } from "@/lib/marketplace-data";
import { products as seedProducts, stores as seedStores } from "@/lib/marketplace-data";

export type DbProductRow = {
  id: string;
  shop_id: string;
  name: string;
  slug?: string | null;
  brand?: string | null;
  category?: string | null;
  condition?: string | null;
  price_ngn: number;
  compare_at_ngn?: number | null;
  negotiable?: boolean | null;
  stock?: number | null;
  image_url?: string | null;
  images?: string[] | null;
  rating?: number | null;
  reviews?: number | null;
  views?: number | null;
  is_featured?: boolean | null;
  is_active?: boolean | null;
  is_draft?: boolean | null;
  specs?: Record<string, string> | null;
  tags?: string[] | null;
  video_url?: string | null;
  warranty?: string | null;
  features?: string[] | null;
  description?: string | null;
  created_at?: string | null;
};

export type DbShopRow = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  category?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  address?: string | null;
  logo_url?: string | null;
  banner_url?: string | null;
  cover_url?: string | null;
  shop_number?: string | null;
  is_verified?: boolean | null;
  is_active?: boolean | null;
  rating?: number | null;
  delivery_fee_ngn?: number | null;
  delivery_eta?: string | null;
  opening_hours?: string | null;
};

function normalizeCondition(value?: string | null): MarketplaceCondition {
  const v = (value || "New").trim();
  if (v === "UK Used") return "UK Used";
  if (v === "Secondhand") return "Secondhand";
  if (v === "Brand New") return "New";
  return "New";
}

function discountFromPrices(price: number, oldPrice?: number | null): number | undefined {
  if (!oldPrice || oldPrice <= price) return undefined;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

/** Map a database product row into the frontend MarketplaceProduct shape */
export function mapDbProduct(row: DbProductRow, shopSlugFallback?: string): MarketplaceProduct & {
  stock?: number;
  tags?: string[];
  specs?: Record<string, string>;
  warranty?: string;
  description?: string;
  shopSlug?: string;
} {
  const price = Number(row.price_ngn) || 0;
  const oldPrice = row.compare_at_ngn != null ? Number(row.compare_at_ngn) : undefined;
  const gallery = Array.isArray(row.images) && row.images.length > 0
    ? row.images.filter(Boolean)
    : row.image_url
      ? [row.image_url]
      : [];
  const disc = discountFromPrices(price, oldPrice);

  return {
    id: row.id,
    name: row.name,
    brand: row.brand || "Generic",
    category: (row.category || "phones").toLowerCase(),
    price,
    ...(oldPrice != null ? { oldPrice } : {}),
    ...(disc != null ? { discount: disc } : {}),
    negotiable: Boolean(row.negotiable),
    rating: Number(row.rating ?? 4.8),
    reviews: Number(row.reviews ?? 0),
    storeId: row.shop_id,
    condition: normalizeCondition(row.condition),
    image: gallery[0] || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    images: gallery,
    newlyAdded: true,
    bestSeller: Boolean(row.is_featured),
    views: Number(row.views ?? 0),
    ...(row.video_url ? { video: row.video_url } : {}),
    stock: Number(row.stock ?? 0),
    tags: row.tags || [],
    specs: (row.specs as Record<string, string>) || {},
    ...(row.warranty ? { warranty: row.warranty } : {}),
    ...(row.description ? { description: row.description } : {}),
    ...(shopSlugFallback ? { shopSlug: shopSlugFallback } : {}),
  };
}

/** Fetch all active (non-draft) products from Supabase */
export async function fetchLiveProducts(): Promise<MarketplaceProduct[]> {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*, shops!inner(slug, name, is_active)")
      .eq("is_active", true)
      .eq("is_draft", false)
      .eq("shops.is_active", true)
      .order("created_at", { ascending: false });

    if (error) {
      console.warn("[catalog-api] fetchLiveProducts:", error.message);
      return [];
    }

    return (data || []).map((row: DbProductRow & { shops?: { slug?: string } }) =>
      mapDbProduct(row, row.shops?.slug),
    );
  } catch (err) {
    console.warn("[catalog-api] fetchLiveProducts failed", err);
    return [];
  }
}

/** Fetch products for one shop by UUID or slug */
export async function fetchShopProducts(shopIdOrSlug: string): Promise<MarketplaceProduct[]> {
  try {
    let shopId = shopIdOrSlug;

    // Resolve slug → id when needed
    if (!/^[0-9a-f-]{36}$/i.test(shopIdOrSlug)) {
      const { data: shop } = await supabase
        .from("shops")
        .select("id")
        .eq("slug", shopIdOrSlug)
        .maybeSingle();
      if (!shop?.id) return [];
      shopId = shop.id;
    }

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("shop_id", shopId)
      .order("created_at", { ascending: false });

    if (error) {
      console.warn("[catalog-api] fetchShopProducts:", error.message);
      return [];
    }

    return (data || []).map((row: DbProductRow) => mapDbProduct(row));
  } catch (err) {
    console.warn("[catalog-api] fetchShopProducts failed", err);
    return [];
  }
}

/** Merge seed + live products (live wins on same id) */
export function mergeCatalog(
  seed: MarketplaceProduct[],
  live: MarketplaceProduct[],
): MarketplaceProduct[] {
  const map = new Map<string, MarketplaceProduct>();
  for (const p of seed) map.set(p.id, p);
  for (const p of live) map.set(p.id, p);
  // Also surface live products that aren't in seed at the front
  const liveIds = new Set(live.map((p) => p.id));
  const seedOnly = seed.filter((p) => !liveIds.has(p.id));
  return [...live, ...seedOnly];
}

/** Hybrid catalog used by homepage / search / products */
export async function getHybridProducts(): Promise<MarketplaceProduct[]> {
  const live = await fetchLiveProducts();
  return mergeCatalog(seedProducts, live);
}

/** Upload image file to Supabase Storage and return public URL */
export async function uploadProductImage(
  file: File,
  shopId: string,
): Promise<string | null> {
  try {
    const ext = file.name.split(".").pop() || "jpg";
    const path = `${shopId}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error } = await supabase.storage.from("product-images").upload(path, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type || "image/jpeg",
    });
    if (error) {
      console.warn("[catalog-api] uploadProductImage:", error.message);
      return null;
    }
    const { data } = supabase.storage.from("product-images").getPublicUrl(path);
    return data.publicUrl;
  } catch (err) {
    console.warn("[catalog-api] uploadProductImage failed", err);
    return null;
  }
}

export async function uploadStoreAsset(
  file: File,
  shopId: string,
  kind: "logo" | "banner",
): Promise<string | null> {
  try {
    const ext = file.name.split(".").pop() || "jpg";
    const path = `${shopId}/${kind}-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("store-assets").upload(path, file, {
      cacheControl: "3600",
      upsert: true,
      contentType: file.type || "image/jpeg",
    });
    if (error) {
      console.warn("[catalog-api] uploadStoreAsset:", error.message);
      return null;
    }
    const { data } = supabase.storage.from("store-assets").getPublicUrl(path);
    return data.publicUrl;
  } catch (err) {
    console.warn("[catalog-api] uploadStoreAsset failed", err);
    return null;
  }
}

export type CreateProductInput = {
  shopId: string;
  name: string;
  brand?: string;
  category: string;
  condition: MarketplaceCondition | "Brand New";
  price: number;
  oldPrice?: number;
  negotiable?: boolean;
  stock?: number;
  imageUrl?: string;
  images?: string[];
  tags?: string[];
  specs?: Record<string, string>;
  description?: string;
  videoUrl?: string;
  warranty?: string;
  features?: string[];
  isDraft?: boolean;
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

/** Insert a product for a shop — returns mapped product or null */
export async function createProduct(input: CreateProductInput): Promise<MarketplaceProduct | null> {
  const condition =
    input.condition === "Brand New" ? "New" : input.condition;
  const slug = `${slugify(input.name)}-${Date.now().toString(36)}`;
  const gallery = input.images?.length
    ? input.images
    : input.imageUrl
      ? [input.imageUrl]
      : [];

  const payload = {
    shop_id: input.shopId,
    name: input.name.trim(),
    slug,
    brand: input.brand || null,
    category: input.category,
    condition,
    price_ngn: Math.round(input.price),
    compare_at_ngn: input.oldPrice ? Math.round(input.oldPrice) : null,
    negotiable: Boolean(input.negotiable),
    stock: Math.max(0, input.stock ?? 0),
    image_url: gallery[0] || null,
    images: gallery,
    tags: input.tags || [],
    specs: input.specs || {},
    description: input.description || null,
    video_url: input.videoUrl || null,
    warranty: input.warranty || null,
    features: input.features || [],
    is_active: !input.isDraft,
    is_draft: Boolean(input.isDraft),
    is_featured: false,
    rating: 4.8,
    reviews: 0,
    views: 0,
  };

  const { data, error } = await supabase.from("products").insert(payload).select("*").single();
  if (error) {
    console.warn("[catalog-api] createProduct:", error.message);
    return null;
  }
  return mapDbProduct(data as DbProductRow);
}

export async function updateProduct(
  productId: string,
  patch: Partial<CreateProductInput> & { isActive?: boolean },
): Promise<boolean> {
  const row: Record<string, unknown> = {};
  if (patch.name !== undefined) row.name = patch.name.trim();
  if (patch.brand !== undefined) row.brand = patch.brand;
  if (patch.category !== undefined) row.category = patch.category;
  if (patch.condition !== undefined) {
    row.condition = patch.condition === "Brand New" ? "New" : patch.condition;
  }
  if (patch.price !== undefined) row.price_ngn = Math.round(patch.price);
  if (patch.oldPrice !== undefined) row.compare_at_ngn = Math.round(patch.oldPrice);
  if (patch.negotiable !== undefined) row.negotiable = patch.negotiable;
  if (patch.stock !== undefined) row.stock = Math.max(0, patch.stock);
  if (patch.imageUrl !== undefined) row.image_url = patch.imageUrl;
  if (patch.images !== undefined) {
    row.images = patch.images;
    if (patch.images[0]) row.image_url = patch.images[0];
  }
  if (patch.tags !== undefined) row.tags = patch.tags;
  if (patch.specs !== undefined) row.specs = patch.specs;
  if (patch.description !== undefined) row.description = patch.description;
  if (patch.videoUrl !== undefined) row.video_url = patch.videoUrl;
  if (patch.warranty !== undefined) row.warranty = patch.warranty;
  if (patch.features !== undefined) row.features = patch.features;
  if (patch.isDraft !== undefined) {
    row.is_draft = patch.isDraft;
    row.is_active = !patch.isDraft;
  }
  if (patch.isActive !== undefined) row.is_active = patch.isActive;

  const { error } = await supabase.from("products").update(row).eq("id", productId);
  if (error) {
    console.warn("[catalog-api] updateProduct:", error.message);
    return false;
  }
  return true;
}

export async function deleteProduct(productId: string): Promise<boolean> {
  const { error } = await supabase.from("products").delete().eq("id", productId);
  if (error) {
    console.warn("[catalog-api] deleteProduct:", error.message);
    return false;
  }
  return true;
}

export async function updateOrderStatus(
  orderId: string,
  status: "new" | "processing" | "ready" | "shipped" | "delivered" | "cancelled",
): Promise<boolean> {
  const { error } = await supabase
    .from("orders")
    .update({ status })
    .eq("id", orderId);
  if (error) {
    console.warn("[catalog-api] updateOrderStatus:", error.message);
    return false;
  }
  return true;
}

export async function fetchShopOrders(shopId: string) {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("shop_id", shopId)
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) {
    console.warn("[catalog-api] fetchShopOrders:", error.message);
    return [];
  }
  return data || [];
}

export async function updateShopSettings(
  shopId: string,
  patch: Partial<{
    name: string;
    description: string;
    phone: string;
    whatsapp: string;
    address: string;
    logo_url: string;
    banner_url: string;
    shop_number: string;
    delivery_fee_ngn: number;
    delivery_eta: string;
    opening_hours: string;
  }>,
): Promise<boolean> {
  const { error } = await supabase.from("shops").update(patch).eq("id", shopId);
  if (error) {
    console.warn("[catalog-api] updateShopSettings:", error.message);
    return false;
  }
  return true;
}

/** Resolve a frontend store (seed) to a DB shop UUID when possible */
export async function resolveShopUuid(store: MarketplaceStore): Promise<string | null> {
  // If the seed id is already a UUID, use it
  if (/^[0-9a-f-]{36}$/i.test(store.id)) return store.id;

  const { data } = await supabase
    .from("shops")
    .select("id")
    .eq("slug", store.slug)
    .maybeSingle();

  return data?.id ?? null;
}

/** Keep seed stores list available for navigation when DB is empty */
export function getSeedStores(): MarketplaceStore[] {
  return seedStores;
}
