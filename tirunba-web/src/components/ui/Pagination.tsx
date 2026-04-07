"use client";

/**
 * Pagination component — Arif Design System
 *
 * Specs (Figma node-id=147-716):
 *   - Button size:    h-[48px], px-[20px] py-[10px], rounded-[8px]
 *   - Font:           Poppins Medium 16px, line-height 1.4
 *   - Default button: white bg, #d7e7d9 border, #5b7575 text
 *   - Active page:    #3fa8be bg, white text, no border
 *   - Input field:    white bg, #3fa8be border, #5b7575 placeholder
 *   - Gap between items: 16px
 *   - Back is disabled on page 1; Next on last page
 */

import { useState } from "react";

interface PaginationProps {
  /** Total number of pages (default: 10) */
  totalPages?: number;
  /** Controlled current page (1-indexed) */
  page?: number;
  /** Called when page changes */
  onPageChange?: (page: number) => void;
  className?: string;
}

export default function Pagination({
  totalPages = 10,
  page,
  onPageChange,
  className = "",
}: PaginationProps) {
  const [internalPage, setInternalPage] = useState(1);
  const [jumpInput, setJumpInput] = useState("");

  const isControlled = page !== undefined;
  const currentPage = isControlled ? page! : internalPage;

  function goTo(p: number) {
    const clamped = Math.max(1, Math.min(totalPages, p));
    if (!isControlled) setInternalPage(clamped);
    onPageChange?.(clamped);
  }

  function handleJump(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      const num = parseInt(jumpInput, 10);
      if (!isNaN(num)) goTo(num);
      setJumpInput("");
    }
  }

  /* ── Shared styles ──────────────────────────────────────────────────── */
  const baseBtn =
    "flex h-[48px] items-center justify-center px-[20px] py-[10px] rounded-[8px] text-[16px] font-medium leading-[1.4] whitespace-nowrap transition-colors select-none";

  const inactiveBtn = `${baseBtn} bg-white border border-[#e7e7e7] text-[#5b7575] hover:border-[#3fa8be] hover:text-[#3fa8be] cursor-pointer`;
  const activeBtn   = `${baseBtn} bg-[#3fa8be] text-white cursor-default`;
  const disabledBtn = `${baseBtn} bg-white border border-[#e7e7e7] text-[#acaead] cursor-not-allowed opacity-60`;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className={`flex items-center gap-4 flex-wrap ${className}`}>
      {/* Back */}
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => goTo(currentPage - 1)}
        className={currentPage === 1 ? disabledBtn : inactiveBtn}
        aria-label="Go to previous page"
      >
        Back
      </button>

      {/* Page numbers */}
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => goTo(p)}
          className={currentPage === p ? activeBtn : inactiveBtn}
          aria-label={`Go to page ${p}`}
          aria-current={currentPage === p ? "page" : undefined}
        >
          {p}
        </button>
      ))}

      {/* Next */}
      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => goTo(currentPage + 1)}
        className={currentPage === totalPages ? disabledBtn : inactiveBtn}
        aria-label="Go to next page"
      >
        Next
      </button>

      {/* Page-jump input */}
      <input
        type="text"
        inputMode="numeric"
        value={jumpInput}
        onChange={(e) => setJumpInput(e.target.value)}
        onKeyDown={handleJump}
        placeholder="Input placeholder"
        aria-label="Jump to page"
        className="h-[48px] px-[20px] py-[10px] rounded-[8px] border border-[#3fa8be] text-[16px] font-medium text-[#1d241c] placeholder:text-[rgba(29,36,28,0.25)] leading-[1.4] outline-none focus:ring-2 focus:ring-[#3fa8be]/30 w-[180px]"
      />
    </div>
  );
}
