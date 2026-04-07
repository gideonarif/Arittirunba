"use client";

import { DetailBackNav } from "@/design-system/top-navigation";
import { SHOP_HOME_MERCHANTS } from "@/lib/shop-home-merchants";
import { ShopMerchantTileCard } from "../_components/FigmaShopCards";
import Link from "next/link";

export default function ShopStoresPage() {
  return (
    <div className="min-h-screen bg-[#f9f9f9] pb-12">
      <DetailBackNav href="/shop" label="Shop" />
      <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 xl:px-[100px]">
        <header className="mb-8 max-w-2xl">
          <h1 className="text-[26px] font-bold leading-tight text-[#012730] sm:text-[30px]">All stores</h1>
          <p className="mt-2 text-[15px] leading-relaxed text-[#5b7575]">
            Supermarkets and partner retailers — open a storefront to shop its aisle on Tirunba.
          </p>
        </header>

        <Link
          href="/shop/section/all-store"
          className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-[#e7e7e7] bg-white px-5 py-4 transition-colors hover:border-[#50ac40]"
        >
          <div>
            <p className="text-[16px] font-semibold text-[#012730]">Browse everything</p>
            <p className="text-[13px] text-[#5b7575]">All products from every connected merchant</p>
          </div>
          <span className="text-[#50ac40]" aria-hidden>
            <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </Link>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {SHOP_HOME_MERCHANTS.map((merchant) => (
            <ShopMerchantTileCard key={merchant.id} merchant={merchant} layout="grid" />
          ))}
        </div>
      </div>
    </div>
  );
}
