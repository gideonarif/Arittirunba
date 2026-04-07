"use client";

import Link from "next/link";
import { categoryTilePhoto } from "@/lib/shop-figma-data";

const cardShadow = "0px 16px 32px -12px rgba(88, 92, 95, 0.1)";

/** Figma category tile — 302.5×175, 16px radius (`489:15467`). */
export default function ShopFigmaCategoryTile({
  label,
  seed,
  href = "#",
  className = "",
}: {
  label: string;
  seed: string;
  href?: string;
  /** Add `w-full` + height overrides for 2×2 homepage grids */
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`flex h-[175px] w-[302.5px] max-w-full shrink-0 flex-col overflow-hidden rounded-2xl border border-[#e7e7e7] bg-white sm:w-[min(302.5px,calc(50%-8px))] lg:w-[302.5px] ${className}`.trim()}
      style={{ boxShadow: cardShadow }}
    >
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-t-2xl border-b border-[#f2f2f2] bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={categoryTilePhoto(seed)}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      </div>
      <div className="shrink-0 bg-white px-2.5 py-2">
        <p className="truncate text-[14px] font-normal leading-[18px] text-[#012730]">{label}</p>
      </div>
    </Link>
  );
}
