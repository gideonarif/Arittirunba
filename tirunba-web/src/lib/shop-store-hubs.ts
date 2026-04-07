import type { Product } from "@/lib/mock-data";

/**
 * Mobile-style store hierarchy (Figma Tirunba shop).
 * Replace `/public/assets/shop-hubs/*.svg` with exported artwork when available.
 */

export interface ShopStoreHub {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  /** Public path — use PNG/WebP from Figma exports with the same basename if preferred */
  image: string;
}

export const SHOP_STORE_HUBS: ShopStoreHub[] = [
  {
    id: "all-store",
    slug: "all-store",
    title: "All store",
    subtitle: "Browse every category in one place",
    image: "/assets/shop-hubs/all-store.svg",
  },
  {
    id: "asbeza-bundles",
    slug: "asbeza-bundles",
    title: "Buy Asbeza bundles",
    subtitle: "Fresh bundles, produce & pantry staples",
    image: "/assets/shop-hubs/asbeza-bundles.svg",
  },
  {
    id: "wireless-tech",
    slug: "wireless-tech",
    title: "Wireless tech",
    subtitle: "Audio, chargers, solar & smart accessories",
    image: "/assets/shop-hubs/wireless-tech.svg",
  },
  {
    id: "fashion-traditional",
    slug: "fashion-traditional",
    title: "Fashion & tradition",
    subtitle: "Habesha kemis, leather goods & accessories",
    image: "/assets/shop-hubs/fashion-traditional.svg",
  },
  {
    id: "home-living",
    slug: "home-living",
    title: "Home & living",
    subtitle: "Kitchen, décor & everyday essentials",
    image: "/assets/shop-hubs/home-living.svg",
  },
];

export function getShopHubBySlug(slug: string): ShopStoreHub | undefined {
  return SHOP_STORE_HUBS.find((h) => h.slug === slug);
}

export function productsForStoreHub(hubId: string, products: Product[]): Product[] {
  if (hubId === "all-store") return [...products];
  return products.filter((p) => (p.storeSections ?? []).includes(hubId));
}

/** Home row: Doro, noodles, injera kit, shiro first — then remaining Asbeza products */
const ASBEZA_HOME_ROW_IDS = ["13", "14", "4", "7"] as const;

export function asbezaHomeRowProducts(products: Product[], limit = 4): Product[] {
  const pool = productsForStoreHub("asbeza-bundles", products);
  const map = new Map(pool.map((p) => [p.id, p]));
  const out: Product[] = [];
  for (const id of ASBEZA_HOME_ROW_IDS) {
    const p = map.get(id);
    if (p) out.push(p);
  }
  const rest = pool.filter((p) => !(ASBEZA_HOME_ROW_IDS as readonly string[]).includes(p.id));
  return [...out, ...rest].slice(0, limit);
}
