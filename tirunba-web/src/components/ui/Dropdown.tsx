"use client";



/**

 * Dropdown component — Arif Design System

 *

 * Variants:

 *   single      — single-select list (List View)

 *   multi       — multi-select with checkboxes (Multi-Select List)

 *

 * Open list is rendered in a document.body portal with position:fixed so it is not

 * clipped by ancestors (overflow-x-auto toolbars, overflow-x-clip layout, sticky nav).

 */



import { createPortal } from "react-dom";

import { useEffect, useLayoutEffect, useRef, useState } from "react";



function ChevronIcon({ up, className = "size-6 text-[#5b7575]" }: { up?: boolean; className?: string }) {

  return (

    <svg

      className={`${className} transition-transform ${up ? "rotate-180" : ""}`}

      viewBox="0 0 24 24"

      fill="none"

      aria-hidden

    >

      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />

    </svg>

  );

}



function MiniCheckIcon({ checked }: { checked: boolean }) {

  if (!checked) {

    return <div className="size-[19px] rounded-[2px] border border-[#e7e7e7]" />;

  }

  return (

    <svg className="size-[19px]" viewBox="0 0 19 19" fill="none" aria-hidden>

      <rect width="19" height="19" rx="2" fill="#50ac40" />

      <path

        d="M4.75 9.5 8.3 13.06 14.25 6.17"

        stroke="white"

        strokeWidth="2"

        strokeLinecap="round"

        strokeLinejoin="round"

      />

    </svg>

  );

}



/* ── Types ───────────────────────────────────────────────────────────────── */

export interface DropdownOption {

  value: string;

  label: string;

}



interface SingleDropdownProps {

  variant?: "single";

  label?: string;

  placeholder?: string;

  options: DropdownOption[];

  value?: string;

  onChange?: (value: string) => void;

  className?: string;

  /** Closed-state trigger border (Figma news toolbar uses #f2f2f2). */

  closedBorderClassName?: string;

}



interface MultiDropdownProps {

  variant: "multi";

  label?: string;

  placeholder?: string;

  options: DropdownOption[];

  value?: string[];

  onChange?: (value: string[]) => void;

  className?: string;

  closedBorderClassName?: string;

}



type DropdownProps = SingleDropdownProps | MultiDropdownProps;



/* ── Mini checkbox for multi-select ────────────────────────────────────── */

function MiniCheckbox({ checked }: { checked: boolean }) {

  return (

    <div className="relative size-6 shrink-0 overflow-clip">

      <div className="absolute left-1/2 top-1/2 size-[19px] -translate-x-1/2 -translate-y-1/2">

        <MiniCheckIcon checked={checked} />

      </div>

    </div>

  );

}



type MenuPos = { top: number; left: number; width: number };



/* ── Component ───────────────────────────────────────────────────────────── */

