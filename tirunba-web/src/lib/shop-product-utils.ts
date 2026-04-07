import type { Product } from "@/lib/mock-data";

export function getProductCheckoutUrl(product: Product): string {
  return (
    product.checkoutUrl ?? `https://arifshops.example.com/checkout?sku=${encodeURIComponent(product.id)}`
  );
}

export function merchantLogoSrc(product: Product): string {
  const seed = product.sellerLogoSeed ?? `merchant-${product.id}`;
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/96/96`;
}

export function productListingImageSrc(product: Product): string {
  return `https://picsum.photos/seed/${encodeURIComponent(`tirunba-p-${product.id}`)}/640/800`;
}

/** Asbeza / meal bundle card (Figma `593:7476` uses fixed image + price badge). */
export function bundleCardImageSrc(product: Product): string {
  if (product.bundleCardAsset) return product.bundleCardAsset;
  const seed = product.bundleImageSeed ?? `tirunba-bundle-${product.id}`;
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/520/400`;
}

export function bundleDetailHeroSrc(product: Product): string {
  if (product.bundleDetailAsset) return product.bundleDetailAsset;
  if (product.bundleCardAsset) return product.bundleCardAsset;
  const seed = product.bundleImageSeed ?? `tirunba-bundle-${product.id}`;
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/960/1200`;
}

export function shopBrowseHref(q: { category?: string; type?: string }): string {
  const p = new URLSearchParams();
  if (q.category) p.set("category", q.category);
  if (q.type) p.set("type", q.type);
  const s = p.toString();
  return s ? `/shop/browse?${s}` : "/shop/browse";
}

/** Filters mock catalog for /shop/browse */
export function filterProductsForBrowse(
  products: Product[],
  category: string | null,
  type: string | null,
): Product[] {
  let list = products;
  if (category) {
    list = list.filter((p) => p.category === category);
  }
  if (type) {
    const t = type.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(t) ||
        p.tags.some((tag) => tag.toLowerCase().includes(t)) ||
        p.category.toLowerCase().includes(t),
    );
  }
  return list;
}

/** Listing filters for section / browse grids — empty arrays mean “any”. */
export interface ShopListingFilterState {
  selectedStores: string[];
  selectedCategories: string[];
  priceMin: number | null;
  priceMax: number | null;
  /** Empty = any channel */
  merchantChannels: ("arifshops" | "independent")[];
}

export function applyShopListingFilters(products: Product[], f: ShopListingFilterState): Product[] {
  return products.filter((p) => {
    if (f.selectedStores.length > 0 && !f.selectedStores.includes(p.seller)) return false;
    if (f.selectedCategories.length > 0 && !f.selectedCategories.includes(p.category)) return false;
    if (f.priceMin != null && Number.isFinite(f.priceMin) && p.price < f.priceMin) return false;
    if (f.priceMax != null && Number.isFinite(f.priceMax) && p.price > f.priceMax) return false;
    if (f.merchantChannels.length > 0) {
      const ch: "arifshops" | "independent" = p.merchantChannel ?? "independent";
      if (!f.merchantChannels.includes(ch)) return false;
    }
    return true;
  });
}

export function uniqueSortedStrings(values: string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

/** Category picker for shop listing sidebar ("All" + product categories). */
export function buildShopCategoryPicker(products: Product[]): { labels: string[]; selected: Record<string, boolean> } {
  const cats = uniqueSortedStrings(products.map((p) => p.category));
  const labels = ["All", ...cats];
  const selected: Record<string, boolean> = { All: true };
  for (const c of cats) selected[c] = false;
  return { labels, selected };
}

/** Empty or invalid → no bound for listing filters. */
export function parsePriceFilterInput(raw: string): number | null {
  const t = raw.trim();
  if (t === "") return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}
