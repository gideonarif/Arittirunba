"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { PRODUCTS, type Product } from "@/lib/mock-data";
import { DetailBackNav } from "@/design-system/top-navigation";
import { ShopProductCard, ShopListingFilterSidebar } from "@/design-system/patterns";
import Dropdown from "@/design-system/dropdowns";
import { getShopHubBySlug, productsForStoreHub } from "@/lib/shop-store-hubs";
import ShopProductCheckoutSheet from "../../_components/ShopProductCheckoutSheet";
import {
  applyShopListingFilters,
  buildShopCategoryPicker,
  parsePriceFilterInput,
  uniqueSortedStrings,
} from "@/lib/shop-product-utils";
import type { ShopListingFilterState } from "@/lib/shop-product-utils";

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

export default function ShopSectionPage() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : params.slug?.[0] ?? "";
  const hub = getShopHubBySlug(slug);
  const [sort, setSort] = useState("recommended");
  const [wishlist, setWishlist] = useState<Set<string>>(() => new Set());
  const [sheetProduct, setSheetProduct] = useState<Product | null>(null);
  const [selectedProviders, setSelectedProviders] = useState<string[]>([]);
  const [priceMinStr, setPriceMinStr] = useState("");
  const [priceMaxStr, setPriceMaxStr] = useState("");
  const [channelArifshops, setChannelArifshops] = useState(false);
  const [channelIndependent, setChannelIndependent] = useState(false);

  const categoryMeta = useMemo(
    () => buildShopCategoryPicker(hub ? productsForStoreHub(hub.id, PRODUCTS) : []),
    [hub?.id],
  );
  const [categorySelected, setCategorySelected] = useState<Record<string, boolean>>({ All: true });

  useEffect(() => {
    if (!hub) return;
    setCategorySelected(buildShopCategoryPicker(productsForStoreHub(hub.id, PRODUCTS)).selected);
  }, [hub?.id]);

  const sorted = useMemo(() => {
    if (!hub) return [];
    let list = productsForStoreHub(hub.id, PRODUCTS);
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === "rated") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [hub, sort]);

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

  const providerOptions = useMemo(
    () => uniqueSortedStrings(sorted.map((p) => p.seller)).map((s) => ({ value: s, label: s })),
    [sorted],
  );

  if (!hub) notFound();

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
    <div className="min-h-screen bg-[var(--background)] pb-12">
      <DetailBackNav href="/shop" label="Shop" />
      <div className="border-b border-[var(--color-stroke)] bg-[var(--background)]">
        <div className="relative h-[140px] w-full border-y border-[#e7e7e7] sm:h-[180px] md:h-[220px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hub.image} alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#012730]/70 via-[#012730]/25 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 mx-auto max-w-[1400px] px-4 pb-5 md:px-[100px]">
            <h1 className="text-[22px] font-bold leading-tight text-white drop-shadow-md sm:text-[28px] md:text-[32px]">
              {hub.title}
            </h1>
            <p className="mt-1 max-w-2xl text-[13px] text-white/90 drop-shadow sm:text-[15px]">{hub.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-4 pb-12 pt-2 sm:px-6 lg:flex-row lg:gap-8 lg:px-12 lg:pb-16 xl:px-[100px]">
        {sorted.length > 0 ? (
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
          {sorted.length > 0 ? (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-2">
              <p className="flex-1 text-[16px] font-normal leading-6 text-[#5b7575]">
                <span className="text-[#012730]">{displayed.length}</span>
                {displayed.length !== sorted.length ? (
                  <>
                    {" "}
                    of <span className="text-[#012730]">{sorted.length}</span>
                  </>
                ) : null}{" "}
                products in <span className="font-medium text-[#012730]">{hub.title}</span>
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
          ) : (
            <div>
              <h2 className="text-[20px] font-bold tracking-tight text-[var(--color-text-bold)] md:text-2xl">
                Browse aisle
              </h2>
              <p className="mt-1 text-[12px] text-[var(--color-text-sub)] md:text-sm">
                Tap a product to buy on the merchant&apos;s checkout.
              </p>
            </div>
          )}

          {sorted.length === 0 ? (
            <div className="rounded-2xl border border-[var(--color-stroke)] bg-[var(--color-bg-1)] py-16 text-center">
              <p className="mb-2 text-[16px] font-semibold text-[var(--color-text-bold)]">No products in this aisle yet</p>
              <Link href="/shop" className="text-[14px] font-semibold text-[var(--color-primary)] hover:underline">
                Back to shop
              </Link>
            </div>
          ) : displayed.length === 0 ? (
            <div className="rounded-2xl border border-[var(--color-stroke)] bg-[var(--color-bg-1)] py-16 text-center">
              <p className="mb-2 text-[16px] font-semibold text-[var(--color-text-bold)]">No products match these filters</p>
              <button
                type="button"
                className="text-[14px] font-semibold text-[var(--color-primary)] hover:underline"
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