export default function Dropdown(props: DropdownProps) {

  const {

    variant = "single",

    label = "Label",

    placeholder = "Business Type",

    options,

    className = "",

    closedBorderClassName = "border-[#e7e7e7]",

  } = props;



  const [open, setOpen] = useState(false);
  const [isMobileSheet, setIsMobileSheet] = useState(false);

  const [menuPos, setMenuPos] = useState<MenuPos | null>(null);

  const [mounted, setMounted] = useState(false);



  const rootRef = useRef<HTMLDivElement>(null);

  const inputRowRef = useRef<HTMLDivElement>(null);

  const menuRef = useRef<HTMLDivElement>(null);



  /* Single-select internal state */

  const [singleVal, setSingleVal] = useState<string>("");

  const selectedSingle = variant === "single" ? (props.value ?? singleVal) : "";



  /* Multi-select internal state */

  const [multiVal, setMultiVal] = useState<string[]>([]);

  const selectedMulti: string[] =

    variant === "multi"

      ? ((props as MultiDropdownProps).value ?? multiVal)

      : [];



  useEffect(() => {

    setMounted(true);

  }, []);

  useEffect(() => {
    function updateViewportMode() {
      if (typeof window === "undefined") return;
      setIsMobileSheet(window.innerWidth < 640);
    }

    updateViewportMode();
    window.addEventListener("resize", updateViewportMode);
    return () => window.removeEventListener("resize", updateViewportMode);
  }, []);



  useLayoutEffect(() => {

    if (!open || isMobileSheet) {

      setMenuPos(null);

      return;

    }

    function updatePosition() {

      const el = inputRowRef.current;

      if (!el) return;

      const r = el.getBoundingClientRect();

      setMenuPos({ top: r.bottom - 1, left: r.left, width: r.width });

    }

    updatePosition();

    window.addEventListener("scroll", updatePosition, true);

    window.addEventListener("resize", updatePosition);

    return () => {

      window.removeEventListener("scroll", updatePosition, true);

      window.removeEventListener("resize", updatePosition);

    };

  }, [open, isMobileSheet]);



  /* Close on outside click (trigger + portaled menu) */

  useEffect(() => {

    function handleClick(e: MouseEvent) {

      const n = e.target as Node;

      if (rootRef.current?.contains(n) || menuRef.current?.contains(n)) return;

      setOpen(false);

    }

    document.addEventListener("mousedown", handleClick);

    return () => document.removeEventListener("mousedown", handleClick);

  }, []);



  function toggleSingle(val: string) {

    setSingleVal(val);

    if (variant === "single") (props as SingleDropdownProps).onChange?.(val);

    setOpen(false);

  }



  function toggleMulti(val: string) {

    const next = selectedMulti.includes(val)

      ? selectedMulti.filter((v) => v !== val)

      : [...selectedMulti, val];

    setMultiVal(next);

    if (variant === "multi") (props as MultiDropdownProps).onChange?.(next);

  }



  const displayValue =

    variant === "single"

      ? (options.find((o) => o.value === selectedSingle)?.label ?? placeholder)

      : selectedMulti.length > 0

        ? options.filter((o) => selectedMulti.includes(o.value)).map((o) => o.label).join(", ")

        : placeholder;



  const isValueSelected = variant === "single" ? !!selectedSingle : selectedMulti.length > 0;



  const desktopMenuPanel =

    open &&
    !isMobileSheet &&

    menuPos &&

    mounted &&

    createPortal(

      <div

        ref={menuRef}

        className="fixed z-[200] max-h-[min(320px,calc(100vh-24px))] overflow-y-auto rounded-b-[8px] border border-t-0 border-[#50ac40] bg-white"

        style={{

          top: menuPos.top,

          left: menuPos.left,

          width: menuPos.width,

          boxShadow: "0px 16px 40px -8px rgba(88,92,95,0.16)",

        }}

      >

        {variant === "single" ? (

          <div className="flex flex-col gap-[24px] px-[20px] py-[16px]">

            {options.map((opt) => (

              <button

                key={opt.value}

                type="button"

                onClick={() => toggleSingle(opt.value)}

                className={`w-full cursor-pointer text-left text-[14px] font-medium leading-none transition-colors hover:text-[#50ac40] ${

                  selectedSingle === opt.value ? "text-[#50ac40]" : "text-[#5b7575]"

                }`}

              >

                {opt.label}

              </button>

            ))}

          </div>

        ) : (

          <div className="flex flex-col gap-[24px] px-[20px] py-[16px]">

            {options.map((opt) => (

              <button

                key={opt.value}

                type="button"

                onClick={() => toggleMulti(opt.value)}

                className="flex w-full cursor-pointer items-center gap-[8px]"

              >

                <MiniCheckbox checked={selectedMulti.includes(opt.value)} />

                <span className="whitespace-nowrap text-left text-[14px] font-medium leading-none text-[#5b7575]">

                  {opt.label}

                </span>

              </button>

            ))}

          </div>

        )}

      </div>,

      document.body,

    );

  const mobileSheetPanel =
    open &&
    isMobileSheet &&
    mounted &&
    createPortal(
      <div className="fixed inset-0 z-[220] flex items-end bg-black/45 sm:hidden">
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="absolute inset-0"
        />
        <div className="relative z-[221] max-h-[82vh] w-full overflow-hidden rounded-t-[18px] bg-white">
          <div className="flex items-center justify-between border-b border-[#e7e7e7] px-4 py-3">
            <p className="text-[15px] font-semibold text-[#012730]">{label}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-[#e7e7e7] px-3 py-1 text-[12px] font-semibold text-[#5b7575]"
            >
              Close
            </button>
          </div>
          <div className="max-h-[calc(82vh-56px)] overflow-y-auto px-4 py-3">
            {variant === "single" ? (
              <div className="flex flex-col gap-2">
                {options.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => toggleSingle(opt.value)}
                    className={`w-full rounded-[10px] border px-4 py-3 text-left text-[15px] font-medium transition-colors ${
                      selectedSingle === opt.value
                        ? "border-[#50ac40] bg-[#f6fbf5] text-[#012730]"
                        : "border-[#e7e7e7] bg-white text-[#5b7575]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {options.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => toggleMulti(opt.value)}
                    className="flex w-full items-center gap-3 rounded-[10px] border border-[#e7e7e7] bg-white px-4 py-3 text-left"
                  >
                    <MiniCheckbox checked={selectedMulti.includes(opt.value)} />
                    <span className="text-[15px] font-medium text-[#5b7575]">{opt.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>,
      document.body,
    );



  /* ── Render ─────────────────────────────────────────────────────────── */

  return (

    <div ref={rootRef} className={`relative w-full max-w-[353px] min-w-0 pt-2.5 ${className}`}>

      <button

        type="button"

        onClick={() => setOpen((v) => !v)}

        className="relative isolate flex w-full cursor-pointer flex-col items-start gap-[8px]"

      >

        <div className="absolute left-[20px] top-[-8px] z-[2] flex h-[16px] items-center bg-white px-[4px]">

          <span className="whitespace-nowrap text-[10px] font-normal leading-none text-[#5b7575]">{label}</span>

        </div>



        <div

          ref={inputRowRef}

          className={`z-[1] flex h-[48px] w-full items-center gap-[10px] rounded-[8px] border border-solid bg-white px-[20px] py-[10px] transition-colors ${

            open ? "border-[#50ac40]" : closedBorderClassName

          }`}

          style={open ? { boxShadow: "0px 16px 40px -8px rgba(88,92,95,0.16)" } : undefined}

        >

          <span

            className={`min-w-0 flex-1 truncate text-left text-[14px] font-medium leading-none ${

              isValueSelected ? "text-[#012730]" : "text-[#5b7575]"

            }`}

          >

            {displayValue}

          </span>

          <ChevronIcon up={open} className="size-6 shrink-0 text-[#5b7575]" />

        </div>

      </button>



      {desktopMenuPanel}
      {mobileSheetPanel}

    </div>

  );

}

