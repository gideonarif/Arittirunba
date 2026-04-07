"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { PRODUCTS } from "@/lib/mock-data";
import { DetailBackNav } from "@/design-system/top-navigation";
import { ShopProductCard, ShopListingFilterSidebar } from "@/design-system/patterns";
import Dropdown from "@/design-system/dropdowns";
import ShopProductCheckoutSheet from "../_components/ShopProductCheckoutSheet";
import {
  applyShopListingFilters,
  buildShopCategoryPicker,
  filterProductsForBrowse,
  parsePriceFilterInput,
  uniqueSortedStrings,
  type ShopListingFilterState,
} from "@/lib/shop-product-utils";
import type { Product } from "@/lib/mock-data";

const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rated", label: "Best Rated" },
];

const PROVIDER_DROPDOWN_STROKE = "border-[#e7e7e7]";

function channelsFromBools(arif: boolean, ind: boolean): ("arifshops" | "independent")[] {
  if (arif === ind) return [];
  if (arif) return ["arifshops"];
  return ["independent"];
}

export default function ShopBrowseClient() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const type = searchParams.get("type");

  const [wishlist, setWishlist] = useState<Set<string>>(() => new Set());
  const [sheetProduct, setSheetProduct] = useState<Product | null>(null);
  const [sort, setSort] = useState("recommended");
  const [selectedProviders, setSelectedProviders] = useState<string[]>([]);
  const [priceMinStr, setPriceMinStr] = useState("");
  const [priceMaxStr, setPriceMaxStr] = useState("");
  const [channelArifshops, setChannelArifshops] = useState(false);
  const [channelIndependent, setChannelIndependent] = useState(false);

  const baseList = useMemo(
    () => filterProductsForBrowse(PRODUCTS, category, type),
    [category, type],
  );

  const sorted = useMemo(() => {
    let list = [...baseList];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "rated") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [baseList, sort]);

  const categoryMeta = useMemo(() => buildShopCategoryPicker(baseList), [baseList]);
  const categoryLabelsKey = useMemo(() => categoryMeta.labels.join("|"), [categoryMeta.labels]);
  const [categorySelected, setCategorySelected] = useState<Record<string, boolean>>(categoryMeta.selected);

  useEffect(() => {
    setCategorySelected(buildShopCategoryPicker(baseList).selected);
  }, [categoryLabelsKey, baseList]);

  const selectedCategories = useMemo(() => {
    if (categorySelected["All"]) return [];
    return categoryMeta.labels.filter((c) => c !== "All" && categorySelected[c]);
  }, [categorySelected, categoryMeta.labels]);

  const listingFilters: ShopListingFilterState = useMemo(
    () => ({
      selectedStores: selectedProviders,
      selectedCategories,
      priceMin: parsePriceFilterInput(priceMinStr),
      priceMax: parsePriceFilterInput(priceMaxStr),
      merchantChannels: channelsFromBools(channelArifshops, channelIndependent),
    }),
    [
      selectedProviders,
      selectedCategories,
      priceMinStr,
      priceMaxStr,
      channelArifshops,
      channelIndependent,
    ],
  );

  const displayed = useMemo(() => applyShopListingFilters(sorted, listingFilters), [sorted, listingFilters]);

  const title = useMemo(() => {
    const parts: string[] = [];
    if (type) parts.push(type.charAt(0).toUpperCase() + type.slice(1));
    if (category) parts.push(category);
    return parts.length > 0 ? parts.join(" · ") : "Browse";
  }, [category, type]);

  const providerOptions = useMemo(
    () => uniqueSortedStrings(sorted.map((p) => p.seller)).map((s) => ({ value: s, label: s })),
    [sorted],
  );

  function toggleWish(id: string) {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function setCategory(cat: string, checked: boolean) {
    setCategorySelected((prev) => {
      if (cat === "All") {
        const next: Record<string, boolean> = {};
        categoryMeta.labels.forEach((c) => {
          next[c] = c === "All" ? checked : false;
        });
        return next;
      }
      const next = { ...prev, [cat]: checked, All: false };
      const anyOther = categoryMeta.labels.some((c) => c !== "All" && next[c]);
      if (!anyOther) next.All = true;
      return next;
    });
  }

  function clearAllFilters() {
    setSelectedProviders([]);
    setPriceMinStr("");
    setPriceMaxStr("");
    setChannelArifshops(false);
    setChannelIndependent(false);
    setCategorySelected(categoryMeta.selected);
  }

  return (
    <div className="min-h-screen bg-[#f9f9f9] pb-12">
      <DetailBackNav href="/shop" label="Shop" />

      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-4 pb-12 pt-2 sm:px-6 lg:flex-row lg:gap-8 lg:px-12 lg:pb-16 xl:px-[100px]">
        {baseList.length > 0 ? (
          <ShopListingFilterSidebar
            products={sorted}
            categoryState={{ labels: categoryMeta.labels, selected: categorySelected }}
            onCategoryToggle={setCategory}
            priceMin={priceMinStr}
            priceMax={priceMaxStr}
            onPriceMinChange={setPriceMinStr}
            onPriceMaxChange={setPriceMaxStr}
            channelArifshops={channelArifshops}
            channelIndependent={channelIndependent}
            onChannelArifshopsChange={setChannelArifshops}
            onChannelIndependentChange={setChannelIndependent}
          />
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col gap-6">
          {baseList.length > 0 ? (
            <>
              <header>
                <h1 className="text-[22px] font-bold text-[#012730] sm:text-[26px]">{title}</h1>
                <p className="mt-1 text-[14px] text-[#5b7575]">Tap a card for quick checkout</p>
              </header>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-2">
                <p className="flex-1 text-[16px] font-normal leading-6 text-[#5b7575]">
                  <span className="text-[#012730]">{displayed.length}</span>
                  {displayed.length !== baseList.length ? (
                    <>
                      {" "}
                      of <span className="text-[#012730]">{baseList.length}</span>
                    </>
                  ) : null}{" "}
                  items · <span className="font-medium text-[#012730]">{title}</span>
                </p>
                <div className="grid flex-1 grid-cols-1 gap-3 sm:max-w-md sm:grid-cols-2 sm:gap-2">
                  <Dropdown
                    variant="multi"
                    label="Provider"
                    placeholder="All providers"
                    options={providerOptions}
                    value={selectedProviders}
                    onChange={setSelectedProviders}
                    closedBorderClassName={PROVIDER_DROPDOWN_STROKE}
                    className="w-full min-w-0"
                  />
                  <Dropdown
                    label="Sort by"
                    placeholder="Recommended"
                    options={SORT_OPTIONS}
                    value={sort}
                    onChange={setSort}
                    closedBorderClassName={PROVIDER_DROPDOWN_STROKE}
                    className="w-full min-w-0"
                  />
                </div>
              </div>
            </>
          ) : (
            <header>
              <h1 className="text-[22px] font-bold text-[#012730] sm:text-[26px]">{title}</h1>
            </header>
          )}

          {baseList.length === 0 ? (
            <div className="rounded-2xl border border-[#e7e7e7] bg-white px-6 py-14 text-center">
              <p className="text-[15px] text-[#5b7575]">Nothing matches these filters yet.</p>
              <Link href="/shop" className="mt-3 inline-block text-[14px] font-semibold text-[#50ac40] hover:underline">
                Back to shopping home
              </Link>
            </div>
          ) : displayed.length === 0 ? (
            <div className="rounded-2xl border border-[#e7e7e7] bg-white px-6 py-14 text-center">
              <p className="text-[15px] text-[#5b7575]">No products match these filters.</p>
              <button
                type="button"
                className="mt-3 text-[14px] font-semibold text-[#50ac40] hover:underline"
                onClick={clearAllFilters}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {displayed.map((product) => (
                <ShopProductCard
                  key={product.id}
                  product={product}
                  wishlisted={wishlist.has(product.id)}
                  onToggleWishlist={toggleWish}
                  variant="ranking"
                  onCardClick={() => setSheetProduct(product)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <ShopProductCheckoutSheet product={sheetProduct} open={sheetProduct !== null} onClose={() => setSheetProduct(null)} />
    </div>
  );
}
