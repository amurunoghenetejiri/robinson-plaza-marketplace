import { useEffect, useMemo, useRef, useState, type FormEvent, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowDownWideNarrow,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Blend,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  Dumbbell,
  Flame,
  Gift,
  Grid2X2,
  Headphones,
  Heart,
  House,
  Laptop,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Monitor,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Star,
  Store,
  Trash2,
  Truck,
  User,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  categories,
  emptyProductFilters,
  filterProducts,
  formatNaira,
  getProduct,
  getStore,
  getStoreBranding,
  getStoreLogo,
  getStoreBySlug,
  getStoreProducts,
  products,
  stores,
  type MarketplaceProduct,
  type MarketplaceStore,
  type ProductFilters,
  getAllCatalogueProducts,
} from "@/lib/marketplace-data";
import { useMarketplace } from "@/components/marketplace/marketplace-provider";
import plazaHero from "@/assets/robinson-plaza-hero.webp";
import plazaLogo from "@/assets/robinson-plaza-logo.png";
import { FloatingCartFab } from "@/components/marketplace/floating-cart-fab";

const categoryIcons: Record<string, LucideIcon> = {
  phones: Smartphone,
  laptops: Laptop,
  desktops: Monitor,
  accessories: Headphones,
  fashion: Shirt,
  beauty: Sparkles,
  "home-living": House,
  gaming: Blend,
  appliances: Grid2X2,
  sports: Dumbbell,
  "books-stationery": BookOpen,
  more: Grid2X2,
};

function CategoryIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = categoryIcons[slug] ?? Grid2X2;
  return <Icon aria-hidden="true" className={className} />;
}

export function MarketplaceLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link aria-label="Robinson Plaza home" className={`marketplace-logo${compact ? " is-compact" : ""}`} to="/">
      <img alt="Robinson Plaza" className="marketplace-logo-img" src={plazaLogo} />
    </Link>
  );
}

function HeaderSearch() {
  const navigate = useNavigate();
  const { searchHistory, searchQuery, setSearchQuery, rememberSearch } = useMarketplace();
  const [value, setValue] = useState(searchQuery);
  const [open, setOpen] = useState(false);

  useEffect(() => setValue(searchQuery), [searchQuery]);

  const matchingProducts = value.trim()
    ? products
        .filter((product) => product && product.id && `${product.name ?? ""} ${product.brand ?? ""}`.toLowerCase().includes(value.trim().toLowerCase()))
        .slice(0, 3)
    : [];
  const matchingStores = value.trim()
    ? stores.filter((store) => store.name.toLowerCase().includes(value.trim().toLowerCase())).slice(0, 2)
    : [];

  const search = (query: string) => {
    setValue(query);
    setSearchQuery(query);
    rememberSearch(query);
    setOpen(false);
    navigate({ to: "/search" });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    search(value.trim());
  };

  return (
    <form className="marketplace-search" onSubmit={handleSubmit} role="search">
      <Input
        aria-label="Search products and stores"
        autoComplete="off"
        onBlur={() => window.setTimeout(() => setOpen(false), 120)}
        onChange={(event) => setValue(event.target.value)}
        onFocus={() => setOpen(true)}
        placeholder="Search products, stores and more..."
        value={value}
      />
      <Button aria-label="Search" className="marketplace-search-submit" size="icon" type="submit">
        <Search />
      </Button>
      {open && (matchingProducts.length > 0 || matchingStores.length > 0 || (!value && searchHistory.length > 0)) && (
        <div className="marketplace-search-popover">
          {matchingProducts.length > 0 && <p className="marketplace-search-label">Products</p>}
          {matchingProducts.map((product) => (
            <button key={product.id} className="marketplace-search-option" onMouseDown={(event) => event.preventDefault()} onClick={() => search(product.name)} type="button">
              <Search aria-hidden="true" />
              <span>{product.name}</span>
              <ChevronRight aria-hidden="true" />
            </button>
          ))}
          {matchingStores.length > 0 && <p className="marketplace-search-label">Stores</p>}
          {matchingStores.map((store) => (
            <Link
              key={store.id}
              className="marketplace-search-option"
              onClick={() => setOpen(false)}
              onMouseDown={(event) => event.preventDefault()}
              params={{ slug: store.slug }}
              to="/store/$slug"
            >
              <Store aria-hidden="true" />
              <span>{store.name}</span>
              <ChevronRight aria-hidden="true" />
            </Link>
          ))}
          {!value && searchHistory.length > 0 && <p className="marketplace-search-label">Recent searches</p>}
          {!value && searchHistory.map((query) => (
            <button key={query} className="marketplace-search-option" onMouseDown={(event) => event.preventDefault()} onClick={() => search(query)} type="button">
              <Clock3 aria-hidden="true" />
              <span>{query}</span>
              <ChevronRight aria-hidden="true" />
            </button>
          ))}
        </div>
      )}
    </form>
  );
}

function Header() {
  const { cartCount, wishlist } = useMarketplace();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="marketplace-header">
      <div className="marketplace-topbar">
        <div className="marketplace-topbar-inner">
          <div className="marketplace-brand-row">
            <Button aria-label={menuOpen ? "Close menu" : "Open menu"} className="mobile-menu-toggle" onClick={() => setMenuOpen((open) => !open)} size="icon" variant="ghost">
              {menuOpen ? <X /> : <Menu />}
            </Button>
            <MarketplaceLogo />
          </div>
          <div className="desktop-search"><HeaderSearch /></div>
          <div className="marketplace-quick-links">
            <Link to="/wishlist" className="header-action desktop-only-action" aria-label="Wishlist">
              <Heart aria-hidden="true" />
              <span>Wishlist</span>
              {wishlist.length > 0 && <small>{wishlist.length}</small>}
            </Link>
            <Link to="/cart" className="header-action header-cart-action desktop-only-action" aria-label="Cart">
              <ShoppingCart aria-hidden="true" />
              <span>Cart</span>
              {cartCount > 0 && <small>{cartCount}</small>}
            </Link>
            <Link to="/account" className="header-action header-profile desktop-only-action" aria-label="Account">
              <User aria-hidden="true" />
              <span>Account</span>
            </Link>
          </div>
          <Link aria-label="Search products" className="mobile-search-link" to="/search"><Search aria-hidden="true" /></Link>
        </div>
      </div>
      
      <nav aria-label="Main navigation" className="marketplace-nav">
        <div className="marketplace-nav-inner">
          <details className="all-categories-menu">
            <summary><Grid2X2 aria-hidden="true" /> All Categories <ChevronDown aria-hidden="true" /></summary>
            <div className="category-menu-popover">
              <Link to="/electronics"><Laptop aria-hidden="true" className="category-icon" />Electronics</Link>
              <Link params={{ category: "phones" }} to="/category/$category"><Smartphone aria-hidden="true" className="category-icon" />Phones</Link>
              <Link params={{ category: "laptops" }} to="/category/$category"><Laptop aria-hidden="true" className="category-icon" />Laptops</Link>
              <Link params={{ category: "desktops" }} to="/category/$category"><Monitor aria-hidden="true" className="category-icon" />Desktops</Link>
              <Link params={{ category: "accessories" }} to="/category/$category"><Headphones aria-hidden="true" className="category-icon" />Accessories</Link>
              <div className="category-menu-divider" />
              <Link params={{ collection: "uk-used" }} to="/collections/$collection"><BadgeCheck aria-hidden="true" className="category-icon" />UK Used Products</Link>
              <Link params={{ collection: "secondhand" }} to="/collections/$collection"><RotateCcw aria-hidden="true" className="category-icon" />Secondhand Products</Link>
            </div>
          </details>
          <Link activeOptions={{ exact: true }} activeProps={{ className: "nav-active" }} to="/"><House aria-hidden="true" /> Home</Link>
          <Link activeProps={{ className: "nav-active" }} to="/stores"><Store aria-hidden="true" /> Stores</Link>
          <Link params={{ collection: "deals" }} activeProps={{ className: "nav-active" }} to="/collections/$collection"><Gift aria-hidden="true" /> Deals</Link>
          <Link params={{ collection: "flash-sales" }} activeProps={{ className: "nav-active" }} to="/collections/$collection"><Flame aria-hidden="true" /> Flash Sales</Link>
          <Link activeProps={{ className: "nav-active" }} to="/repairs"><Wrench aria-hidden="true" /> Repairs</Link>
          <Link activeProps={{ className: "nav-active" }} to="/bookings"><Clock3 aria-hidden="true" /> My Bookings</Link>
          <Link activeProps={{ className: "nav-active" }} to="/about"><BadgeCheck aria-hidden="true" /> About</Link>
          <Link activeProps={{ className: "nav-active" }} to="/contact"><Mail aria-hidden="true" /> Contact</Link>
        </div>
      </nav>
      {menuOpen && (
        <div className="mobile-menu-backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />
      )}
      {menuOpen && (
        <nav aria-label="Mobile navigation" className="mobile-menu-panel mobile-menu-fullscreen is-open">
          <div className="mobile-menu-head">
            <MarketplaceLogo />
            <button type="button" className="mobile-menu-close" aria-label="Close menu" onClick={() => setMenuOpen(false)}><X /></button>
          </div>
          <p className="mobile-menu-tag">Shop 1,100+ stores · Warri</p>
          <Link onClick={() => setMenuOpen(false)} to="/products">All products</Link>
          <Link onClick={() => setMenuOpen(false)} to="/stores">Stores</Link>
          <Link onClick={() => setMenuOpen(false)} to="/repairs">Repairs</Link>
          <Link onClick={() => setMenuOpen(false)} to="/bookings">My bookings</Link>
          <Link onClick={() => setMenuOpen(false)} params={{ collection: "uk-used" }} to="/collections/$collection">UK Used Products</Link>
          <Link onClick={() => setMenuOpen(false)} params={{ collection: "secondhand" }} to="/collections/$collection">Secondhand Products</Link>
          <Link onClick={() => setMenuOpen(false)} params={{ collection: "deals" }} to="/collections/$collection">Deals</Link>
          <Link onClick={() => setMenuOpen(false)} params={{ collection: "flash-sales" }} to="/collections/$collection">Flash Sales</Link>
          <Link onClick={() => setMenuOpen(false)} to="/wishlist">Wishlist</Link>
          <Link onClick={() => setMenuOpen(false)} to="/account">Account</Link>
          <Link onClick={() => setMenuOpen(false)} to="/help">Help centre</Link>
        </nav>
      )}
    </header>
  );
}

