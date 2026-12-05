import { useMemo, useState, type FormEvent } from "react";
import {
  Package,
  Plus,
  Search,
  Pencil,
  Trash2,
  Upload,
  Image as ImageIcon,
  Eye,
  ShieldCheck,
  MapPin,
  Tag,
  Smartphone,
} from "lucide-react";
import { formatNaira, type MarketplaceProduct } from "@/lib/marketplace-data";
import {
  deleteSellerProduct,
  publishSellerProduct,
  saveSellerProduct,
  getSellerStore,
} from "@/lib/seller-demo-data";

type Store = NonNullable<ReturnType<typeof getSellerStore>>;

/** Stock label tiers for Robinson Plaza */
export function getStockStatus(stock: number): { label: string; tone: "ok" | "few" | "urgent" | "out" } {
  if (stock > 50) return { label: "In Stock", tone: "ok" };
  if (stock >= 15) return { label: "Few units left", tone: "few" };
  if (stock > 0) return { label: `Only ${stock} left`, tone: "urgent" };
  return { label: "Out of Stock", tone: "out" };
}


/* -------------------------------------------------------------------------- */
/*                          1. MY PRODUCTS PANEL                              */
/* -------------------------------------------------------------------------- */

interface ProductsPanelProps {
  products: MarketplaceProduct[];
  onAdd: () => void;
  onEdit: (product: MarketplaceProduct) => void;
  onRefresh: () => void;
}

