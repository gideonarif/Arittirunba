"use client";

/**
 * Checkbox component — Arif Design System
 *
 * States: default | hovered | selected | disabled
 * Size:   44 × 44 px container / 19 × 19 px hit-box (matches Figma spec)
 */

import { useState } from "react";

function CheckmarkIcon({ className = "size-[19px]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 19 19" fill="none" aria-hidden>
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

export type CheckboxState = "default" | "hovered" | "selected" | "disabled";

interface CheckboxProps {
  /** Controlled checked value */
  checked?: boolean;
  /** Uncontrolled default */
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  /** Force a display-only state (for design-system showcase) */
  forceState?: CheckboxState;
  className?: string;
  id?: string;
  name?: string;
}

/**
 * Checkbox — styled to match Arif Design System spec.
 */
export default function Checkbox({
  checked,
  defaultChecked = false,
  disabled = false,
  onChange,
  forceState,
  className = "",
  id,
  name,
}: CheckboxProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const [hovered, setHovered] = useState(false);

  const isControlled = checked !== undefined;
  const isChecked = forceState
    ? forceState === "selected"
    : isControlled
    ? checked
    : internalChecked;
  const isDisabled = forceState === "disabled" || disabled;
  const isHovered = forceState === "hovered" || (!isDisabled && hovered);

  function handleChange() {
    if (isDisabled) return;
    const next = !isChecked;
    if (!isControlled) setInternalChecked(next);
    onChange?.(next);
  }

  /* ── Styles ────────────────────────────────────────────────────────── */
  let containerBg = "bg-white";
  if (isChecked) containerBg = "";
  else if (isHovered) containerBg = "bg-[#f9f9f9]";

  const borderColor = "#e7e7e7";

  return (
    <div
      className={`relative rounded-[2px] size-[44px] overflow-clip ${containerBg} ${isDisabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"} ${className}`}
      onMouseEnter={() => !isDisabled && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        handleChange();
      }}
      role="checkbox"
      aria-checked={isChecked}
      aria-disabled={isDisabled}
      tabIndex={isDisabled ? -1 : 0}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          handleChange();
        }
      }}
    >
      {/* Hidden native input for form compatibility */}
      <input
        type="checkbox"
        id={id}
        name={name}
        checked={isChecked}
        disabled={isDisabled}
        onChange={handleChange}
        className="sr-only"
        tabIndex={-1}
      />

      {/* Visual box — centred inside the 44px hit target */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-[19px] -translate-x-1/2 -translate-y-1/2">
        {isChecked ? (
          <CheckmarkIcon className="size-[19px]" />
        ) : (
          <div
            className="size-[19px] rounded-[2px] border border-solid"
            style={{ borderColor }}
          />
        )}
      </div>
    </div>
  );
}
