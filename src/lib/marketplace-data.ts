import applianceImage from "@/assets/catalog/appliance.jpg.asset.json";
import beautyImage from "@/assets/catalog/beauty.jpg.asset.json";
import controllerImage from "@/assets/catalog/gaming-controller.jpg.asset.json";
import handbagImage from "@/assets/catalog/handbag.jpg.asset.json";
import headphonesImage from "@/assets/catalog/headphones.jpg.asset.json";
import laptopGamingImage from "@/assets/catalog/laptop-gaming.jpg.asset.json";
import laptopMacBookImage from "@/assets/catalog/laptop-macbook.jpg.asset.json";
import laptopThinkPadImage from "@/assets/catalog/laptop-thinkpad.jpg.asset.json";
import galaxyImage from "@/assets/catalog/phone-galaxy.jpg.asset.json";
import iPhoneImage from "@/assets/catalog/phone-iphone.jpg.asset.json";
import shirtImage from "@/assets/catalog/shirt.jpg.asset.json";
import sneakersImage from "@/assets/catalog/sneakers.jpg.asset.json";

export type MarketplaceCondition = "New" | "UK Used" | "Secondhand";

interface MarketplaceStoreBase {
  id: string;
  slug: string;
  name: string;
  initials: string;
  rating: number;
  reviews: number;
  verified: boolean;
  topSeller: boolean;
  location: string;
  productCount: number;
  description: string;
}

export interface StoreProfile {
  /** Public store ID shown to customers. */
  publicId: string;
  /** Short code customers can quote in the plaza. */
  code: string;
  /** Unit inside Robinson Plaza. */
  storeNumber: string;
  /** Subdomain for the store's own web address, e.g. fashionworld.robinsonplaza.com */
  subdomain: string;
  /** Digits only, international format, for wa.me links. Sample placeholder until stores supply real numbers. */
  whatsapp: string;
  phone: string;
  email: string;
  openingHours: string;
  joined: string;
  followers: number;
}

export type MarketplaceStore = MarketplaceStoreBase & StoreProfile;

export interface MarketplaceProduct {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  negotiable: boolean;
  rating: number;
  reviews: number;
  storeId: string;
  condition: MarketplaceCondition;
  image: string;
  newlyAdded: boolean;
  bestSeller: boolean;
  views: number;
  /** Optional product video (MP4 URL). Shown in the gallery when present. */
  video?: string;
}

export interface MarketplaceCategory {
  slug: string;
  label: string;
  icon: string;
}

export interface ProductFilters {
  query: string;
  category: string;
  store: string;
  brand: string;
  condition: string;
  negotiable: boolean;
  discount: boolean;
  rating: number;
  minPrice: number | null;
  maxPrice: number | null;
}

