"use client";

import { useEffect, useRef, useState } from "react";

export interface ShopHeroSearchProps {
  options?: string[];
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  onSelect?: (option: string) => void;
  className?: string;
  /** For programmatic focus (e.g. skip link) */
  inputId?: string;
  /**
   * `marketplace` — Figma Arif-Tirunba `489:15306` (green→teal frame, 28px radius, 14px field).
   */
  variant?: "default" | "marketplace";
  /** Hide camera / image search row (e.g. Jobs hero `506:9095`). */
  showImageSearch?: boolean;
  /** Label next to camera control (Figma Events: "Find event by image"). */
  imageSearchLabel?: string;
  /** Primary action label (default: "Search"). */
  searchButtonLabel?: string;
  /** Accessible name for the text field. */
  inputAriaLabel?: string;
}

function CameraIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function SearchSparkleIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="10.5" cy="10.5" r="6.25" stroke="currentColor" strokeWidth={2} />
      <path stroke="currentColor" strokeWidth={2} strokeLinecap="round" d="M15.5 15.5 20 20" />
      <path
        fill="currentColor"
        d="M19.2 3.8 19.5 5l1.1.35-1.1.35-.3 1.2-.3-1.2L18 5.35l1.1-.35.3-1.2z"
        opacity={0.95}
      />
    </svg>
  );
}

const marketplaceFrame =
  "linear-gradient(157.69deg, rgb(80, 172, 64) 8.49%, rgb(63, 168, 190) 91.51%)";
const marketplaceSearchBtn =
  "linear-gradient(142.99deg, rgb(80, 172, 64) 8.49%, rgb(63, 168, 190) 91.51%)";

export default function ShopHeroSearch({
  options = [],
  placeholder = "Search products, sellers, categories…",
  value,
  onChange,
  onSearch,
  onSelect,
  className = "",
  inputId = "shop-hero-search-input",
  variant = "default",
  showImageSearch = true,
  imageSearchLabel = "Image search",
  searchButtonLabel = "Search",
  inputAriaLabel,
}: ShopHeroSearchProps) {
  const [internal, setInternal] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isControlled = value !== undefined;
  const query = isControlled ? value : internal;

  const suggestions =
    query.length > 0 ? options.filter((o) => o.toLowerCase().includes(query.toLowerCase())) : [];
  const noResults = query.length > 0 && suggestions.length === 0;
  const showDropdown = focused && (suggestions.length > 0 || noResults);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function setQuery(v: string) {
    if (!isControlled) setInternal(v);
    onChange?.(v);
  }

  function runSearch() {
    onSearch?.(query);
    setFocused(false);
  }

  function handleSelect(opt: string) {
    setQuery(opt);
    onSelect?.(opt);
    setFocused(false);
  }

  const isMarketplace = variant === "marketplace";

  return (
    <div ref={wrapRef} className={`relative w-full ${className}`}>
      <div
        className={`p-px ${isMarketplace ? "rounded-[28px] shadow-[0px_8px_32px_0px_rgba(56,134,56,0.25)]" : "rounded-[22px] shadow-[0px_8px_32px_-8px_rgba(56,134,56,0.25)] md:rounded-[28px]"}`}
        style={{
          background: isMarketplace
            ? marketplaceFrame
            : "linear-gradient(115deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
        }}
      >
        <div className={`overflow-hidden bg-white ${isMarketplace ? "rounded-[27px]" : "rounded-[21px] md:rounded-[27px]"}`}>
          <div
            className={`flex items-center gap-2 ${isMarketplace ? "h-[52px] px-6 py-0" : "px-5 pb-1 pt-5 md:px-6 md:pt-6"}`}
          >
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              inputMode="search"
              value={query}
              placeholder={placeholder}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  runSearch();
                }
                if (e.key === "Escape") setFocused(false);
              }}
              className={`min-w-0 flex-1 bg-transparent font-normal leading-snug text-[var(--color-text-bold)] outline-none placeholder:text-[#5b7575] placeholder:opacity-90 ${
                isMarketplace ? "text-[14px]" : "text-[16px] md:text-[17px]"
              }`}
              aria-label={inputAriaLabel ?? (isMarketplace ? "Search marketplace" : "Search")}
              aria-autocomplete="list"
              aria-expanded={showDropdown}
              autoComplete="off"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                className="shrink-0 text-[13px] font-semibold text-[var(--color-text-sub)] hover:text-[var(--color-text-bold)]"
              >
                Clear
              </button>
            )}
          </div>

          <div
            className={
              isMarketplace
                ? `flex flex-wrap items-center gap-3 border-t border-[#e7e7e7] px-5 py-4 ${showImageSearch ? "justify-between" : "justify-end"}`
                : `flex flex-wrap items-center gap-3 border-t border-[var(--color-stroke)] px-4 py-3.5 md:px-5 md:py-4 ${showImageSearch ? "justify-between" : "justify-end"}`
            }
          >
            {showImageSearch && (
              <label className="flex cursor-pointer items-center gap-2 text-[13px] font-semibold text-[#012730] transition-opacity hover:opacity-80">
                <input ref={fileInputRef} type="file" accept="image/*" className="sr-only" tabIndex={-1} />
                <CameraIcon
                  className={`size-[18px] shrink-0 ${isMarketplace ? "text-[#3fa8be]" : "text-[var(--color-secondary)]"}`}
                />
                <span>{imageSearchLabel}</span>
              </label>
            )}

            <button
              type="button"
              onClick={runSearch}
              className="inline-flex h-[41px] items-center gap-2 rounded-full px-5 text-[14px] font-bold text-white shadow-[0px_2px_4px_0px_rgba(27,28,29,0.04)] transition-transform hover:brightness-105 active:scale-[0.98]"
              style={{
                background: isMarketplace
                  ? marketplaceSearchBtn
                  : "linear-gradient(115deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
              }}
            >
              <SearchSparkleIcon className="size-[18px] shrink-0 text-white" />
              {searchButtonLabel}
            </button>
          </div>
        </div>
      </div>

      {showDropdown && (
        <div
          className="absolute left-0 right-0 top-full z-20 mt-2 rounded-2xl border border-[var(--color-stroke)] bg-[var(--background)] px-5 py-4 shadow-[var(--shadow-e3)]"
          role="listbox"
        >
          {noResults ? (
            <p className="text-[14px] font-medium text-[var(--color-text-sub)]">No matching products</p>
          ) : (
            <div className="flex max-h-[min(50vh,280px)] flex-col gap-3 overflow-y-auto">
              {suggestions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  role="option"
                  onClick={() => handleSelect(opt)}
                  className="w-full rounded-lg px-2 py-1.5 text-left text-[14px] font-medium text-[var(--color-text-sub)] transition-colors hover:bg-[var(--color-bg-2)] hover:text-[var(--color-secondary)]"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
