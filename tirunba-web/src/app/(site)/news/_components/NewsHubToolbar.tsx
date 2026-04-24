"use client";

/**
 * News category + filter row — Figma node 499:18854 (Arif-Tirunba).
 * Layout: category pills (12px gap) · flex-grow · Date range + Provider dropdowns (12px gap, end-aligned).
 */

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Dropdown, { type DropdownOption } from "@/design-system/dropdowns";
import {
  NEWS_FILTER_QUERY,
  newsCustomDateRangeLabel,
  newsDatePresetFromParams,
  newsPresetDateRange,
  stripSearchParamKey,
} from "@/lib/news-filter-utils";
import { uniqueProviderFilterOptions } from "@/lib/news-providers";
import { NEWS } from "@/lib/mock-data";

/** Primary pills from Figma (499:18854); extra categories append when active (e.g. Tourism). */
const FIGMA_CATEGORY_BAR = ["All", "Finance", "Technology", "Agriculture", "Energy", "Education"] as const;

const FIGMA_DROPDOWN_STROKE = "border-[#f2f2f2]";

const PROVIDER_OPTIONS = uniqueProviderFilterOptions(NEWS);

const DATE_OPTIONS_BASE: DropdownOption[] = [
  { value: "todays", label: "Todays" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "ytd", label: "Year to date" },
  { value: "custom", label: "Custom range" },
  { value: "any", label: "Any time" },
];

type Variant = "full" | "providerOnly";