const baseStores: MarketplaceStoreBase[] = [
  {
    id: "tech-world",
    slug: "tech-world",
    name: "Tech World",
    initials: "TW",
    rating: 4.8,
    reviews: 2500,
    verified: true,
    topSeller: true,
    location: "Robinson Plaza, Warri",
    productCount: 248,
    description: "Your trusted destination for laptops, phones and everyday tech.",
  },
  {
    id: "gadget-hub",
    slug: "gadget-hub",
    name: "Gadget Hub",
    initials: "GH",
    rating: 4.7,
    reviews: 1800,
    verified: true,
    topSeller: true,
    location: "Robinson Plaza, Warri",
    productCount: 186,
    description: "Great-value gadgets, gaming gear and reliable phones.",
  },
  {
    id: "digital-zone",
    slug: "digital-zone",
    name: "Digital Zone",
    initials: "DZ",
    rating: 4.6,
    reviews: 1200,
    verified: true,
    topSeller: false,
    location: "Robinson Plaza, Warri",
    productCount: 132,
    description: "Smart computers and accessories for work, school and play.",
  },
  {
    id: "fashion-plus",
    slug: "fashion-plus",
    name: "Fashion Plus",
    initials: "FP",
    rating: 4.6,
    reviews: 890,
    verified: true,
    topSeller: false,
    location: "Robinson Plaza, Warri",
    productCount: 215,
    description: "Fresh everyday style, footwear and accessories.",
  },
  {
    id: "home-essentials",
    slug: "home-essentials",
    name: "Home Essentials",
    initials: "HE",
    rating: 4.7,
    reviews: 650,
    verified: true,
    topSeller: false,
    location: "Robinson Plaza, Warri",
    productCount: 96,
    description: "Useful appliances and thoughtful upgrades for your home.",
  },
  {
    id: "playzone",
    slug: "playzone",
    name: "PlayZone",
    initials: "PZ",
    rating: 4.9,
    reviews: 430,
    verified: true,
    topSeller: false,
    location: "Robinson Plaza, Warri",
    productCount: 74,
    description: "Consoles, controllers and gaming essentials for every player.",
  },
  {
    id: "glow-beauty",
    slug: "glow-beauty",
    name: "Glow Beauty",
    initials: "GB",
    rating: 4.8,
    reviews: 522,
    verified: true,
    topSeller: false,
    location: "Robinson Plaza, Warri",
    productCount: 118,
    description: "Beauty favourites selected for your daily routine.",
  },
  {
    id: "paper-trail",
    slug: "paper-trail",
    name: "Paper Trail",
    initials: "PT",
    rating: 4.5,
    reviews: 208,
    verified: true,
    topSeller: false,
    location: "Robinson Plaza, Warri",
    productCount: 58,
    description: "Stationery, notebooks and smart study essentials.",
  },
  {
    id: "fashion-world",
    slug: "fashion-world",
    name: "Fashion World",
    initials: "FW",
    rating: 4.8,
    reviews: 1260,
    verified: true,
    topSeller: true,
    location: "Robinson Plaza, Warri",
    productCount: 164,
    description: "Trendy clothing, bags and footwear for men and women, styled for every occasion.",
  },
];

const storeProfiles: Record<string, Omit<StoreProfile, "whatsapp" | "phone" | "email">> = {
  "tech-world": { publicId: "RPS-1014", code: "TW-014", storeNumber: "Shop A14, Ground Floor", subdomain: "techworld", openingHours: "Mon–Sat, 8:30am – 7:00pm", joined: "2021", followers: 3120 },
  "gadget-hub": { publicId: "RPS-1022", code: "GH-022", storeNumber: "Shop A22, Ground Floor", subdomain: "gadgethub", openingHours: "Mon–Sat, 9:00am – 7:00pm", joined: "2021", followers: 2410 },
  "digital-zone": { publicId: "RPS-1107", code: "DZ-107", storeNumber: "Shop B07, First Floor", subdomain: "digitalzone", openingHours: "Mon–Sat, 9:00am – 6:30pm", joined: "2022", followers: 1580 },
  "fashion-plus": { publicId: "RPS-1205", code: "FP-205", storeNumber: "Shop C05, Second Floor", subdomain: "fashionplus", openingHours: "Mon–Sat, 9:00am – 7:30pm", joined: "2022", followers: 1340 },
  "home-essentials": { publicId: "RPS-1212", code: "HE-212", storeNumber: "Shop C12, Second Floor", subdomain: "homeessentials", openingHours: "Mon–Sat, 9:00am – 6:00pm", joined: "2023", followers: 760 },
  playzone: { publicId: "RPS-1115", code: "PZ-115", storeNumber: "Shop B15, First Floor", subdomain: "playzone", openingHours: "Mon–Sun, 10:00am – 8:00pm", joined: "2023", followers: 980 },
  "glow-beauty": { publicId: "RPS-1218", code: "GB-218", storeNumber: "Shop C18, Second Floor", subdomain: "glowbeauty", openingHours: "Mon–Sat, 9:00am – 7:00pm", joined: "2022", followers: 1120 },
  "paper-trail": { publicId: "RPS-1303", code: "PT-303", storeNumber: "Shop D03, Third Floor", subdomain: "papertrail", openingHours: "Mon–Fri, 8:00am – 6:00pm", joined: "2024", followers: 310 },
  "fashion-world": { publicId: "RPS-1208", code: "FW-208", storeNumber: "Shop C08, Second Floor", subdomain: "fashionworld", openingHours: "Mon–Sat, 9:00am – 8:00pm", joined: "2020", followers: 4870 },
};

