"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";

type DiscoverCard = {
  id: string;
  title: string;
  href: string;
  icon: ReactNode;
  keywords: string[];
};

const DISCOVER_CARDS: DiscoverCard[] = [
  {
    id: "health",
    title: "Health Centers",
    href: "/discover?cat=health",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-6 text-[var(--color-primary)]" aria-hidden>
        <path d="M12 7v10M7 12h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    keywords: ["health", "clinic", "hospital", "doctor"],
  },
  {
    id: "law",
    title: "Lawyer",
    href: "/discover?cat=law",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-6 text-[var(--color-primary)]" aria-hidden>
        <path d="M12 4v16M7 8h10M5 20h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M8 8l-2.5 4h5L8 8zm8 0l-2.5 4h5L16 8z" fill="currentColor" />
      </svg>
    ),
    keywords: ["law", "lawyer", "legal", "attorney"],
  },
  {
    id: "insurance",
    title: "Insurances",
    href: "/discover?cat=insurance",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-6 text-[var(--color-primary)]" aria-hidden>
        <path d="M12 3l7 3v5c0 4.5-2.9 7.9-7 10-4.1-2.1-7-5.5-7-10V6l7-3z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    keywords: ["insurance", "coverage", "policy"],
  },
  {
    id: "market",
    title: "Market",
    href: "/shop",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-6 text-[var(--color-primary)]" aria-hidden>
        <path d="M4 9h16l-1 10H5L4 9zM7 9V7a5 5 0 0110 0v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    keywords: ["market", "shop", "shopping", "store"],
  },
  {
    id: "hospitality",
    title: "Hotels & cafes",
    href: "/discover?cat=hospitality",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-6 text-[var(--color-primary)]" aria-hidden>
        <path d="M6 4v9M10 4v9M4 8h8M14 4v16M14 12h6v8h-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    keywords: ["hotel", "cafe", "restaurant", "hospitality"],
  },
];

export default function DiscoverServicesClient() {
  const [query, setQuery] = useState("");

  const cards = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DISCOVER_CARDS;
    return DISCOVER_CARDS.filter((item) =>
      [item.title, ...item.keywords].some((text) => text.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <section className="px-4 pb-6 pt-4 sm:px-6 xl:px-[100px]">
        <div className="mx-auto w-full max-w-[1521px]">
          <div
            className="flex w-full flex-col gap-5 overflow-hidden rounded-[20px] px-6 pb-6 pt-7 shadow-[0px_16px_40px_-12px_rgba(56,134,56,0.35)] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8"
            style={{ background: "linear-gradient(162.08deg, #388638 8.49%, #2f8380 54.15%, #3fa8be 91.51%)" }}
          >
            <div className="min-w-0 space-y-2 lg:max-w-[560px]">
              <p className="text-[12px] font-bold uppercase tracking-[1.2px] text-white/80">Discover Services</p>
              <h1 className="text-[34px] font-bold leading-[44px] text-white">Find trusted services near you</h1>
              <p className="text-[15px] leading-6 text-white/90">
                Explore professionals and businesses from health centers to legal support, markets, and hospitality.
              </p>
            </div>

            <div className="w-full max-w-[520px] rounded-[24px] border border-white/40 bg-white p-4">
              <div className="rounded-[12px] border border-[#f2f2f2] px-4 py-3">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Doctors, lawyers, markets, hotels..."
                  className="w-full border-none bg-transparent text-[14px] font-medium leading-[18px] text-[#012730] outline-none placeholder:text-[#8aa0a0]"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#e7e7e7] pt-3">
                <p className="text-[14px] font-medium text-[#5b7575]">What are you looking for?</p>
                <button
                  type="button"
                  className="h-10 rounded-[999px] bg-[var(--color-primary)] px-5 text-[14px] font-semibold text-white"
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-10 sm:px-6 xl:px-[100px]">
        <div className="mx-auto w-full max-w-[1521px] rounded-[16px] bg-white p-4 sm:p-6">
          <h2 className="text-[24px] font-semibold leading-8 text-[#012730]">Popular searches</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {cards.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="flex min-h-[128px] flex-col items-center justify-center gap-3 rounded-[16px] border border-[#f2f2f2] bg-white px-3 py-4 transition-colors hover:border-[var(--color-primary)]"
              >
                {item.icon}
                <p className="text-center text-[14px] font-medium leading-5 text-[#012730]">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
