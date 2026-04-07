/**
 * Featured merchants for the Shopping home “All stores” strip.
 * Figma `36:5334` — compact 120px cards; first four use exported store art in `/public/assets/stores/`.
 */

export interface ShopHomeMerchant {
  id: string;
  /** Supermarket / retailer name */
  name: string;
  /** Stable seed for placeholder logo when `logoAsset` is absent */
  logoSeed: string;
  /** Local image under `public/` (e.g. `/assets/stores/shoa-supermarket.jpg`) */
  logoAsset?: string;
  /** How store art fills the image frame (Figma alternates contain / cover) */
  imageFit?: "contain" | "cover";
  /** Aisle to open when the card is tapped (maps to existing hub sections) */
  sectionSlug: string;
}

export function merchantLogoUrl(seed: string): string {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/320/320`;
}

/** Prefer Figma-exported artwork; fall back to seeded placeholder. */
export function merchantStoreImageSrc(merchant: ShopHomeMerchant): string {
  if (merchant.logoAsset) return merchant.logoAsset;
  return merchantLogoUrl(merchant.logoSeed);
}

/** Ethiopian supermarkets — first four match Figma store row artwork */
export const SHOP_HOME_MERCHANTS: ShopHomeMerchant[] = [
  {
    id: "shoa",
    name: "SHOA Supermarket",
    logoSeed: "et-logo-shoa-shopping",
    logoAsset: "/assets/stores/shoa-supermarket.jpg",
    imageFit: "contain",
    sectionSlug: "all-store",
  },
  {
    id: "all-mart",
    name: "All mart",
    logoSeed: "et-logo-all-mart",
    logoAsset: "/assets/stores/all-mart.jpg",
    imageFit: "cover",
    sectionSlug: "home-living",
  },
  {
    id: "queens",
    name: "Queens Supermarket",
    logoSeed: "et-logo-queens-supermarket",
    logoAsset: "/assets/stores/queens-supermarket.jpg",
    imageFit: "contain",
    sectionSlug: "asbeza-bundles",
  },
  {
    id: "friendship",
    name: "Friendship Supermarket",
    logoSeed: "et-logo-friendship-market",
    logoAsset: "/assets/stores/friendship-supermarket.jpg",
    imageFit: "cover",
    sectionSlug: "asbeza-bundles",
  },
  {
    id: "millennium",
    name: "Millennium Supermarket",
    logoSeed: "et-logo-millennium-market",
    sectionSlug: "home-living",
  },
  {
    id: "cherkos",
    name: "Cherkos Supermarket",
    logoSeed: "et-logo-cherkos-market",
    sectionSlug: "asbeza-bundles",
  },
];
