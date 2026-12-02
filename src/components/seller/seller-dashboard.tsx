import { useMemo, useState, type FormEvent, type ReactNode } from "react";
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
  BarChart3,
  Bell,
  Box,
  ChevronRight,
  CreditCard,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  MoreHorizontal,
  Package,
  Plus,
  Settings,
  ShoppingBag,
  Star,
  Store,
  Tag,
  Truck,
  Users,
  X,
} from "lucide-react";

import { formatNaira } from "@/lib/marketplace-data";
import {
  deleteSellerProduct,
  formatNairaShort,
  getAllSellerProducts,
  getSellerOrders,
  getSellerSalesSeries,
  getSellerStats,
  getSellerStore,
  saveSellerProduct,
  type SellerOrderStatus,
} from "@/lib/seller-demo-data";
import type { MarketplaceProduct } from "@/lib/marketplace-data";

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

const NAV: { id: SellerSection; label: string; icon: typeof Home }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "products", label: "My Products", icon: Package },
  { id: "add-product", label: "Add Product", icon: Plus },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "customers", label: "Customers", icon: Users },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "promotions", label: "Promotions", icon: Tag },
  { id: "subscription", label: "Subscription", icon: CreditCard },
  { id: "settings", label: "Store Settings", icon: Settings },
  { id: "support", label: "Support", icon: BadgeCheck },
  { id: "notifications", label: "Notifications", icon: Bell },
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
  const navigate = useNavigate();

  if (!store) {
    return (
      <div className="seller-shell seller-empty">
        <h1>Store not found</h1>
        <p>This seller dashboard link is not valid.</p>
        <Link to="/stores">Back to stores</Link>
      </div>
    );
  }

  const stats = getSellerStats(store);
  const orders = getSellerOrders(store);
  const products = useMemo(() => getAllSellerProducts(store.id), [store.id, refreshKey]);

  const go = (id: SellerSection) => {
    setSection(id);
    setMobileMore(false);
    setSidebarOpen(false);
  };

  return (
    <div className="seller-shell">
      <aside className={`seller-sidebar${sidebarOpen ? " is-open" : ""}`}>
        <div className="seller-sidebar-brand">
          <span className="seller-logo-mark">R</span>
          <div>
            <strong>ROBINSON PLAZA</strong>
            <small>Store Owner</small>
          </div>
          <button className="seller-sidebar-close" onClick={() => setSidebarOpen(false)} type="button" aria-label="Close menu">
            <X />
          </button>
        </div>
        <div className="seller-store-chip">
          <span className="seller-store-avatar">{store.initials}</span>
          <div>
            <strong>{store.name}</strong>
            <small>Store Owner</small>
          </div>
        </div>
        <nav className="seller-nav">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={section === item.id ? "is-active" : ""}
                onClick={() => go(item.id)}
                type="button"
              >
                <Icon aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
          <button className="seller-logout" onClick={() => navigate({ to: "/" })} type="button">
            <LogOut aria-hidden="true" /> Logout
          </button>
        </nav>
      </aside>

      <div className="seller-main">
        <header className="seller-topbar">
          <button className="seller-menu-btn" onClick={() => setSidebarOpen(true)} type="button" aria-label="Open menu">
            <Menu />
          </button>
          <div className="seller-topbar-title">
            <h1>
              {section === "dashboard"
                ? "Store Dashboard"
                : NAV.find((n) => n.id === section)?.label ?? "Dashboard"}
            </h1>
            <p>Here’s what’s happening with your store today.</p>
          </div>
          <div className="seller-topbar-actions">
            <Link className="seller-view-store" params={{ slug: store.slug }} to="/store/$slug">
              View Store
            </Link>
            <button className="seller-bell" type="button" aria-label="Notifications">
              <Bell />
              <span>3</span>
            </button>
            <div className="seller-top-profile">
              <span className="seller-store-avatar">{store.initials}</span>
              <span className="seller-top-profile-text">
                <strong>{store.name}</strong>
                <small>Store Owner</small>
              </span>
            </div>
          </div>
        </header>

        <div className="seller-content">
          {section === "dashboard" && (
            <DashboardHome
              storeName={store.name}
              storeSlug={store.slug}
              stats={stats}
              orders={orders}
              onNavigate={go}
            />
          )}
          {section === "products" && (
            <ProductsPanel
              products={products}
              onAdd={() => go("add-product")}
              onRefresh={() => setRefreshKey((k) => k + 1)}
            />
          )}
          {section === "add-product" && (
            <AddProductPanel
              storeId={store.id}
              storeName={store.name}
              onDone={() => go("products")}
            />
          )}
          {section === "orders" && <OrdersPanel orders={orders} />}
          {section === "customers" && <CustomersPanel orders={orders} />}
          {section === "analytics" && <AnalyticsPanel stats={stats} />}
          {section === "promotions" && <PromotionsPanel />}
          {section === "subscription" && <SubscriptionPanel />}
          {section === "settings" && <SettingsPanel store={store} />}
          {section === "support" && <SupportPanel />}
          {section === "notifications" && <NotificationsPanel />}
        </div>
      </div>

      <nav className="seller-mobile-nav" aria-label="Seller mobile navigation">
        <button className={section === "dashboard" ? "is-active" : ""} onClick={() => go("dashboard")} type="button">
          <LayoutDashboard />
          <span>Dashboard</span>
        </button>
        <button className={section === "products" || section === "add-product" ? "is-active" : ""} onClick={() => go("products")} type="button">
          <Package />
          <span>Products</span>
        </button>
        <button className={section === "orders" ? "is-active" : ""} onClick={() => go("orders")} type="button">
          <ShoppingBag />
          <span>Orders</span>
        </button>
        <button className={mobileMore ? "is-active" : ""} onClick={() => setMobileMore((v) => !v)} type="button">
          <MoreHorizontal />
          <span>More</span>
        </button>
      </nav>

      {mobileMore && (
        <div className="seller-more-sheet">
          <button type="button" className="seller-more-backdrop" onClick={() => setMobileMore(false)} aria-label="Close" />
          <div className="seller-more-panel">
            {NAV.filter((n) => !["dashboard", "products", "add-product", "orders"].includes(n.id)).map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.id} onClick={() => go(item.id)} type="button">
                  <Icon /> {item.label}
                </button>
              );
            })}
            <button onClick={() => navigate({ to: "/" })} type="button">
              <LogOut /> Logout
            </button>
          </div>
        </div>
      )}

      {sidebarOpen && <button className="seller-sidebar-backdrop" onClick={() => setSidebarOpen(false)} type="button" aria-label="Close sidebar" />}
    </div>
  );
}

