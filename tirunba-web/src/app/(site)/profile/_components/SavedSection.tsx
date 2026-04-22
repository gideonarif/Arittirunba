"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type SavedSectionProps<T> = {
  title: string;
  items: T[];
  seeAllLabel: string;
  seeAllHref: string;
  renderItem: (item: T, index: number) => ReactNode;
  className?: string;
  emptyMessage?: string;
};

export default function SavedSection<T>({
  title,
  items,
  seeAllLabel,
  seeAllHref,
  renderItem,
  className = "",
  emptyMessage = "No saved items yet.",
}: SavedSectionProps<T>) {
  return (
    <section className={`rounded-[20px] border border-[#e7e7e7] bg-white p-5 sm:p-6 ${className}`.trim()}>
      <div className="mb-4 flex items-end justify-between gap-3">
        <h2 className="text-[20px] font-semibold text-[#012730]">{title}</h2>
      </div>

      {items.length === 0 ? (
        <p className="text-[14px] text-[#5b7575]">{emptyMessage}</p>
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((item, index) => (
            <div key={index}>{renderItem(item, index)}</div>
          ))}
        </div>
      )}

      <div className="mt-4 flex justify-end">
        <Link
          href={seeAllHref}
          className="text-[13px] font-medium text-[#5b7575] underline-offset-2 transition-colors hover:text-[#012730] hover:underline"
        >
          {seeAllLabel}
        </Link>
      </div>
    </section>
  );
}
