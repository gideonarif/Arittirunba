"use client";

/**
 * Figma Arif-Tirunba `489:15253` — Shopping page (hero, categories, aisles, quad panels). Footer: global `Footer` in `SiteChrome`.
 * Global nav: `AppSiteNavbar` in `SiteChrome`.
 */

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { PRODUCTS } from "@/lib/mock-data";
import { SHOP_CATEGORY_GRID_SECTIONS } from "@/lib/shop-category-grids";
import { SHOP_HOME_MERCHANTS } from "@/lib/shop-home-merchants";
import { SHOP_STORE_HUBS, asbezaHomeRowProducts } from "@/lib/shop-store-hubs";
import { ShopBundleCard, ShopMerchantTileCard } from "./_components/FigmaShopCards";
import ShopPromoBanner from "./_components/ShopPromoBanner";
import { ShopHeroSearch } from "@/design-system/search";
import ShopCategoryGridBlock from "./_components/ShopCategoryGridBlock";
import ShopStoreSeeMoreCard from "./_components/ShopStoreSeeMoreCard";

const CATEGORIES = ["All", "Fashion", "Food & Beverage", "Accessories", "Kitchen", "Art & Decor", "Electronics"] as const;

const CAT_QUERY_MAP: Record<string, string> = {
  fashion: "Fashion",
  food: "Food & Beverage",
  accessories: "Accessories",
  kitchen: "Kitchen",
  art: "Art & Decor",
  electronics: "Electronics",
};

function chunkPairs<T>(items: T[]): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += 2) {
    rows.push(items.slice(i, i + 2));
  }
  return rows;
}

function ViewMoreChevron({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="inline-flex shrink-0 items-center gap-0.5 text-[13px] font-medium text-[#012730] hover:text-[#50ac40]">
      <span>{children}</span>
      <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </Link>
  );
}

