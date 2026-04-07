"use client";

import Link from "next/link";
import type { Product } from "@/lib/mock-data";
import type { ShopStoreHub } from "@/lib/shop-store-hubs";
import type { ShopHomeMerchant } from "@/lib/shop-home-merchants";
import { merchantStoreImageSrc } from "@/lib/shop-home-merchants";
import { bundleCardImageSrc } from "@/lib/shop-product-utils";
import { ShopBundlePriceBadge } from "@/design-system/patterns";

const stroke = "#f2f2f2";
const cardShadow = "0px 16px 32px -12px rgba(88, 92, 95, 0.1)";

/** Home “All stores” strip — Figma `36:5334` (`row`) and directory grid (`grid`). */
export function ShopMerchantTileCard({
  merchant,
  layout = "row",
  imageFit = "contain",
}: {
  merchant: ShopHomeMerchant;
  layout?: "row" | "grid";
  /** Overrides `merchant.imageFit` when set — prefer `merchant.imageFit` from data. */
  imageFit?: "contain" | "cover";
}) {
  const isGrid = layout === "grid";
  const src = merchantStoreImageSrc(merchant);
  const fit = merchant.imageFit ?? imageFit;
  const objectClass = fit === "cover" ? "object-cover" : "object-contain";

  if (isGrid) {
    return (
      <Link
        href={`/shop/section/${merchant.sectionSlug}`}
        className="flex min-h-[220px] w-full flex-col overflow-hidden rounded-[16px] border border-[#f2f2f2] bg-white shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.1)] transition-opacity hover:opacity-95"
      >
        <div className="relative min-h-[140px] flex-1 overflow-hidden border-b border-[#f2f2f2] rounded-tl-[16px] rounded-tr-[16px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" className={`absolute inset-0 size-full ${objectClass}`} />
        </div>
        <div className="shrink-0 px-[10px] py-2">
          <p className="truncate text-left text-[14px] font-normal leading-[18px] text-[#012730]">{merchant.name}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/shop/section/${merchant.sectionSlug}`}
      className="flex h-[154px] w-full min-w-0 flex-col overflow-hidden rounded-[16px] border border-[#f2f2f2] bg-white shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.1)] transition-opacity hover:opacity-95"
    >
      <div className="relative min-h-0 flex-1 overflow-hidden border-b border-[#f2f2f2] rounded-tl-[16px] rounded-tr-[16px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" className={`absolute inset-0 size-full ${objectClass}`} />
      </div>
      <div className="shrink-0 px-[10px] py-2">
        <p className="truncate text-left text-[14px] font-normal leading-[18px] text-[#012730]">{merchant.name}</p>
      </div>
    </Link>
  );
}

/** Figma `489:15353` — magazine row tile: 200px high, 16px padding, 16px radius */
export function ShopStoreTileCard({
  hub,
  layout = "scroll",
  imageFit = "contain",
}: {
  hub: ShopStoreHub;
  layout?: "scroll" | "grid" | "magazine";
  /** Used when `layout` is `magazine` (Figma alternates contain / cover on store art). */
  imageFit?: "contain" | "cover";
}) {
  const isGrid = layout === "grid";
  const isMagazine = layout === "magazine";
  return (
    <Link
      href={`/shop/section/${hub.slug}`}
      className={`flex flex-col overflow-hidden rounded-2xl border bg-white transition-opacity hover:opacity-95 ${
        isMagazine
          ? "h-[200px] w-[min(260px,78vw)] shrink-0 p-4 md:w-0 md:min-w-0 md:flex-1"
          : isGrid
            ? "min-h-[200px] w-full p-4"
            : "h-[123px] w-[120px] shrink-0 snap-start"
      }`}
      style={{ borderColor: stroke, boxShadow: cardShadow }}
    >
      <div
        className={`relative min-h-0 flex-1 overflow-hidden rounded-t-2xl border-b ${
          isMagazine ? "min-h-[96px]" : isGrid ? "min-h-[120px]" : ""
        }`}
        style={{ borderColor: stroke }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hub.image}
          alt=""
          className={`absolute inset-0 size-full ${isMagazine ? (imageFit === "cover" ? "object-cover" : "object-contain p-1") : isGrid ? "object-contain p-2" : "object-contain p-1"}`}
        />
      </div>
      <div
        className={
          isMagazine ? "flex shrink-0 flex-col px-2 py-2" : isGrid ? "px-2 pb-3 pt-2" : "px-2.5 py-2"
        }
      >
        <p className="truncate text-left text-[14px] font-normal leading-[18px] text-[#012730]">{hub.title}</p>
      </div>
    </Link>
  );
}

/** Figma `489:15413` / `593:7476` magazine bundle vs default carousel card */
export function ShopBundleCard({
  product,
  variant = "default",
}: {
  product: Product;
  variant?: "default" | "magazine";
}) {
  if (variant === "magazine") {
    return (
      <Link
        href={`/shop/${product.id}`}
        className="flex min-w-[170px] flex-col overflow-hidden rounded-[16px] border border-[#f2f2f2] bg-white shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.1)] transition-opacity hover:opacity-95"
      >
        <div className="relative h-[119px] w-full shrink-0 overflow-hidden rounded-tl-[16px] rounded-tr-[16px] border border-b-0 border-[#f2f2f2]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={bundleCardImageSrc(product)}
            alt=""
            className="pointer-events-none absolute inset-0 size-full max-w-none rounded-tl-[16px] rounded-tr-[16px] object-cover"
          />
          <div className="absolute right-0 top-0 flex flex-col items-end p-0">
            <ShopBundlePriceBadge price={product.price} placement="overlay" />
          </div>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-2 px-4 py-2">
          <p className="w-full truncate text-left text-[14px] font-semibold leading-[18px] text-[#012730]">{product.name}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/shop/${product.id}`}
      className="flex min-h-[280px] w-[min(250px,78vw)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border bg-white transition-opacity hover:opacity-95 sm:min-h-[307px] md:min-h-[307px] md:w-full md:max-w-none"
      style={{ borderColor: stroke, boxShadow: cardShadow }}
    >
      <div className="relative min-h-[119px] flex-1 shrink-0 border-b sm:min-h-[140px]" style={{ borderColor: stroke }}>
        {product.bundleImageSeed ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={bundleCardImageSrc(product)} alt="" className="absolute inset-0 size-full object-cover" />
        ) : (
          <div className={`absolute inset-0 ${product.imageColor}`} aria-hidden />
        )}
        <div className="absolute right-0 top-0 flex flex-col items-end p-0">
          <ShopBundlePriceBadge price={product.price} placement="overlay" />
        </div>
      </div>
      <div className="flex flex-col gap-2 px-2.5 py-4 text-left text-[#012730]">
        <p className="line-clamp-2 text-[16px] font-semibold leading-5">{product.name}</p>
        <p className="line-clamp-3 text-[14px] font-normal leading-[18px] text-[#5b7575]">{product.description}</p>
      </div>
    </Link>
  );
}

/** Figma 489:15253 — wireless / panel tiles (~302×175 desktop) */
export function ShopTechTileCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.id}`}
      className="flex h-[175px] w-[min(171px,48vw)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border bg-white transition-opacity hover:opacity-95 md:w-[min(302.5px,calc(50%-8px))] lg:w-[302.5px]"
      style={{ borderColor: stroke, boxShadow: cardShadow }}
    >
      <div className="relative min-h-0 flex-1 border-b" style={{ borderColor: stroke }}>
        <div className={`absolute inset-0 ${product.imageColor}`} aria-hidden />
      </div>
      <div className="shrink-0 px-2.5 py-2">
        <p className="truncate text-[14px] font-normal leading-[18px] text-[#012730]">{product.name}</p>
      </div>
    </Link>
  );
}
