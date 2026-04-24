"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DetailBackNav } from "@/design-system/top-navigation";
import {
  DISCOVER_PROVIDER_DATA,
  DISCOVER_PROVIDER_LABELS,
  type DiscoverProvider,
  type DiscoverProviderCategory,
} from "@/lib/discover-providers-data";

type ProviderFilter = "All" | "Near by" | "Hospital" | "Clinics" | "Orthopedics" | "Neurology";

const FILTERS: ProviderFilter[] = ["All", "Near by", "Hospital", "Clinics", "Orthopedics", "Neurology"];

function matchFilter(provider: DiscoverProvider, filter: ProviderFilter) {
  if (filter === "All") return true;
  if (filter === "Near by") return provider.nearby;
  if (filter === "Clinics") return provider.type === "Clinic";
  return provider.type === filter;
}

export default function DiscoverProvidersClient({ category }: { category: DiscoverProviderCategory }) {
  const [filter, setFilter] = useState<ProviderFilter>("Near by");
  const [query, setQuery] = useState("");

  const providers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DISCOVER_PROVIDER_DATA.filter((item) => {
      if (item.category !== category) return false;
      if (!matchFilter(item, filter)) return false;
      if (!q) return true;
      return [item.name, item.location, item.type].some((txt) => txt.toLowerCase().includes(q));
    });
  }, [category, filter, query]);

  const title = DISCOVER_PROVIDER_LABELS[category];

  return (
    <div className="min-h-screen bg-[#f9f9f9]/50">
      <DetailBackNav href="/discover" label="Discover" />
      <section className="bg-white px-4 pb-2 pt-4 sm:px-6 xl:px-[100px]">
        <div className="mx-auto w-full max-w-[1521px]">
          <h1 className="text-[32px] font-bold leading-10 text-[#012730]">{title}</h1>
        </div>
      </section>

      <section className="bg-white px-4 py-3 sm:px-6 xl:px-[100px]">
        <div className="mx-auto w-full max-w-[1521px]">
          <div className="relative">
            <div className="flex min-w-max gap-2 overflow-x-auto pb-1 pe-8 whitespace-nowrap [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {FILTERS.map((item) => {
                const active = item === filter;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={[
                      "h-8 shrink-0 rounded-[32px] px-4 text-[12px] transition-colors",
                      active
                        ? "border border-[var(--color-primary)] border-t-4 bg-white font-semibold text-[#012730]"
                        : "border border-[#f2f2f2] bg-white text-[#5b7575]",
                    ].join(" ")}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
          </div>
        </div>
      </section>

      <section className="px-4 py-4 sm:px-6 xl:px-[100px]">
        <div className="mx-auto w-full max-w-[1521px] rounded-[8px] border border-[#f2f2f2] bg-white px-4 py-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="w-full border-none bg-transparent text-[14px] font-semibold leading-[18px] text-[#012730] outline-none placeholder:text-[#5b7575]"
          />
        </div>
      </section>

      <section className="px-4 pb-10 sm:px-6 xl:px-[100px]">
        <div className="mx-auto grid w-full max-w-[1521px] grid-cols-1 gap-4 lg:grid-cols-3">
          {providers.map((provider) => (
            <Link
              key={provider.id}
              href={`/discover/providers/${provider.id}`}
              className="flex gap-4 rounded-[16px] border-t border-[var(--color-primary)] bg-white p-4 shadow-[0px_16px_32px_0px_rgba(88,92,95,0.1)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={provider.image}
                alt=""
                className="h-[106px] w-[92px] shrink-0 rounded-[12px] object-cover"
              />
              <div className="min-w-0 flex-1">
                <span className="inline-flex h-[22px] items-center rounded-[4px] bg-[rgba(80,172,64,0.1)] px-2 text-[12px] text-[var(--color-primary)]">
                  {provider.type}
                </span>
                <h2 className="mt-2 text-[18px] font-semibold leading-6 text-[#012730]">{provider.name}</h2>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-[12px] text-[#5b7575]">
                  <span>{provider.isOpen ? "Open" : "Closed"}</span>
                  <span>{provider.location}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
