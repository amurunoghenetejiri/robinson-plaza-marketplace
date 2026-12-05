import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BadgeCheck,
  Bell,
  ChevronRight,
  CreditCard,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  MoreHorizontal,
  Package,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  Star,
  Store,
  Tag,
  Trash2,
  Upload,
  Users,
  Video,
  X,
  Pencil,
} from "lucide-react";

import { formatNaira, type MarketplaceProduct } from "@/lib/marketplace-data";
import { RedesignedProductsPanel, RedesignedAddProductPanel } from "@/components/seller/product-panels";
import {
  deleteSellerProduct,
  formatNairaShort,
  getAllSellerProducts,
  getAllSellerProductsLive,
  getSellerOrders,
  getSellerOrdersLive,
  getSellerSalesSeries,
  getSellerStats,
  getSellerStore,
  publishSellerProduct,
  saveSellerProduct,
  setSellerOrderStatus,
  type SellerOrder,
  type SellerOrderStatus,
} from "@/lib/seller-demo-data";

type SellerSection =
  | "dashboard"
  | "products"
  | "add-product"
  | "orders"
  | "customers"
  | "analytics"
  | "promotions"
  | "subscription"
  | "settings"
  | "support"
  | "notifications";

const NAV: { id: SellerSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "products", label: "My Products", icon: Package },
  { id: "add-product", label: "Add Product", icon: Plus },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "customers", label: "Customers", icon: Users },
  { id: "analytics", label: "Analytics", icon: Star },
  { id: "promotions", label: "Promotions", icon: Tag },
  { id: "subscription", label: "Subscription", icon: CreditCard },
  { id: "settings", label: "Store Settings", icon: Settings },
  { id: "support", label: "Support", icon: BadgeCheck },
  { id: "notifications", label: "Notifications", icon: Bell },
];

const CATEGORIES = [
  { value: "phones", label: "Phones" },
  { value: "laptops", label: "Laptops" },
  { value: "desktops", label: "Desktops" },
  { value: "tablets", label: "Tablets" },
  { value: "accessories", label: "Accessories" },
  { value: "gaming", label: "Gaming" },
];

function statusLabel(status: SellerOrderStatus) {
  const map: Record<SellerOrderStatus, string> = {
    new: "New",
    processing: "Processing",
    ready: "Ready",
    shipped: "Shipped",
    delivered: "Delivered",
    cancelled: "Cancelled",
  };
  return map[status];
}

