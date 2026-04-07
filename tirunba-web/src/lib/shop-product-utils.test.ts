import { describe, expect, it } from "vitest";
import type { Product } from "@/lib/mock-data";
import {
  applyShopListingFilters,
  buildShopCategoryPicker,
  bundleCardImageSrc,
  bundleDetailHeroSrc,
  filterProductsForBrowse,
  getProductCheckoutUrl,
  merchantLogoSrc,
  parsePriceFilterInput,
  productListingImageSrc,
  shopBrowseHref,
  uniqueSortedStrings,
} from "@/lib/shop-product-utils";

function product(over: Partial<Product> & Pick<Product, "id" | "name">): Product {
  return {
    seller: "Seller",
    price: 100,
    category: "Gadgets",
    rating: 4,
    reviews: 10,
    stock: 3,
    description: "Desc",
    imageColor: "bg-gray-100",
    tags: ["tag"],
    storeSections: ["all-store"],
    ...over,
  };
}

describe("getProductCheckoutUrl", () => {
  it("uses explicit checkout URL when set", () => {
    expect(getProductCheckoutUrl(product({ id: "x", name: "N", checkoutUrl: "https://pay.example/x" }))).toBe(
      "https://pay.example/x",
    );
  });

  it("falls back to generated URL", () => {
    expect(getProductCheckoutUrl(product({ id: "sku 1", name: "N" }))).toBe(
      "https://arifshops.example.com/checkout?sku=sku%201",
    );
  });
});

describe("merchantLogoSrc / productListingImageSrc / bundle images", () => {
  it("uses sellerLogoSeed when provided", () => {
    expect(merchantLogoSrc(product({ id: "p1", name: "N", sellerLogoSeed: "logo-seed" }))).toContain("/seed/logo-seed/");
  });

  it("derives listing image from product id", () => {
    expect(productListingImageSrc(product({ id: "abc", name: "N" }))).toContain("tirunba-p-abc");
  });

  it("prefers bundle assets and seeds", () => {
    const p = product({
      id: "b1",
      name: "Bundle",
      bundleCardAsset: "https://cdn.example/card.jpg",
      bundleDetailAsset: "https://cdn.example/detail.jpg",
      bundleImageSeed: "seed-x",
    });
    expect(bundleCardImageSrc(p)).toBe("https://cdn.example/card.jpg");
    expect(bundleDetailHeroSrc(p)).toBe("https://cdn.example/detail.jpg");

    const p2 = product({ id: "b2", name: "B2", bundleImageSeed: "only-seed" });
    expect(bundleCardImageSrc({ ...p2, bundleCardAsset: undefined })).toContain("only-seed");
    expect(bundleDetailHeroSrc({ ...p2, bundleDetailAsset: undefined, bundleCardAsset: undefined })).toContain(
      "only-seed",
    );
  });
});

describe("shopBrowseHref", () => {
  it("builds query string when filters provided", () => {
    expect(shopBrowseHref({ category: "Food", type: "Organic" })).toBe("/shop/browse?category=Food&type=Organic");
  });

  it("omits query when empty", () => {
    expect(shopBrowseHref({})).toBe("/shop/browse");
  });
});

describe("filterProductsForBrowse", () => {
  const items = [
    product({ id: "1", name: "Ethiopian Coffee", category: "Food", tags: ["beans"] }),
    product({ id: "2", name: "Laptop", category: "Electronics", tags: ["work"] }),
  ];

  it("filters by category", () => {
    expect(filterProductsForBrowse(items, "Food", null)).toHaveLength(1);
  });

  it("matches type against name, tags, category (case-insensitive)", () => {
    expect(filterProductsForBrowse(items, null, "COFFEE").map((p) => p.id)).toEqual(["1"]);
    expect(filterProductsForBrowse(items, null, "work").map((p) => p.id)).toEqual(["2"]);
    expect(filterProductsForBrowse(items, null, "ELECTRONICS").map((p) => p.id)).toEqual(["2"]);
  });
});

describe("applyShopListingFilters", () => {
  const items = [
    product({ id: "1", name: "A", seller: "S1", category: "C1", price: 50, merchantChannel: "arifshops" }),
    product({ id: "2", name: "B", seller: "S2", category: "C2", price: 150, merchantChannel: "independent" }),
  ];

  it("applies store, category, price, and channel filters", () => {
    expect(
      applyShopListingFilters(items, {
        selectedStores: ["S1"],
        selectedCategories: [],
        priceMin: null,
        priceMax: null,
        merchantChannels: [],
      }),
    ).toHaveLength(1);

    expect(
      applyShopListingFilters(items, {
        selectedStores: [],
        selectedCategories: ["C2"],
        priceMin: 100,
        priceMax: 200,
        merchantChannels: ["independent"],
      }),
    ).toHaveLength(1);

    expect(
      applyShopListingFilters(items, {
        selectedStores: [],
        selectedCategories: [],
        priceMin: 200,
        priceMax: null,
        merchantChannels: [],
      }),
    ).toHaveLength(0);
  });

  it("defaults missing merchantChannel to independent", () => {
    const [a] = applyShopListingFilters(
      [product({ id: "x", name: "N", seller: "S", category: "C", price: 10 })],
      {
        selectedStores: [],
        selectedCategories: [],
        priceMin: null,
        priceMax: null,
        merchantChannels: ["arifshops"],
      },
    );
    expect(a).toBeUndefined();
  });

  it("ignores non-finite price bounds", () => {
    const one = applyShopListingFilters(items, {
      selectedStores: [],
      selectedCategories: [],
      priceMin: NaN as unknown as number,
      priceMax: NaN as unknown as number,
      merchantChannels: [],
    });
    expect(one).toHaveLength(2);
  });
});

describe("uniqueSortedStrings / buildShopCategoryPicker", () => {
  it("sorts with localeCompare", () => {
    expect(uniqueSortedStrings(["b", "a", "a"])).toEqual(["a", "b"]);
  });

  it("adds All and initializes selection map", () => {
    const { labels, selected } = buildShopCategoryPicker([
      product({ id: "1", name: "A", category: "Zed" }),
      product({ id: "2", name: "B", category: "Alpha" }),
    ]);
    expect(labels).toEqual(["All", "Alpha", "Zed"]);
    expect(selected.All).toBe(true);
    expect(selected.Alpha).toBe(false);
  });
});

describe("parsePriceFilterInput", () => {
  it("parses valid non-negative numbers", () => {
    expect(parsePriceFilterInput(" 42 ")).toBe(42);
  });

  it("returns null for empty, invalid, or negative", () => {
    expect(parsePriceFilterInput("")).toBeNull();
    expect(parsePriceFilterInput("x")).toBeNull();
    expect(parsePriceFilterInput("-1")).toBeNull();
  });
});
