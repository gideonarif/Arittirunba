"use client";

import Link from "next/link";
import type { ShopCategoryGridSection } from "@/lib/shop-category-grids";
import ShopFigmaCategoryTile from "./figma/ShopFigmaCategoryTile";

function ChevronLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="inline-flex shrink-0 items-center gap-0.5 text-[13px] font-medium text-[#012730] hover:text-[#50ac40]">
      <span>{children}</span>
      <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </Link>
  );
}

export default function ShopCategoryGridBlock({ section }: { section: ShopCategoryGridSection }) {
  return (
    <section
      className="flex h-full flex-col gap-4 rounded-2xl border border-[#e7e7e7] bg-white p-4 shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.1)] sm:p-5"
      aria-labelledby={`shop-cat-${section.id}`}
    >
      <div className="flex flex-col gap-3 sm:gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <h2
            id={`shop-cat-${section.id}`}
            className="text-[20px] font-bold leading-[28px] tracking-[-0.4px] text-[#012730] lg:text-[22px] lg:leading-[30px]"
          >
            {section.title}
          </h2>
          <p className="text-[13px] leading-snug text-[#5b7575] lg:text-[14px] lg:leading-5">{section.subtitle}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-3">
        {section.tiles.map((t) => (
          <ShopFigmaCategoryTile
            key={t.label}
            label={t.label}
            seed={t.seed}
            href={t.href}
            className="!w-full min-w-0 !max-w-none h-[120px] sm:h-[136px] md:h-[148px] lg:h-[156px]"
          />
        ))}
      </div>
      <div className="flex justify-center">
        <ChevronLink href={section.seeMoreHref}>See more</ChevronLink>
      </div>
    </section>
  );
}
