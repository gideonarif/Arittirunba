"use client";

import { useState } from "react";

const PLACEHOLDER_WIDE = "https://picsum.photos/seed/tirunba-shop-promo-wide/1320/220";
const PLACEHOLDER_TALL = "https://picsum.photos/seed/tirunba-shop-promo-tall/1320/400";

export interface ShopPromoBannerProps {
  /** Local asset (e.g. hub SVG); shown when it loads */
  src?: string;
  alt?: string;
  /** Figma Asbeza strip ~108px; wireless ~192px */
  variant?: "short" | "tall";
  className?: string;
}

/** Photo banner + left gradient overlay (Figma `489:15396` style). Falls back to picsum if `src` fails. */
export default function ShopPromoBanner({
  src,
  alt = "",
  variant = "short",
  className = "",
}: ShopPromoBannerProps) {
  const [useFallback, setUseFallback] = useState(!src);
  const h = variant === "tall" ? "min-h-[min(192px,42vw)] h-[192px]" : "min-h-[min(108px,28vw)] h-[108px]";
  const fallback = variant === "tall" ? PLACEHOLDER_TALL : PLACEHOLDER_WIDE;

  const imgSrc = useFallback ? fallback : (src as string);
  const svgAsset = !useFallback && src?.toLowerCase().endsWith(".svg");

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[14px] border border-[#e7e7e7] shadow-[0px_2px_4px_0px_rgba(27,28,29,0.04)] ${h} ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imgSrc}
        alt={alt}
        className={`absolute inset-0 size-full ${
          svgAsset ? "bg-white object-contain p-4" : "object-cover"
        }`}
        onError={() => setUseFallback(true)}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/40 via-black/15 to-transparent"
        aria-hidden
      />
      {useFallback && src && (
        <div className="pointer-events-none absolute bottom-2 left-3 rounded bg-black/35 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
          Placeholder photo
        </div>
      )}
    </div>
  );
}