export default function NewsHubToolbar({
  activeCategory,
  onCategoryChange,
  variant,
}: {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  variant: Variant;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const providers = searchParams.getAll(NEWS_FILTER_QUERY.provider).filter(Boolean);
  const from = searchParams.get(NEWS_FILTER_QUERY.from) ?? "";
  const to = searchParams.get(NEWS_FILTER_QUERY.to) ?? "";
  const [customOpen, setCustomOpen] = useState(false);
  const [draftFrom, setDraftFrom] = useState(from);
  const [draftTo, setDraftTo] = useState(to);

  const categoryRow = useMemo(() => {
    const extra =
      activeCategory !== "All" && !FIGMA_CATEGORY_BAR.includes(activeCategory as (typeof FIGMA_CATEGORY_BAR)[number])
        ? [activeCategory]
        : [];
    return [...FIGMA_CATEGORY_BAR, ...extra];
  }, [activeCategory]);

  const presetKey = newsDatePresetFromParams(from || null, to || null);
  const dateValue = !from && !to ? "" : presetKey;

  useEffect(() => {
    // Keep draft inputs in sync with URL changes.
    setDraftFrom(from);
    setDraftTo(to);
    setCustomOpen(presetKey === "custom");
  }, [from, to, presetKey]);

  const dateOptions = useMemo(() => {
    const list = [...DATE_OPTIONS_BASE];
    if (presetKey === "custom" && (from || to)) {
      return list.map((opt) =>
        opt.value === "custom"
          ? { value: "custom", label: newsCustomDateRangeLabel(from, to) }
          : opt,
      );
    }
    return list;
  }, [presetKey, from, to]);

  function pushWithBase(base: URLSearchParams) {
    const qs = base.toString();
    router.push(qs ? `/news?${qs}` : "/news");
  }

  function setProviders(next: string[]) {
    let p = stripSearchParamKey(new URLSearchParams(searchParams.toString()), NEWS_FILTER_QUERY.provider);
    for (const slug of next) {
      if (slug) p.append(NEWS_FILTER_QUERY.provider, slug);
    }
    pushWithBase(p);
  }

  function setDatePreset(val: string) {
    if (val === "custom") {
      setCustomOpen(true);
      return;
    }
    const p = new URLSearchParams(searchParams.toString());
    if (val === "any") {
      p.delete(NEWS_FILTER_QUERY.from);
      p.delete(NEWS_FILTER_QUERY.to);
    } else {
      const r = newsPresetDateRange(val as "todays" | "7d" | "30d" | "90d" | "ytd");
      p.set(NEWS_FILTER_QUERY.from, r.from);
      p.set(NEWS_FILTER_QUERY.to, r.to);
    }
    pushWithBase(p);
  }

  const customInvalid =
    Boolean(draftFrom && draftTo) &&
    new Date(`${draftFrom}T00:00:00`).getTime() > new Date(`${draftTo}T00:00:00`).getTime();

  function applyCustomRange() {
    if (customInvalid) return;
    const p = new URLSearchParams(searchParams.toString());
    if (draftFrom) p.set(NEWS_FILTER_QUERY.from, draftFrom);
    else p.delete(NEWS_FILTER_QUERY.from);
    if (draftTo) p.set(NEWS_FILTER_QUERY.to, draftTo);
    else p.delete(NEWS_FILTER_QUERY.to);
    setCustomOpen(false);
    pushWithBase(p);
  }

  function clearCustomRange() {
    setDraftFrom("");
    setDraftTo("");
    const p = new URLSearchParams(searchParams.toString());
    p.delete(NEWS_FILTER_QUERY.from);
    p.delete(NEWS_FILTER_QUERY.to);
    setCustomOpen(false);
    pushWithBase(p);
  }

  return (
    <section
      className="w-full bg-white px-4 py-4 sm:px-6 lg:px-12 xl:px-[100px]"
      data-name="Section"
      data-node-id="499:18854"
    >
      <div className="flex flex-col gap-3">
        <div className="relative">
          <div
            className="flex min-w-0 items-center gap-2.5 overflow-x-auto whitespace-nowrap pe-8"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
          {categoryRow.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                data-name="Button"
                className={`inline-flex h-[34px] shrink-0 items-center justify-center rounded-full px-4 text-[13px] font-medium leading-tight transition-colors ${
                  active
                    ? "bg-[#50ac40] text-white"
                    : "border border-[#e7e7e7] border-solid bg-[#f9f9f9] text-[#5b7575] hover:border-[#50ac40] hover:text-[#50ac40]"
                }`}
              >
                {cat}
              </button>
            );
          })}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
        </div>

        <div className="relative">
          <div
            className="flex w-full max-w-full items-start justify-start gap-2.5 overflow-x-auto whitespace-nowrap pe-8 pb-0 pt-0.5"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {variant === "full" && (
              <div className="w-[min(100%,220px)] min-w-[168px] shrink-0">
                <Dropdown
                  variant="single"
                  label="Date range"
                  placeholder="Todays"
                  options={dateOptions}
                  value={dateValue}
                  onChange={setDatePreset}
                  closedBorderClassName={FIGMA_DROPDOWN_STROKE}
                  className="max-w-none w-full min-w-0"
                />
              </div>
            )}
            <div className="w-[min(100%,220px)] min-w-[168px] shrink-0">
              <Dropdown
                variant="multi"
                label="Provider"
                placeholder="All providers"
                options={PROVIDER_OPTIONS}
                value={providers}
                onChange={setProviders}
                closedBorderClassName={FIGMA_DROPDOWN_STROKE}
                className="max-w-none w-full min-w-0"
              />
            </div>
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
        </div>
      </div>

      {variant === "full" && customOpen && (
        <div className="mt-3 rounded-[12px] border border-[#e7e7e7] bg-[#f9f9f9] p-3 sm:p-4">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[#5b7575]">From</span>
              <input
                type="date"
                value={draftFrom}
                onChange={(e) => setDraftFrom(e.target.value)}
                className="h-10 rounded-[8px] border border-[#e7e7e7] bg-white px-3 text-[13px] text-[#012730] outline-none transition-colors focus:border-[#50ac40]"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[#5b7575]">To</span>
              <input
                type="date"
                value={draftTo}
                onChange={(e) => setDraftTo(e.target.value)}
                className="h-10 rounded-[8px] border border-[#e7e7e7] bg-white px-3 text-[13px] text-[#012730] outline-none transition-colors focus:border-[#50ac40]"
              />
            </label>

            <div className="flex items-center gap-2 sm:col-span-2 lg:col-span-1 lg:justify-end">
              <button
                type="button"
                onClick={clearCustomRange}
                className="inline-flex h-10 items-center justify-center rounded-[8px] border border-[#e7e7e7] bg-white px-3 text-[12px] font-semibold text-[#5b7575] transition-colors hover:border-[#50ac40] hover:text-[#50ac40]"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={applyCustomRange}
                disabled={customInvalid}
                className="inline-flex h-10 items-center justify-center rounded-[8px] bg-[#50ac40] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#408a32] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Apply
              </button>
            </div>
          </div>

          {customInvalid && (
            <p className="mt-2 text-[12px] text-[#d00416]">“From” date cannot be later than “To” date.</p>
          )}
        </div>
      )}
    </section>
  );
}
