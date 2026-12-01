import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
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
  products,
  stores,
  type MarketplaceProduct,
  type MarketplaceStore,
  type ProductFilters,
} from "@/lib/marketplace-data";
import { useMarketplace } from "@/components/marketplace/marketplace-provider";
import plazaHero from "@/assets/robinson-plaza-hero.webp";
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
    <Link to="/" aria-label="Robinson Plaza home" className="marketplace-logo">
      <span className="marketplace-logo-mark">
        <ShoppingBag aria-hidden="true" />
        <span aria-hidden="true">R</span>
      </span>
      {!compact && (
        <span className="marketplace-logo-type">
          <strong>ROBINSON</strong>
          <strong>PLAZA</strong>
        </span>
      )}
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
        .filter((product) => `${product.name} ${product.brand}`.toLowerCase().includes(value.trim().toLowerCase()))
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
      <Search aria-hidden="true" className="marketplace-search-icon" />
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
          <div className="marketplace-location"><MapPin aria-hidden="true" /><span>Warri, Delta State</span></div>
          <div className="marketplace-quick-links">
            <Link to="/stores"><Store aria-hidden="true" /><span>Stores</span></Link>
            <Link to="/wishlist"><Heart aria-hidden="true" /><span>Wishlist</span><small>{wishlist.length}</small></Link>
            <Link to="/cart"><ShoppingCart aria-hidden="true" /><span>Cart</span><small>{cartCount}</small></Link>
          </div>
          <Button aria-label={searchOpen ? "Close search" : "Search products"} className="mobile-search-link" onClick={() => setSearchOpen((open) => !open)} size="icon" variant="ghost"><Search aria-hidden="true" /></Button>
        </div>
      </div>
      {searchOpen && <div className="mobile-search-row"><HeaderSearch /></div>}
      <nav aria-label="Main navigation" className="marketplace-nav">
        <div className="marketplace-nav-inner">
          <details className="all-categories-menu">
            <summary><Grid2X2 aria-hidden="true" /> All Categories <ChevronDown aria-hidden="true" /></summary>
            <div className="category-menu-popover">
              <Link to="/electronics"><Laptop aria-hidden="true" className="category-icon" />Electronics</Link>
              {categories.filter((category) => category.slug !== "more").map((category) => (
                <Link key={category.slug} params={{ category: category.slug }} to="/category/$category">
                  <CategoryIcon className="category-icon" slug={category.slug} />{category.label}
                </Link>
              ))}
            </div>
          </details>
          <Link activeOptions={{ exact: true }} activeProps={{ className: "nav-active" }} to="/"><House aria-hidden="true" /> Home</Link>
          <Link activeProps={{ className: "nav-active" }} to="/stores"><Store aria-hidden="true" /> Stores</Link>
          <Link params={{ collection: "deals" }} to="/collections/$collection"><Gift aria-hidden="true" /> Deals</Link>
          <Link params={{ collection: "flash-sales" }} to="/collections/$collection"><Flame aria-hidden="true" /> Flash Sales</Link>
          <Link to="/about"><BadgeCheck aria-hidden="true" /> About</Link>
          <Link to="/contact"><Mail aria-hidden="true" /> Contact</Link>
        </div>
      </nav>
      {menuOpen && (
        <nav aria-label="Mobile navigation" className="mobile-menu-panel">
          <Link onClick={() => setMenuOpen(false)} to="/products">All products</Link>
          <Link onClick={() => setMenuOpen(false)} to="/stores">Stores</Link>
          <Link onClick={() => setMenuOpen(false)} params={{ collection: "uk-used" }} to="/collections/$collection">UK used</Link>
          <Link onClick={() => setMenuOpen(false)} params={{ collection: "secondhand" }} to="/collections/$collection">Secondhand</Link>
          <Link onClick={() => setMenuOpen(false)} params={{ collection: "new-arrivals" }} to="/collections/$collection">New arrivals</Link>
          <Link onClick={() => setMenuOpen(false)} to="/help">Help centre</Link>
        </nav>
      )}
    </header>
  );
}

function MobileNavigation() {
  const { cartCount } = useMarketplace();
  return (
    <nav aria-label="Mobile shortcuts" className="mobile-bottom-nav">
      <Link activeOptions={{ exact: true }} activeProps={{ className: "mobile-nav-active" }} to="/"><House aria-hidden="true" /><span>Home</span></Link>
      <Link activeProps={{ className: "mobile-nav-active" }} to="/stores"><Store aria-hidden="true" /><span>Stores</span></Link>
      <Link activeProps={{ className: "mobile-nav-active" }} to="/cart"><span className="mobile-nav-icon"><ShoppingCart aria-hidden="true" />{cartCount > 0 && <small>{cartCount}</small>}</span><span>Cart</span></Link>
      <Link activeProps={{ className: "mobile-nav-active" }} to="/wishlist"><Heart aria-hidden="true" /><span>Saved</span></Link>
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
        <div className="footer-column"><strong>Help & policies</strong><Link to="/help">Help centre</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/help">Help centre</Link></div>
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
