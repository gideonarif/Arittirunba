"use client";

import { useState } from "react";

/** Collapsible filter group — matches Jobs page (`506:9113`) accordion pattern. */
export default function FilterAccordion({
  title,
  defaultOpen = true,
  compact = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  /** Narrower padding & type — for slim sidebars (e.g. blogs filter rail). */
  compact?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const pad = compact ? "px-4 py-3" : "px-6 py-4";
  const bodyPad = compact ? "px-4 pb-4 pt-1" : "px-6 pb-5 pt-1";
  const titleClass = compact ? "text-[14px] font-semibold leading-5 text-[#012730]" : "text-[16px] font-semibold leading-5 text-[#012730]";
  return (
    <div className="rounded-[16px] border border-[#e7e7e7] bg-white">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between gap-2 text-left transition-colors hover:bg-[#f9f9f9]/80 ${pad}`}
        aria-expanded={open}
      >
        <span className={titleClass}>{title}</span>
        <svg
          className={`size-5 shrink-0 text-[#5b7575] transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && <div className={`border-t border-[#f2f2f2] ${bodyPad}`}>{children}</div>}
    </div>
  );
}
