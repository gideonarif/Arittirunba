"use client";

import { useEffect } from "react";
import type { Product } from "@/lib/mock-data";
import {
  bundleDetailHeroSrc,
  getProductCheckoutUrl,
  merchantLogoSrc,
  productListingImageSrc,
} from "@/lib/shop-product-utils";

export default function ShopProductCheckoutSheet({
  product,
  open,
  onClose,
}: {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open || !product) return null;

  const checkout = getProductCheckoutUrl(product);

  return (
    <div className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-labelledby="shop-sheet-title">
      <button
        type="button"
        className="absolute inset-0 bg-[#012730]/40 backdrop-blur-[2px]"
        aria-label="Close"
        onClick={onClose}
      />
      <div className="relative z-[1] flex max-h-[min(640px,90vh)] w-full max-w-lg flex-col overflow-hidden rounded-t-[20px] bg-white shadow-[0_-8px_40px_rgba(1,39,48,0.15)] sm:rounded-[20px] sm:shadow-[0_24px_64px_rgba(1,39,48,0.18)]">
        <div className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-[#e7e7e7] sm:hidden" aria-hidden />
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <div className="relative aspect-[4/3] w-full shrink-0 bg-[#f2f2f2] sm:aspect-[16/10]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.bundleImageSeed ? bundleDetailHeroSrc(product) : productListingImageSrc(product)}
              alt=""
              className="absolute inset-0 size-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-[#012730] shadow-md backdrop-blur-sm transition-colors hover:bg-white"
              aria-label="Close"
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col gap-4 px-5 pb-6 pt-4 sm:px-6 sm:pb-6">
            <div>
              <h2 id="shop-sheet-title" className="text-[20px] font-bold leading-snug text-[#012730] sm:text-[22px]">
                {product.name}
              </h2>
              <div className="mt-3 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={merchantLogoSrc(product)}
                  alt=""
                  className="size-11 shrink-0 rounded-full border border-[#e7e7e7] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-semibold text-[#012730]">{product.seller}</p>
                  <p className="text-[12px] text-[#5b7575]">
                    {product.merchantChannel === "arifshops" ? "Sells on Arifshops" : "Independent seller"}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-baseline gap-2 border-y border-[#f2f2f2] py-4">
              <span className="text-[13px] font-semibold uppercase tracking-wide text-[#5b7575]">Price</span>
              <span className="text-[26px] font-bold text-[#012730]">ETB {product.price.toLocaleString()}</span>
              {product.originalPrice ? (
                <span className="text-[14px] text-[#5b7575] line-through">ETB {product.originalPrice.toLocaleString()}</span>
              ) : null}
            </div>

            <p className="line-clamp-3 text-[14px] leading-relaxed text-[#5b7575]">{product.description}</p>

            <a
              href={checkout}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-full items-center justify-center rounded-[12px] bg-[#50ac40] text-[16px] font-semibold text-white transition-colors hover:bg-[#408a32]"
            >
              Buy item
            </a>
            <p className="text-center text-[11px] leading-snug text-[#5b7575]">
              You&apos;ll complete payment on the merchant&apos;s secure checkout page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