export const stores: MarketplaceStore[] = baseStores.map((store, index) => {
  const profile = storeProfiles[store.id] ?? {
    publicId: `RPS-${2000 + index}`,
    code: `${store.initials}-${100 + index}`,
    storeNumber: "Robinson Plaza",
    subdomain: store.slug.replace(/-/g, ""),
    openingHours: "Mon–Sat, 9:00am – 6:00pm",
    joined: "2024",
    followers: 0,
  };
  const suffix = String(index + 1).padStart(2, "0");
  return {
    ...store,
    ...profile,
    // Sample placeholder contact details until each store supplies verified ones.
    whatsapp: `2348000000${suffix}`,
    phone: `+234 800 000 00${suffix}`,
    email: `${profile.subdomain}@robinsonplaza.com`,
  };
});

export const categories: MarketplaceCategory[] = [
  { slug: "phones", label: "Phones", icon: "smartphone" },
  { slug: "laptops", label: "Laptops", icon: "laptop" },
  { slug: "desktops", label: "Desktops", icon: "monitor" },
  { slug: "accessories", label: "Accessories", icon: "headphones" },
  { slug: "fashion", label: "Fashion", icon: "shirt" },
  { slug: "beauty", label: "Beauty", icon: "sparkles" },
  { slug: "home-living", label: "Home & Living", icon: "home" },
  { slug: "gaming", label: "Gaming", icon: "gamepad" },
  { slug: "appliances", label: "Appliances", icon: "blender" },
  { slug: "sports", label: "Sports & Fitness", icon: "dumbbell" },
  { slug: "books-stationery", label: "Books & Stationery", icon: "book" },
  { slug: "more", label: "More Categories", icon: "grid" },
];

