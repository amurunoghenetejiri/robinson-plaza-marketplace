import {
  BadgeCheck,
  BookOpen,
  Boxes,
  Dumbbell,
  Gamepad2,
  Grid2X2,
  Headphones,
  Heart,
  Home,
  Laptop,
  Monitor,
  Package,
  Shirt,
  Smartphone,
  Sparkles,
  Star,
  Store as StoreIcon,
  ShoppingCart,
  Crown,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import {
  categories,
  formatNaira,
  getStore,
  type MarketplaceCategory,
  type MarketplaceProduct,
  type MarketplaceStore,
} from "@/lib/marketplace-data";
import { useMarketplace } from "@/components/marketplace/marketplace-provider";

const categoryIcons = {
  smartphone: Smartphone,
  laptop: Laptop,
  monitor: Monitor,
  headphones: Headphones,
  shirt: Shirt,
  sparkles: Sparkles,
  home: Home,
  gamepad: Gamepad2,
  blender: Package,
  dumbbell: Dumbbell,
  book: BookOpen,
  grid: Grid2X2,
} as const;

export function CategoryIcon({
  category,
  className = "",
}: {
  category: MarketplaceCategory;
  className?: string;
}) {
  const Icon = categoryIcons[category.icon as keyof typeof categoryIcons] ?? Boxes;
  return <Icon aria-hidden="true" className={className} />;
}

export function StoreMark({ store, className = "" }: { store: MarketplaceStore; className?: string }) {
  return (
    <span className={`store-mark ${className}`} data-tone={store.slug} aria-hidden="true">
      {store.initials}
    </span>
  );
}

export function Rating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-1 text-xs">
      <Star aria-hidden="true" className="size-3.5 shrink-0 fill-current text-star" />
      <span className="font-bold text-foreground">{rating.toFixed(1)}</span>
      <span className="truncate text-muted-foreground">({reviews.toLocaleString("en-NG")})</span>
    </span>
  );
}

export function SectionHeading({
  title,
  icon: Icon,
  to,
  linkText = "View all",
}: {
  title: string;
  icon?: typeof StoreIcon;
  to?: string;
  linkText?: string;
}) {
  return (
    <div className="section-heading">
      <div className="flex min-w-0 items-center gap-2">
        {Icon ? <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" /> : null}
        <h2 className="truncate text-lg font-extrabold text-foreground sm:text-xl">{title}</h2>
      </div>
      {to ? (
        <Link
          to={to as never}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-primary hover:underline"
        >
          {linkText}<span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </div>
  );
}

export function CategoryCard({ category }: { category: MarketplaceCategory }) {
  return (
    <Link
      to="/category/$slug"
      params={{ slug: category.slug }}
      className="category-card group"
      aria-label={`Shop ${category.label}`}
    >
      <span className="category-card-icon">
        <CategoryIcon category={category} className="size-7 text-primary transition-transform group-hover:scale-110" />
      </span>
      <span className="category-card-label">{category.label}</span>
    </Link>
  );
}

export function StoreCard({ store, compact = false }: { store: MarketplaceStore; compact?: boolean }) {
  return (
    <article className={`store-card ${compact ? "store-card-compact" : ""}`}>
      <div className="flex min-w-0 items-center gap-3">
        <StoreMark store={store} />
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center gap-1.5">
            <h3 className="truncate text-sm font-extrabold text-foreground">{store.name}</h3>
            {store.verified ? <BadgeCheck aria-label="Verified store" className="size-4 shrink-0 fill-primary text-primary-foreground" /> : null}
          </div>
          <Rating rating={store.rating} reviews={store.reviews} />
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        {store.topSeller ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-1 text-[10px] font-bold text-accent-foreground">
            <Crown aria-hidden="true" className="size-3" /> Top Seller
          </span>
        ) : (
          <span className="text-[11px] text-muted-foreground">{store.productCount} products</span>
        )}
        <Button asChild size="sm" variant="outline" className="h-7 px-2.5 text-xs">
          <Link to="/store/$slug" params={{ slug: store.slug }}>Visit Store</Link>
        </Button>
      </div>
    </article>
  );
}

export function ProductCard({ product }: { product: MarketplaceProduct }) {
  const { addToCart, toggleWishlist, wishlist } = useMarketplace();
  const store = getStore(product.storeId);
  const isSaved = wishlist.includes(product.id);

  return (
    <article className="product-card group">
      <div className="product-card-image-wrap">
        <Link
          to="/product/$productId"
          params={{ productId: product.id }}
          className="product-image-link"
          aria-label={`View ${product.name}`}
        >
          <img className="product-image" src={product.image} alt={product.name} loading="lazy" />
        </Link>
        {product.discount ? <span className="discount-pill">-{product.discount}%</span> : null}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className={`product-favorite ${isSaved ? "is-saved" : ""}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={isSaved}
        >
          <Heart aria-hidden="true" className={`size-4 ${isSaved ? "fill-current" : ""}`} />
        </Button>
        {product.condition !== "New" ? <span className="condition-pill">{product.condition}</span> : null}
      </div>
      <div className="product-card-copy">
        <Link to="/product/$productId" params={{ productId: product.id }} className="product-name">
          {product.name}
        </Link>
        <div className="product-price-line">
          <span className="product-price">{formatNaira(product.price)}</span>
          {product.oldPrice ? <span className="product-old-price">{formatNaira(product.oldPrice)}</span> : null}
        </div>
        {product.negotiable ? <span className="negotiable-pill">Negotiable</span> : null}
        <div className="product-card-meta">
          <Rating rating={product.rating} reviews={product.reviews} />
        </div>
        <div className="product-card-actions">
          <Link
            to="/store/$slug"
            params={{ slug: store?.slug ?? "tech-world" }}
            className="min-w-0 truncate text-[11px] text-muted-foreground hover:text-primary"
          >
            {store?.name ?? "Robinson Plaza store"}
          </Link>
          <Button
            type="button"
            variant="default"
            size="icon"
            className="size-8 shrink-0 rounded-md"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({
  products: items,
  emptyTitle = "No products found",
  emptyText = "Try adjusting your filters or browse another category.",
}: {
  products: MarketplaceProduct[];
  emptyTitle?: string;
  emptyText?: string;
}) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <Package aria-hidden="true" className="size-8 text-primary" />
        <h3 className="mt-3 text-base font-bold text-foreground">{emptyTitle}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{emptyText}</p>
      </div>
    );
  }
  return (
    <div className="product-grid">
      {items.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}

export function ProductShelf({
  title,
  items,
  icon,
  to,
  linkText,
}: {
  title: string;
  items: MarketplaceProduct[];
  icon?: typeof StoreIcon;
  to?: string;
  linkText?: string;
}) {
  return (
    <section className="market-section">
      <SectionHeading title={title} icon={icon} to={to} linkText={linkText} />
      <div className="product-shelf-track">
        {items.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}

export function LinkCategory({ slug, children }: { slug: string; children: React.ReactNode }) {
  const match = categories.find((category) => category.slug === slug);
  return (
    <Link to="/category/$slug" params={{ slug }} className="category-text-link">
      {children ?? match?.label ?? slug}
    </Link>
  );
}