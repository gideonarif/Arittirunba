"use client";

import Link from "next/link";
import type { Product } from "@/lib/mock-data";
import { ShopBundlePriceBadge } from "./ShopBundlePriceBadge";

function HeartIcon({ filled, ranking }: { filled: boolean; ranking?: boolean }) {
  const path =
    "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
  if (filled) {
    return (
      <svg viewBox="0 0 24 24" className="size-5 text-[#d00416]" fill="currentColor" aria-hidden>
        <path d={path} />
      </svg>
    );
  }
  const strokeClass = ranking ? "text-[#5b7575]" : "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]";
  return (
    <svg
      viewBox="0 0 24 24"
      className={`size-5 ${strokeClass}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path d={path} />
    </svg>
  );
}

export type ShopProductCardVariant = "default" | "ranking";

export interface ShopProductCardProps {
  product: Product;
  wishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  /** `ranking` — centered layout used on store section / browse grids. */
  variant?: ShopProductCardVariant;
  /** When set, tap opens sheet instead of navigating to /shop/[id] (listing flows). */
  onCardClick?: () => void;
}

export default function ShopProductCard({
  product,
  wishlisted,
  onToggleWishlist,
  variant = "default",
  onCardClick,
}: ShopProductCardProps) {
  if (variant === "ranking") {
    return (
      <div className="group relative">
        <Link
          href={`/shop/${product.id}`}
          onClick={(e) => {
            if (onCardClick) {
              e.preventDefault();
              onCardClick();
            }
          }}
          className="block overflow-hidden rounded-[12px] bg-[var(--color-bg-1)] transition-all hover:shadow-[var(--shadow-e2)] active:scale-[0.99] md:active:scale-100"
        >
          <div className={`${product.imageColor} relative aspect-[4/5] overflow-hidden rounded-t-[12px]`}>
            <div className="pointer-events-none absolute right-0 top-0 z-[1] flex flex-col items-end">
              <ShopBundlePriceBadge price={product.price} placement="overlay" />
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 px-3 pb-4 pt-3 text-center">
            <h3 className="line-clamp-2 min-h-[2.5rem] text-[13px] font-semibold leading-snug text-[var(--color-text-bold)] md:text-[14px] group-hover:text-[var(--color-primary)]">
              {product.name}
            </h3>
            <p className="line-clamp-2 text-[12px] font-medium text-[var(--color-text-sub)] md:text-[13px]">{product.seller}</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onToggleWishlist(product.id);
          }}
          className="absolute left-2 top-2 z-10 flex size-8 items-center justify-center rounded-full bg-white/90 shadow-[var(--shadow-e1)] backdrop-blur-[2px] transition-colors hover:bg-white"
          aria-label={wishlisted ? "Remove from saved" : "Save item"}
        >
          <HeartIcon filled={wishlisted} ranking />
        </button>
      </div>
    );
  }

  return (
    <div className="group relative">
      <Link
        href={`/shop/${product.id}`}
        onClick={(e) => {
          if (onCardClick) {
            e.preventDefault();
            onCardClick();
          }
        }}
        className="block overflow-hidden rounded-[14px] border border-[var(--color-stroke)] bg-white shadow-[var(--shadow-e1)] transition-all hover:border-[var(--color-primary)]/40 hover:shadow-[0px_12px_32px_-8px_rgba(88,92,95,0.14)] active:scale-[0.99] md:active:scale-100"
      >
        <div className={`${product.imageColor} relative aspect-[4/5] overflow-hidden rounded-t-[14px]`}>
          <div className="pointer-events-none absolute right-0 top-0 z-[1] flex flex-col items-end">
            <ShopBundlePriceBadge price={product.price} placement="overlay" />
          </div>
        </div>
        <div className="flex flex-col gap-2 p-3">
          <h3 className="line-clamp-2 min-h-[2.5rem] text-[13px] font-semibold leading-snug text-[var(--color-text-bold)] md:text-[14px] group-hover:text-[var(--color-primary)]">
            {product.name}
          </h3>
          <p className="truncate text-[12px] font-medium text-[var(--color-text-sub)] md:text-[13px]">{product.seller}</p>
        </div>
      </Link>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          onToggleWishlist(product.id);
        }}
        className="absolute left-2.5 top-2.5 z-10 flex size-9 items-center justify-center rounded-full bg-black/25 backdrop-blur-[2px] transition-colors hover:bg-black/35"
        aria-label={wishlisted ? "Remove from saved" : "Save item"}
      >
        <HeartIcon filled={wishlisted} />
      </button>
    </div>
  );
}