export const products: MarketplaceProduct[] = [
  {
    id: "lenovo-thinkpad-e14",
    name: "Lenovo ThinkPad E14",
    brand: "Lenovo",
    category: "laptops",
    price: 450000,
    oldPrice: 530000,
    discount: 15,
    negotiable: true,
    rating: 4.7,
    reviews: 120,
    storeId: "tech-world",
    condition: "New",
    image: laptopThinkPadImage.url,
    newlyAdded: true,
    bestSeller: true,
    views: 2400,
  },
  {
    id: "iphone-15",
    name: "iPhone 15",
    brand: "Apple",
    category: "phones",
    price: 650000,
    oldPrice: 740000,
    discount: 12,
    negotiable: true,
    rating: 4.8,
    reviews: 210,
    storeId: "tech-world",
    condition: "New",
    image: iPhoneImage.url,
    newlyAdded: true,
    bestSeller: true,
    views: 4100,
  },
  {
    id: "samsung-galaxy-s24",
    name: "Samsung Galaxy S24",
    brand: "Samsung",
    category: "phones",
    price: 680000,
    oldPrice: 760000,
    discount: 10,
    negotiable: false,
    rating: 4.7,
    reviews: 180,
    storeId: "gadget-hub",
    condition: "New",
    image: galaxyImage.url,
    newlyAdded: true,
    bestSeller: true,
    views: 3520,
  },
  {
    id: "hp-pavilion-laptop",
    name: "HP Pavilion Laptop",
    brand: "HP",
    category: "laptops",
    price: 400000,
    oldPrice: 460000,
    discount: 13,
    negotiable: true,
    rating: 4.6,
    reviews: 95,
    storeId: "digital-zone",
    condition: "New",
    image: laptopGamingImage.url,
    newlyAdded: false,
    bestSeller: true,
    views: 1820,
  },
  {
    id: "playstation-5",
    name: "PlayStation 5",
    brand: "Sony",
    category: "gaming",
    price: 750000,
    oldPrice: 820000,
    discount: 9,
    negotiable: false,
    rating: 4.9,
    reviews: 320,
    storeId: "gadget-hub",
    condition: "New",
    image: controllerImage.url,
    newlyAdded: true,
    bestSeller: true,
    views: 3880,
  },
  {
    id: "macbook-air-m2",
    name: "MacBook Air M2",
    brand: "Apple",
    category: "laptops",
    price: 850000,
    oldPrice: 950000,
    discount: 11,
    negotiable: true,
    rating: 4.8,
    reviews: 150,
    storeId: "digital-zone",
    condition: "New",
    image: laptopMacBookImage.url,
    newlyAdded: false,
    bestSeller: true,
    views: 2910,
  },
  {
    id: "jbl-live-660nc",
    name: "JBL Live 660NC Headphones",
    brand: "JBL",
    category: "accessories",
    price: 95000,
    oldPrice: 110000,
    discount: 14,
    negotiable: true,
    rating: 4.7,
    reviews: 87,
    storeId: "tech-world",
    condition: "New",
    image: headphonesImage.url,
    newlyAdded: true,
    bestSeller: false,
    views: 1180,
  },
  {
    id: "thinkcentre-neo-50a",
    name: "Lenovo ThinkCentre Neo 50a",
    brand: "Lenovo",
    category: "desktops",
    price: 720000,
    oldPrice: 790000,
    discount: 9,
    negotiable: true,
    rating: 4.6,
    reviews: 61,
    storeId: "digital-zone",
    condition: "New",
    image: laptopThinkPadImage.url,
    newlyAdded: false,
    bestSeller: false,
    views: 940,
  },
  {
    id: "nike-air-force-1",
    name: "Nike Air Force 1 Classic Sneakers",
    brand: "Nike",
    category: "fashion",
    price: 85000,
    oldPrice: 100000,
    discount: 15,
    negotiable: false,
    rating: 4.8,
    reviews: 320,
    storeId: "fashion-plus",
    condition: "New",
    image: sneakersImage.url,
    newlyAdded: true,
    bestSeller: true,
    views: 2250,
  },
  {
    id: "cotton-crew-tee",
    name: "Everyday Cotton T-Shirt",
    brand: "Cotton House",
    category: "fashion",
    price: 16000,
    oldPrice: 20000,
    discount: 20,
    negotiable: false,
    rating: 4.7,
    reviews: 210,
    storeId: "fashion-plus",
    condition: "New",
    image: shirtImage.url,
    newlyAdded: false,
    bestSeller: false,
    views: 780,
  },
  {
    id: "luxury-handbag",
    name: "Everyday Leather Handbag",
    brand: "Mode Studio",
    category: "fashion",
    price: 35000,
    oldPrice: 44000,
    discount: 20,
    negotiable: true,
    rating: 4.8,
    reviews: 180,
    storeId: "fashion-plus",
    condition: "New",
    image: handbagImage.url,
    newlyAdded: true,
    bestSeller: false,
    views: 1030,
  },
  {
    id: "daily-glow-serum",
    name: "Daily Glow Face Serum",
    brand: "Glow Beauty",
    category: "beauty",
    price: 18500,
    oldPrice: 22000,
    discount: 16,
    negotiable: false,
    rating: 4.8,
    reviews: 76,
    storeId: "glow-beauty",
    condition: "New",
    image: beautyImage.url,
    newlyAdded: true,
    bestSeller: false,
    views: 640,
  },
  {
    id: "kitchen-blender-set",
    name: "Kitchen Blender Set",
    brand: "Home Essentials",
    category: "appliances",
    price: 68000,
    oldPrice: 78000,
    discount: 13,
    negotiable: true,
    rating: 4.6,
    reviews: 53,
    storeId: "home-essentials",
    condition: "New",
    image: applianceImage.url,
    newlyAdded: false,
    bestSeller: false,
    views: 590,
  },
  {
    id: "iphone-13-uk-used",
    name: "iPhone 13 (UK Used)",
    brand: "Apple",
    category: "phones",
    price: 320000,
    oldPrice: 380000,
    discount: 16,
    negotiable: true,
    rating: 4.6,
    reviews: 62,
    storeId: "gadget-hub",
    condition: "UK Used",
    image: iPhoneImage.url,
    newlyAdded: false,
    bestSeller: false,
    views: 1480,
  },
  {
    id: "samsung-s22-uk-used",
    name: "Samsung Galaxy S22 (UK Used)",
    brand: "Samsung",
    category: "phones",
    price: 280000,
    oldPrice: 330000,
    discount: 15,
    negotiable: true,
    rating: 4.5,
    reviews: 75,
    storeId: "tech-world",
    condition: "UK Used",
    image: galaxyImage.url,
    newlyAdded: false,
    bestSeller: false,
    views: 1210,
  },
  {
    id: "macbook-air-2020-uk-used",
    name: "MacBook Air 2020 (UK Used)",
    brand: "Apple",
    category: "laptops",
    price: 440000,
    oldPrice: 500000,
    discount: 12,
    negotiable: true,
    rating: 4.7,
    reviews: 47,
    storeId: "digital-zone",
    condition: "UK Used",
    image: laptopMacBookImage.url,
    newlyAdded: false,
    bestSeller: false,
    views: 980,
  },
  {
    id: "playstation-4-secondhand",
    name: "PlayStation 4 Slim (Secondhand)",
    brand: "Sony",
    category: "gaming",
    price: 225000,
    oldPrice: 260000,
    discount: 13,
    negotiable: true,
    rating: 4.5,
    reviews: 39,
    storeId: "playzone",
    condition: "Secondhand",
    image: controllerImage.url,
    newlyAdded: false,
    bestSeller: false,
    views: 670,
  },
  {
    id: "studio-wireless-headphones",
    name: "Studio Wireless Headphones",
    brand: "JBL",
    category: "accessories",
    price: 54000,
    oldPrice: 65000,
    discount: 17,
    negotiable: true,
    rating: 4.5,
    reviews: 33,
    storeId: "playzone",
    condition: "Secondhand",
    image: headphonesImage.url,
    newlyAdded: false,
    bestSeller: false,
    views: 490,
  },
  {
    id: "street-runner-sneakers",
    name: "Street Runner Sneakers",
    brand: "Nike",
    category: "sports",
    price: 78000,
    oldPrice: 92000,
    discount: 15,
    negotiable: false,
    rating: 4.7,
    reviews: 58,
    storeId: "fashion-plus",
    condition: "New",
    image: sneakersImage.url,
    newlyAdded: true,
    bestSeller: false,
    views: 830,
  },
  {
    id: "wireless-game-controller",
    name: "Wireless Game Controller",
    brand: "Sony",
    category: "gaming",
    price: 68000,
    oldPrice: 78000,
    discount: 13,
    negotiable: false,
    rating: 4.7,
    reviews: 88,
    storeId: "playzone",
    condition: "New",
    image: controllerImage.url,
    newlyAdded: true,
    bestSeller: false,
    views: 960,
  },
  {
    id: "classic-leather-tote",
    name: "Classic Leather Tote Bag",
    brand: "Mode Studio",
    category: "fashion",
    price: 42000,
    oldPrice: 52000,
    discount: 19,
    negotiable: true,
    rating: 4.9,
    reviews: 142,
    storeId: "fashion-world",
    condition: "New",
    image: handbagImage.url,
    newlyAdded: true,
    bestSeller: true,
    views: 1710,
  },
  {
    id: "premium-crew-tee",
    name: "Premium Crew Neck Tee",
    brand: "Cotton House",
    category: "fashion",
    price: 14500,
    negotiable: false,
    rating: 4.6,
    reviews: 96,
    storeId: "fashion-world",
    condition: "New",
    image: shirtImage.url,
    newlyAdded: false,
    bestSeller: false,
    views: 720,
  },
  {
    id: "court-classic-sneakers",
    name: "Court Classic Sneakers",
    brand: "Nike",
    category: "fashion",
    price: 72000,
    oldPrice: 80000,
    discount: 10,
    negotiable: true,
    rating: 4.7,
    reviews: 118,
    storeId: "fashion-world",
    condition: "New",
    image: sneakersImage.url,
    newlyAdded: true,
    bestSeller: false,
    views: 1260,
  },
];