export function RedesignedProductsPanel({
  products,
  onAdd,
  onEdit,
  onRefresh,
}: ProductsPanelProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "low" | "out" | "uk_used">("all");

  const normalized = products.map((p) => {
    const stockVal = (p as MarketplaceProduct & { stock?: number }).stock;
    return {
      ...p,
      stock: typeof stockVal === "number" ? stockVal : 8,
    };
  });

  const counts = {
    all: normalized.length,
    active: normalized.filter((p) => p.stock > 0).length,
    low: normalized.filter((p) => p.stock > 0 && p.stock <= 5).length,
    out: normalized.filter((p) => p.stock === 0).length,
    uk_used: normalized.filter((p) => /uk/i.test(p.condition)).length,
  };

  const filtered = normalized.filter((p) => {
    const matchQuery = `${p.name} ${p.brand || ""}`.toLowerCase().includes(query.toLowerCase());
    if (!matchQuery) return false;
    if (filter === "active") return p.stock > 0;
    if (filter === "low") return p.stock > 0 && p.stock <= 5;
    if (filter === "out") return p.stock === 0;
    if (filter === "uk_used") return /uk/i.test(p.condition);
    return true;
  });

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"? This cannot be undone.`)) {
      deleteSellerProduct(id);
      onRefresh();
    }
  };

  const toggleStock = (product: MarketplaceProduct, currentStock: number) => {
    const newStock = currentStock > 0 ? 0 : 5;
    saveSellerProduct({
      ...product,
      stock: newStock,
    } as MarketplaceProduct & { stock: number });
    onRefresh();
  };

  return (
    <div className="seller-inv space-y-6">
      <div className="seller-inv-header">
        <div>
          <h2>Store Inventory</h2>
          <p>Manage listings, update prices, and track stock for Robinson Plaza.</p>
        </div>
        <button type="button" className="seller-primary-btn" onClick={onAdd}>
          <Plus /> Add New Product
        </button>
      </div>

      <div className="seller-inv-metrics">
        <div className="seller-inv-metric">
          <span>Total Items</span>
          <strong>{counts.all}</strong>
        </div>
        <div className="seller-inv-metric is-ok">
          <span>In Stock</span>
          <strong>{counts.active}</strong>
        </div>
        <div className="seller-inv-metric is-low">
          <span>Low Stock (≤5)</span>
          <strong>{counts.low}</strong>
        </div>
        <div className="seller-inv-metric is-out">
          <span>Out of Stock</span>
          <strong>{counts.out}</strong>
        </div>
      </div>

      <div className="seller-inv-toolbar">
        <div className="seller-search-wrap">
          <Search />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, brand, model…"
            aria-label="Search products"
          />
        </div>
        <div className="seller-filter-tabs">
          {(
            [
              ["all", `All (${counts.all})`],
              ["active", `In Stock (${counts.active})`],
              ["low", `Low (${counts.low})`],
              ["out", `Out (${counts.out})`],
              ["uk_used", `UK Used (${counts.uk_used})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={filter === id ? "is-active" : undefined}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="seller-inv-table-wrap">
        {filtered.length === 0 ? (
          <div className="seller-empty-products">
            <Package />
            <h3>No products found</h3>
            <p>No listings match this filter. Reset search or add a new gadget.</p>
            <button type="button" className="seller-primary-btn" onClick={onAdd}>
              <Plus /> Add Your First Product
            </button>
          </div>
        ) : (
          <div className="seller-product-list">
            {filtered.map((item) => {
              const discount =
                item.oldPrice && item.oldPrice > item.price
                  ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100)
                  : item.discount || 0;
              return (
                <article key={item.id} className="seller-product-row">
                  <div className="seller-product-main">
                    <img
                      src={item.image || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=200&q=60"}
                      alt=""
                      className="seller-product-thumb"
                    />
                    <div className="seller-product-meta">
                      <span className="seller-brand-line">{item.brand || "Store"}</span>
                      <strong>{item.name}</strong>
                      <span>
                        {item.category} · {item.condition}
                      </span>
                      <div className="seller-product-prices">
                        <em>{formatNaira(item.price)}</em>
                        {item.oldPrice ? <del>{formatNaira(item.oldPrice)}</del> : null}
                        {discount > 0 ? <span className="seller-discount-pill">-{discount}%</span> : null}
                      </div>
                    </div>
                  </div>
                  <div className="seller-product-side">
                    <button
                      type="button"
                      className={`seller-stock-pill is-${getStockStatus(item.stock).tone}`}
                      onClick={() => toggleStock(item, item.stock)}
                    >
                      {getStockStatus(item.stock).label}
                    </button>
                    <p className="seller-stock-hint">Tap to toggle stock</p>
                    <div className="seller-product-actions">
                      <button type="button" title="Edit" onClick={() => onEdit(item)}>
                        <Pencil />
                      </button>
                      <button type="button" title="Delete" onClick={() => handleDelete(item.id, item.name)}>
                        <Trash2 />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                      2. ADD / EDIT PRODUCT PANEL                           */
/* -------------------------------------------------------------------------- */

interface AddOrEditProductPanelProps {
  store: Store;
  productToEdit?: MarketplaceProduct | null;
  onDone: () => void;
}

export function RedesignedAddProductPanel({ store, productToEdit, onDone }: AddOrEditProductPanelProps) {
  const isEditing = Boolean(productToEdit);
  const existing = productToEdit as (MarketplaceProduct & {
    stock?: number;
    specs?: Record<string, string>;
    description?: string;
    warranty?: string;
  }) | null | undefined;

  const [name, setName] = useState(productToEdit?.name || "");
  const [brand, setBrand] = useState(productToEdit?.brand || "");
  const [category, setCategory] = useState(productToEdit?.category || "phones");
  const [condition, setCondition] = useState(productToEdit?.condition || "New");
  const [grade, setGrade] = useState("Grade A (Flawless)");
  const [price, setPrice] = useState(productToEdit ? String(productToEdit.price) : "");
  const [oldPrice, setOldPrice] = useState(productToEdit?.oldPrice ? String(productToEdit.oldPrice) : "");
  const [negotiable, setNegotiable] = useState(productToEdit?.negotiable ?? false);
  const [stock, setStock] = useState(productToEdit ? String(existing?.stock ?? 5) : "5");
  const [warranty, setWarranty] = useState(existing?.warranty || "1 Month Plaza Seller Warranty");
  const [description, setDescription] = useState(existing?.description || "");
  const [specs, setSpecs] = useState<Record<string, string>>({
    ram: existing?.specs?.ram || "",
    storage: existing?.specs?.storage || existing?.specs?.rom || "",
    battery: existing?.specs?.battery || "",
    sim: existing?.specs?.sim || "",
    processor: existing?.specs?.processor || "",
    cpu: existing?.specs?.cpu || "",
    gpu: existing?.specs?.gpu || "",
    screen: existing?.specs?.screen || "",
    tv_size: existing?.specs?.tv_size || "",
    resolution: existing?.specs?.resolution || "",
    os: existing?.specs?.os || "",
    connectivity: existing?.specs?.connectivity || "",
    stylus: existing?.specs?.stylus || "",
    console: existing?.specs?.console || "",
    pads: existing?.specs?.pads || "",
    compat: existing?.specs?.compat || "",
    connection: existing?.specs?.connection || "",
  });
  const [customKey, setCustomKey] = useState("");
  const [customVal, setCustomVal] = useState("");
  const setSpec = (key: string, value: string) => setSpecs((s) => ({ ...s, [key]: value }));
  const [images, setImages] = useState<string[]>(
    productToEdit?.images?.length
      ? productToEdit.images
      : productToEdit?.image
        ? [productToEdit.image]
        : [],
  );
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [primaryImageIdx, setPrimaryImageIdx] = useState(0);
  const [saving, setSaving] = useState(false);

  const priceNum = Number(price) || 0;
  const oldPriceNum = Number(oldPrice) || 0;
  const discountPercent =
    oldPriceNum > priceNum && priceNum > 0
      ? Math.round(((oldPriceNum - priceNum) / oldPriceNum) * 100)
      : 0;

  const handleImageFiles = (files: FileList | null) => {
    if (!files?.length) return;
    const list = Array.from(files);
    setImageFiles((prev) => [...prev, ...list]);
    list.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result) setImages((prev) => [...prev, String(reader.result)]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
    if (primaryImageIdx >= index && primaryImageIdx > 0) {
      setPrimaryImageIdx((prev) => prev - 1);
    }
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      window.alert("Please provide a product title.");
      return;
    }
    if (!priceNum) {
      window.alert("Please enter a valid selling price in Naira.");
      return;
    }
    const needsMedia = condition === "UK Used" || condition === "Secondhand";
    if (needsMedia && images.length === 0 && imageFiles.length === 0) {
      window.alert("UK Used and Secondhand products need at least one photo.");
      return;
    }

    const cover = images[primaryImageIdx] || images[0] || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80";
    const product: MarketplaceProduct & {
      stock?: number;
      tags?: string[];
      specs?: Record<string, string>;
      description?: string;
      warranty?: string;
    } = {
      id: productToEdit?.id || `seller-${store.id}-${Date.now()}`,
      name: name.trim(),
      brand: brand.trim() || store.name,
      category,
      price: priceNum,
      ...(oldPriceNum > priceNum ? { oldPrice: oldPriceNum } : {}),
      ...(discountPercent > 0 ? { discount: discountPercent } : {}),
      negotiable,
      rating: productToEdit?.rating ?? 4.9,
      reviews: productToEdit?.reviews ?? 0,
      storeId: store.id,
      condition: (condition === "Brand New" ? "New" : condition) as MarketplaceProduct["condition"],
      image: cover,
      images: images.length ? images : [cover],
      newlyAdded: !isEditing,
      bestSeller: productToEdit?.bestSeller ?? false,
      views: productToEdit?.views ?? 0,
      stock: Math.max(0, Number(stock) || 0),
      specs: {
        ...Object.fromEntries(Object.entries(specs).filter(([, v]) => v && String(v).trim())),
        grade: condition !== "New" && condition !== "Brand New" ? grade : "",
      },
      ...(description.trim() ? { description: description.trim() } : {}),
      warranty,
    };

    setSaving(true);
    try {
      if (isEditing) {
        saveSellerProduct(product);
        window.alert("Product updated. It will show on your public store.");
      } else {
        await publishSellerProduct({ store, product, imageFiles });
        window.alert("Product published. Open your public store to see it live.");
      }
      onDone();
    } catch (err) {
      console.error(err);
      saveSellerProduct(product);
      window.alert("Saved to this device. Public store will show it after refresh.");
      onDone();
    } finally {
      setSaving(false);
    }
  };

  const conditionLabel = condition === "New" ? "Brand New" : condition;

  return (
    <div className="seller-add-layout-v4">
      <div className="seller-add-topbar">
        <div>
          <span className="seller-eyebrow">
            {store.name} · Robinson Plaza, Warri
          </span>
          <h2>{isEditing ? `Edit: ${name || "Product"}` : "Add New Gadget Listing"}</h2>
        </div>
        <div className="seller-add-top-actions">
          <button type="button" className="seller-secondary-btn" onClick={onDone}>
            Cancel
          </button>
          <button type="submit" form="add-product-form-v4" className="seller-primary-btn" disabled={saving}>
            {saving ? "Saving…" : isEditing ? "Save & Update" : "Publish to Marketplace"}
          </button>
        </div>
      </div>

      <div className="seller-add-split">
        <form id="add-product-form-v4" className="seller-add-form-col" onSubmit={handleSave}>
          <section className="seller-add-card">
            <div className="seller-add-card-head">
              <h3>1. Product Photos</h3>
              <span>{images.length} added</span>
            </div>
            <label className="seller-upload-zone">
              <Upload />
              <strong>Click to upload gadget images</strong>
              <span>PNG, JPG · front, back, side · real plaza photos build trust</span>
              <input type="file" multiple accept="image/*" hidden onChange={(e) => handleImageFiles(e.target.files)} />
            </label>
            {images.length > 0 && (
              <div className="seller-upload-previews">
                {images.map((img, idx) => (
                  <div
                    key={idx}
                    className={`seller-upload-thumb${primaryImageIdx === idx ? " is-primary" : ""}`}
                    onClick={() => setPrimaryImageIdx(idx)}
                    onKeyDown={() => setPrimaryImageIdx(idx)}
                    role="button"
                    tabIndex={0}
                  >
                    <img src={img} alt="" />
                    {primaryImageIdx === idx && <span className="seller-cover-badge">COVER</span>}
                    <button
                      type="button"
                      aria-label="Remove"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeImage(idx);
                      }}
                    >
                      <Trash2 />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="seller-add-card">
            <h3>2. Device Information</h3>
            <div className="seller-form-grid">
              <div className="seller-field seller-field-full">
                <label htmlFor="title">Product title *</label>
                <input id="title" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. iPhone 15 Pro Max 256GB Natural Titanium" />
              </div>
              <div className="seller-field">
                <label htmlFor="brand">Brand</label>
                <input id="brand" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Apple, Samsung, Tecno…" />
              </div>
              <div className="seller-field">
                <label htmlFor="cat">Category *</label>
                <select id="cat" value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="phones">Phones</option>
                  <option value="laptops">Laptops</option>
                  <option value="desktops">Desktops</option>
                  <option value="tablets">Tablets</option>
                  <option value="accessories">Accessories</option>
                  <option value="gaming">Gaming</option>
                  <option value="tvs">Televisions</option>
                </select>
              </div>
            </div>
            <label className="seller-field-label">Device condition *</label>
            <div className="seller-condition-pills">
              {(["New", "UK Used", "Secondhand"] as const).map((c) => (
                <button key={c} type="button" className={condition === c || (c === "New" && condition === "Brand New") ? "is-active" : undefined} onClick={() => setCondition(c)}>
                  {c === "New" ? "Brand New" : c}
                </button>
              ))}
            </div>
            {(condition === "UK Used" || condition === "Secondhand") && (
              <div className="seller-field">
                <label htmlFor="grade">Cosmetic grade</label>
                <select id="grade" value={grade} onChange={(e) => setGrade(e.target.value)}>
                  <option>Grade A (Flawless)</option>
                  <option>Grade B (Minor marks)</option>
                  <option>Grade C (Noticeable wear)</option>
                </select>
              </div>
            )}
          </section>

          <section className="seller-add-card">
            <h3>3. Pricing &amp; Stock</h3>
            <div className="seller-form-grid">
              <div className="seller-field">
                <label htmlFor="price">Selling price (₦) *</label>
                <input id="price" inputMode="numeric" required value={price} onChange={(e) => setPrice(e.target.value)} placeholder="1250000" />
              </div>
              <div className="seller-field">
                <label htmlFor="old">Original / strike price (₦)</label>
                <input id="old" inputMode="numeric" value={oldPrice} onChange={(e) => setOldPrice(e.target.value)} placeholder="1400000" />
              </div>
              <div className="seller-field">
                <label>Discount</label>
                <div className="seller-readonly-pill">{discountPercent > 0 ? `${discountPercent}% OFF` : "No discount"}</div>
              </div>
              <div className="seller-field">
                <label htmlFor="stock">Stock quantity *</label>
                <input id="stock" inputMode="numeric" value={stock} onChange={(e) => setStock(e.target.value)} />
              </div>
            </div>
            <label className="seller-check">
              <input type="checkbox" checked={negotiable} onChange={(e) => setNegotiable(e.target.checked)} />
              <span>Open to WhatsApp price negotiation</span>
            </label>
          </section>

          
          <section className="seller-add-card">
            <div className="seller-add-card-head">
              <h3>4. Device specifications</h3>
            </div>
            <p className="seller-muted" style={{ marginTop: 0 }}>Fields adapt to category. Fill only what applies.</p>
            <div className="seller-form-grid">
              {(category === "phones" || category === "tablets") && (
                <>
                  <div className="seller-field"><label>RAM</label><input value={specs["ram"] || ""} onChange={(e) => setSpec("ram", e.target.value)} placeholder="4GB, 8GB, 12GB" /></div>
                  <div className="seller-field"><label>Storage / ROM</label><input value={specs["storage"] || ""} onChange={(e) => setSpec("storage", e.target.value)} placeholder="128GB, 256GB, 1TB" /></div>
                  <div className="seller-field"><label>Battery health %</label><input value={specs["battery"] || ""} onChange={(e) => setSpec("battery", e.target.value)} placeholder="89% (UK Used)" /></div>
                  <div className="seller-field"><label>SIM type</label><input value={specs["sim"] || ""} onChange={(e) => setSpec("sim", e.target.value)} placeholder="Dual SIM, eSIM + Nano" /></div>
                  <div className="seller-field"><label>Processor / chip</label><input value={specs["processor"] || ""} onChange={(e) => setSpec("processor", e.target.value)} placeholder="A16, Snapdragon 8 Gen 2" /></div>
                </>
              )}
              {category === "tablets" && (
                <>
                  <div className="seller-field"><label>Screen size</label><input value={specs["screen"] || ""} onChange={(e) => setSpec("screen", e.target.value)} placeholder="10.9-inch" /></div>
                  <div className="seller-field"><label>Connectivity</label><input value={specs["connectivity"] || ""} onChange={(e) => setSpec("connectivity", e.target.value)} placeholder="Wi-Fi + Cellular" /></div>
                  <div className="seller-field"><label>Stylus support</label><input value={specs["stylus"] || ""} onChange={(e) => setSpec("stylus", e.target.value)} placeholder="Apple Pencil" /></div>
                </>
              )}
              {(category === "laptops" || category === "desktops") && (
                <>
                  <div className="seller-field"><label>CPU</label><input value={specs["cpu"] || ""} onChange={(e) => setSpec("cpu", e.target.value)} placeholder="Core i7 12th Gen, M2" /></div>
                  <div className="seller-field"><label>RAM</label><input value={specs["ram"] || ""} onChange={(e) => setSpec("ram", e.target.value)} placeholder="16GB, 32GB" /></div>
                  <div className="seller-field"><label>Storage</label><input value={specs["storage"] || ""} onChange={(e) => setSpec("storage", e.target.value)} placeholder="512GB SSD" /></div>
                  <div className="seller-field"><label>GPU</label><input value={specs["gpu"] || ""} onChange={(e) => setSpec("gpu", e.target.value)} placeholder="RTX 3060 / Iris Xe" /></div>
                  <div className="seller-field"><label>Screen size</label><input value={specs["screen"] || ""} onChange={(e) => setSpec("screen", e.target.value)} placeholder="14, 15.6, 16 inch" /></div>
                  <div className="seller-field"><label>Battery health</label><input value={specs["battery"] || ""} onChange={(e) => setSpec("battery", e.target.value)} placeholder="Cycle count / %" /></div>
                </>
              )}
              {(category === "tvs" || category === "television") && (
                <>
                  <div className="seller-field"><label>Screen size</label><input value={specs["tv_size"] || ""} onChange={(e) => setSpec("tv_size", e.target.value)} placeholder="43, 55, 65 inch" /></div>
                  <div className="seller-field"><label>Resolution</label><input value={specs["resolution"] || ""} onChange={(e) => setSpec("resolution", e.target.value)} placeholder="4K UHD, OLED" /></div>
                  <div className="seller-field"><label>Smart OS</label><input value={specs["os"] || ""} onChange={(e) => setSpec("os", e.target.value)} placeholder="Google TV, webOS, Tizen" /></div>
                </>
              )}
              {category === "gaming" && (
                <>
                  <div className="seller-field"><label>Console model</label><input value={specs["console"] || ""} onChange={(e) => setSpec("console", e.target.value)} placeholder="PS5 Slim, Xbox Series X" /></div>
                  <div className="seller-field"><label>Storage</label><input value={specs["storage"] || ""} onChange={(e) => setSpec("storage", e.target.value)} placeholder="825GB SSD" /></div>
                  <div className="seller-field"><label>Controllers</label><input value={specs["pads"] || ""} onChange={(e) => setSpec("pads", e.target.value)} placeholder="2 wireless pads" /></div>
                </>
              )}
              {category === "accessories" && (
                <>
                  <div className="seller-field"><label>Compatibility</label><input value={specs["compat"] || ""} onChange={(e) => setSpec("compat", e.target.value)} placeholder="iPhone, Android, Universal" /></div>
                  <div className="seller-field"><label>Connectivity</label><input value={specs["connection"] || ""} onChange={(e) => setSpec("connection", e.target.value)} placeholder="Bluetooth 5.3, USB-C" /></div>
                </>
              )}
              {/* Always show generic fallbacks if category not matched above */}
              {!["phones","tablets","laptops","desktops","tvs","television","gaming","accessories"].includes(category) && (
                <>
                  <div className="seller-field"><label>RAM</label><input value={specs["ram"] || ""} onChange={(e) => setSpec("ram", e.target.value)} placeholder="8GB" /></div>
                  <div className="seller-field"><label>Storage</label><input value={specs["storage"] || ""} onChange={(e) => setSpec("storage", e.target.value)} placeholder="256GB" /></div>
                </>
              )}
            </div>
            <div className="seller-custom-spec">
              <label>Add custom specification</label>
              <div className="seller-custom-spec-row">
                <input value={customKey} onChange={(e) => setCustomKey(e.target.value)} placeholder="Label e.g. Color" />
                <input value={customVal} onChange={(e) => setCustomVal(e.target.value)} placeholder="Value e.g. Space Grey" />
                <button
                  type="button"
                  className="seller-primary-btn"
                  onClick={() => {
                    if (customKey.trim() && customVal.trim()) {
                      setSpec(customKey.trim(), customVal.trim());
                      setCustomKey("");
                      setCustomVal("");
                    }
                  }}
                >
                  Add
                </button>
              </div>
              {Object.entries(specs).filter(([k,v]) => v && !["ram","storage","battery","sim","processor","cpu","gpu","screen","tv_size","resolution","os","connectivity","stylus","console","pads","compat","connection"].includes(k)).length > 0 && (
                <div className="seller-preview-chips" style={{ marginTop: 10 }}>
                  {Object.entries(specs).filter(([k,v]) => v && !["ram","storage","battery","sim","processor","cpu","gpu","screen","tv_size","resolution","os","connectivity","stylus","console","pads","compat","connection"].includes(k)).map(([k,v]) => (
                    <span key={k}>{k}: {v}</span>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="seller-add-card">
            <h3>5. Warranty &amp; description</h3>
            <div className="seller-field">
              <label htmlFor="war">Warranty</label>
              <select id="war" value={warranty} onChange={(e) => setWarranty(e.target.value)}>
                <option>1 Month Plaza Seller Warranty</option>
                <option>3 Months Seller Warranty</option>
                <option>6 Months Official Brand Warranty</option>
                <option>7-Day Inspection Testing Warranty</option>
              </select>
            </div>
            <div className="seller-field">
              <label htmlFor="desc">Description</label>
              <textarea id="desc" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Accessories included, box, charger, notes for buyers…" />
            </div>
          </section>
        </form>

        <aside className="seller-add-preview-col">
          <div className="seller-preview-label">
            <Eye /> Live customer preview
            <span>Realtime</span>
          </div>
          <div className="seller-preview-card">
            <div className="seller-preview-badges">
              <span className="seller-preview-cond">{conditionLabel}</span>
              {discountPercent > 0 && <span className="seller-preview-off">{discountPercent}% OFF</span>}
            </div>
            <div className="seller-preview-image">
              {images[primaryImageIdx] || images[0] ? (
                <img src={images[primaryImageIdx] || images[0]} alt="" />
              ) : (
                <div className="seller-preview-placeholder">
                  <ImageIcon />
                  <span>Upload photos to preview</span>
                </div>
              )}
            </div>
            <div className="seller-preview-store">
              <MapPin /> {store.name} · Robinson Plaza, Warri
            </div>
            <div className="seller-preview-title">
              <span>{brand || store.name}</span>
              <h3>{name || "Your product title"}</h3>
              <div className="seller-preview-price">
                <strong>{priceNum > 0 ? formatNaira(priceNum) : "₦0"}</strong>
                {oldPriceNum > priceNum && <del>{formatNaira(oldPriceNum)}</del>}
              </div>
            </div>
            <div className="seller-preview-chips">
              {specs["ram"] && <span>RAM: {specs["ram"]}</span>}
              {specs["storage"] && <span>ROM: {specs["storage"]}</span>}
              {specs["battery"] && <span>Battery: {specs["battery"]}</span>}
              {specs["cpu"] && <span>CPU: {specs["cpu"]}</span>}
            </div>
            <div className="seller-preview-warranty">
              <ShieldCheck /> {warranty}
            </div>
            <div className="seller-preview-actions">
              <span>Add to Cart</span>
              <span>WhatsApp Vendor</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