function MobileNavigation() {
  const { cartCount } = useMarketplace();
  return (
    <nav aria-label="Mobile shortcuts" className="mobile-bottom-nav mobile-bottom-nav-v2">
      <div className="mobile-bottom-nav-inner">
        <Link activeOptions={{ exact: true }} activeProps={{ className: "mobile-nav-active" }} to="/">
          <span className="nav-pill"><House aria-hidden="true" className="nav-icon" /></span>
          <span>Home</span>
        </Link>
        <Link activeProps={{ className: "mobile-nav-active" }} to="/stores">
          <span className="nav-pill"><Store aria-hidden="true" className="nav-icon" /></span>
          <span>Stores</span>
        </Link>
        <Link activeProps={{ className: "mobile-nav-active" }} className="mobile-nav-cart" to="/cart">
          <span className="nav-pill nav-pill-cart">
            <ShoppingCart aria-hidden="true" className="nav-icon" />
            {cartCount > 0 && <small>{cartCount > 99 ? "99+" : cartCount}</small>}
          </span>
          <span>Cart</span>
        </Link>
        <Link activeProps={{ className: "mobile-nav-active" }} to="/account">
          <span className="nav-pill"><User aria-hidden="true" className="nav-icon" /></span>
          <span>Account</span>
        </Link>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="marketplace-footer">
      <div className="marketplace-footer-inner">
        <div className="footer-brand">
          <MarketplaceLogo />
          <p>Discover stores and everyday finds from Robinson Plaza, Warri.</p>
          <span><MapPin aria-hidden="true" /> Warri, Delta State, Nigeria</span>
        </div>
        <div className="footer-column"><strong>Discover</strong><Link to="/products">All products</Link><Link to="/stores">Stores</Link><Link params={{ collection: "deals" }} to="/collections/$collection">Deals</Link><Link params={{ collection: "new-arrivals" }} to="/collections/$collection">New arrivals</Link></div>
        <div className="footer-column"><strong>About Robinson Plaza</strong><Link to="/about">About us</Link><Link to="/contact">Contact</Link><Link to="/delivery">Delivery information</Link><Link to="/returns">Returns</Link></div>
        <div className="footer-column"><strong>Help & policies</strong><Link to="/help">Help centre</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/help">Shopping questions</Link></div>
      </div>
      <div className="marketplace-footer-bottom">© 2026 Robinson Plaza · Sample listings are for demonstration.</div>
    </footer>
  );
}

export function MarketplaceLayout({ children }: { children: ReactNode }) {
  return (
    <div className="marketplace-shell">
      <Header />
      <main className="marketplace-main">{children}</main>
      <Footer />
      <MobileNavigation />
      <FloatingCartFab />
    </div>
  );
}

function SectionHeading({ title, link }: { title: string; link?: ReactNode }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {link && <span className="section-heading-link">{link}</span>}
    </div>
  );
}

const HOME_CATEGORY_SLUGS = ["phones", "laptops", "desktops", "accessories", "gaming", "beauty"];

function CategoryShortcuts() {
  return (
    <div className="category-shortcuts" aria-label="Shop by category">
      {categories.filter((category) => HOME_CATEGORY_SLUGS.includes(category.slug)).map((category) => (
        <Link key={category.slug} className="category-shortcut" params={{ category: category.slug }} to="/category/$category">
          <CategoryIcon className="category-icon" slug={category.slug} />
          <span>{category.label}</span>
        </Link>
      ))}
      <Link className="category-shortcut" to="/products"><Grid2X2 aria-hidden="true" className="category-icon" /><span>More</span></Link>
    </div>
  );
}

function StoreCard({ store }: { store: MarketplaceStore }) {
  if (!store || !store.id) return null;
  const branding = getStoreBranding(store.id);
  const banner =
    branding?.bannerImage ||
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80";
  return (
    <article className="store-card store-card-v2 store-card-blur">
      <div className="store-card-bg" aria-hidden="true">
        <img alt="" className="store-card-bg-img" src={banner} />
        <div className="store-card-bg-shade" />
      </div>
      <div className="store-card-body">
        <div className="store-card-top">
          <img alt={`${store.name} logo`} className="store-avatar store-card-logo store-logo-img" src={getStoreLogo(store)} />
          <div className="store-card-copy">
            <strong>
              {store.name}
              {store.verified && (
                <span className="verified-chip">
                  <BadgeCheck aria-hidden="true" /> Verified
                </span>
              )}
            </strong>
            <span className="store-rating">
              <Star aria-hidden="true" /> {store.rating.toFixed(1)}{" "}
              <small>
                ({store.reviews >= 1000 ? `${(store.reviews / 1000).toFixed(1)}k` : store.reviews} reviews)
              </small>
            </span>
            <span className="store-card-desc">{store.description}</span>
            <span className="store-card-location">
              <MapPin aria-hidden="true" /> {store.location}
            </span>
          </div>
        </div>
        <Link className="store-visit-link" params={{ slug: store.slug }} to="/store/$slug">
          Visit Store <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      {store.topSeller && <span className="top-seller-badge">Top Seller</span>}
    </article>
  );
}