export const emptyProductFilters: ProductFilters = {
  query: "",
  category: "",
  store: "",
  brand: "",
  condition: "",
  negotiable: false,
  discount: false,
  rating: 0,
  minPrice: null,
  maxPrice: null,
};

export function getStore(storeId: string): MarketplaceStore | undefined {
  return stores.find((store) => store.id === storeId);
}

export function getProduct(productId: string): MarketplaceProduct | undefined {
  return products.find((product) => product.id === productId);
}

export function filterProducts(
  items: readonly MarketplaceProduct[],
  filters: ProductFilters,
): MarketplaceProduct[] {
  const query = filters.query.trim().toLowerCase();
  return items.filter((product) => {
    const storeName = getStore(product.storeId)?.name ?? "";
    const searchable = `${product.name} ${product.brand} ${product.category} ${storeName}`.toLowerCase();
    const categoryMatches =
      !filters.category ||
      product.category === filters.category ||
      (filters.category === "home-living" && product.category === "appliances");
    return (
      (!query || searchable.includes(query)) &&
      categoryMatches &&
      (!filters.store || product.storeId === filters.store) &&
      (!filters.brand || product.brand === filters.brand) &&
      (!filters.condition || product.condition === filters.condition) &&
      (!filters.negotiable || product.negotiable) &&
      (!filters.discount || (product.discount ?? 0) > 0) &&
      (filters.rating === 0 || product.rating >= filters.rating) &&
      (filters.minPrice === null || product.price >= filters.minPrice) &&
      (filters.maxPrice === null || product.price <= filters.maxPrice)
    );
  });
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}
export function getStoreBySlug(slug: string): MarketplaceStore | undefined {
  return stores.find((store) => store.slug === slug);
}