function DashboardHome({
  storeName,
  storeSlug,
  stats,
  orders,
  onNavigate,
}: {
  storeName: string;
  storeSlug: string;
  stats: ReturnType<typeof getSellerStats>;
  orders: ReturnType<typeof getSellerOrders>;
  onNavigate: (s: SellerSection) => void;
}) {
  const [range, setRange] = useState<"7d" | "30d">("30d");
  const series = useMemo(() => getSellerSalesSeries(range), [range]);

  return (
    <div className="seller-dashboard-home">
      <section className="seller-welcome-banner">
        <div className="seller-welcome-copy">
          <p className="seller-welcome-eyebrow">Store Owner</p>
          <h2>Welcome back, {storeName} 👋</h2>
          <p>Grow your business, reach more customers, and boost your sales on Robinson Plaza.</p>
          <Link className="seller-welcome-cta" params={{ slug: storeSlug }} to="/store/$slug">View Your Store</Link>
        </div>
        <div className="seller-welcome-status">
          <strong>Store Status</strong>
          <span className="seller-status-pill">Verified ✓</span>
          <p>Your store is active and visible to customers.</p>
        </div>
      </section>
      <div className="seller-stat-grid">
        <button type="button" className="seller-stat-card seller-stat-click" onClick={() => onNavigate("products")}>
          <span className="seller-stat-icon products"><Box /></span>
          <div>
            <small>Total Products</small>
            <strong>{stats.totalProducts.toLocaleString()}</strong>
          </div>
        </button>
        <button type="button" className="seller-stat-card seller-stat-click" onClick={() => onNavigate("orders")}>
          <span className="seller-stat-icon orders"><ShoppingBag /></span>
          <div>
            <small>Total Orders</small>
            <strong>{stats.totalOrders.toLocaleString()}</strong>
          </div>
        </button>
        <button type="button" className="seller-stat-card seller-stat-click" onClick={() => onNavigate("analytics")}>
          <span className="seller-stat-icon sales"><Truck /></span>
          <div>
            <small>Total Sales</small>
            <strong>{formatNaira(stats.totalSales)}</strong>
          </div>
        </button>
        <button type="button" className="seller-stat-card seller-stat-click" onClick={() => onNavigate("customers")}>
          <span className="seller-stat-icon rating"><Star /></span>
          <div>
            <small>Rating & Reviews</small>
            <strong>{stats.rating.toFixed(1)}</strong>
          </div>
        </button>
      </div>

      <div className="seller-dash-grid">
        <section className="seller-panel seller-chart-panel">
          <div className="seller-panel-head">
            <h2>Sales Overview</h2>
            <select aria-label="Sales range" value={range} onChange={(e) => setRange(e.target.value as "7d" | "30d")}>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
          </div>
          <div className="seller-chart-wrap">
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={series ?? []}>
                <defs>
                  <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0a7a2f" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#0a7a2f" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => formatNairaShort(Number(v))} width={56} />
                <Tooltip formatter={(v: number) => formatNaira(v)} />
                <Area type="monotone" dataKey="value" stroke="#0a7a2f" fill="url(#salesFill)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <div className="seller-side-stack">
          <section className="seller-panel">
            <h2>Quick Actions</h2>
            <div className="seller-quick-actions">
              <button onClick={() => onNavigate("add-product")} type="button"><Plus /> Add Product</button>
              <button onClick={() => onNavigate("products")} type="button"><Package /> Upload Videos</button>
              <button onClick={() => onNavigate("promotions")} type="button"><Tag /> Run Promotion</button>
              <button onClick={() => onNavigate("orders")} type="button"><ShoppingBag /> Manage Orders</button>
            </div>
          </section>
          <section className="seller-upgrade-card">
            <div>
              <span className="seller-upgrade-crown" aria-hidden="true">👑</span>
              <h3>Upgrade Your Plan</h3>
              <p>Get more features and grow your business.</p>
            </div>
            <button onClick={() => onNavigate("subscription")} type="button">Subscribe Now</button>
          </section>
        </div>
      </div>

      <section className="seller-panel">
        <div className="seller-panel-head">
          <h2>Recent Orders</h2>
          <button className="seller-text-link" onClick={() => onNavigate("orders")} type="button">
            View All <ChevronRight />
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
              {orders.slice(0, 5).map((order, i) => (
                <tr key={order.id}>
                  <td>{i + 1}</td>
                  <td>
                    <div className="seller-product-cell">
                      <img alt="" src={order.productImage} />
                      <span>{order.productName}</span>
                    </div>
                  </td>
                  <td>{order.customer}</td>
                  <td>{formatNaira(order.amount)}</td>
                  <td><span className={`seller-status seller-status-${order.status}`}>{statusLabel(order.status)}</span></td>
                  <td>{order.date}</td>
                </tr>
              ))}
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
  const [tab, setTab] = useState<"all" | "active" | "draft" | "out" | "low">("all");

  const counts = useMemo(() => {
    const active = products.filter((p) => (p as MarketplaceProduct & { stock?: number }).stock !== 0).length;
    return {
      all: products.length,
      active,
      draft: Math.max(0, Math.floor(products.length * 0.05)),
      out: products.filter((p) => (p as MarketplaceProduct & { stock?: number }).stock === 0).length,
      low: products.filter((p) => {
        const s = (p as MarketplaceProduct & { stock?: number }).stock;
        return typeof s === "number" && s > 0 && s <= 5;
      }).length,
    };
  }, [products]);

  const visible = products.filter((p) => {
    if (query && !`${p.name} ${p.brand}`.toLowerCase().includes(query.toLowerCase())) return false;
    const stock = (p as MarketplaceProduct & { stock?: number }).stock;
    if (tab === "out") return stock === 0;
    if (tab === "low") return typeof stock === "number" && stock > 0 && stock <= 5;
    if (tab === "draft") return false;
    return true;
  });

  return (
    <div className="seller-panel seller-products-page">
      <header className="seller-products-head">
        <div>
          <h2>My Products</h2>
          <p>Manage your products and keep your store updated.</p>
        </div>
        <button className="seller-primary-btn seller-add-product-btn" type="button" onClick={onAdd}>
          <Plus aria-hidden="true" /> Add Product
        </button>
      </header>

      <div className="seller-products-toolbar">
        <div className="seller-products-search">
          <span aria-hidden="true">🔍</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
          />
        </div>
      </div>

      <div className="seller-status-tabs">
        {(
          [
            ["all", `All (${counts.all})`],
            ["active", `Active (${counts.active})`],
            ["draft", `Draft (${counts.draft})`],
            ["out", `Out of Stock (${counts.out})`],
            ["low", `Low Stock (${counts.low})`],
          ] as const
        ).map(([id, label]) => (
          <button key={id} type="button" className={tab === id ? "is-active" : ""} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>

      <div className="seller-product-manage-grid">
        {visible.map((product) => (
          <article className="seller-product-manage-card" key={product.id}>
            <div className="seller-product-manage-media">
              <img alt={product.name} src={product.image} />
              {product.discount ? <span className="seller-product-badge">-{product.discount}%</span> : null}
              <span className="seller-product-status-pill">Active</span>
            </div>
            <div className="seller-product-manage-body">
              <strong>{product.name}</strong>
              <div className="seller-product-manage-price">
                <span>{formatNaira(product.price)}</span>
                {product.oldPrice ? <del>{formatNaira(product.oldPrice)}</del> : null}
              </div>
              <span className="seller-product-manage-rating">★ {product.rating.toFixed(1)}</span>
              <div className="seller-product-manage-actions">
                <button
                  type="button"
                  title="Edit"
                  onClick={() => window.alert("Open editor: update price, stock, images for " + product.name)}
                >
                  ✎
                </button>
                <button
                  type="button"
                  title="Duplicate"
                  onClick={() => {
                    const copy = { ...product, id: `${product.id}-copy-${Date.now()}`, name: `${product.name} (Copy)` };
                    saveSellerProduct(copy);
                    onRefresh();
                  }}
                >
                  ⎘
                </button>
                <button
                  type="button"
                  title="Delete"
                  onClick={() => {
                    if (window.confirm(`Delete "${product.name}"? This cannot be undone.`)) {
                      deleteSellerProduct(product.id);
                      onRefresh();
                    }
                  }}
                >
                  🗑
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {visible.length === 0 && <p className="seller-empty">No products in this filter.</p>}
    </div>
  );
}

function AddProductPanel({ storeId, storeName, onDone }: { storeId: string; storeName: string; onDone: () => void }) {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("phones");
  const [price, setPrice] = useState("");
  const [oldPrice, setOldPrice] = useState("");
  const [condition, setCondition] = useState("New");
  const [negotiable, setNegotiable] = useState(false);
  const [discountOn, setDiscountOn] = useState(true);
  const [image, setImage] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [tags, setTags] = useState("");
  const [description, setDescription] = useState("");
  const [colour, setColour] = useState("");
  const [stock, setStock] = useState("50");
  const [specs, setSpecs] = useState({ ram: "", rom: "", battery: "", other: "" });

  const priceNum = Number(price) || 0;
  const oldNum = Number(oldPrice) || 0;
  const autoDiscount = oldNum > priceNum && priceNum > 0 ? Math.round(((oldNum - priceNum) / oldNum) * 100) : 0;

  const onFiles = (files: FileList | null) => {
    if (!files?.length) return;
    const list = Array.from(files);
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

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const gallery = images.length ? images : image ? [image] : [];
    if ((condition === "UK Used" || condition === "Secondhand") && gallery.length === 0) {
      window.alert("UK Used and Secondhand products require at least one image.");
      return;
    }
    if (!name.trim() || !priceNum) {
      window.alert("Product name and selling price are required.");
      return;
    }
    const product: MarketplaceProduct = {
      id: `seller-${storeId}-${Date.now()}`,
      name: name.trim(),
      brand: brand.trim() || storeName,
      category,
      price: priceNum,
      oldPrice: oldNum > priceNum ? oldNum : undefined,
      discount: discountOn && autoDiscount > 0 ? autoDiscount : undefined,
      negotiable,
      rating: 4.8,
      reviews: 0,
      storeId,
      condition: condition as MarketplaceProduct["condition"],
      image: gallery[0] || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
      images: gallery,
      newlyAdded: true,
      bestSeller: false,
      views: 0,
    };
    (product as MarketplaceProduct & { stock?: number; tags?: string[]; colour?: string }).stock = Number(stock) || 0;
    (product as MarketplaceProduct & { tags?: string[] }).tags = tags.split(",").map((t) => t.trim()).filter(Boolean);
    saveSellerProduct(product);
    window.alert("Product published to your store catalogue.");
    onDone();
  };

  return (
    <div className="seller-panel seller-add-page">
      <header className="seller-add-head">
        <div>
          <h2>Add Product</h2>
          <p>List your product and reach more customers.</p>
        </div>
      </header>

      <form className="seller-add-layout" onSubmit={onSubmit}>
        <div className="seller-add-media-col">
          <label className="seller-upload-dropzone">
            <input
              accept="image/*"
              multiple
              type="file"
              onChange={(e) => onFiles(e.target.files)}
            />
            <span className="seller-upload-icon">⬆</span>
            <strong>Click to upload</strong>
            <small>or drag and drop</small>
          </label>
          <div className="seller-upload-thumbs">
            {images.map((src, i) => (
              <button
                key={`${i}-${src.slice(0, 24)}`}
                type="button"
                className={image === src ? "is-main" : ""}
                onClick={() => setImage(src)}
              >
                <img alt="" src={src} />
              </button>
            ))}
          </div>
          <label className="seller-upload-label">
            Product video (optional)
            <input accept="video/*" type="file" />
          </label>
        </div>

        <div className="seller-add-fields">
          <label>
            Product Name *
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="iPhone 15 Pro Max" />
          </label>
          <label>
            Brand
            <input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Apple" />
          </label>
          <label>
            Category *
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="phones">Phones</option>
              <option value="laptops">Laptops</option>
              <option value="accessories">Accessories</option>
              <option value="fashion">Fashion</option>
              <option value="beauty">Beauty</option>
              <option value="gaming">Gaming</option>
              <option value="appliances">Appliances</option>
            </select>
          </label>
          <div className="seller-price-row">
            <label>
              Selling Price (₦) *
              <input required inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="650000" />
            </label>
            <label>
              Previous Price (₦)
              <input inputMode="numeric" value={oldPrice} onChange={(e) => setOldPrice(e.target.value)} placeholder="750000" />
            </label>
          </div>
          <div className="seller-discount-row">
            <span>Discount {autoDiscount > 0 ? `${autoDiscount}%` : "—"}</span>
            <label className="seller-switch">
              <input type="checkbox" checked={discountOn} onChange={(e) => setDiscountOn(e.target.checked)} />
              <span />
            </label>
          </div>
          <label className="seller-check">
            <input type="checkbox" checked={negotiable} onChange={(e) => setNegotiable(e.target.checked)} />
            Negotiable
          </label>
          <label>
            Condition
            <select value={condition} onChange={(e) => setCondition(e.target.value)}>
              <option>New</option>
              <option>UK Used</option>
              <option>Secondhand</option>
            </select>
          </label>
          <label>
            Colour
            <input value={colour} onChange={(e) => setColour(e.target.value)} placeholder="Black, Blue, Titanium" />
          </label>
          <label>
            Stock quantity
            <input inputMode="numeric" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="50" />
          </label>
          <details className="seller-features-box">
            <summary>Features</summary>
            <div className="seller-features-grid">
              <label>RAM / GB<input value={specs.ram} onChange={(e) => setSpecs({ ...specs, ram: e.target.value })} placeholder="8" /></label>
              <label>Storage / GB<input value={specs.rom} onChange={(e) => setSpecs({ ...specs, rom: e.target.value })} placeholder="256" /></label>
              <label>Battery<input value={specs.battery} onChange={(e) => setSpecs({ ...specs, battery: e.target.value })} placeholder="85%" /></label>
              <label>Other<input value={specs.other} onChange={(e) => setSpecs({ ...specs, other: e.target.value })} placeholder="Face ID, 5G" /></label>
            </div>
          </details>
          <label>
            Tags (search keywords)
            <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="iphone, uk used, secondhand, phone" />
          </label>
          <label>
            Description
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} placeholder="Tell customers about this product..." />
          </label>
          <button className="seller-primary-btn seller-publish-btn" type="submit">
            Publish Product →
          </button>
        </div>
      </form>
    </div>
  );
}

function OrdersPanelfunction OrdersPanel({ orders }: { orders: ReturnType<typeof getSellerOrders> }) {
  const [rows, setRows] = useState(orders);
  const [tab, setTab] = useState<"all" | SellerOrderStatus>("all");
  const filtered = tab === "all" ? rows : rows.filter((o) => o.status === tab);

  const advance = (id: string, status: SellerOrderStatus) => {
    setRows((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return (
    <div className="seller-panel">
      <header className="seller-panel-head">
        <div>
          <h2>Orders</h2>
          <p>Accept, process, ship and complete customer orders.</p>
        </div>
      </header>
      <div className="seller-tabs">
        {(["all", "new", "processing", "ready", "shipped", "delivered", "cancelled"] as const).map((t) => (
          <button key={t} type="button" className={tab === t ? "is-active" : ""} onClick={() => setTab(t)}>
            {t === "all" ? "All" : t[0].toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
      <div className="seller-order-list">
        {filtered.map((order) => (
          <article className="seller-order-row" key={order.id}>
            <img alt="" src={order.productImage} />
            <div className="seller-order-meta">
              <strong>{order.productName}</strong>
              <span>{order.id} · {order.customer}</span>
              <span>{order.date}</span>
            </div>
            <strong className="seller-order-amount">{formatNaira(order.amount)}</strong>
            <span className={`seller-order-status is-${order.status}`}>{statusLabel(order.status)}</span>
            <div className="seller-order-actions">
              {order.status === "new" && (
                <>
                  <button type="button" onClick={() => advance(order.id, "processing")}>Accept</button>
                  <button type="button" onClick={() => advance(order.id, "cancelled")}>Reject</button>
                </>
              )}
              {order.status === "processing" && (
                <button type="button" onClick={() => advance(order.id, "ready")}>Ready for pickup</button>
              )}
              {order.status === "ready" && (
                <button type="button" onClick={() => advance(order.id, "shipped")}>Mark shipped</button>
              )}
              {order.status === "shipped" && (
                <button type="button" onClick={() => advance(order.id, "delivered")}>Mark delivered</button>
              )}
            </div>
          </article>
        ))}
        {filtered.length === 0 && <p className="seller-empty">No orders in this tab.</p>}
      </div>
    </div>
  );
}

function CustomersPanel({ orders }: { orders: ReturnType<typeof getSellerOrders> }) {
  const customers = useMemo(() => {
    const map = new Map<string, { name: string; orders: number; spent: number; last: string }>();
    for (const o of orders) {
      const cur = map.get(o.customer) ?? { name: o.customer, orders: 0, spent: 0, last: o.date };
      cur.orders += 1;
      cur.spent += o.amount;
      cur.last = o.date;
      map.set(o.customer, cur);
    }
    return Array.from(map.values()).sort((a, b) => b.spent - a.spent);
  }, [orders]);

  const reviews = [
    { name: "Amaka N.", rating: 5, text: "Fast response and product matched the photos.", product: "Recent order" },
    { name: "Chidi O.", rating: 4, text: "Good price. Packaging was careful.", product: "Store item" },
    { name: "Tunde B.", rating: 5, text: "Would buy again from this plaza store.", product: "Gadget" },
  ];

  return (
    <div className="seller-panel">
      <h2>Customers & Reviews</h2>
      <p className="seller-form-note">People who ordered from your store, plus feedback you can read and act on.</p>
      <div className="seller-customer-grid">
        {customers.map((c) => (
          <article className="seller-customer-card" key={c.name}>
            <div className="seller-customer-avatar">{c.name.slice(0, 1)}</div>
            <div>
              <strong>{c.name}</strong>
              <span>{c.orders} orders · {formatNaira(c.spent)}</span>
              <small>Last order {c.last}</small>
            </div>
          </article>
        ))}
        {customers.length === 0 && <p className="seller-empty">No customers yet.</p>}
      </div>
      <h3 className="seller-subhead">Customer reviews</h3>
      <div className="seller-review-list">
        {reviews.map((r) => (
          <article key={r.name} className="seller-review-card">
            <strong>{r.name}</strong>
            <span>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
            <p>{r.text}</p>
            <small>{r.product}</small>
          </article>
        ))}
      </div>
    </div>
  );
}

function AnalyticsPanel({ stats }: { stats: ReturnType<typeof getSellerStats> }) {
  const [range, setRange] = useState<"7d" | "30d">("30d");
  const series = useMemo(() => getSellerSalesSeries(range), [range]);
  return (
    <div className="seller-panel">
      <div className="seller-panel-head">
        <div>
          <h2>Analytics</h2>
          <p>Revenue, orders and product performance (demo metrics from your catalogue).</p>
        </div>
        <select aria-label="Range" value={range} onChange={(e) => setRange(e.target.value as "7d" | "30d")}>
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
        </select>
      </div>
      <div className="seller-stat-grid">
        <article className="seller-stat-card"><div><small>Revenue</small><strong>{formatNaira(stats.totalSales)}</strong></div></article>
        <article className="seller-stat-card"><div><small>Orders</small><strong>{stats.totalOrders}</strong></div></article>
        <article className="seller-stat-card"><div><small>Products</small><strong>{stats.totalProducts}</strong></div></article>
        <article className="seller-stat-card"><div><small>Avg rating</small><strong>{stats.rating.toFixed(1)}</strong></div></article>
      </div>
      <div className="seller-chart-box">
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={series}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="label" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v: number) => formatNaira(v)} />
            <Area type="monotone" dataKey="value" stroke="#0a7a2f" fill="#bbf7d0" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function PromotionsPanel() {
  const [promos, setPromos] = useState([
    { id: "1", title: "Weekend flash sale", type: "Percentage", value: "15%", status: "Active" },
    { id: "2", title: "New customer ₦1,000 off", type: "Fixed", value: "₦1,000", status: "Scheduled" },
  ]);
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("10");

  return (
    <div className="seller-panel">
      <h2>Promotions</h2>
      <p className="seller-form-note">Create discounts and coupons for your storefront.</p>
      <form
        className="seller-form seller-promo-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) return;
          setPromos((p) => [
            { id: String(Date.now()), title: title.trim(), type: "Percentage", value: `${value}%`, status: "Active" },
            ...p,
          ]);
          setTitle("");
        }}
      >
        <label>Promotion name<input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="E.g. Easter sale" /></label>
        <label>Discount %<input value={value} onChange={(e) => setValue(e.target.value)} type="number" min="1" max="70" /></label>
        <button className="seller-primary-btn" type="submit">Create promotion</button>
      </form>
      <div className="seller-promo-list">
        {promos.map((p) => (
          <article key={p.id} className="seller-promo-card">
            <strong>{p.title}</strong>
            <span>{p.type} · {p.value}</span>
            <em>{p.status}</em>
          </article>
        ))}
      </div>
    </div>
  );
}

function SubscriptionPanel() {
  const plans = [
    { name: "Free", price: "₦0", features: ["Up to 20 products", "Basic analytics"] },
    { name: "Basic", price: "₦5,000/mo", features: ["Up to 100 products", "Promotions", "Priority listing"] },
    { name: "Professional", price: "₦15,000/mo", features: ["Unlimited products", "Video uploads", "Store builder"] },
    { name: "Premium", price: "₦35,000/mo", features: ["Everything in Pro", "Featured homepage", "Dedicated support"] },
  ];
  return (
    <div className="seller-panel">
      <h2>Subscription</h2>
      <p className="seller-form-note">Choose a plan. Payments connect to Paystack when the live billing tables are enabled.</p>
      <div className="seller-plan-grid">
        {plans.map((plan) => (
          <article key={plan.name} className={`seller-plan-card${plan.name === "Free" ? " is-current" : ""}`}>
            <strong>{plan.name}</strong>
            <span className="seller-plan-price">{plan.price}</span>
            <ul>{plan.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <button type="button" className="seller-secondary-btn">{plan.name === "Free" ? "Current plan" : "Upgrade"}</button>
          </article>
        ))}
      </div>
    </div>
  );
}

function SettingsPanel({ store }: { store: NonNullable<ReturnType<typeof getSellerStore>> }) {
  const [tab, setTab] = useState<"info" | "appearance" | "categories" | "delivery" | "social" | "advanced">("info");
  const [name, setName] = useState(store.name);
  const [desc, setDesc] = useState(store.description);
  const [phone, setPhone] = useState(store.phone);
  const [whatsapp, setWhatsapp] = useState(store.whatsapp);
  const [hours, setHours] = useState(store.openingHours);
  const [logo, setLogo] = useState(store.logo || "");
  const [banner, setBanner] = useState("");
  const [twitter, setTwitter] = useState("");
  const [tiktok, setTiktok] = useState("");
  const [instagram, setInstagram] = useState("");
  const [sections, setSections] = useState(["Hero banner", "Featured products", "All products", "About store"]);
  const [categories, setCategories] = useState(["All products", "Phones", "Accessories"]);

  const readFile = (file: File | undefined, cb: (url: string) => void) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => cb(String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const move = (index: number, dir: -1 | 1) => {
    const next = index + dir;
    if (next < 0 || next >= sections.length) return;
    setSections((list) => {
      const copy = [...list];
      const tmp = copy[index];
      copy[index] = copy[next];
      copy[next] = tmp;
      return copy;
    });
  };

  return (
    <div className="seller-panel seller-settings-page">
      <h2>Store Settings</h2>
      <p className="seller-form-note">Customize your store.</p>
      <div className="seller-settings-layout">
        <nav className="seller-settings-nav">
          {(
            [
              ["info", "Store Info"],
              ["appearance", "Appearance"],
              ["categories", "Categories"],
              ["delivery", "Delivery"],
              ["social", "Social Links"],
              ["advanced", "Advanced"],
            ] as const
          ).map(([id, label]) => (
            <button key={id} type="button" className={tab === id ? "is-active" : ""} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </nav>
        <div className="seller-settings-body">
          {tab === "info" && (
            <form
              className="seller-form"
              onSubmit={(e) => {
                e.preventDefault();
                window.alert("Store information saved (demo session). SQL migration ready for live shops table.");
              }}
            >
              <h3>Store Information</h3>
              <label>Store Name<input value={name} onChange={(e) => setName(e.target.value)} /></label>
              <label>Description<textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={3} /></label>
              <label>Phone<input value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
              <label>WhatsApp<input value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} /></label>
              <label>Opening hours<input value={hours} onChange={(e) => setHours(e.target.value)} /></label>
              <div className="seller-logo-banner-row">
                <div>
                  <span>Store Logo</span>
                  <div className="seller-logo-change">
                    {logo ? <img alt="" src={logo} /> : <span className="seller-logo-fallback">{store.initials}</span>}
                    <label className="seller-secondary-btn">
                      Change Logo
                      <input accept="image/*" hidden type="file" onChange={(e) => readFile(e.target.files?.[0], setLogo)} />
                    </label>
                  </div>
                </div>
                <div>
                  <span>Store Banner</span>
                  <div className="seller-banner-change">
                    {banner ? <img alt="" src={banner} /> : <div className="seller-banner-placeholder">Banner preview</div>}
                    <label className="seller-secondary-btn">
                      Change Banner
                      <input accept="image/*" hidden type="file" onChange={(e) => readFile(e.target.files?.[0], setBanner)} />
                    </label>
                  </div>
                </div>
              </div>
              <button className="seller-primary-btn" type="submit">Save Changes</button>
            </form>
          )}
          {tab === "appearance" && (
            <div>
              <h3>Appearance</h3>
              <p className="seller-form-note">Theme stays Robinson Plaza green. Upload logo and banner under Store Info.</p>
              <label>Primary accent<select defaultValue="green"><option value="green">Emerald green</option></select></label>
            </div>
          )}
          {tab === "categories" && (
            <div>
              <h3>Categories</h3>
              <ul className="seller-section-builder">
                {categories.map((c) => (
                  <li key={c}><span>{c}</span></li>
                ))}
              </ul>
              <button
                type="button"
                className="seller-secondary-btn"
                onClick={() => {
                  const value = window.prompt("New category name");
                  if (value?.trim()) setCategories((list) => [...list, value.trim()]);
                }}
              >
                Add category
              </button>
            </div>
          )}
          {tab === "delivery" && (
            <div>
              <h3>Delivery</h3>
              <label className="seller-check"><input type="checkbox" defaultChecked /> Offer pickup at Robinson Plaza</label>
              <label className="seller-check"><input type="checkbox" defaultChecked /> Delivery within Warri</label>
              <label>Delivery note<textarea rows={3} defaultValue="Same-day pickup available at the plaza." /></label>
            </div>
          )}
          {tab === "social" && (
            <div className="seller-form">
              <h3>Social Links</h3>
              <label>WhatsApp<input value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="23480..." /></label>
              <label>Twitter / X<input value={twitter} onChange={(e) => setTwitter(e.target.value)} placeholder="https://x.com/..." /></label>
              <label>TikTok<input value={tiktok} onChange={(e) => setTiktok(e.target.value)} placeholder="https://tiktok.com/@..." /></label>
              <label>Instagram<input value={instagram} onChange={(e) => setInstagram(e.target.value)} placeholder="https://instagram.com/..." /></label>
              <button type="button" className="seller-primary-btn" onClick={() => window.alert("Social links saved for this session.")}>Save social links</button>
            </div>
          )}
          {tab === "advanced" && (
            <div>
              <h3>Advanced — section order</h3>
              <p className="seller-form-note">Reorder storefront sections.</p>
              <ul className="seller-section-builder">
                {sections.map((section, index) => (
                  <li key={section}>
                    <span>{section}</span>
                    <div>
                      <button type="button" onClick={() => move(index, -1)} disabled={index === 0}>↑</button>
                      <button type="button" onClick={() => move(index, 1)} disabled={index === sections.length - 1}>↓</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function NotificationsPanel() {
  const items = [
    { id: 1, title: "New order received", body: "Order #RP1001 needs acceptance.", time: "2 min ago", unread: true },
    { id: 2, title: "Low stock alert", body: "One of your products is running low.", time: "1 hour ago", unread: true },
    { id: 3, title: "Promotion ending", body: "Weekend flash sale ends tomorrow.", time: "Yesterday", unread: false },
  ];
  return (
    <div className="seller-panel">
      <h2>Notifications</h2>
      <div className="seller-notify-list">
        {items.map((n) => (
          <article key={n.id} className={`seller-notify-card${n.unread ? " is-unread" : ""}`}>
            <strong>{n.title}</strong>
            <p>{n.body}</p>
            <small>{n.time}</small>
          </article>
        ))}
      </div>
    </div>
  );
}

function SupportPanel() {
  return (
    <div className="seller-panel">
      <h2>Support</h2>
      <p className="seller-form-note">Contact Robinson Plaza support for store verification, payouts and technical help.</p>
      <Link className="seller-primary-btn" to="/contact">Contact support</Link>
    </div>
  );
}