export function SellerDashboardPage({ storeSlug }: { storeSlug: string }) {
  const store = getSellerStore(storeSlug);
  const [section, setSection] = useState<SellerSection>("dashboard");
  const [refreshKey, setRefreshKey] = useState(0);
  const [mobileMore, setMobileMore] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<MarketplaceProduct | null>(null);
  const [products, setProducts] = useState<MarketplaceProduct[]>([]);
  const [orders, setOrders] = useState<SellerOrder[]>([]);
  const [loadingLive, setLoadingLive] = useState(true);
  const navigate = useNavigate();

  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  useEffect(() => {
    if (!store) return;
    let cancelled = false;
    setLoadingLive(true);
    (async () => {
      try {
        const [liveProducts, liveOrders] = await Promise.all([
          getAllSellerProductsLive(store),
          getSellerOrdersLive(store),
        ]);
        if (!cancelled) {
          setProducts(liveProducts);
          setOrders(liveOrders);
        }
      } catch {
        if (!cancelled) {
          setProducts(getAllSellerProducts(store.id));
          setOrders(getSellerOrders(store));
        }
      } finally {
        if (!cancelled) setLoadingLive(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [store, refreshKey]);

  const stats = useMemo(() => {
    if (!store) {
      return { totalProducts: 0, totalOrders: 0, totalSales: 0, rating: 0, reviews: 0 };
    }
    const base = getSellerStats(store);
    const totalSales = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + o.amount, 0);
    return {
      totalProducts: products.length || base.totalProducts,
      totalOrders: orders.length || base.totalOrders,
      totalSales: totalSales || base.totalSales,
      rating: store.rating,
      reviews: store.reviews,
    };
  }, [store, products, orders]);

  if (!store) {
    return (
      <div className="seller-shell seller-empty">
        <h1>Store not found</h1>
        <p>This seller dashboard link is not valid.</p>
        <Link to="/stores">Back to stores</Link>
      </div>
    );
  }

  const go = (id: SellerSection) => {
    setSection(id);
    setMobileMore(false);
    setSidebarOpen(false);
  };

  const initials = store.initials || store.name.slice(0, 2).toUpperCase();
  const storeLogo = (store as { logo?: string; logoUrl?: string }).logo
    || (store as { logoUrl?: string }).logoUrl
    || undefined;

  return (
    <div className="seller-shell">
      <aside className={`seller-sidebar${sidebarOpen ? " is-open" : ""}`}>
        <div className="seller-sidebar-brand seller-sidebar-brand-v2">
          <div className="seller-sidebar-store">
            {storeLogo ? (
              <img src={storeLogo} alt="" className="seller-sidebar-logo" />
            ) : (
              <span className="seller-store-avatar">{initials}</span>
            )}
            <div>
              <strong>{store.name}</strong>
              <small>{store.verified ? "Verified · " : ""}Robinson Plaza, Warri</small>
            </div>
          </div>
          <button className="seller-sidebar-close" onClick={() => setSidebarOpen(false)} type="button" aria-label="Close menu">
            <X />
          </button>
        </div>
        <div className="seller-store-chip seller-store-chip-hidden">
          <span className="seller-store-avatar">{initials}</span>
          <div>
            <strong>{store.name}</strong>
            <small>{store.verified ? "Verified store" : "Store"} · {store.location}</small>
          </div>
        </div>

        <nav className="seller-nav" aria-label="Seller navigation">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={section === item.id ? "is-active" : undefined}
                onClick={() => go(item.id)}
                type="button"
              >
                <Icon />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <button className="seller-logout" onClick={() => navigate({ to: `/store/${store.slug}` })} type="button">
          <ExternalLink />
          <span>View public store</span>
        </button>
        <button className="seller-logout" onClick={() => navigate({ to: "/" })} type="button">
          <LogOut />
          <span>Exit dashboard</span>
        </button>
      </aside>

      <div className="seller-main">
        <header className="seller-topbar seller-topbar-v2">
          <button className="seller-menu-btn" onClick={() => setSidebarOpen(true)} type="button" aria-label="Open menu">
            <Menu />
          </button>

          <div className="seller-topbar-center">
            {storeLogo ? (
              <img src={storeLogo} alt={store.name} className="seller-top-logo" />
            ) : (
              <span className="seller-top-logo-fallback" aria-label={store.name}>{initials}</span>
            )}
          </div>

          <div className="seller-topbar-actions">
            <button className="seller-icon-btn" type="button" onClick={() => go("notifications")} aria-label="Notifications">
              <Bell />
              <span className="seller-notif-dot" />
            </button>
          </div>
        </header>

        <div className="seller-content">
          {loadingLive && (
            <p className="seller-live-banner">Syncing live products &amp; orders…</p>
          )}

          {section === "dashboard" && (
            <DashboardHome
              storeName={store.name}
              stats={stats}
              orders={orders}
              series={getSellerSalesSeries("30d")}
              onNavigate={go}
            />
          )}
          {section === "products" && (
            <RedesignedProductsPanel
              products={products}
              onAdd={() => {
                setEditingProduct(null);
                go("add-product");
              }}
              onEdit={(product) => {
                setEditingProduct(product);
                go("add-product");
              }}
              onRefresh={refresh}
            />
          )}
          {section === "add-product" && (
            <RedesignedAddProductPanel
              store={store}
              productToEdit={editingProduct}
              onDone={() => {
                setEditingProduct(null);
                refresh();
                go("products");
              }}
            />
          )}
          {section === "orders" && (
            <OrdersPanel orders={orders} onStatusChange={async (id, status) => {
              await setSellerOrderStatus(id, status);
              refresh();
            }} />
          )}
          {section === "customers" && <CustomersPanel orders={orders} />}
          {section === "analytics" && <AnalyticsPanel stats={stats} series={getSellerSalesSeries("30d")} />}
          {section === "promotions" && <PromotionsPanel />}
          {section === "subscription" && <SubscriptionPanel />}
          {section === "settings" && <SettingsPanel store={store} />}
          {section === "support" && <SupportPanel />}
          {section === "notifications" && <NotificationsPanel />}
        </div>
      </div>

      <nav className="seller-mobile-nav seller-mobile-nav-v2" aria-label="Mobile seller nav">
        <button className={section === "dashboard" ? "is-active" : undefined} onClick={() => go("dashboard")} type="button">
          <LayoutDashboard /><span>Home</span>
        </button>
        <button className={section === "products" ? "is-active" : undefined} onClick={() => go("products")} type="button">
          <Package /><span>Products</span>
        </button>
        <button
          className="seller-mobile-add"
          onClick={() => { setEditingProduct(null); go("add-product"); }}
          type="button"
          aria-label="Add product"
        >
          <Plus />
        </button>
        <button className={section === "orders" ? "is-active" : undefined} onClick={() => go("orders")} type="button">
          <ShoppingBag /><span>Orders</span>
        </button>
        <button className={mobileMore ? "is-active" : undefined} onClick={() => setMobileMore((v) => !v)} type="button">
          <MoreHorizontal /><span>More</span>
        </button>
      </nav>

      {mobileMore && (
        <div className="seller-mobile-more">
          {NAV.filter((n) => !["dashboard", "products", "add-product", "orders"].includes(n.id)).map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.id} onClick={() => go(item.id)} type="button">
                <Icon /><span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {sidebarOpen && (
        <button className="seller-sidebar-backdrop" onClick={() => setSidebarOpen(false)} type="button" aria-label="Close sidebar" />
      )}
    </div>
  );
}

function DashboardHome({
  storeName,
  stats,
  orders,
  series,
  onNavigate,
}: {
  storeName: string;
  stats: { totalProducts: number; totalOrders: number; totalSales: number; rating: number; reviews: number };
  orders: SellerOrder[];
  series: { label: string; value: number }[];
  onNavigate: (id: SellerSection) => void;
}) {
  return (
    <div className="seller-dashboard-home">
      <div className="seller-welcome">
        <div>
          <p className="seller-eyebrow">Your business</p>
          <h1>{storeName}</h1>
          <p>Live overview of products, orders, sales and ratings.</p>
        </div>
        <button className="seller-primary-btn" onClick={() => onNavigate("add-product")} type="button">
          <Plus /> Add product
        </button>
      </div>

      <div className="seller-metric-grid">
        <article className="seller-metric-card">
          <small>Total products</small>
          <strong>{stats.totalProducts.toLocaleString()}</strong>
          <span>Live catalogue</span>
        </article>
        <article className="seller-metric-card">
          <small>Total orders</small>
          <strong>{stats.totalOrders.toLocaleString()}</strong>
          <span>All time</span>
        </article>
        <article className="seller-metric-card">
          <small>Total sales</small>
          <strong>{formatNaira(stats.totalSales)}</strong>
          <span>From orders</span>
        </article>
        <article className="seller-metric-card">
          <small>Rating &amp; reviews</small>
          <strong>{stats.rating.toFixed(1)} <Star className="seller-star-inline" /></strong>
          <span>{stats.reviews.toLocaleString()} reviews</span>
        </article>
      </div>

      <div className="seller-dash-grid">
        <section className="seller-panel">
          <div className="seller-panel-head">
            <h2>Sales (30 days)</h2>
          </div>
          <div className="seller-chart-wrap">
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={series}>
                <defs>
                  <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0F9D3F" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#0F9D3F" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => formatNairaShort(Number(v))} width={56} />
                <Tooltip formatter={(v) => formatNaira(Number(v))} />
                <Area type="monotone" dataKey="value" stroke="#0A7A2F" fill="url(#salesFill)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <div className="seller-side-stack">
          <section className="seller-panel">
            <h2>Quick actions</h2>
            <div className="seller-quick-actions">
              <button onClick={() => onNavigate("add-product")} type="button"><Plus /> Add product</button>
              <button onClick={() => onNavigate("products")} type="button"><Package /> My products</button>
              <button onClick={() => onNavigate("orders")} type="button"><ShoppingBag /> Manage orders</button>
              <button onClick={() => onNavigate("settings")} type="button"><Settings /> Store settings</button>
            </div>
          </section>
        </div>
      </div>

      <section className="seller-panel">
        <div className="seller-panel-head">
          <h2>Recent orders</h2>
          <button className="seller-text-link" onClick={() => onNavigate("orders")} type="button">
            View all <ChevronRight />
          </button>
        </div>
        <div className="seller-table-wrap">
          <table className="seller-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 6).map((order, i) => (
                <tr key={order.id}>
                  <td>{i + 1}</td>
                  <td>
                    <div className="seller-product-cell">
                      {order.productImage ? <img alt="" src={order.productImage} /> : <span className="seller-thumb-fallback">P</span>}
                      <span>{order.productName}</span>
                    </div>
                  </td>
                  <td>{order.customer}</td>
                  <td>{formatNaira(order.amount)}</td>
                  <td><span className={`seller-status seller-status-${order.status}`}>{statusLabel(order.status)}</span></td>
                  <td>{order.date}</td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={6} className="seller-empty-cell">No orders yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function ProductsPanel({
  products,
  onAdd,
  onRefresh,
}: {
  products: MarketplaceProduct[];
  onAdd: () => void;
  onRefresh: () => void;
}) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"all" | "active" | "out" | "low">("all");

  const withStock = products.map((p) => {
    const stock = (p as MarketplaceProduct & { stock?: number }).stock;
    return { ...p, stock: typeof stock === "number" ? stock : 12 };
  });

  const counts = {
    all: withStock.length,
    active: withStock.filter((p) => p.stock > 0).length,
    out: withStock.filter((p) => p.stock === 0).length,
    low: withStock.filter((p) => p.stock > 0 && p.stock <= 5).length,
  };

  const filtered = withStock.filter((p) => {
    if (query && !`${p.name} ${p.brand}`.toLowerCase().includes(query.toLowerCase())) return false;
    if (tab === "active") return p.stock > 0;
    if (tab === "out") return p.stock === 0;
    if (tab === "low") return p.stock > 0 && p.stock <= 5;
    return true;
  });

  const remove = (id: string) => {
    if (!window.confirm("Delete this product? This cannot be undone.")) return;
    deleteSellerProduct(id);
    onRefresh();
  };

  return (
    <div className="seller-panel seller-products-v3">
      <header className="seller-products-head">
        <div>
          <h2>My products</h2>
          <p>{counts.all} items in your store catalogue</p>
        </div>
        <button className="seller-primary-btn" onClick={onAdd} type="button">
          <Plus /> Add product
        </button>
      </header>

      <div className="seller-products-toolbar">
        <div className="seller-search-wrap">
          <Search />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products…"
            aria-label="Search products"
          />
        </div>
        <div className="seller-filter-tabs">
          {([
            ["all", `All (${counts.all})`],
            ["active", `In stock (${counts.active})`],
            ["low", `Low (${counts.low})`],
            ["out", `Out (${counts.out})`],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={tab === id ? "is-active" : undefined}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="seller-product-list">
        {filtered.map((product) => (
          <article key={product.id} className="seller-product-row">
            <div className="seller-product-main">
              <img src={product.image} alt="" className="seller-product-thumb" />
              <div className="seller-product-meta">
                <strong>{product.name}</strong>
                <span>{product.brand} · {product.category} · {product.condition}</span>
                <div className="seller-product-prices">
                  <em>{formatNaira(product.price)}</em>
                  {product.oldPrice ? <del>{formatNaira(product.oldPrice)}</del> : null}
                  {product.discount ? <span className="seller-discount-pill">-{product.discount}%</span> : null}
                </div>
              </div>
            </div>
            <div className="seller-product-side">
              <span className={`seller-stock-pill ${product.stock === 0 ? "is-out" : product.stock <= 5 ? "is-low" : "is-ok"}`}>
                Stock: {product.stock}
              </span>
              <div className="seller-product-actions">
                <button type="button" title="Delete" onClick={() => remove(product.id)}>
                  <Trash2 />
                </button>
                <button
                  type="button"
                  title="Duplicate"
                  onClick={() => {
                    const copy = {
                      ...product,
                      id: `${product.id}-copy-${Date.now()}`,
                      name: `${product.name} (copy)`,
                    };
                    saveSellerProduct(copy);
                    onRefresh();
                  }}
                >
                  <Pencil />
                </button>
              </div>
            </div>
          </article>
        ))}
        {filtered.length === 0 && (
          <div className="seller-empty-products">
            <Package />
            <p>No products match this filter.</p>
            <button className="seller-primary-btn" onClick={onAdd} type="button">Add your first product</button>
          </div>
        )}
      </div>
    </div>
  );
}

function AddProductPanel({
  store,
  onDone,
}: {
  store: NonNullable<ReturnType<typeof getSellerStore>>;
  onDone: () => void;
}) {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("phones");
  const [price, setPrice] = useState("");
  const [oldPrice, setOldPrice] = useState("");
  const [condition, setCondition] = useState("New");
  const [negotiable, setNegotiable] = useState(false);
  const [image, setImage] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [videoUrl, setVideoUrl] = useState("");
  const [tags, setTags] = useState("");
  const [description, setDescription] = useState("");
  const [colour, setColour] = useState("");
  const [stock, setStock] = useState("10");
  const [specs, setSpecs] = useState({ ram: "", storage: "", battery: "", screen: "", other: "" });
  const [saving, setSaving] = useState(false);

  const priceNum = Number(price) || 0;
  const oldNum = Number(oldPrice) || 0;
  const autoDiscount = oldNum > priceNum && priceNum > 0 ? Math.round(((oldNum - priceNum) / oldNum) * 100) : 0;
  const needsMedia = condition === "UK Used" || condition === "Secondhand";

  const onFiles = (files: FileList | null) => {
    if (!files?.length) return;
    const list = Array.from(files);
    setImageFiles((prev) => [...prev, ...list]);
    Promise.all(
      list.map(
        (file) =>
          new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result || ""));
            reader.readAsDataURL(file);
          }),
      ),
    ).then((urls) => {
      const next = [...images, ...urls.filter(Boolean)];
      setImages(next);
      if (!image && next[0]) setImage(next[0]);
    });
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const gallery = images.length ? images : image ? [image] : [];
    if (needsMedia && gallery.length === 0 && imageFiles.length === 0) {
      window.alert("UK Used and Secondhand products need at least one photo.");
      return;
    }
    if (!name.trim() || !priceNum) {
      window.alert("Product name and selling price are required.");
      return;
    }
    const stockNum = Math.max(0, Number(stock) || 0);
    const product: MarketplaceProduct & {
      stock?: number;
      tags?: string[];
      specs?: Record<string, string>;
      description?: string;
    } = {
      id: `seller-${store.id}-${Date.now()}`,
      name: name.trim(),
      brand: brand.trim() || store.name,
      category,
      price: priceNum,
      oldPrice: oldNum > priceNum ? oldNum : undefined,
      discount: autoDiscount > 0 ? autoDiscount : undefined,
      negotiable,
      rating: 4.8,
      reviews: 0,
      storeId: store.id,
      condition: condition as MarketplaceProduct["condition"],
      image: gallery[0] || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
      images: gallery,
      newlyAdded: true,
      bestSeller: false,
      views: 0,
      video: videoUrl.trim() || undefined,
      stock: stockNum,
      tags: tags.split(",").map((x) => x.trim().toLowerCase()).filter(Boolean),
      specs: { colour, ...specs },
      description: description.trim() || undefined,
    };

    setSaving(true);
    try {
      await publishSellerProduct({ store, product, imageFiles });
      window.alert(`Product published. Stock: ${stockNum}. It will show on your public store.`);
      onDone();
    } catch (err) {
      console.error(err);
      saveSellerProduct(product);
      window.alert("Saved locally. Connect Supabase to sync live across the marketplace.");
      onDone();
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="seller-panel seller-add-v3" onSubmit={onSubmit}>
      <header className="seller-add-head">
        <div>
          <h2>Add product</h2>
          <p>Fill the form below. Photos upload to cloud storage when Supabase is connected.</p>
        </div>
      </header>

      {/* Upload zone */}
      <section className="seller-add-section">
        <h3>Photos {needsMedia && <em>(required for {condition})</em>}</h3>
        <label className="seller-upload-zone">
          <input
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => onFiles(e.target.files)}
          />
          <Upload />
          <strong>Click to upload images</strong>
          <span>PNG, JPG up to 5MB · front, back and side angles</span>
        </label>
        {images.length > 0 && (
          <div className="seller-upload-previews">
            {images.map((src, i) => (
              <div key={i} className="seller-upload-thumb">
                <img src={src} alt="" />
                <button
                  type="button"
                  aria-label="Remove image"
                  onClick={() => {
                    setImages((prev) => prev.filter((_, idx) => idx !== i));
                    setImageFiles((prev) => prev.filter((_, idx) => idx !== i));
                  }}
                >
                  <X />
                </button>
              </div>
            ))}
          </div>
        )}
        {needsMedia && (
          <div className="seller-field">
            <label htmlFor="videoUrl"><Video /> Video URL (optional for used items)</label>
            <input
              id="videoUrl"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://… (YouTube or MP4 link)"
            />
          </div>
        )}
      </section>

      {/* Basic info */}
      <section className="seller-add-section">
        <h3>Basic details</h3>
        <div className="seller-form-grid">
          <div className="seller-field seller-field-full">
            <label htmlFor="pname">Product name *</label>
            <input id="pname" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. iPhone 15 Pro Max 256GB" required />
          </div>
          <div className="seller-field">
            <label htmlFor="brand">Brand</label>
            <input id="brand" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Apple, Samsung, Tecno…" />
          </div>
          <div className="seller-field">
            <label htmlFor="category">Category</label>
            <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Pricing & stock */}
      <section className="seller-add-section">
        <h3>Pricing &amp; stock</h3>
        <div className="seller-form-grid">
          <div className="seller-field">
            <label htmlFor="price">Selling price (₦) *</label>
            <input id="price" inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="450000" required />
          </div>
          <div className="seller-field">
            <label htmlFor="oldPrice">Purchase / compare price (₦)</label>
            <input id="oldPrice" inputMode="numeric" value={oldPrice} onChange={(e) => setOldPrice(e.target.value)} placeholder="520000" />
          </div>
          <div className="seller-field">
            <label>Discount</label>
            <div className="seller-readonly-pill">{autoDiscount > 0 ? `${autoDiscount}% off` : "No discount"}</div>
          </div>
          <div className="seller-field">
            <label htmlFor="stock">Stock quantity</label>
            <input id="stock" inputMode="numeric" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="10" />
          </div>
        </div>
      </section>

      {/* Condition */}
      <section className="seller-add-section">
        <h3>Condition</h3>
        <div className="seller-condition-pills">
          {(["New", "UK Used", "Secondhand"] as const).map((c) => (
            <button
              key={c}
              type="button"
              className={condition === c ? "is-active" : undefined}
              onClick={() => setCondition(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="seller-check">
          <input type="checkbox" checked={negotiable} onChange={(e) => setNegotiable(e.target.checked)} />
          <span>Price is negotiable</span>
        </label>
      </section>

      {/* Specs */}
      <section className="seller-add-section">
        <h3>Specifications</h3>
        <div className="seller-form-grid">
          <div className="seller-field">
            <label htmlFor="colour">Colour</label>
            <input id="colour" value={colour} onChange={(e) => setColour(e.target.value)} placeholder="Black, Blue…" />
          </div>
          <div className="seller-field">
            <label htmlFor="ram">RAM</label>
            <input id="ram" value={specs.ram} onChange={(e) => setSpecs((s) => ({ ...s, ram: e.target.value }))} placeholder="8GB" />
          </div>
          <div className="seller-field">
            <label htmlFor="storage">Storage</label>
            <input id="storage" value={specs.storage} onChange={(e) => setSpecs((s) => ({ ...s, storage: e.target.value }))} placeholder="256GB" />
          </div>
          <div className="seller-field">
            <label htmlFor="battery">Battery</label>
            <input id="battery" value={specs.battery} onChange={(e) => setSpecs((s) => ({ ...s, battery: e.target.value }))} placeholder="5000mAh" />
          </div>
          <div className="seller-field">
            <label htmlFor="screen">Screen</label>
            <input id="screen" value={specs.screen} onChange={(e) => setSpecs((s) => ({ ...s, screen: e.target.value }))} placeholder="6.7 inch OLED" />
          </div>
          <div className="seller-field">
            <label htmlFor="tags">Tags</label>
            <input id="tags" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="5g, dual-sim, gaming" />
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="seller-add-section">
        <h3>Description</h3>
        <div className="seller-field seller-field-full">
          <label htmlFor="desc">Tell customers about this product</label>
          <textarea
            id="desc"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Condition notes, accessories included, warranty, pickup info…"
          />
        </div>
      </section>

      <div className="seller-add-footer">
        <button type="button" className="seller-secondary-btn" onClick={onDone}>Cancel</button>
        <button type="submit" className="seller-primary-btn" disabled={saving}>
          {saving ? "Publishing…" : "Publish product"}
        </button>
      </div>
    </form>
  );
}

function OrdersPanel({
  orders,
  onStatusChange,
}: {
  orders: SellerOrder[];
  onStatusChange: (id: string, status: SellerOrderStatus) => Promise<void>;
}) {
  return (
    <div className="seller-panel">
      <header className="seller-panel-head">
        <div>
          <h2>Orders</h2>
          <p>Update status as you process each order.</p>
        </div>
      </header>
      <div className="seller-table-wrap">
        <table className="seller-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.productName}</td>
                <td>{order.customer}{order.phone ? ` · ${order.phone}` : ""}</td>
                <td>{formatNaira(order.amount)}</td>
                <td>
                  <select
                    className="seller-status-select"
                    value={order.status}
                    onChange={(e) => onStatusChange(order.id, e.target.value as SellerOrderStatus)}
                  >
                    {(["new", "processing", "ready", "shipped", "delivered", "cancelled"] as SellerOrderStatus[]).map((s) => (
                      <option key={s} value={s}>{statusLabel(s)}</option>
                    ))}
                  </select>
                </td>
                <td>{order.date}</td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr><td colSpan={5} className="seller-empty-cell">No orders yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CustomersPanel({ orders }: { orders: SellerOrder[] }) {
  const customers = useMemo(() => {
    const map = new Map<string, { name: string; orders: number; spent: number }>();
    for (const o of orders) {
      const cur = map.get(o.customer) || { name: o.customer, orders: 0, spent: 0 };
      cur.orders += 1;
      cur.spent += o.amount;
      map.set(o.customer, cur);
    }
    return Array.from(map.values());
  }, [orders]);

  return (
    <div className="seller-panel">
      <header className="seller-panel-head"><div><h2>Customers</h2><p>People who ordered from your store.</p></div></header>
      <div className="seller-table-wrap">
        <table className="seller-table">
          <thead><tr><th>Name</th><th>Orders</th><th>Total spent</th></tr></thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.name}><td>{c.name}</td><td>{c.orders}</td><td>{formatNaira(c.spent)}</td></tr>
            ))}
            {customers.length === 0 && <tr><td colSpan={3} className="seller-empty-cell">No customers yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AnalyticsPanel({
  stats,
  series,
}: {
  stats: { totalProducts: number; totalOrders: number; totalSales: number; rating: number };
  series: { label: string; value: number }[];
}) {
  return (
    <div className="seller-panel">
      <header className="seller-panel-head"><div><h2>Analytics</h2><p>Sales trend and store performance.</p></div></header>
      <div className="seller-metric-grid seller-metric-grid-3">
        <article className="seller-metric-card"><small>Sales</small><strong>{formatNaira(stats.totalSales)}</strong></article>
        <article className="seller-metric-card"><small>Orders</small><strong>{stats.totalOrders}</strong></article>
        <article className="seller-metric-card"><small>Products</small><strong>{stats.totalProducts}</strong></article>
      </div>
      <div className="seller-chart-wrap">
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={series}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="label" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => formatNairaShort(Number(v))} width={56} />
            <Tooltip formatter={(v) => formatNaira(Number(v))} />
            <Area type="monotone" dataKey="value" stroke="#0A7A2F" fill="#0F9D3F33" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function PromotionsPanel() {
  return (
    <div className="seller-panel">
      <header className="seller-panel-head"><div><h2>Promotions</h2><p>Run discounts on your catalogue (coming soon).</p></div></header>
      <p className="seller-muted">Create percentage discounts and flash deals from this tab in the next update.</p>
    </div>
  );
}

function SubscriptionPanel() {
  return (
    <div className="seller-panel">
      <header className="seller-panel-head"><div><h2>Subscription</h2><p>Store plan and billing.</p></div></header>
      <div className="seller-upgrade-card">
        <div>
          <h3>Plaza Starter</h3>
          <p>List products, manage orders, and appear on Robinson Plaza search.</p>
        </div>
        <button type="button">Manage plan</button>
      </div>
    </div>
  );
}

function SettingsPanel({ store }: { store: NonNullable<ReturnType<typeof getSellerStore>> }) {
  const [whatsapp, setWhatsapp] = useState(store.whatsapp || store.phone || "");
  const [shopNumber, setShopNumber] = useState(store.storeNumber || "");
  const [deliveryFee, setDeliveryFee] = useState("1500");
  const [eta, setEta] = useState("Same day within Warri");

  return (
    <div className="seller-panel">
      <header className="seller-settings-head">
        <div>
          <h2>Store settings</h2>
          <p>Contact, location and delivery details shown on your public store.</p>
        </div>
      </header>
      <div className="seller-form-grid">
        <div className="seller-field seller-field-full">
          <label>Store name</label>
          <input value={store.name} readOnly />
        </div>
        <div className="seller-field">
          <label htmlFor="shopNo">Shop number</label>
          <input id="shopNo" value={shopNumber} onChange={(e) => setShopNumber(e.target.value)} placeholder="B14, Line 2" />
        </div>
        <div className="seller-field">
          <label htmlFor="wa">WhatsApp</label>
          <input id="wa" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="08123456789" />
        </div>
        <div className="seller-field">
          <label htmlFor="fee">Delivery fee (₦)</label>
          <input id="fee" value={deliveryFee} onChange={(e) => setDeliveryFee(e.target.value)} />
        </div>
        <div className="seller-field">
          <label htmlFor="eta">Delivery time</label>
          <input id="eta" value={eta} onChange={(e) => setEta(e.target.value)} />
        </div>
      </div>
      <div className="seller-add-footer">
        <button
          type="button"
          className="seller-primary-btn"
          onClick={() => window.alert("Settings saved locally. Wire updateShopSettings when owner auth is live.")}
        >
          Save settings
        </button>
      </div>
    </div>
  );
}

function NotificationsPanel() {
  return (
    <div className="seller-panel">
      <header className="seller-panel-head"><div><h2>Notifications</h2><p>Order and system alerts.</p></div></header>
      <p className="seller-muted">No new notifications.</p>
    </div>
  );
}

function SupportPanel() {
  return (
    <div className="seller-panel">
      <header className="seller-panel-head"><div><h2>Support</h2><p>Help for store owners at Robinson Plaza.</p></div></header>
      <p className="seller-muted">WhatsApp Plaza support or visit the management office for listing help.</p>
    </div>
  );
}