export function getStoreProducts(storeId: string): MarketplaceProduct[] {
  return products.filter((product) => product.storeId === storeId);
}

export function getCategoryLabel(slug: string): string {
  return categories.find((category) => category.slug === slug)?.label ?? slug;
}

export interface ProductDetails {
  description: string;
  highlights: string[];
  specifications: { label: string; value: string }[];
  availability: "In stock" | "Few left" | "Out of stock";
  stock: number;
  warranty: string;
}

const categorySpecs: Record<string, { label: string; value: string }[]> = {
  phones: [
    { label: "Display", value: "6.1\" – 6.7\" OLED" },
    { label: "Storage", value: "128GB" },
    { label: "Network", value: "4G LTE / 5G" },
    { label: "SIM", value: "Dual SIM (nano + eSIM)" },
  ],
  laptops: [
    { label: "Processor", value: "Intel Core i5 / Apple M-series" },
    { label: "Memory", value: "8GB – 16GB RAM" },
    { label: "Storage", value: "256GB – 512GB SSD" },
    { label: "Display", value: "13.3\" – 15.6\" Full HD" },
  ],
  desktops: [
    { label: "Processor", value: "Intel Core i5" },
    { label: "Memory", value: "16GB RAM" },
    { label: "Storage", value: "512GB SSD" },
    { label: "Display", value: "23.8\" Full HD all-in-one" },
  ],
  gaming: [
    { label: "Connectivity", value: "Bluetooth / USB-C" },
    { label: "In the box", value: "Console or controller, cable, manual" },
  ],
  accessories: [
    { label: "Connectivity", value: "Bluetooth 5.x" },
    { label: "Battery", value: "Up to 40 hours" },
  ],
  fashion: [
    { label: "Material", value: "Premium cotton / genuine leather" },
    { label: "Sizes", value: "Ask the store for available sizes" },
    { label: "Care", value: "Follow label instructions" },
  ],
  sports: [
    { label: "Material", value: "Breathable mesh upper" },
    { label: "Sizes", value: "EU 39 – 46" },
  ],
  beauty: [
    { label: "Volume", value: "30ml" },
    { label: "Skin type", value: "All skin types" },
  ],
  appliances: [
    { label: "Power", value: "600W" },
    { label: "Voltage", value: "220–240V" },
  ],
};

