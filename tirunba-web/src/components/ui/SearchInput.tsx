"use client";

/**
 * SearchInput component — Arif Design System
 * Mirrors Figma node-id=308-1040
 *
 * States:
 *   Icon              — 48×48 icon-only button (collapsed)
 *   Icon + Text       — compact bar showing "Search" + clear icon
 *   Type              — full-width focused input (#3fa8be border) with cursor
 *   Suggestion/Typing — focused input + live suggestion dropdown (E3 shadow)
 *   No Results        — focused input + "No item found" dropdown
 *
 * Token reference:
 *   Default border    #e7e7e7
 *   Focused border    #3fa8be
 *   Dropdown shadow   0 16px 40px -8px rgba(88,92,95,0.16)  (E3)
 *   Input font        Poppins SemiBold 14px / lh-18
 *   Suggestion font   Poppins Medium 14px
 *   Suggestion gap    24px, px-20 py-16
 */

import { useEffect, useRef, useState } from "react";

/* ── Assets ─────────────────────────────────────────────────────────── */
const imgSearchDark  = "http://localhost:3845/assets/700521cc3a306c84e64fc99427671381c9d6b105.svg";
const imgSearchLight = "http://localhost:3845/assets/6bf2e11643593f55158bbc6f209b55c94d3112a5.svg";
const imgVectorA     = "http://localhost:3845/assets/398d0daaef683a0cb0f3bcd3ceed87fdc62f8359.svg";
const imgVectorB     = "http://localhost:3845/assets/f594f70a686222534b7e0f768e79e324c779a49e.svg";

/* ── Clear (X) icon ──────────────────────────────────────────────────── */
function ClearIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="absolute inset-1/4">
        <div className="absolute inset-[-12.5%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgVectorA} alt="" className="block max-w-none size-full" />
        </div>
      </div>
      <div className="absolute inset-1/4">
        <div className="absolute inset-[-12.5%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgVectorB} alt="" className="block max-w-none size-full" />
        </div>
      </div>
    </div>
  );
}

/* ── Types ───────────────────────────────────────────────────────────── */
export interface SearchInputProps {
  /** Available suggestion options to filter against */
  options?: string[];
  placeholder?: string;
  /** "icon" — starts as icon-only, expands on click */
  variant?: "icon" | "full";
  /** `marketplace` — bg #f9f9f9, stroke #f2f2f2 (Figma Online Shopping search field). */
  surface?: "default" | "marketplace";
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  onSelect?: (option: string) => void;
  className?: string;
}

/* ── Component ───────────────────────────────────────────────────────── */
export default function SearchInput({
  options = [],
  placeholder = "Search",
  variant = "full",
  surface = "default",
  value,
  defaultValue = "",
  onChange,
  onSearch,
  onSelect,
  className = "",
}: SearchInputProps) {
  const [internal, setInternal]   = useState(defaultValue);
  const [focused, setFocused]     = useState(false);
  const [expanded, setExpanded]   = useState(variant === "full");
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef  = useRef<HTMLDivElement>(null);

  const isControlled = value !== undefined;
  const query = isControlled ? value : internal;

  /* Compute suggestions */
  const suggestions = query.length > 0
    ? options.filter(o => o.toLowerCase().includes(query.toLowerCase()))
    : [];
  const noResults = query.length > 0 && suggestions.length === 0;
  const showDropdown = focused && (suggestions.length > 0 || noResults);

  /* Active = focused or has content */
  const isActive = focused || query.length > 0;

  /* Close on outside click */
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setFocused(false);
        if (variant === "icon" && query === "") setExpanded(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [variant, query]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    if (!isControlled) setInternal(v);
    onChange?.(v);
  }

  function handleClear(e: React.MouseEvent) {
    e.stopPropagation();
    if (!isControlled) setInternal("");
    onChange?.("");
    if (variant === "icon") {
      setExpanded(false);
      setFocused(false);
    } else {
      inputRef.current?.focus();
    }
  }

  function handleSelect(opt: string) {
    if (!isControlled) setInternal(opt);
    onChange?.(opt);
    onSelect?.(opt);
    setFocused(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      onSearch?.(query);
      setFocused(false);
    }
    if (e.key === "Escape") {
      setFocused(false);
      if (variant === "icon" && query === "") setExpanded(false);
    }
  }

  function handleIconClick() {
    setExpanded(true);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
  }

  /* ── Icon-only (collapsed) ─────────────────────────────────────── */
  if (variant === "icon" && !expanded) {
    return (
      <button
        type="button"
        onClick={handleIconClick}
        className={`bg-white border border-[#e7e7e7] flex items-center justify-center rounded-[8px] size-[48px] hover:border-[#3fa8be] transition-colors ${className}`}
        aria-label="Open search"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imgSearchDark} alt="" className="size-[24px]" />
      </button>
    );
  }

  const shellInactiveBorder = surface === "marketplace" ? "border-[#f2f2f2]" : "border-[#e7e7e7]";
  const shellBg = surface === "marketplace" ? "bg-[#f9f9f9]" : "bg-white";

  /* ── Full / expanded ───────────────────────────────────────────── */
  return (
    <div ref={wrapRef} className={`relative flex flex-col ${className}`}>
      {/* Input row */}
      <div
        className={`flex h-[48px] items-center gap-[10px] rounded-[8px] border px-[20px] py-[10px] z-[1] transition-colors ${shellBg}
          ${isActive ? "border-[#3fa8be]" : shellInactiveBorder}
          ${showDropdown ? "rounded-b-none" : ""}`}
      >
        {/* Search icon — teal when active */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={isActive ? imgSearchLight : imgSearchDark}
          alt=""
          className="size-[24px] shrink-0"
        />

        {/* Text input */}
        <input
          ref={inputRef}
          type="text"
          value={query}
          placeholder={placeholder}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onKeyDown={handleKeyDown}
          className="flex-1 min-w-0 text-[14px] font-semibold leading-[18px] text-[#5b7575] bg-transparent outline-none placeholder:font-semibold placeholder:text-[#5b7575]/50"
          aria-label="Search"
          aria-autocomplete="list"
          aria-expanded={showDropdown}
        />

        {/* Clear button */}
        {query.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="shrink-0 hover:opacity-70 transition-opacity"
            aria-label="Clear search"
          >
            <ClearIcon />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div
          className="bg-white flex flex-col px-[20px] py-[16px] rounded-b-[8px] w-full z-50 absolute top-[48px] left-0"
          style={{ boxShadow: "0px 16px 40px -8px rgba(88,92,95,0.16)" }}
          role="listbox"
        >
          {noResults ? (
            <p className="text-[14px] font-medium text-[#5b7575]">
              No item found
            </p>
          ) : (
            <div className="flex flex-col gap-[24px]">
              {suggestions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  role="option"
                  onClick={() => handleSelect(opt)}
                  className="text-left text-[14px] font-medium text-[#5b7575] w-full hover:text-[#3fa8be] transition-colors"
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
