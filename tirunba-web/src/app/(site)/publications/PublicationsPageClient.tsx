"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import PublicationsBrowseBody, { type PublicationsPrimaryTab } from "./_components/PublicationsBrowseBody";
import {
  PUBLICATION_SECONDARY_FILTERS,
  PUBLICATIONS_PRIMARY_TABS,
  type PublicationSecondaryFilter,
} from "@/lib/publications-data";

export default function PublicationsPageClient({ ethiopicClassName }: { ethiopicClassName: string }) {
  const searchParams = useSearchParams();
  const [primary, setPrimary] = useState<PublicationsPrimaryTab>("All");
  const [secondary, setSecondary] = useState<PublicationSecondaryFilter>("This week");
  const query = searchParams.get("q") ?? "";

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <div className="w-full border-b border-[#e7e7e7] bg-white px-4 py-4 sm:px-6 lg:px-12 xl:px-[100px]">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="relative">
            <div className="flex gap-3 overflow-x-auto whitespace-nowrap pb-1 pe-8 sm:gap-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {PUBLICATIONS_PRIMARY_TABS.map((tab) => {
              const active = primary === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setPrimary(tab)}
                  className={`flex h-10 w-[min(100%,120px)] min-w-0 shrink-0 items-center justify-center rounded-2xl px-4 text-center text-xs transition-shadow sm:w-[120px] ${
                    active
                      ? "bg-[#50ac40] font-semibold text-white shadow-[0px_16px_32px_0px_rgba(88,92,95,0.1)]"
                      : "border border-[#e7e7e7] bg-[#f9f9f9] font-normal text-[#5b7575]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
          </div>
        </div>
      </div>

      <div className="w-full bg-white px-4 py-3 sm:px-6 lg:px-12 xl:px-[100px]">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="relative">
            <div className="flex gap-2 overflow-x-auto whitespace-nowrap pb-1 pe-8 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {PUBLICATION_SECONDARY_FILTERS.map((pill) => {
                const active = secondary === pill;
                return (
                  <button
                    key={pill}
                    type="button"
                    onClick={() => setSecondary(pill)}
                    className={`shrink-0 rounded-full border border-solid px-4 py-1 text-xs transition-colors ${
                      active
                        ? "border-[#50ac40] border-t-[3px] bg-white font-semibold text-[#012730]"
                        : "border-[#e7e7e7] bg-[#f9f9f9] font-normal text-[#5b7575]"
                    }`}
                  >
                    {pill}
                  </button>
                );
              })}
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
          </div>
        </div>
      </div>

      <PublicationsBrowseBody
        primary={primary}
        secondary={secondary}
        query={query}
        ethiopicClassName={ethiopicClassName}
        onRequestPrimaryTab={setPrimary}
      />
    </div>
  );
}