function SectionTitleRow({
  title,
  subtitle,
  href,
  linkLabel = "View more",
  showLink = true,
}: {
  title: string;
  subtitle: string;
  href: string;
  linkLabel?: string;
  /** When false, hides the chevron link (e.g. All stores strip uses trailing card only). */
  showLink?: boolean;
}) {
  void href;
  void linkLabel;
  void showLink;
  return (
    <div className="flex min-h-[57px] items-start justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="text-[24px] font-bold leading-[33px] tracking-[-0.6px] text-[#012730]">{title}</h2>
        <p className="text-[14px] leading-5 text-[#5b7575]">{subtitle}</p>
      </div>
    </div>
  );
}

function ShopPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeCat, setActiveCat] = useState<string>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const q = searchParams.get("cat")?.toLowerCase() ?? "";
    const mapped = q ? CAT_QUERY_MAP[q] : null;
    if (mapped && CATEGORIES.includes(mapped as (typeof CATEGORIES)[number])) {
      setActiveCat(mapped);
    }
  }, [searchParams]);

  const nameSuggestions = useMemo(() => PRODUCTS.map((p) => p.name), []);

  const asbezaHub = SHOP_STORE_HUBS.find((h) => h.id === "asbeza-bundles");
  const asbezaProducts = useMemo(() => asbezaHomeRowProducts(PRODUCTS, 4), []);

  function selectCategory(cat: string) {
    setActiveCat(cat);
    const p = new URLSearchParams(searchParams.toString());
    if (cat === "All") p.delete("cat");
    else {
      const slug = Object.entries(CAT_QUERY_MAP).find(([, v]) => v === cat)?.[0];
      if (slug) p.set("cat", slug);
      else p.delete("cat");
    }
    const qs = p.toString();
    router.push(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  }

  return (
    <div className="min-w-0 bg-[#f9f9f9]">
      <div className="w-full bg-[#f9f9f9]">
        {/* `489:15296` hero — padded band like movies/events marketplace */}
        <div className="mx-auto w-full max-w-[1521px] px-4 pb-8 pt-4 sm:px-6 xl:px-[100px]">
          <div
            className="flex w-full max-w-[1320.8px] flex-col gap-4 overflow-hidden rounded-[20px] px-6 pb-8 pt-9 shadow-[0px_16px_40px_-12px_rgba(56,134,56,0.35)] lg:flex-row lg:items-end lg:gap-4"
            style={{
              background: "linear-gradient(162.08deg, #388638 8.49%, #2f8380 54.15%, #3fa8be 91.51%)",
            }}
          >
            <div className="min-w-0 shrink-0 space-y-2 lg:max-w-[576px]">
              <p className="text-[12px] font-bold uppercase leading-[18px] tracking-[1.2px] text-white/80">Marketplace</p>
              <h2 className="text-[28px] font-bold leading-[38.5px] text-white">
                Authentic products from verified sellers
              </h2>
              <p className="max-w-[530px] text-[15px] leading-relaxed text-white/85">
                Free delivery on orders over <strong className="font-bold text-white">ETB 2,000</strong>
                <span> · Secure checkout · Support local makers</span>
              </p>
            </div>
            <div className="min-w-0 flex-1">
              <ShopHeroSearch
                variant="marketplace"
                placeholder="Habesha kemis…"
                options={nameSuggestions}
                value={query}
                onChange={setQuery}
                className="w-full"
                onSelect={(name) => {
                  const p = PRODUCTS.find((x) => x.name === name);
                  if (p) router.push(`/shop/${p.id}`);
                }}
                onSearch={(q) => {
                  const p = PRODUCTS.find((x) => x.name.toLowerCase() === q.trim().toLowerCase());
                  if (p) router.push(`/shop/${p.id}`);
                }}
              />
            </div>
          </div>
        </div>

        {/* Full-bleed white category bar (matches hub toolbars on news / streaming) */}
        <section
          className="w-full bg-white px-4 py-4 sm:px-6 lg:px-12 xl:px-[100px]"
          aria-label="Product categories"
        >
          <div className="mx-auto w-full max-w-[1521px]">
            <div className="relative">
              <div
                className="flex gap-2 overflow-x-auto whitespace-nowrap pe-8 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                role="tablist"
              >
                {CATEGORIES.map((cat) => {
                  const active = activeCat === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => selectCategory(cat)}
                      className={`flex h-[41px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-4 text-[13px] font-semibold transition-shadow ${
                        active
                          ? "border-[#50ac40] bg-[#50ac40] text-white shadow-[0px_4px_12px_0px_rgba(80,172,64,0.35)]"
                          : "border-[#e7e7e7] bg-[#f9f9f9] text-[#5b7575] hover:border-[#50ac40]/40"
                      }`}
                    >
                      {cat === "All" ? "All" : cat}
                    </button>
                  );
                })}
              </div>
              <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-[1521px] px-4 pb-12 pt-0 sm:px-6 xl:px-[100px]">
          {/* 1 · All stores — horizontal merchants + See more */}
          <section className="mt-4 flex flex-col gap-4 py-4" aria-labelledby="shop-all-stores-h">
            <SectionTitleRow
              title="All stores"
              subtitle="Supermarkets and retailers across Ethiopia — SHOA, All mart, Queens, Friendship, and more"
              href="/shop/stores"
              showLink={false}
            />
            <div className="min-h-[170px] w-full md:min-h-[170px]">
              <div className="flex gap-4 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:w-full md:overflow-visible md:items-stretch">
                {SHOP_HOME_MERCHANTS.map((merchant) => (
                  <div
                    key={merchant.id}
                    className="w-[120px] shrink-0 self-stretch md:w-0 md:min-w-0 md:flex-1"
                  >
                    <ShopMerchantTileCard merchant={merchant} layout="row" />
                  </div>
                ))}
                <ShopStoreSeeMoreCard href="/shop/stores" />
              </div>
            </div>
          </section>

          {/* 2 · Buy Asbeza bundles */}
          {asbezaHub && asbezaProducts.length > 0 && (
            <section className="flex flex-col gap-4 py-4" aria-labelledby="asbeza-h">
              <ShopPromoBanner src={asbezaHub.image} alt="" variant="short" />
              <SectionTitleRow
                title="Buy Asbeza bundles"
                subtitle={asbezaHub.subtitle}
                href="/shop/section/asbeza-bundles"
                linkLabel="See more"
              />
              <div className="w-full bg-white">
                <div className="flex gap-4 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:w-full md:overflow-visible">
                  {asbezaProducts.map((product) => (
                    <div
                      key={product.id}
                      className="w-[min(88vw,300px)] shrink-0 self-stretch md:w-0 md:min-w-[170px] md:flex-1"
                    >
                      <ShopBundleCard product={product} variant="magazine" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center">
                <ViewMoreChevron href="/shop/section/asbeza-bundles">See more</ViewMoreChevron>
              </div>
            </section>
          )}

          {/* 3 · Category grids — two categories per row (side by side on md+) */}
          <div className="flex flex-col gap-8 pb-2 pt-2">
            {chunkPairs(SHOP_CATEGORY_GRID_SECTIONS).map((pair, rowIdx) => (
              <div
                key={`cat-row-${rowIdx}`}
                className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6 lg:gap-10"
              >
                {pair.map((block) => (
                  <div key={block.id} className="min-w-0">
                    <ShopCategoryGridBlock section={block} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f9f9f9] text-[14px] text-[#5b7575]">
          Loading shop…
        </div>
      }
    >
      <ShopPageInner />
    </Suspense>
  );
}
