"use client";

import type { ReactNode } from "react";
import { DetailBackNav } from "@/design-system/top-navigation";

export default function SavedCategoryPageShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <DetailBackNav href="/profile" label="Profile" />
      <div className="mx-auto max-w-7xl px-6 py-8">
        <header className="mb-6 rounded-[16px] border border-[#e7e7e7] bg-white p-6">
          <h1 className="text-[24px] font-semibold text-[#012730]">{title}</h1>
          <p className="mt-2 text-[14px] leading-6 text-[#5b7575]">{description}</p>
        </header>
        {children}
      </div>
    </div>
  );
}
