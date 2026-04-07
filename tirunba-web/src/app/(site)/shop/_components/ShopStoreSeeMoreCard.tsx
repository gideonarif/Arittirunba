"use client";

import Link from "next/link";

/** Trailing tile in horizontal store row — matches Figma `36:5334` merchant card footprint (120×154). */
export default function ShopStoreSeeMoreCard({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="flex h-[154px] w-[120px] shrink-0 flex-col items-center justify-center gap-2 overflow-hidden rounded-[16px] border border-[#f2f2f2] bg-white p-3 text-center shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.1)] transition-opacity hover:opacity-95"
    >
      <span className="flex size-12 items-center justify-center rounded-full border border-[#f2f2f2] bg-[#f9f9f9] text-[#50ac40]" aria-hidden>
        <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </span>
      <span className="text-[15px] font-semibold text-[#012730]">See more</span>
      <span className="text-[13px] text-[#5b7575]">All stores &amp; hubs</span>
    </Link>
  );
}
