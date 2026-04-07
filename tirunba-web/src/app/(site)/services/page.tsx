"use client";

/**
 * All services — search + one marketplace hero per service
 * (each card uses that service’s ServiceNav icon gradient).
 */

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import SearchInput from "@/design-system/search";
import { ServiceMarketplaceHero } from "@/design-system/patterns";
import { SERVICES } from "@/lib/services-config";

export default function AllServicesPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const suggestions = useMemo(() => SERVICES.map((s) => s.label), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SERVICES;
    return SERVICES.filter(
      (s) =>
        s.label.toLowerCase().includes(q) ||
        s.heroTitle.toLowerCase().includes(q) ||
        s.heroEyebrow.toLowerCase().includes(q) ||
        s.searchKeywords.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-[#f9f9f9] pb-12">
      <div className="mx-auto max-w-[1200px] px-4 pt-4 md:px-[100px] md:pt-6">
        <div className="mb-8 md:mb-10" id="services-search">
          <SearchInput
            variant="full"
            placeholder="Search services, topics…"
            options={suggestions}
            value={query}
            onChange={setQuery}
            className="w-full max-w-2xl"
            onSelect={(label) => {
              const s = SERVICES.find((x) => x.label === label);
              if (s) router.push(s.href);
            }}
          />
        </div>

        <div className="flex flex-col gap-6 md:gap-8">
          {filtered.map((service) => (
            <ServiceMarketplaceHero key={service.id} service={service} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 rounded-[16px] bg-white border border-[#e7e7e7]">
            <p className="text-[16px] font-semibold text-[#012730] mb-2">No services match</p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-[14px] font-semibold text-[#50ac40] hover:underline"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