const productSpecs: Record<string, { label: string; value: string }[]> = {
  "lenovo-thinkpad-e14": [
    { label: "Processor", value: "Intel Core i5, 12th Gen" },
    { label: "Memory", value: "16GB DDR4" },
    { label: "Storage", value: "512GB SSD" },
    { label: "Display", value: "14\" Full HD IPS" },
    { label: "Operating system", value: "Windows 11 Pro" },
  ],
  "iphone-15": [
    { label: "Display", value: "6.1\" Super Retina XDR" },
    { label: "Chip", value: "A16 Bionic" },
    { label: "Storage", value: "128GB" },
    { label: "Camera", value: "48MP main + 12MP ultra wide" },
    { label: "Connector", value: "USB-C" },
  ],
  "samsung-galaxy-s24": [
    { label: "Display", value: "6.2\" Dynamic AMOLED 2X, 120Hz" },
    { label: "Storage", value: "256GB" },
    { label: "Memory", value: "8GB RAM" },
    { label: "Camera", value: "50MP main + 12MP + 10MP" },
    { label: "Battery", value: "4,000mAh" },
  ],
  "macbook-air-m2": [
    { label: "Chip", value: "Apple M2, 8-core CPU" },
    { label: "Memory", value: "8GB unified memory" },
    { label: "Storage", value: "256GB SSD" },
    { label: "Display", value: "13.6\" Liquid Retina" },
    { label: "Battery", value: "Up to 18 hours" },
  ],
  "playstation-5": [
    { label: "Storage", value: "825GB SSD" },
    { label: "Resolution", value: "Up to 4K, 120fps" },
    { label: "Edition", value: "Disc edition" },
    { label: "In the box", value: "Console, DualSense controller, cables" },
  ],
};

export function getProductDetails(product: MarketplaceProduct): ProductDetails {
  const store = getStore(product.storeId);
  const stock = product.views % 9 === 0 ? 0 : (product.views % 17) + 2;
  const availability: ProductDetails["availability"] = stock === 0 ? "Out of stock" : stock <= 4 ? "Few left" : "In stock";
  const conditionNote =
    product.condition === "New"
      ? "Brand new and sealed, sold with the manufacturer's packaging."
      : product.condition === "UK Used"
        ? "UK used, inspected and tested by the store, in clean working condition."
        : "Pre-owned locally, tested by the store, with normal signs of use.";
  return {
    description: `The ${product.name} by ${product.brand} is available from ${store?.name ?? "a Robinson Plaza store"} at Robinson Plaza, Warri. ${conditionNote} Visit the store or contact the seller on WhatsApp to confirm colour options, availability and delivery before you buy.`,
    highlights: [
      `${product.condition} condition`,
      product.negotiable ? "Price is negotiable with the seller" : "Fixed price",
      `Sold by ${store?.name ?? "a verified store"}`,
      "Pick up in-store or arrange delivery",
    ],
    specifications: [
      { label: "Brand", value: product.brand },
      { label: "Condition", value: product.condition },
      { label: "Category", value: getCategoryLabel(product.category) },
      ...(productSpecs[product.id] ?? categorySpecs[product.category] ?? []),
    ],
    availability,
    stock,
    warranty: product.condition === "New" ? "Store warranty — confirm terms with the seller" : "7-day store inspection window",
  };
}
