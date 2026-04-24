"use client";

import Dropdown, { type DropdownOption } from "@/design-system/dropdowns";

const FIGMA_DROPDOWN_STROKE = "border-[#f2f2f2]";

const DROPDOWN_WRAP = "w-[min(100%,220px)] min-w-[168px] shrink-0";

export default function StreamingHubToolbar({
  ariaLabel,
  highlightsLabel,
  highlightsOptions,
  highlightsValue,
  onHighlightsChange,
  categoryLabel,
  categoryOptions,
  categoryValue,
  onCategoryChange,
  languageLabel,
  languageOptions,
  selectedLanguages,
  onLanguagesChange,
  streamerOptions,
  selectedStreamers,
  onStreamersChange,
}: {
  ariaLabel: string;
  highlightsLabel: string;
  highlightsOptions: DropdownOption[];
  highlightsValue: string;
  onHighlightsChange: (value: string) => void;
  categoryLabel: string;
  categoryOptions: DropdownOption[];
  categoryValue: string;
  onCategoryChange: (value: string) => void;
  languageLabel: string;
  languageOptions: DropdownOption[];
  selectedLanguages: string[];
  onLanguagesChange: (next: string[]) => void;
  streamerOptions: DropdownOption[];
  selectedStreamers: string[];
  onStreamersChange: (next: string[]) => void;
}) {
  const highlightsPlaceholder = highlightsOptions.find((o) => o.value === "all")?.label ?? "All";

  return (
    <section
      className="w-full bg-white px-4 py-4 sm:px-6 lg:px-12 xl:px-[100px]"
      aria-label={ariaLabel}
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4">
        <div className="relative">
          <div className="flex w-full max-w-full flex-row items-start justify-start gap-3 overflow-x-auto whitespace-nowrap pb-0.5 pe-8 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:justify-end">
            <div className={DROPDOWN_WRAP}>
              <Dropdown
                variant="single"
                label={highlightsLabel}
                placeholder={highlightsPlaceholder}
                options={highlightsOptions}
                value={highlightsValue}
                onChange={onHighlightsChange}
                closedBorderClassName={FIGMA_DROPDOWN_STROKE}
                className="max-w-none w-full min-w-0"
              />
            </div>
            <div className={DROPDOWN_WRAP}>
              <Dropdown
                variant="single"
                label={categoryLabel}
                placeholder={categoryOptions.find((o) => o.value === "all")?.label ?? "All"}
                options={categoryOptions}
                value={categoryValue}
                onChange={onCategoryChange}
                closedBorderClassName={FIGMA_DROPDOWN_STROKE}
                className="max-w-none w-full min-w-0"
              />
            </div>
            <div className={DROPDOWN_WRAP}>
              <Dropdown
                variant="multi"
                label={languageLabel}
                placeholder="All languages"
                options={languageOptions}
                value={selectedLanguages}
                onChange={onLanguagesChange}
                closedBorderClassName={FIGMA_DROPDOWN_STROKE}
                className="max-w-none w-full min-w-0"
              />
            </div>
            <div className={DROPDOWN_WRAP}>
              <Dropdown
                variant="multi"
                label="Streamer"
                placeholder="All streamers"
                options={streamerOptions}
                value={selectedStreamers}
                onChange={onStreamersChange}
                closedBorderClassName={FIGMA_DROPDOWN_STROKE}
                className="max-w-none w-full min-w-0"
              />
            </div>
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
        </div>
      </div>
    </section>
  );
}
