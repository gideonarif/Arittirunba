import { shopBrowseHref } from "@/lib/shop-product-utils";

export interface ShopCategoryTileDef {
  label: string;
  seed: string;
  /** Target listing — category + optional product-type hint */
  href: string;
}

export interface ShopCategoryGridSection {
  id: string;
  title: string;
  subtitle: string;
  seeMoreHref: string;
  tiles: [ShopCategoryTileDef, ShopCategoryTileDef, ShopCategoryTileDef, ShopCategoryTileDef];
}

export const SHOP_CATEGORY_GRID_SECTIONS: ShopCategoryGridSection[] = [
  {
    id: "electronics",
    title: "Electronics",
    subtitle: "Phones, wearables, laptops, and audio — Arifshops & verified sellers",
    seeMoreHref: shopBrowseHref({ category: "Electronics" }),
    tiles: [
      { label: "Smartphone", seed: "cat-el-phone", href: shopBrowseHref({ category: "Electronics", type: "smartphone" }) },
      { label: "Watch", seed: "cat-el-watch", href: shopBrowseHref({ category: "Electronics", type: "watch" }) },
      { label: "Laptop", seed: "cat-el-laptop", href: shopBrowseHref({ category: "Electronics", type: "laptop" }) },
      { label: "Headphones", seed: "cat-el-head", href: shopBrowseHref({ category: "Electronics", type: "headphone" }) },
    ],
  },
  {
    id: "fashion",
    title: "Fashion",
    subtitle: "Traditional wear, leather, and everyday style",
    seeMoreHref: shopBrowseHref({ category: "Fashion" }),
    tiles: [
      { label: "Habesha & traditional", seed: "cat-fa-trad", href: shopBrowseHref({ category: "Fashion", type: "habesha" }) },
      { label: "Leather goods", seed: "cat-fa-leather", href: shopBrowseHref({ category: "Accessories", type: "leather" }) },
      { label: "Everyday apparel", seed: "cat-fa-apparel", href: shopBrowseHref({ category: "Fashion", type: "cotton" }) },
      { label: "Accessories", seed: "cat-fa-acc", href: shopBrowseHref({ category: "Accessories" }) },
    ],
  },
  {
    id: "food-kitchen",
    title: "Food & kitchen",
    subtitle: "Coffee, spices, pantry, and cookware",
    seeMoreHref: shopBrowseHref({ category: "Food & Beverage" }),
    tiles: [
      { label: "Coffee & tea", seed: "cat-fk-coffee", href: shopBrowseHref({ category: "Food & Beverage", type: "coffee" }) },
      { label: "Spices & gifts", seed: "cat-fk-spice", href: shopBrowseHref({ category: "Food & Beverage", type: "spice" }) },
      { label: "Cookware", seed: "cat-fk-kit", href: shopBrowseHref({ category: "Kitchen", type: "kit" }) },
      { label: "Pantry bundles", seed: "cat-fk-bundle", href: "/shop/section/asbeza-bundles" },
    ],
  },
  {
    id: "home",
    title: "Home & living",
    subtitle: "Décor, art, and household essentials",
    seeMoreHref: "/shop/section/home-living",
    tiles: [
      { label: "Art & décor", seed: "cat-hm-art", href: shopBrowseHref({ category: "Art & Decor" }) },
      { label: "Kitchen essentials", seed: "cat-hm-kitchen", href: shopBrowseHref({ category: "Kitchen" }) },
      { label: "Lighting & solar", seed: "cat-hm-solar", href: shopBrowseHref({ category: "Electronics", type: "solar" }) },
      { label: "Browse home hub", seed: "cat-hm-all", href: "/shop/section/home-living" },
    ],
  },
];
