"use client";

/**
 * Events filter row — Figma `572:7047` / `572:7051`.
 * Format pills (Conferences…Seminars) · Date range · Price.
 */

import Dropdown, { type DropdownOption } from "@/design-system/dropdowns";
import { FilterToolbarSection } from "@/design-system/patterns";
import type { Event } from "@/lib/mock-data";

const FIGMA_DROPDOWN_STROKE = "border-[#f2f2f2]";

export const EVENT_FORMAT_PILLS = [
  "Conferences",
  "Workshops",
  "Webinars",
  "Networking Events",
  "Seminars",
] as const;

export type EventFormatPill = (typeof EVENT_FORMAT_PILLS)[number];

/** Maps each format tab to a mock `Event.category` for filtering */
export const FORMAT_TO_CATEGORY: Record<EventFormatPill, string> = {
  Conferences: "Technology",
  Workshops: "Culture",
  Webinars: "Business",
  "Networking Events": "Sports",
  Seminars: "Culture",
};

const DATE_OPTIONS: DropdownOption[] = [
  { value: "any", label: "Any time" },
  { value: "today", label: "Today" },
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
];

const PRICE_OPTIONS: DropdownOption[] = [
  { value: "all", label: "All events" },
  { value: "free", label: "Free only" },
  { value: "paid", label: "Paid only" },
];

function matchesDateFilter(isoDate: string, key: string): boolean {
  if (key === "any") return true;
  const d = new Date(`${isoDate}T12:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  d.setHours(0, 0, 0, 0);
  if (key === "today") return d.getTime() === today.getTime();
  if (key === "week") {
    const end = new Date(today);
    end.setDate(end.getDate() + 7);
    return d >= today && d <= end;
  }
  if (key === "month") {
    return d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
  }
  return true;
}

export function filterEventsForToolbar(
  events: Event[],
  format: EventFormatPill,
  dateKey: string,
  priceKey: string,
): Event[] {
  const category = FORMAT_TO_CATEGORY[format];
  return events.filter((e) => {
    if (e.category !== category) return false;
    if (priceKey === "free" && e.price !== 0) return false;
    if (priceKey === "paid" && e.price === 0) return false;
    if (!matchesDateFilter(e.date, dateKey)) return false;
    return true;
  });
}

export default function EventsHubToolbar({
  activeFormat,
  onFormatChange,
  dateKey,
  onDateChange,
  priceKey,
  onPriceChange,
}: {
  activeFormat: EventFormatPill;
  onFormatChange: (f: EventFormatPill) => void;
  dateKey: string;
  onDateChange: (key: string) => void;
  priceKey: string;
  onPriceChange: (key: string) => void;
}) {
  return (
    <FilterToolbarSection aria-label="Filter events">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4">
        <div className="relative">
          <div
            className="flex min-w-0 items-center gap-4 overflow-x-auto whitespace-nowrap pe-8"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {EVENT_FORMAT_PILLS.map((pill) => {
              const active = activeFormat === pill;
              return (
                <button
                  key={pill}
                  type="button"
                  onClick={() => onFormatChange(pill)}
                  className={`inline-flex h-[37px] shrink-0 items-center justify-center rounded-full px-5 text-[13px] font-medium leading-[19.5px] transition-colors ${
                    active
                      ? "bg-[#50ac40] text-white"
                      : "border border-solid border-[#e7e7e7] bg-[#f9f9f9] text-[#5b7575] hover:border-[#50ac40] hover:text-[#50ac40]"
                  }`}
                >
                  {pill}
                </button>
              );
            })}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
        </div>

        <div className="relative">
          <div
            className="flex w-full max-w-full flex-row items-start justify-start gap-3 overflow-x-auto whitespace-nowrap pb-0.5 pe-8 pt-1"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <div className="w-[min(100%,220px)] min-w-[168px] shrink-0">
              <Dropdown
                variant="single"
                label="Date range"
                placeholder="Any time"
                options={DATE_OPTIONS}
                value={dateKey}
                onChange={onDateChange}
                closedBorderClassName={FIGMA_DROPDOWN_STROKE}
                className="max-w-none w-full min-w-0"
              />
            </div>
            <div className="w-[min(100%,220px)] min-w-[168px] shrink-0">
              <Dropdown
                variant="single"
                label="Price"
                placeholder="All events"
                options={PRICE_OPTIONS}
                value={priceKey}
                onChange={onPriceChange}
                closedBorderClassName={FIGMA_DROPDOWN_STROKE}
                className="max-w-none w-full min-w-0"
              />
            </div>
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
        </div>
      </div>
    </FilterToolbarSection>
  );
}
