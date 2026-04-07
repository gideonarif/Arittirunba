"use client";

import { useMemo } from "react";
import type { Product } from "@/lib/mock-data";
import Checkbox from "@/design-system/checkboxes";
import FilterAccordion from "./FilterAccordion";

export interface ShopListingCategoryState {
  labels: string[];
  selected: Record<string, boolean>;
}

export interface ShopListingFilterSidebarProps {
  products: Product[];
  categoryState: ShopListingCategoryState;
  onCategoryToggle: (cat: string, checked: boolean) => void;
  priceMin: string;
  priceMax: string;
  onPriceMinChange: (v: string) => void;
  onPriceMaxChange: (v: string) => void;
  channelArifshops: boolean;
  channelIndependent: boolean;
  onChannelArifshopsChange: (v: boolean) => void;
  onChannelIndependentChange: (v: boolean) => void;
}

function filterRow(
  id: string,
  checked: boolean,
  onToggle: (v: boolean) => void,
  label: string,
) {
  return (
    <div key={id} className="flex items-center gap-3 py-2">
      <Checkbox id={id} checked={checked} onChange={onToggle} />
      <button
        type="button"
        className="min-w-0 flex-1 text-left text-[16px] font-normal leading-6 text-[#5b7575] hover:text-[#012730]"
        onClick={() => onToggle(!checked)}
      >
        {label}
      </button>
    </div>
  );
}

export default function ShopListingFilterSidebar({
  products,
  categoryState,
  onCategoryToggle,
  priceMin,
  priceMax,
  onPriceMinChange,
  onPriceMaxChange,
  channelArifshops,
  channelIndependent,
  onChannelArifshopsChange,
  onChannelIndependentChange,
}: ShopListingFilterSidebarProps) {
  const priceHints = useMemo(() => {
    if (products.length === 0) return { min: "", max: "" };
    const prices = products.map((p) => p.price);
    return { min: String(Math.min(...prices)), max: String(Math.max(...prices)) };
  }, [products]);

  return (
    <aside className="flex w-full shrink-0 flex-col gap-6 lg:w-72" aria-label="Product filters">
      <FilterAccordion title="Price" defaultOpen>
        <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[#5b7575]">Min (ETB)</span>
            <input
              type="number"
              inputMode="decimal"
              min={0}
              value={priceMin}
              onChange={(e) => onPriceMinChange(e.target.value)}
              placeholder={priceHints.min ? `e.g. ${priceHints.min}` : "Any"}
              className="h-10 rounded-[8px] border border-[#e7e7e7] bg-white px-3 text-[13px] text-[#012730] outline-none transition-colors placeholder:text-[#5b7575] focus:border-[#50ac40]"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[#5b7575]">Max (ETB)</span>
            <input
              type="number"
              inputMode="decimal"
              min={0}
              value={priceMax}
              onChange={(e) => onPriceMaxChange(e.target.value)}
              placeholder={priceHints.max ? `e.g. ${priceHints.max}` : "Any"}
              className="h-10 rounded-[8px] border border-[#e7e7e7] bg-white px-3 text-[13px] text-[#012730] outline-none transition-colors placeholder:text-[#5b7575] focus:border-[#50ac40]"
            />
          </label>
        </div>
      </FilterAccordion>

      <FilterAccordion title="Category" defaultOpen>
        <div className="flex flex-col gap-0.5 pt-2">
          {categoryState.labels.map((cat) =>
            filterRow(`shop-cat-${cat}`, categoryState.selected[cat] ?? false, (v) => onCategoryToggle(cat, v), cat),
          )}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Selling channel" defaultOpen>
        <div className="flex flex-col gap-0.5 pt-2">
          {filterRow("shop-ch-arif", channelArifshops, onChannelArifshopsChange, "Arifshops")}
          {filterRow("shop-ch-ind", channelIndependent, onChannelIndependentChange, "Independent sellers")}
        </div>
        <p className="mt-1 text-[12px] leading-relaxed text-[#5b7575]">
          Leave both on or both off to show all sellers.
        </p>
      </FilterAccordion>
    </aside>
  );
}