function ProductCard({ product, compact = false }: { product: MarketplaceProduct; compact?: boolean }) {
  if (!product || !product.id) return null;
  const { addToCart, toggleWishlist, wishlist } = useMarketplace();
  if (!product) return null;
  const store = getStore(product.storeId);
  const saved = wishlist.includes(product.id);

  return (
    <article className={`product-card${compact ? " product-card-compact" : ""}${product.category === "fashion" || product.category === "beauty" ? " art-card" : ""}`}>
      <div className="product-card-image-wrap">
        <Link aria-label={`View ${product.name}`} className="product-card-image-link" params={{ productId: product.id }} to="/product/$productId">
          <img alt={product.name} className="product-card-image" loading="lazy" src={product.image} />
        </Link>
        {product.discount !== undefined && <span className="product-discount">-{product.discount}%</span>}
        <Button aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`} className={`product-favorite${saved ? " is-saved" : ""}`} onClick={() => toggleWishlist(product.id)} size="icon" title={saved ? "Remove from wishlist" : "Save to wishlist"} variant="ghost">
          <Heart aria-hidden="true" />
        </Button>
        <Button
          aria-label={`Add ${product.name} to cart`}
          className="product-add-cart"
          data-product-id={product.id}
          onClick={(event) => {
            const target = event.currentTarget as HTMLElement;
            const rect = target.getBoundingClientRect();
            addToCart(product);
            window.dispatchEvent(
              new CustomEvent("rp-fly-to-cart", {
                detail: {
                  image: product.image,
                  x: rect.left + rect.width / 2,
                  y: rect.top + rect.height / 2,
                },
              }),
            );
          }}
          size="icon"
          title="Add to cart"
          variant="secondary"
        >
          <ShoppingCart aria-hidden="true" />
        </Button>
      </div>
      <div className="product-card-body">
        <Link className="product-card-name" params={{ productId: product.id }} to="/product/$productId">{product.name}</Link>
        {store && <Link className="product-card-store" params={{ slug: store.slug }} to="/store/$slug">{store.name}</Link>}
        <div className="product-card-prices"><strong>{formatNaira(product.price)}</strong>{product.oldPrice !== undefined && <del>{formatNaira(product.oldPrice)}</del>}</div>
        <div className="product-card-meta"><span className="product-rating"><Star aria-hidden="true" /> {product.rating.toFixed(1)}</span><span>({product.reviews})</span>{product.negotiable && <span className="negotiable-tag">Negotiable</span>}</div>
        <span className="condition-tag">{product.condition}</span>
      </div>
    </article>
  );
}

function ProductGrid({ items, emptyText = "No products match these filters." }: { items: MarketplaceProduct[]; emptyText?: string }) {
  if (items.length === 0) {
    return <div className="empty-results"><Search aria-hidden="true" /><p>{emptyText}</p><Link to="/products">Browse all products <ArrowRight aria-hidden="true" /></Link></div>;
  }
  const list = items ?? [];
  if (list.length === 0) return <p className="empty-grid-note">{emptyText}</p>;
  return <div className="product-grid">{list.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}

function ProductShelf({ title, collection, items }: { title: string; collection: string; items: MarketplaceProduct[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [progress, setProgress] = useState(0);

  const updateScrollState = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setCanScrollLeft(track.scrollLeft > 8);
    setCanScrollRight(track.scrollLeft < max - 8);
    setProgress(max > 0 ? track.scrollLeft / max : 0);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateScrollState();
    track.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      track.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [items.length]);

  if (items.length === 0) return null;
  return (
    <section className="home-section product-shelf-section">
      <SectionHeading title={title} link={<Link params={{ collection }} to="/collections/$collection">See all <ArrowRight aria-hidden="true" /></Link>} />
      <div className="product-shelf-wrap">
        <div
          className={`product-shelf-track${canScrollLeft ? " has-left-fade" : ""}${canScrollRight ? " has-right-fade" : ""}`}
          ref={trackRef}
        >
          {items.map((product) => (
            <div className="product-shelf-item" key={product.id}>
              <ProductCard compact product={product} />
            </div>
          ))}
        </div>
        <div className="shelf-scroll-dots" aria-hidden="true">
          {[0, 1, 2].map((dot) => {
            const active =
              progress < 0.33 ? dot === 0 : progress < 0.66 ? dot === 1 : dot === 2;
            return <span key={dot} className={`shelf-dot${active ? " is-active" : ""}`} />;
          })}
        </div>
      </div>
    </section>
  );
}

const heroSlides = [
  {
    id: "flash",
    eyebrow: "⚡ Flash deals · Today only",
    title: "Flash prices.",
    highlight: "Gone by night.",
    copy: "Phones, laptops and gadgets from Robinson Plaza stores — limited stock.",
    action: "Shop flash deals",
    href: "/collections/deals",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1400&q=80",
    accent: "#fbbf24",
  },
  {
    id: "new",
    eyebrow: "✨ Just landed",
    title: "New arrivals.",
    highlight: "Fresh stock weekly.",
    copy: "Latest phones, UK used and accessories from verified Warri stores.",
    action: "See new picks",
    href: "/collections/new-arrivals",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1400&q=80",
    accent: "#34d399",
  },
  {
    id: "premium",
    eyebrow: "👑 Premium selection",
    title: "Premium gadgets.",
    highlight: "Trusted sellers.",
    copy: "iPhones, Samsungs and laptops with clear condition and store support.",
    action: "Browse premium",
    href: "/products",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1400&q=80",
    accent: "#a78bfa",
  },
  {
    id: "prizes",
    eyebrow: "🎁 Promo & prizes",
    title: "Win more.",
    highlight: "Shop & unlock offers.",
    copy: "Promo prices, bundle savings and store rewards across the plaza.",
    action: "Explore promos",
    href: "/collections/deals",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1400&q=80",
    accent: "#fb7185",
  },
];

function HeroBanner() {
  const [slide, setSlide] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((s) => (s + 1) % heroSlides.length);
      setAnimKey((k) => k + 1);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const go = (index: number) => {
    setSlide(((index % heroSlides.length) + heroSlides.length) % heroSlides.length);
    setAnimKey((k) => k + 1);
  };

  const current = heroSlides[slide] ?? heroSlides[0];

  return (
    <section aria-label="Featured promotions" className="plaza-hero plaza-hero-v3">
      {heroSlides.map((item, index) => (
        <img
          key={item.id}
          alt=""
          aria-hidden={index !== slide}
          className={`plaza-hero-image${index === slide ? " is-active" : ""}`}
          src={item.image}
          fetchPriority={index === 0 ? "high" : "low"}
        />
      ))}
      <div className="plaza-hero-overlay plaza-hero-overlay-soft" />
      <div className="plaza-hero-copy" key={animKey}>
        <p className="plaza-hero-eyebrow">{current.eyebrow}</p>
        <h1>
          {current.title}
          <span style={{ color: current.accent }}>{current.highlight}</span>
        </h1>
        <p className="plaza-hero-description">{current.copy}</p>
        <Link className="hero-action" to={current.href as any}>
          {current.action}
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <button
        type="button"
        className="hero-edge-btn hero-edge-left"
        aria-label="Previous slide"
        onClick={() => go(slide - 1)}
      >
        <ChevronLeft />
      </button>
      <button
        type="button"
        className="hero-edge-btn hero-edge-right"
        aria-label="Next slide"
        onClick={() => go(slide + 1)}
      >
        <ChevronRight />
      </button>
      <div className="hero-dots-center" aria-label={`Slide ${slide + 1} of ${heroSlides.length}`}>
        {heroSlides.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-label={`Show slide ${index + 1}`}
            aria-current={index === slide}
            className={index === slide ? "hero-dot hero-dot-active" : "hero-dot"}
            onClick={() => go(index)}
          />
        ))}
      </div>
    </section>
  );
}

function OfferBanner() {
  const featured = products.find((product) => product && product.image && (product.discount ?? 0) > 0) ?? products[0];
  return (
    <Link className="offer-banner offer-banner-v2" params={{ collection: "deals" }} to="/collections/$collection">
      <span className="offer-banner-copy">
        <span className="offer-eyebrow">🎁 Promo week · Warri</span>
        <strong className="offer-title">New prizes.<br />Real savings.</strong>
        <span className="offer-cta">Claim deals now <ArrowRight aria-hidden="true" /></span>
      </span>
      {featured && <img alt="" className="offer-banner-image" loading="lazy" src={featured.image} />}
    </Link>
  );
}

export function HomePage() {
  const catalog = products.filter((product): product is MarketplaceProduct => Boolean(product && product.id && product.name));
  const topStores = [...(stores ?? [])].filter((s) => s && s.id && s.verified).sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0)).slice(0, 8);
  const trending = [...catalog].sort((a, b) => (b.views ?? 0) - (a.views ?? 0)).slice(0, 6);
  const newest = catalog.filter((product) => product.newlyAdded).slice(0, 6);
  const bestSellers = catalog.filter((product) => product.bestSeller).slice(0, 8);
  const deals = [...catalog].filter((product) => (product.discount ?? 0) > 0).sort((a, b) => (b.discount ?? 0) - (a.discount ?? 0)).slice(0, 8);
  const flashSales = catalog.filter((product) => (product.discount ?? 0) >= 15).slice(0, 8);
  const recommended = [...catalog].filter((product) => product.rating >= 4.7).sort((a, b) => b.rating - a.rating).slice(0, 8);
  const nearby = catalog.filter((product) => getStore(product.storeId)?.location === "Robinson Plaza, Warri").slice(0, 8);
  return (
    <div className="home-page home-page-v2">
      <HeroBanner />

      <section className="home-quick-strip" aria-label="Quick links">
        <Link className="quick-chip quick-chip-soft" to="/products"><Grid2X2 aria-hidden="true" /> Browse all</Link>
        <Link className="quick-chip quick-chip-soft" params={{ collection: "deals" }} to="/collections/$collection"><Gift aria-hidden="true" /> Hot deals</Link>
        <Link className="quick-chip quick-chip-soft" params={{ collection: "uk-used" }} to="/collections/$collection"><BadgeCheck aria-hidden="true" /> UK used</Link>
        <a className="quick-chip quick-chip-soft" href="/repairs"><Wrench aria-hidden="true" /> Fix device</a>
        <Link className="quick-chip quick-chip-soft" to="/stores"><Store aria-hidden="true" /> Stores</Link>
      </section>

      <CategoryShortcuts />

      <section className="home-section home-spotlight">
        <SectionHeading title="Top Rated Stores" link={<Link to="/stores">View all <ArrowRight aria-hidden="true" /></Link>} />
        <div className="home-stores-scroll" aria-label="Top rated stores">
          {topStores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
        <OfferBanner />
      </section>

      <section className="home-section">
        <SectionHeading title="Trending now" link={<Link to="/products">See all <ArrowRight aria-hidden="true" /></Link>} />
        <div className="product-grid home-trending-grid">{trending.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>
      <section className="home-section">
        <SectionHeading title="Just Added" link={<Link params={{ collection: "new-arrivals" }} to="/collections/$collection">See all new arrivals <ArrowRight aria-hidden="true" /></Link>} />
        <div className="product-grid">{newest.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>
      <ProductShelf collection="best-sellers" items={bestSellers} title="Best Sellers" />
      <ProductShelf collection="recommended" items={recommended} title="Recommended Products" />
      <ProductShelf collection="deals" items={deals} title="Special Discounts" />
      <ProductShelf collection="flash-sales" items={flashSales} title="Flash Sale Picks" />
      <ProductShelf collection="near-you" items={nearby} title="Products Near You" />
      <section className="trust-strip" aria-label="Marketplace information">
        <div><Truck aria-hidden="true" /><span><strong>Shop in one place</strong><small>Explore stores across the plaza</small></span></div>
        <div><ShieldCheck aria-hidden="true" /><span><strong>Know the seller</strong><small>Browse each store's details</small></span></div>
        <div><RotateCcw aria-hidden="true" /><span><strong>Clear product details</strong><small>Check condition and pricing</small></span></div>
      </section>
    </div>
  );
}


type SortOrder = "recommended" | "newest" | "price-low" | "price-high" | "rating";

export function ProductCatalogPage({ title = "All Products", description = "Browse products from stores at Robinson Plaza.", initialFilters, productList }: { title?: string; description?: string; initialFilters?: Partial<ProductFilters>; productList?: MarketplaceProduct[] }) {
  const { searchQuery } = useMarketplace();
  const [filters, setFilters] = useState<ProductFilters>({ ...emptyProductFilters, ...initialFilters });
  const [sortOrder, setSortOrder] = useState<SortOrder>("recommended");
  const initialCategory = initialFilters?.category;

  useEffect(() => {
    setFilters((current) => ({ ...current, query: searchQuery }));
  }, [searchQuery]);

  useEffect(() => {
    if (initialCategory) setFilters((current) => ({ ...current, category: initialCategory }));
  }, [initialCategory]);

  const source = (productList ?? getAllCatalogueProducts()).filter(Boolean);
  const filtered = filterProducts(source, filters);
  const visibleProducts = useMemo(() => {
    const result = [...filtered];
    if (sortOrder === "newest") result.sort((a, b) => Number(b.newlyAdded) - Number(a.newlyAdded) || b.views - a.views);
    if (sortOrder === "price-low") result.sort((a, b) => a.price - b.price);
    if (sortOrder === "price-high") result.sort((a, b) => b.price - a.price);
    if (sortOrder === "rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [filtered, sortOrder]);

  const brands = [...new Set(source.map((product) => product.brand))].sort((a, b) => a.localeCompare(b));
  const clearFilters = () => setFilters({ ...emptyProductFilters, ...(initialCategory ? { category: initialCategory } : {}) });

  const catCounts = {
    all: filterProducts(source, { ...filters, category: "" }).length,
    phones: filterProducts(source, { ...filters, category: "phones" }).length,
    laptops: filterProducts(source, { ...filters, category: "laptops" }).length,
    accessories: filterProducts(source, { ...filters, category: "accessories" }).length,
  };

  return (
    <div className="listing-page search-results-page">
      <section className="search-results-banner">
        <div className="search-results-banner-copy">
          <h1>{title.toLowerCase().includes("search") ? "Search Results" : title}</h1>
          <p>
            {filters.query
              ? `Found ${visibleProducts.length} products for "${filters.query}"`
              : description}
          </p>
        </div>
        <div className="search-results-banner-art" aria-hidden="true">
          <span className="sr-magnifier">🔍</span>
        </div>
      </section>

      <div className="catalog-live-search search-hero-input">
        <Search aria-hidden="true" />
        <input
          aria-label="Search products"
          autoFocus={title.toLowerCase().includes("search")}
          placeholder="Search products, brands, UK used, secondhand..."
          value={filters.query}
          onChange={(e) => setFilters((c) => ({ ...c, query: e.target.value }))}
        />
        {filters.query ? (
          <button type="button" className="search-clear-btn" onClick={() => setFilters((c) => ({ ...c, query: "" }))}>
            Clear
          </button>
        ) : null}
      </div>

      <div className="search-cat-tabs">
        {[
          ["", `All (${catCounts.all})`],
          ["phones", `Phones (${catCounts.phones})`],
          ["laptops", `Laptops (${catCounts.laptops})`],
          ["accessories", `Accessories (${catCounts.accessories})`],
        ].map(([value, label]) => (
          <button
            key={label}
            type="button"
            className={filters.category === value ? "is-active" : ""}
            onClick={() => setFilters((c) => ({ ...c, category: value }))}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="search-layout">
        <aside className="search-filter-sidebar">
          <h3>Filter Results</h3>
          <div className="search-filter-group">
            <strong>Category</strong>
            {["", "phones", "laptops", "accessories", "gaming"].map((c) => (
              <label key={c || "all"} className="filter-radio">
                <input
                  type="radio"
                  name="cat"
                  checked={filters.category === c}
                  onChange={() => setFilters((cur) => ({ ...cur, category: c }))}
                />
                {c ? c[0].toUpperCase() + c.slice(1) : "All"}
              </label>
            ))}
          </div>
          <div className="search-filter-group">
            <strong>Price Range</strong>
            {[
              ["", "All"],
              ["0-100000", "₦0 – ₦100k"],
              ["100000-300000", "₦100k – ₦300k"],
              ["300000-500000", "₦300k – ₦500k"],
              ["500000-", "₦500k+"],
            ].map(([val, label]) => (
              <label key={label} className="filter-radio">
                <input
                  type="radio"
                  name="price"
                  onChange={() => {
                    if (!val) {
                      setFilters((c) => ({ ...c, minPrice: "", maxPrice: "" }));
                      return;
                    }
                    const [min, max] = val.split("-");
                    setFilters((c) => ({ ...c, minPrice: min || "", maxPrice: max || "" }));
                  }}
                />
                {label}
              </label>
            ))}
          </div>
          <div className="search-filter-group">
            <strong>Brand</strong>
            <select
              aria-label="Filter by brand"
              value={filters.brand}
              onChange={(e) => setFilters((c) => ({ ...c, brand: e.target.value }))}
            >
              <option value="">All brands</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>
          <div className="search-filter-group">
            <strong>Condition</strong>
            {["", "New", "UK Used", "Secondhand"].map((c) => (
              <label key={c || "all-c"} className="filter-radio">
                <input
                  type="radio"
                  name="cond"
                  checked={filters.condition === c}
                  onChange={() => setFilters((cur) => ({ ...cur, condition: c }))}
                />
                {c || "All"}
              </label>
            ))}
          </div>
          <Button className="clear-filters" onClick={clearFilters} type="button" variant="outline">
            Clear filters
          </Button>
        </aside>

        <div className="search-results-main">
          <div className="search-results-toolbar">
            <span>{visibleProducts.length} results</span>
            <label>
              Sort by
              <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value as SortOrder)}>
                <option value="recommended">Relevance</option>
                <option value="newest">Newest</option>
                <option value="price-low">Lowest price</option>
                <option value="price-high">Highest price</option>
                <option value="rating">Top rated</option>
              </select>
            </label>
          </div>
          <ProductGrid items={visibleProducts} />
        </div>
      </div>
    </div>
  );
}

export function StoreDirectoryPage() {
  const orderedStores = [...stores].sort((a, b) => b.rating - a.rating);
  return (
    <div className="stores-directory-page">
      <section className="stores-hero-banner">
        <div className="stores-hero-copy">
          <h1>
            Explore Our <span>Verified Stores</span>
          </h1>
          <p>Shop from top-rated stores at Robinson Plaza and enjoy the best deals.</p>
          <Link className="discover-stores-btn" to="/stores">
            Discover Stores <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="stores-hero-side">
          <div className="trusted-stores-badge">
            <ShieldCheck aria-hidden="true" />
            <div>
              <strong>Trusted Stores</strong>
              <span>Verified & Secure</span>
              <small>Shop Confidently at Robinson Plaza</small>
            </div>
          </div>
        </div>
      </section>

      <div className="stores-trust-row">
        <div><Truck aria-hidden="true" /><strong>Fast Delivery</strong><span>Across Warri</span></div>
        <div><ShieldCheck aria-hidden="true" /><strong>Secure Shopping</strong><span>Powered by Paystack</span></div>
        <div><MessageCircle aria-hidden="true" /><strong>24/7 Support</strong><span>Always Here</span></div>
        <div><Gift aria-hidden="true" /><strong>Best Prices</strong><span>Great Deals</span></div>
      </div>

      <div className="stores-directory-head">
        <h2>
          <Store aria-hidden="true" /> Our Stores
        </h2>
        <p>Shop from trusted sellers across Robinson Plaza — fashion, gadgets, beauty and more.</p>
      </div>

      <div className="store-directory-grid store-directory-grid-v2">
        {orderedStores.map((store) => (
          <StoreCard key={store.id} store={store} />
        ))}
      </div>

      <section className="become-seller-banner">
        <div>
          <span className="become-seller-icon" aria-hidden="true">👑</span>
          <div>
            <strong>Become a Store Owner</strong>
            <p>Open your store at Robinson Plaza today!</p>
          </div>
        </div>
        <Link className="start-selling-btn" to="/contact">
          Start Selling
        </Link>
      </section>
    </div>
  );
}

export function StorefrontPage({ storeSlug }: { storeSlug: string }) {
  const store = getStoreBySlug(storeSlug);
  const [activeCategory, setActiveCategory] = useState("all");
  const [following, setFollowing] = useState(false);
  const navigate = useNavigate();

  if (!store) {
    return (
      <div className="store-universe store-not-found">
        <h1>Store not found</h1>
        <p>This store is not listed on Robinson Plaza yet.</p>
        <Link to="/stores">Back to stores</Link>
      </div>
    );
  }

  const branding = getStoreBranding(store.id);
  const bannerImage =
    branding?.bannerImage ||
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1600&q=80";
  const storeProducts = (getStoreProducts(store.id) ?? []).filter(Boolean);
  const logo = getStoreLogo(store);

  // Build category tabs only from products that actually exist in this store
  const categoryDefs: { id: string; label: string; match: (p: MarketplaceProduct) => boolean }[] = [
    { id: "all", label: "All Products", match: () => true },
    { id: "phones", label: "Phones", match: (p) => p.category === "phones" || /iphone|samsung|tecno|infinix|itel|galaxy|phone/i.test(p.name) },
    { id: "laptops", label: "Laptops", match: (p) => p.category === "laptops" || /laptop|macbook|thinkpad/i.test(p.name) },
    { id: "accessories", label: "Accessories", match: (p) => p.category === "accessories" || /headphone|charger|earbud|cable|power bank/i.test(p.name) },
    { id: "gaming", label: "Gaming", match: (p) => p.category === "gaming" || /ps5|xbox|console|controller|game/i.test(p.name) },
    { id: "mens", label: "Men's Wear", match: (p) => /men|shirt|polo|trouser|jacket/i.test(`${p.name} ${p.category}`) && p.category === "fashion" },
    { id: "womens", label: "Women's Wear", match: (p) => /women|dress|skirt|blouse/i.test(`${p.name} ${p.category}`) && p.category === "fashion" },
    { id: "shoes", label: "Shoes", match: (p) => /shoe|sneaker|heel|boot/i.test(p.name) },
    { id: "bags", label: "Bags", match: (p) => /bag|handbag|tote|leather/i.test(p.name) },
    { id: "beauty", label: "Beauty", match: (p) => p.category === "beauty" },
    { id: "kitchen", label: "Kitchen", match: (p) => /kitchen|cook|blender|kettle/i.test(p.name) || p.category === "appliances" },
  ];

  const storeCategories = categoryDefs.filter((tab) => {
    if (tab.id === "all") return true;
    return storeProducts.some((p) => tab.match(p));
  });

  const activeDef = categoryDefs.find((c) => c.id === activeCategory) ?? categoryDefs[0];
  const filtered =
    activeCategory === "all"
      ? storeProducts
      : storeProducts.filter((p) => activeDef.match(p));

  const wa = `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(`Hi ${store.name}, I found you on Robinson Plaza.`)}`;

  return (
    <div className="store-universe">
      <header className="store-universe-header store-universe-header-minimal">
        <div className="store-universe-header-inner store-universe-header-3col">
          <button className="leave-store-btn" onClick={() => navigate({ to: "/stores" })} type="button">
            ← Leave store
          </button>
          <div className="store-universe-brand store-universe-brand-center">
            <img alt="" className="store-avatar store-universe-logo store-logo-img" src={logo} />
            <div>
              <strong>{store.name}</strong>
              <small>{store.code || store.slug} · Robinson Plaza</small>
            </div>
          </div>
          <Link className="owner-dashboard-btn" params={{ slug: store.slug }} to="/seller/$slug">
            Owner dashboard
          </Link>
        </div>
      </header>

      {/* Full-bleed store hero — no plain white panel */}
      <section
        className="store-hero-fullbleed"
        style={{
          backgroundImage: `linear-gradient(100deg, rgba(6,28,16,0.82) 0%, rgba(6,28,16,0.45) 45%, rgba(6,28,16,0.25) 100%), url(${bannerImage})`,
        }}
      >
        <div className="store-hero-fullbleed-inner">
          <div className="store-hero-identity-row">
            <img alt={`${store.name} logo`} className="store-hero-logo-lg store-logo-img" src={logo} />
            <div>
              <h1>
                {store.name}
                {store.verified ? (
                  <span className="verified-pill">
                    <BadgeCheck aria-hidden="true" /> Verified Store
                  </span>
                ) : null}
              </h1>
              <p className="store-hero-rating">
                <Star aria-hidden="true" /> {Number(store.rating || 0).toFixed(1)} ({(store.reviews || 0).toLocaleString()} reviews)
              </p>
              <p className="store-hero-meta">
                {(store as { code?: string }).code ? `Store Code: ${(store as { code?: string }).code} · ` : null}
                Location: {store.location}
              </p>
              <p className="store-hero-meta">Contact: {store.phone}</p>
            </div>
          </div>
          <div className="store-hero-promo-block">
            <h2>{branding?.tagline || store.name}</h2>
            <p>{branding?.motto || store.description}</p>
          </div>
          <div className="store-hero-cta-row">
            <button
              className={`follow-store-btn${following ? " is-following" : ""}`}
              onClick={() => setFollowing((v) => !v)}
              type="button"
            >
              {following ? "Following" : "Follow Store"}
            </button>
            <a className="contact-store-btn" href={wa} rel="noreferrer" target="_blank">
              Contact
            </a>
            <a className="whatsapp-store-btn" href={wa} rel="noreferrer" target="_blank">
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <div className="store-category-tabs" role="tablist" aria-label="Store categories">
        {(storeCategories.length ? storeCategories : [{ id: "all", label: "All Products" }]).map((tab) => (
          <button
            key={tab.id}
            className={activeCategory === tab.id ? "is-active" : ""}
            onClick={() => setActiveCategory(tab.id)}
            role="tab"
            type="button"
          >
            {tab.label}
            {tab.id === "all" ? ` (${storeProducts.length})` : ""}
          </button>
        ))}
      </div>

      <div className="store-services-row">
        {(branding?.services ?? [
          { id: "delivery", title: "Fast Delivery", subtitle: "Across Warri" },
          { id: "returns", title: "Easy Returns", subtitle: "7 Days" },
          { id: "pay", title: "Secure Payments", subtitle: "Powered by Paystack" },
          { id: "support", title: "24/7 Support", subtitle: "Always Here" },
        ]).map((service) => (
          <div className="store-service-card" key={service.id}>
            {service.id === "delivery" && <Truck aria-hidden="true" />}
            {service.id === "returns" && <RotateCcw aria-hidden="true" />}
            {service.id === "pay" && <ShieldCheck aria-hidden="true" />}
            {service.id === "support" && <MessageCircle aria-hidden="true" />}
            <div>
              <strong>{service.title}</strong>
              <span>{service.subtitle}</span>
            </div>
          </div>
        ))}
      </div>

      <section className="store-products-section">
        <div className="store-products-head">
          <h2>
            {activeCategory === "all" ? "All products" : activeDef.label}
            <small>{filtered.length} items</small>
          </h2>
        </div>
        <ProductGrid emptyText="No products in this category yet." items={filtered} />
      </section>
    </div>
  );
}



function getSampleReviews(product: MarketplaceProduct) {
  const names = ["Chidi O.", "Amaka N.", "Tunde A.", "Blessing E.", "Ibrahim K.", "Ruth S."];
  const comments = [
    `Really solid ${product.brand} product. Matches the description and the seller at Robinson Plaza was helpful.`,
    `Good value for the price. Condition was exactly as listed (${product.condition}).`,
    `Would buy again. Shopping within the plaza was easy to arrange.`,
    `Looks great in person. Packaging was careful and the item works as expected.`,
    `Fair price and honest listing. Recommended if you are shopping around the plaza.`,
    `Nice find. The photos were accurate and the store responded quickly.`,
  ];
  const count = Math.min(4, Math.max(2, Math.round((product.reviews || 100) / 80) || 3));
  return Array.from({ length: count }, (_, index) => ({
    id: `${product.id}-review-${index}`,
    name: names[index % names.length],
    rating: Math.min(5, Math.max(3, Math.round((product.rating || 4.5) - (index % 2) * 0.3))),
    comment: comments[index % comments.length],
    date: ["2 days ago", "1 week ago", "2 weeks ago", "3 weeks ago"][index % 4],
  }));
}

function getProductSpecs(product: MarketplaceProduct) {
  const isPhone = product.category === "phones" || /iphone|galaxy|tecno|infinix|itel|phone/i.test(product.name);
  const isLaptop = product.category === "laptops" || /thinkpad|macbook|laptop/i.test(product.name);
  const used = product.condition === "UK Used" || product.condition === "Secondhand";
  const specs: { label: string; value: string }[] = [
    { label: "Brand", value: product.brand },
    { label: "Condition", value: product.condition },
    { label: "Category", value: product.category.replace(/-/g, " ") },
  ];
  if (isPhone) {
    specs.push(
      { label: "RAM", value: product.price > 500000 ? "8 GB" : "6 GB" },
      { label: "Storage", value: product.price > 600000 ? "256 GB" : "128 GB" },
      { label: "Colour", value: /black|graphite/i.test(product.name) ? "Black" : "As shown" },
      { label: "Network", value: "4G / 5G capable (as listed)" },
      { label: "Battery health", value: used ? "78–88% (sample)" : "New sealed" },
    );
  } else if (isLaptop) {
    specs.push(
      { label: "RAM", value: "16 GB" },
      { label: "Storage", value: "512 GB SSD" },
      { label: "Display", value: '14" Full HD' },
      { label: "Processor", value: "Intel Core i5 / equivalent" },
    );
  } else {
    specs.push({ label: "Notes", value: "See seller listing for full details" });
  }
  const missing = used
    ? ["Original box may be missing", "Accessories may vary", "Face ID / biometrics: confirm with seller"]
    : [];
  return { specs, missing, used };
}

export function ProductDetailPage({ productId }: { productId: string }) {
  const product = getProduct(productId);

  useEffect(() => {
    if (!product?.id || typeof window === "undefined") return;
    try {
      const key = "rp-recent-products";
      const prev = JSON.parse(localStorage.getItem(key) || "[]") as string[];
      const next = [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 12);
      localStorage.setItem(key, JSON.stringify(next));
    } catch { /* ignore */ }
  }, [product?.id]);

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlist } = useMarketplace();
  if (!product) return <EmptyPage title="Product not found" description="This product is not available in the sample catalogue." />;
  const store = getStore(product.storeId);
  const saved = wishlist.includes(product.id);
  const related = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 8);
  const sameStore = products.filter((item) => item.id !== product.id && item.storeId === product.storeId).slice(0, 8);
  const gallery: string[] = (
    product.images && product.images.length > 0
      ? product.images
      : [product.image, product.image, product.image]
  ).filter((u): u is string => Boolean(u));
  const sampleReviews = getSampleReviews(product);
  const activeImageSrc = gallery[galleryIndex] ?? product.image;
  const whatsappNumber = store?.whatsapp ?? "2348000000000";
  const waMessage = encodeURIComponent(`Hi, I'm interested in ${product.name} (${formatNaira(product.price)}) at Robinson Plaza.`);
  const waLink = `https://wa.me/${whatsappNumber}?text=${waMessage}`;

  const addProduct = (event?: ReactMouseEvent<HTMLButtonElement>) => {
    addToCart(product, quantity);
    setAdded(true);
    if (event) {
      const rect = event.currentTarget.getBoundingClientRect();
      window.dispatchEvent(
        new CustomEvent("rp-fly-to-cart", {
          detail: { image: product.image, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
        }),
      );
    }
  };

  const buyNow = () => {
    addToCart(product, quantity);
    navigate({ to: "/checkout" });
  };

  return (
    <div className="product-detail-page product-detail-v2">
      <div className="product-detail-card">
        <div className="product-detail-layout">
          <div className="product-detail-gallery">
            <div className="gallery-thumbs vertical" role="tablist" aria-label="Product images">
              {(gallery ?? []).map((item, index) => (
                <button
                  key={`${item}-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={index === galleryIndex}
                  className={`gallery-thumb${index === galleryIndex ? " is-active" : ""}`}
                  onClick={() => setGalleryIndex(index)}
                >
                  <img alt={`${product.name} angle ${index + 1}`} src={typeof item === "string" ? item : (item as { src: string }).src} />
                </button>
              ))}
            </div>
            <div className="product-detail-image-wrap">
              {product.discount !== undefined && <span className="product-discount detail-discount">-{product.discount}%</span>}
              <button type="button" className="product-favorite detail-fav" onClick={() => toggleWishlist(product.id)} aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}>
                <Heart className={saved ? "is-filled" : ""} />
              </button>
              <button type="button" className="product-detail-image-button" onClick={() => setLightboxOpen(true)} aria-label="Open full-size product images">
                <img alt={`${product.name} - ${["Front", "Back", "Side"][galleryIndex] ?? "Photo"}`} className="product-detail-image" src={activeImageSrc} />
              </button>
            </div>
          </div>

          <div className="product-detail-copy">
            <h1>{product.name}</h1>
            <div className="detail-rating">
              <span className="detail-stars"><Star aria-hidden="true" /> {product.rating.toFixed(1)}</span>
              <span>({product.reviews.toLocaleString()} reviews)</span>
            </div>

            <div className="detail-price-block">
              <strong className="detail-price-main">{formatNaira(product.price)}</strong>
              {product.oldPrice !== undefined && <del className="detail-price-old">{formatNaira(product.oldPrice)}</del>}
              {product.discount !== undefined && <span className="detail-price-off">-{product.discount}%</span>}
            </div>

            <div className="detail-status-row">
              {product.negotiable && <span className="negotiable-tag">Negotiable</span>}
              <span className="stock-tag">In Stock · {product.condition === "New" ? "Brand New" : product.condition}</span>
            </div>

            <div className="detail-actions detail-actions-v2">
              <div className="quantity-control" aria-label="Quantity">
                <Button aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((value) => Math.max(1, value - 1))} size="icon" variant="outline"><Minus /></Button>
                <span aria-live="polite">{quantity}</span>
                <Button aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)} size="icon" variant="outline"><Plus /></Button>
              </div>
              <Button className="detail-add-button" onClick={addProduct}>
                {added ? <Check /> : null}
                {added ? "Added to Cart" : "Add to Cart"}
              </Button>
            </div>

            <Button className="detail-buy-now" onClick={buyNow}>Buy Now</Button>

            <a className="detail-whatsapp-btn" href={waLink} rel="noreferrer" target="_blank">
              <img alt="WhatsApp" className="whatsapp-logo" src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" />
              Chat on WhatsApp
            </a>

            <section className="product-details-block">
              <h2>Product Details</h2>
              <p>
                The {product.name} delivers a seamless experience with powerful performance
                {product.category === "phones" ? ", stunning camera and all-day battery life" : product.category === "laptops" ? ", fast performance and everyday reliability" : " for everyday use at Robinson Plaza"}.
                Listed as {product.condition.toLowerCase()} by {store?.name ?? "a plaza store"}.
              </p>
            </section>

            {store && (
              <div className="seller-card-v2">
                <div className="seller-card-left">
                  <span className="store-avatar verified-avatar">{store.initials}</span>
                  <div>
                    <strong>Sold by: {store.name}</strong>
                    <span className="seller-card-text">
                      <small><Star aria-hidden="true" /> {store.rating.toFixed(1)} ({store.reviews.toLocaleString()} reviews)</small>
                    </span>
                  </div>
                </div>
                <Link className="visit-store-btn" params={{ slug: store.slug }} to="/store/$slug">
                  Visit Store →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {(() => {
        const { specs, missing, used } = getProductSpecs(product);
        return (
          <section className="product-specs home-section">
            <SectionHeading title="Key features & specs" />
            <div className="specs-grid">
              {(specs ?? []).map((row) => (
                <div className="spec-row" key={row.label}>
                  <span>{row.label}</span>
                  <strong>{row.value}</strong>
                </div>
              ))}
            </div>
            {used && missing.length > 0 && (
              <div className="missing-features">
                <h3>What to check on this {product.condition.toLowerCase()} unit</h3>
                <ul>
                  {(missing ?? []).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        );
      })()}

      <section className="product-reviews home-section">
        <SectionHeading title="Customer reviews" />
        <div className="reviews-summary">
          <strong>{product.rating.toFixed(1)}</strong>
          <div>
            <span className="detail-stars"><Star aria-hidden="true" /> Based on {product.reviews.toLocaleString()} reviews</span>
            <p>What shoppers at Robinson Plaza are saying about this product.</p>
          </div>
        </div>
        <div className="reviews-list">
          {(sampleReviews ?? []).map((review) => (
            <article key={review.id} className="review-card">
              <header>
                <strong>{review.name}</strong>
                <span className="review-rating"><Star aria-hidden="true" /> {review.rating.toFixed(1)}</span>
                <time>{review.date}</time>
              </header>
              <p>{review.comment}</p>
            </article>
          ))}
        </div>
      </section>

      {sameStore.length > 0 && (
        <ProductShelf collection="best-sellers" items={sameStore} title="More from this seller" />
      )}
      {related.length > 0 && (
        <ProductShelf collection="recommended" items={related} title="More in this category" />
      )}

      {lightboxOpen && (
        <div className="image-lightbox" role="dialog" aria-modal="true" aria-label="Product image gallery">
          <button type="button" className="lightbox-backdrop" aria-label="Close gallery" onClick={() => setLightboxOpen(false)} />
          <div className="lightbox-content">
            <button type="button" className="lightbox-close" aria-label="Close" onClick={() => setLightboxOpen(false)}><X /></button>
            <img alt={`${product.name} - ${["Front", "Back", "Side"][galleryIndex] ?? "Photo"}`} src={activeImageSrc} />
            <div className="lightbox-controls">
              <Button aria-label="Previous image" size="icon" variant="secondary" onClick={() => setGalleryIndex((i) => (i - 1 + gallery.length) % gallery.length)}><ChevronLeft /></Button>
              <span>{galleryIndex + 1} / {gallery.length}</span>
              <Button aria-label="Next image" size="icon" variant="secondary" onClick={() => setGalleryIndex((i) => (i + 1) % gallery.length)}><ChevronRight /></Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function AccountPage() {
  const { wishlist, cartCount } = useMarketplace();
  const [section, setSection] = useState<"dashboard" | "orders" | "wishlist" | "reviews" | "bookings" | "products" | "settings" | "help">("dashboard");
  const demoName = "David Tech";
  const demoEmail = "davidtech@gmail.com";

  const demoOrders = [
    { id: "RP-1042", name: "iPhone 15", price: 650000, status: "Delivered", image: products.find(p => p?.name?.includes("iPhone"))?.image },
    { id: "RP-1038", name: "Samsung Galaxy S24", price: 680000, status: "Processing", image: products.find(p => p?.name?.toLowerCase().includes("samsung"))?.image },
    { id: "RP-1021", name: "AirPods Pro", price: 185000, status: "Shipped", image: products.find(p => p?.name?.toLowerCase().includes("airpod"))?.image },
  ];

  const navItems: { id: typeof section; label: string; icon: LucideIcon }[] = [
    { id: "dashboard", label: "Account Dashboard", icon: House },
    { id: "orders", label: "My Orders", icon: ShoppingBag },
    { id: "wishlist", label: "My Wishlist", icon: Heart },
    { id: "reviews", label: "My Reviews", icon: Star },
    { id: "bookings", label: "My Bookings", icon: Clock3 },
    { id: "products", label: "My Products", icon: Grid2X2 },
    { id: "settings", label: "Settings", icon: User },
    { id: "help", label: "Help & Support", icon: CircleHelp },
  ];

  return (
    <div className="account-shell">
      <aside className="account-sidebar">
        <div className="account-sidebar-profile">
          <div className="account-avatar" aria-hidden="true">{demoName.slice(0, 1)}</div>
          <div>
            <strong>{demoName}</strong>
            <span className="account-verified">Verified Seller</span>
            <small>{demoEmail}</small>
          </div>
        </div>
        <nav className="account-side-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.id} type="button" className={section === item.id ? "is-active" : ""} onClick={() => setSection(item.id)}>
                <Icon aria-hidden="true" /> {item.label}
              </button>
            );
          })}
          <Link className="account-logout-link" to="/login"><X aria-hidden="true" /> Logout</Link>
        </nav>
      </aside>

      <div className="account-main">
        {section === "dashboard" && (
          <>
            <section className="account-welcome-banner">
              <div>
                <h1>Welcome back, {demoName} 👋</h1>
                <p>Manage your orders, wishlist and more from your Robinson Plaza account.</p>
                <button type="button" className="account-view-profile" onClick={() => setSection("settings")}>View Profile →</button>
              </div>
            </section>

            <div className="account-stat-grid">
              <div className="account-stat-card"><span className="stat-ico cart">🛒</span><div><small>Total Orders</small><strong>27</strong></div></div>
              <div className="account-stat-card"><span className="stat-ico wish">💚</span><div><small>Wishlist Items</small><strong>{wishlist.length || 9}</strong></div></div>
              <div className="account-stat-card"><span className="stat-ico rate">⭐</span><div><small>Your Rating</small><strong>4.8</strong></div></div>
              <div className="account-stat-card"><span className="stat-ico spend">💳</span><div><small>Total Spent</small><strong>₦285,600</strong></div></div>
            </div>

            <div className="account-two-col">
              <section className="account-panel">
                <h2>Quick Access</h2>
                <div className="account-quick-grid">
                  <button type="button" onClick={() => setSection("orders")}><ShoppingBag /> Your Orders<small>Track & manage</small></button>
                  <button type="button" onClick={() => setSection("wishlist")}><Heart /> Your Wishlist<small>Save for later</small></button>
                  <button type="button" onClick={() => setSection("bookings")}><Clock3 /> Your Bookings<small>View bookings</small></button>
                  <button type="button" onClick={() => setSection("settings")}><User /> Settings<small>Update account</small></button>
                </div>
              </section>
              <section className="account-panel">
                <div className="account-panel-head">
                  <h2>Recent Orders</h2>
                  <button type="button" className="text-link" onClick={() => setSection("orders")}>View all →</button>
                </div>
                <ul className="account-order-list">
                  {demoOrders.map((o) => (
                    <li key={o.id}>
                      {o.image ? <img src={o.image} alt="" /> : <span className="order-ph" />}
                      <div>
                        <strong>{o.name}</strong>
                        <small>₦{o.price.toLocaleString()}</small>
                      </div>
                      <span className={`order-badge status-${o.status.toLowerCase()}`}>{o.status}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </>
        )}

        {section === "orders" && (
          <section className="account-panel account-orders-panel">
            <h1>My Orders</h1>
            <p className="account-lead">Track processing, shipped and delivered purchases.</p>
            <div className="order-status-tabs">
              {["All", "Processing", "Shipped", "Delivered"].map((s) => (
                <span key={s} className="order-tab">{s}</span>
              ))}
            </div>
            <ul className="account-order-list account-order-list-lg">
              {demoOrders.map((o) => (
                <li key={o.id}>
                  {o.image ? <img src={o.image} alt="" /> : <span className="order-ph" />}
                  <div>
                    <strong>{o.name}</strong>
                    <small>Order {o.id} · ₦{o.price.toLocaleString()}</small>
                    <div className="order-progress">
                      <span className={["Processing","Shipped","Delivered"].includes(o.status) ? "done" : ""}>Listed</span>
                      <span className={["Processing","Shipped","Delivered"].includes(o.status) ? "done" : ""}>Processing</span>
                      <span className={["Shipped","Delivered"].includes(o.status) ? "done" : ""}>Shipped</span>
                      <span className={o.status === "Delivered" ? "done" : ""}>Delivered</span>
                    </div>
                  </div>
                  <span className={`order-badge status-${o.status.toLowerCase()}`}>{o.status}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {section === "wishlist" && (
          <section className="account-panel">
            <h1>My Wishlist</h1>
            <ProductGrid emptyText="Your wishlist is empty." items={wishlist.map((id) => getProduct(id)).filter((p): p is MarketplaceProduct => Boolean(p))} />
          </section>
        )}

        {section === "settings" && (
          <section className="account-panel account-settings-panel">
            <h1>Settings</h1>
            <p className="account-lead">Update your profile and preferences.</p>
            <form className="account-settings-form" onSubmit={(e) => e.preventDefault()}>
              <label>Full name<input defaultValue={demoName} /></label>
              <label>Email<input type="email" defaultValue={demoEmail} /></label>
              <label>Phone<input placeholder="+234..." /></label>
              <label>Location<input defaultValue="Warri, Delta State" /></label>
              <button type="submit" className="auth-submit">Save changes</button>
            </form>
          </section>
        )}

        {section === "bookings" && (
          <section className="account-panel">
            <h1>My Bookings</h1>
            <p className="account-lead">Repair and service bookings appear here.</p>
            <Link className="hero-action" to="/bookings">Open bookings <ArrowRight /></Link>
          </section>
        )}

        {section === "reviews" && (
          <section className="account-panel">
            <h1>My Reviews</h1>
            <p className="account-lead">Reviews you leave on products will show here.</p>
          </section>
        )}

        {section === "products" && (
          <section className="account-panel">
            <h1>My Products</h1>
            <p className="account-lead">Store owners manage listings from the seller dashboard.</p>
            <Link className="hero-action" to="/seller/fashion-world">Open seller dashboard <ArrowRight /></Link>
          </section>
        )}

        {section === "help" && (
          <section className="account-panel">
            <h1>Help & Support</h1>
            <Link to="/help">Help centre</Link>
            <Link to="/contact">Contact</Link>
          </section>
        )}
      </div>
    </div>
  );
}

export function WishlistPage() {
  const { wishlist } = useMarketplace();
  const savedProducts = wishlist.map((productId) => getProduct(productId)).filter((product): product is MarketplaceProduct => product !== undefined);
  return <div className="listing-page"><div className="page-intro"><div><p className="eyebrow">Your saved finds</p><h1>Wishlist</h1><p>Keep the products you want to revisit close by.</p></div><Heart aria-hidden="true" className="page-intro-icon" /></div><ProductGrid emptyText="Your wishlist is empty. Save products with the heart icon to find them here." items={savedProducts} /></div>;
}

export function CheckoutPage() {
  const { cart, cartCount, getCartProduct } = useMarketplace();
  const items = Object.entries(cart)
    .map(([id, qty]) => {
      const product = getProduct(id) || getCartProduct(id);
      return product ? { product, qty } : null;
    })
    .filter((item): item is { product: MarketplaceProduct; qty: number } => item !== null);
  const total = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  return (
    <div className="checkout-page">
      <p className="eyebrow">Almost there</p>
      <h1>Checkout</h1>
      <p className="checkout-note">
        Phase 1 preview: review your items and contact the store on WhatsApp to complete payment in person at Robinson Plaza.
      </p>
      {items.length === 0 ? (
        <div className="checkout-card">
          <p>Your cart is empty.</p>
          <Link to="/products">Browse products</Link>
        </div>
      ) : (
        <>
          <div className="checkout-card">
            {items.map(({ product, qty }) => (
              <div className="checkout-row" key={product.id}>
                <span>
                  {product.name} × {qty}
                </span>
                <strong>{formatNaira(product.price * qty)}</strong>
              </div>
            ))}
            <div className="checkout-row">
              <span>Total ({cartCount} items)</span>
              <strong>{formatNaira(total)}</strong>
            </div>
          </div>
          <Button className="detail-buy-now" onClick={() => window.alert("In Phase 1, please use Chat on WhatsApp on the product page to complete with the seller.")}>
            Confirm order (pay in store / WhatsApp)
          </Button>
          <Link className="btn-secondary-link" style={{ marginTop: 10, display: "inline-flex" }} to="/cart">
            Back to cart
          </Link>
        </>
      )}
    </div>
  );
}

export function CartPage() {
  const { cart, cartCount, setCartQuantity, wishlist, getCartProduct } = useMarketplace();
  const lines = Object.entries(cart)
    .map(([id, qty]) => {
      const product = getProduct(id) || getCartProduct(id) || products.find((p) => p?.id === id);
      return product ? { product, qty } : null;
    })
    .filter(Boolean) as { product: MarketplaceProduct; qty: number }[];

  const total = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);

  // Recently viewed (local) + budget picks for empty / continue shopping
  const recentIds = (() => {
    try {
      return JSON.parse(localStorage.getItem("rp-recent-products") || "[]") as string[];
    } catch {
      return [] as string[];
    }
  })();
  const recentProducts = recentIds
    .map((id) => products.find((p) => p?.id === id))
    .filter((p): p is MarketplaceProduct => Boolean(p))
    .slice(0, 8);
  const cheapPicks = [...products]
    .filter((p): p is MarketplaceProduct => Boolean(p?.id && p.price))
    .sort((a, b) => a.price - b.price)
    .slice(0, 8);
  const suggest = (recentProducts.length >= 4 ? recentProducts : [...recentProducts, ...cheapPicks]).slice(0, 8);

  return (
    <div className="cart-page">
      <div className="cart-page-head">
        <h1>Cart</h1>
        <p className="cart-count-pill">{cartCount} {cartCount === 1 ? "item" : "items"}</p>
      </div>

      {lines.length === 0 ? (
        <div className="cart-empty-panel">
          <div className="cart-empty-icon"><ShoppingCart aria-hidden="true" /></div>
          <h2>Your cart is empty</h2>
          <p>Add phones, laptops and gadgets from Robinson Plaza stores — or grab a budget pick below.</p>
          <div className="cart-empty-actions">
            <Link className="hero-action" to="/products">Start shopping <ArrowRight aria-hidden="true" /></Link>
            <Link className="cart-secondary-link" params={{ collection: "deals" }} to="/collections/$collection">View deals</Link>
          </div>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-lines">
            {lines.map(({ product, qty }) => (
              <article key={product.id} className="cart-line">
                <Link params={{ productId: product.id }} to="/product/$productId" className="cart-line-media">
                  <img alt={product.name} src={product.image} />
                </Link>
                <div className="cart-line-body">
                  <Link params={{ productId: product.id }} to="/product/$productId"><strong>{product.name}</strong></Link>
                  <p className="cart-line-price">₦{product.price.toLocaleString()}</p>
                  <div className="cart-qty-row">
                    <button type="button" onClick={() => setCartQuantity(product.id, qty - 1)} aria-label="Decrease">−</button>
                    <span>{qty}</span>
                    <button type="button" onClick={() => setCartQuantity(product.id, qty + 1)} aria-label="Increase">+</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <aside className="cart-summary">
            <h2>Summary</h2>
            <p><span>Items</span><strong>{cartCount}</strong></p>
            <p><span>Estimated total</span><strong>₦{total.toLocaleString()}</strong></p>
            <Link className="hero-action cart-checkout-btn" to="/checkout">Checkout <ArrowRight aria-hidden="true" /></Link>
          </aside>
        </div>
      )}

      <section className="cart-suggest-section">
        <SectionHeading
          title={recentProducts.length ? "Recently viewed" : "Budget picks for you"}
          link={<Link to="/products">See more <ArrowRight aria-hidden="true" /></Link>}
        />
        <div className="product-grid product-grid-tight">
          {suggest.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      </section>
    </div>
  );
}


export function CollectionPage({ collection }: { collection: string }) {
  const settings: Record<string, { title: string; description: string; matches: (product: MarketplaceProduct) => boolean; sort?: "views" }> = {
    trending: { title: "Trending Products", description: "Popular picks from across Robinson Plaza.", matches: () => true, sort: "views" },
    "new-arrivals": { title: "New Arrivals", description: "Freshly added products from plaza stores.", matches: (product) => product.newlyAdded },
    "best-sellers": { title: "Best Sellers", description: "Popular products from stores across the plaza.", matches: (product) => product.bestSeller },
    recommended: { title: "Recommended Products", description: "Highly rated picks from stores across the plaza.", matches: (product) => product.rating >= 4.7 },
    "near-you": { title: "Products Near You", description: "Products listed by Robinson Plaza stores in Warri.", matches: (product) => getStore(product.storeId)?.location === "Robinson Plaza, Warri" },
    deals: { title: "Deals & Discounts", description: "Explore products with a listed discount.", matches: (product) => (product.discount ?? 0) > 0 },
    "flash-sales": { title: "Flash Sale Picks", description: "See current discounted products in the sample catalogue.", matches: (product) => (product.discount ?? 0) >= 15 },
    "uk-used": { title: "UK Used Products", description: "Browse products listed with UK Used condition.", matches: (product) => product.condition === "UK Used" },
    secondhand: { title: "Secondhand Products", description: "Browse products listed as Secondhand.", matches: (product) => product.condition === "Secondhand" },
  };
  const config = settings[collection] ?? {
    title: "Trending Products",
    description: "Popular picks from across Robinson Plaza.",
    matches: () => true,
    sort: "views" as const,
  };
  const collectionProducts = products.filter(config.matches);
  if (config.sort === "views") collectionProducts.sort((a, b) => b.views - a.views);
  return (
    <div className="listing-page">
      <div className={`page-intro collection-intro ${collection === "flash-sales" || collection === "deals" ? "collection-intro-hot" : ""}`}>
        <div>
          <p className="eyebrow">{collection === "flash-sales" ? "Limited time" : collection === "deals" ? "Save more" : "Explore the catalogue"}</p>
          <h1>{config.title}</h1>
          <p>{config.description}</p>
        </div>
        <Link className="breadcrumb-link" to="/"><House aria-hidden="true" /> Home <ChevronRight aria-hidden="true" /> {config.title}</Link>
      </div>
      <div className="collection-toolbar">
        <span>{collectionProducts.length} products</span>
        <span className="collection-hint">{collection === "flash-sales" ? "Discounts of 15% and above" : collection === "deals" ? "All discounted items" : "From verified plaza stores"}</span>
      </div>
      <ProductGrid items={collectionProducts} />
    </div>
  );
}

export function EmptyPage({ title, description }: { title: string; description: string }) {
  return <div className="empty-page"><div className="empty-page-icon"><Store aria-hidden="true" /></div><p className="eyebrow">Robinson Plaza</p><h1>{title}</h1><p>{description}</p><Link className="hero-action" to="/">Return home <ArrowRight aria-hidden="true" /></Link></div>;
}

export function InformationPage({ kind }: { kind: "about" | "help" | "contact" | "delivery" | "returns" | "privacy" | "terms" }) {
  const pageContent: Record<typeof kind, { eyebrow: string; title: string; intro: string; sections: { title: string; content: string }[] }> = {
    about: { eyebrow: "About the plaza", title: "Robinson Plaza, in one place", intro: "A customer-facing marketplace for discovering stores and products at Robinson Plaza in Warri, Delta State.", sections: [{ title: "One plaza, many stores", content: "Explore a multi-store catalogue across technology, fashion, beauty, home and more. Each product listing identifies its store and listed condition." }, { title: "Browse with confidence", content: "Store pages show marketplace details and sample ratings. Product descriptions and prices in this Phase 1 storefront are sample catalogue information." }] },
    help: { eyebrow: "Help centre", title: "How can we help?", intro: "Find your way around the Robinson Plaza marketplace.", sections: [{ title: "Finding a product", content: "Use the search bar, browse a category, or filter products by brand, store, condition, price and discounts." }, { title: "Shopping across stores", content: "Open a product page to review its listed details and see the store offering it." }, { title: "Cart and checkout", content: "The cart is a local browsing preview. Checkout, payment and customer accounts are not active in Phase 1." }] },
    contact: { eyebrow: "Get in touch", title: "Visit Robinson Plaza", intro: "Robinson Plaza is located in Warri, Delta State, Nigeria.", sections: [{ title: "Product questions", content: "Open the product's store page to review the seller's marketplace details. Store contact information can be added when verified details are available." }, { title: "Location", content: "Robinson Plaza, Warri, Delta State, Nigeria." }] },
    delivery: { eyebrow: "Shopping information", title: "Delivery information", intro: "Delivery arrangements can vary by store and product.", sections: [{ title: "Before you buy", content: "Confirm availability, delivery options and any fees directly with the selling store before arranging a purchase. This Phase 1 catalogue does not process orders." }] },
    returns: { eyebrow: "Shopping information", title: "Returns and exchanges", intro: "Return arrangements may vary by store and product.", sections: [{ title: "Check with the store", content: "Please confirm the seller's return or exchange terms before purchase. No order or return is processed through this Phase 1 storefront." }] },
    privacy: { eyebrow: "Marketplace policies", title: "Privacy", intro: "This Phase 1 storefront is a demonstration catalogue.", sections: [{ title: "Browsing state", content: "Search history, wishlist items and cart contents are kept in page state for this browsing session and are not submitted to a customer account." }, { title: "No checkout", content: "The storefront does not process payments or collect delivery details in Phase 1." }] },
    terms: { eyebrow: "Marketplace policies", title: "Terms of use", intro: "This Phase 1 storefront is provided for catalogue browsing and interaction previews.", sections: [{ title: "Sample listings", content: "Products, prices, ratings and store details are sample catalogue data and may not represent current availability or terms." }, { title: "Purchases", content: "No orders, payments, delivery arrangements or account services are processed through this storefront." }] },
  };
  const content = pageContent[kind];
  return <div className="information-page"><p className="eyebrow">{content.eyebrow}</p><h1>{content.title}</h1><p className="information-intro">{content.intro}</p><div className="information-sections">{content.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{section.content}</p></section>)}</div>{kind === "help" && <div className="help-links"><Link to="/products"><Search aria-hidden="true" /> Browse products <ArrowRight aria-hidden="true" /></Link><Link to="/stores"><Store aria-hidden="true" /> View stores <ArrowRight aria-hidden="true" /></Link><Link to="/cart"><ShoppingCart aria-hidden="true" /> Review your cart <ArrowRight aria-hidden="true" /></Link></div>}</div>;
}


export function LoginPage() {
  return <AuthExperience initialTab="login" />;
}

export function SignupPage() {
  return <AuthExperience initialTab="signup" />;
}

function AuthExperience({ initialTab }: { initialTab: "login" | "signup" }) {
  const navigate = useNavigate();
  const [tab, setTab] = useState<"login" | "signup">(initialTab);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [role, setRole] = useState<"customer" | "seller">("customer");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (role === "seller") {
      navigate({ to: "/seller/$slug", params: { slug: "fashion-world" } });
    } else {
      navigate({ to: "/account" });
    }
  };

  return (
    <div className="auth-split">
      <aside className="auth-split-brand">
        <MarketplaceLogo />
        <h1>Join Robinson Plaza Today!</h1>
        <p>Get access to amazing deals, manage your orders and grow your business.</p>
        <ul>
          <li>Track your orders easily</li>
          <li>Save your favorite items</li>
          <li>Get exclusive deals</li>
        </ul>
      </aside>
      <div className="auth-split-panel">
        <div className="auth-tabs">
          <button type="button" className={tab === "login" ? "is-active" : ""} onClick={() => setTab("login")}>Login</button>
          <button type="button" className={tab === "signup" ? "is-active" : ""} onClick={() => setTab("signup")}>Sign Up</button>
        </div>
        <div className="auth-split-card">
          <h2>{tab === "login" ? "Welcome Back 👋" : "Create Account ✨"}</h2>
          <p>{tab === "login" ? "Sign in to your account" : "Join shoppers and store owners at the plaza"}</p>
          <form onSubmit={submit} className="auth-split-form">
            {tab === "signup" && (
              <label className="auth-field">
                <span>Full Name</span>
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </label>
            )}
            <label className="auth-field">
              <span>Email Address</span>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
            </label>
            <label className="auth-field">
              <span>Password</span>
              <div className="auth-pw-wrap">
                <input type={showPw ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                <button type="button" onClick={() => setShowPw((v) => !v)} aria-label="Toggle password">{showPw ? "Hide" : "Show"}</button>
              </div>
            </label>
            <label className="auth-field">
              <span>I am a</span>
              <select value={role} onChange={(e) => setRole(e.target.value as "customer" | "seller")}>
                <option value="customer">Customer</option>
                <option value="seller">Store owner</option>
              </select>
            </label>
            {tab === "login" && (
              <div className="auth-row-between">
                <label className="auth-check"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label>
                <Link to="/help" className="auth-forgot">Forgot Password?</Link>
              </div>
            )}
            <button className="auth-submit-green" type="submit">{tab === "login" ? "Sign In →" : "Create Account →"}</button>
          </form>
          <div className="auth-or"><span>or continue with</span></div>
          <div className="auth-social-row">
            <button type="button" className="auth-social">Google</button>
            <button type="button" className="auth-social">Facebook</button>
            <button type="button" className="auth-social">Apple</button>
          </div>
          <p className="auth-switch">
            {tab === "login" ? (
              <>Don't have an account? <button type="button" onClick={() => setTab("signup")}>Create Account</button></>
            ) : (
              <>Already have an account? <button type="button" onClick={() => setTab("login")}>Sign In</button></>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

