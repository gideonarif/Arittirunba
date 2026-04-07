"use client";

/**
 * Toggle (Switch) component — Arif Design System
 *
 * Specs (Figma node-id=147-674):
 *   Track:    h-[24px] w-[48px]  rounded-[32px]
 *   Thumb:    size-[24px]  (SVG circle, fills track height)
 *   On:       bg #3fa8be · border #3fa8be · thumb at right
 *   Off:      bg white   · border #d7e7d9 · thumb at left
 *   Disabled: bg white   · border #f9f9f9 · faded thumb · cursor-not-allowed
 *
 * Tokens:
 *   Secondary/Primary Blue  #3FA8BE
 *   Neutral/Stroke          #D7E7D9
 *   Neutral/Background      #F9F9F9
 */

import { useState } from "react";

/* ── SVG thumb assets ───────────────────────────────────────────────── */
const imgThumbOn       = "http://localhost:3845/assets/3897eb6cb62b862dfdd931b0b5a84bfd56754d54.svg";
const imgThumbOff      = "http://localhost:3845/assets/1b605f9ca890b79a04956d6b0966224f43254eac.svg";
const imgThumbDisabled = "http://localhost:3845/assets/8fce4ec8ca4abbe2d3e14060b7203c98926e9beb.svg";

export interface ToggleProps {
  /** Controlled checked state */
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  /** Optional visible label */
  label?: string;
  /** Label position */
  labelPosition?: "left" | "right";
  className?: string;
  id?: string;
}

export default function Toggle({
  checked,
  defaultChecked = false,
  disabled = false,
  onChange,
  label,
  labelPosition = "right",
  className = "",
  id,
}: ToggleProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isOn = isControlled ? checked! : internal;

  function handleToggle() {
    if (disabled) return;
    const next = !isOn;
    if (!isControlled) setInternal(next);
    onChange?.(next);
  }

  /* ── Visual tokens ────────────────────────────────────────────────── */
  const trackBg     = isOn ? "bg-[#3fa8be]"  : "bg-white";
  const trackBorder = disabled
    ? "border-[#e7e7e7]"
    : isOn
    ? "border-[#3fa8be]"
    : "border-[#e7e7e7]";

  /* Thumb slides 24 px to the right when On */
  const thumbTranslate = isOn ? "translate-x-[24px]" : "translate-x-0";
  const thumbSrc = disabled ? imgThumbDisabled : isOn ? imgThumbOn : imgThumbOff;

  const labelEl = label && (
    <span
      className={`text-[14px] font-medium leading-none select-none ${
        disabled ? "text-[#acaead]" : "text-[#2d3339]"
      }`}
    >
      {label}
    </span>
  );

  return (
    <label
      className={`inline-flex items-center gap-2 ${
        disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer"
      } ${className}`}
      htmlFor={id}
    >
      {labelPosition === "left" && labelEl}

      {/* Hidden native checkbox for a11y + form compat */}
      <input
        type="checkbox"
        id={id}
        checked={isOn}
        disabled={disabled}
        onChange={handleToggle}
        className="sr-only"
        role="switch"
        aria-checked={isOn}
      />

      {/* Track */}
      <div
        onClick={handleToggle}
        aria-hidden="true"
        className={`
          relative flex items-center
          h-[24px] w-[48px] rounded-[32px] border py-[4px]
          transition-colors duration-200
          ${trackBg} ${trackBorder}
          overflow-hidden
        `}
      >
        {/* Thumb */}
        <div
          className={`
            absolute size-[24px] shrink-0 transition-transform duration-200
            ${thumbTranslate}
          `}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={thumbSrc}
            alt=""
            aria-hidden
            className="absolute block max-w-none size-full"
          />
        </div>
      </div>

      {labelPosition === "right" && labelEl}
    </label>
  );
}
