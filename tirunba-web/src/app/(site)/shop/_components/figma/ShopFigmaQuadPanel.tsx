"use client";

import Link from "next/link";
import type { FigmaQuadPanel } from "@/lib/shop-figma-data";
import ShopFigmaCategoryTile from "./ShopFigmaCategoryTile";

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

/** Figma `489:15453` style — #f9f9f9 panel, 654px max, gap-12 internal. */
export default function ShopFigmaQuadPanel({ panel }: { panel: FigmaQuadPanel }) {
  return (
    <div className="flex w-full max-w-[654.4px] flex-col gap-3 rounded-lg bg-[#f9f9f9] p-4 lg:shrink-0 lg:basis-[calc(50%-6px)]">
      <div className="flex min-h-[57px] items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="text-[24px] font-bold leading-[33px] tracking-[-0.6px] text-[#012730]">{panel.title}</h2>
          <p className="text-[14px] leading-5 text-[#5b7575]">{panel.subtitle}</p>
        </div>
        <ChevronLink href={panel.href}>{panel.cta}</ChevronLink>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        {panel.tiles.map((t) => (
          <ShopFigmaCategoryTile key={t.seed} label={t.label} seed={t.seed} href={panel.href} />
        ))}
      </div>
    </div>
  );
}
