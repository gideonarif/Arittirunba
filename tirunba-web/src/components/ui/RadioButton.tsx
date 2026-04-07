"use client";

/**
 * RadioButton component — Arif Design System
 *
 * Specs (Figma node-id=218-43):
 *   Container:     44 × 44 px, p-[10px]
 *   Radio visual:  19 × 19 px SVG
 *   Default state: circle outline — #d7e7d9 border
 *   Selected:      teal filled circle with inner dot — #3fa8be
 *   Tokens:        Neutral/Stroke #D7E7D9 · Secondary/Primary Blue #3FA8BE
 */

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  type ChangeEvent,
} from "react";

/* ── Figma MCP asset URLs ─────────────────────────────────────────────── */
const imgRadioDefault =
  "http://localhost:3845/assets/8374cb9b113ab6f7e1a8230d0b0e94b999d40091.svg";
const imgRadioSelected =
  "http://localhost:3845/assets/df9e65673f054e9b4b5b035a042c94ccee8e7c84.svg";

/* ── RadioGroup context ──────────────────────────────────────────────── */
interface RadioGroupCtx {
  name: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const RadioGroupContext = createContext<RadioGroupCtx | null>(null);

/* ── RadioGroup ──────────────────────────────────────────────────────── */
interface RadioGroupProps {
  name: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
  /** "row" | "column" layout for the group */
  direction?: "row" | "column";
}

export function RadioGroup({
  name,
  value,
  defaultValue = "",
  onChange,
  disabled = false,
  children,
  className = "",
  direction = "row",
}: RadioGroupProps) {
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value! : internal;

  function handleChange(v: string) {
    if (!isControlled) setInternal(v);
    onChange?.(v);
  }

  return (
    <RadioGroupContext.Provider
      value={{ name, value: current, onChange: handleChange, disabled }}
    >
      <div
        role="radiogroup"
        className={`flex ${direction === "column" ? "flex-col" : "flex-row flex-wrap"} gap-2 ${className}`}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

/* ── RadioButton ─────────────────────────────────────────────────────── */
interface RadioButtonProps {
  value: string;
  children?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export default function RadioButton({
  value,
  children,
  disabled: localDisabled = false,
  className = "",
}: RadioButtonProps) {
  const ctx = useContext(RadioGroupContext);

  /* standalone fallback (no group) */
  const [standaloneChecked, setStandaloneChecked] = useState(false);

  const isChecked = ctx ? ctx.value === value : standaloneChecked;
  const isDisabled = localDisabled || !!ctx?.disabled;
  const name = ctx?.name ?? "radio";

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    if (isDisabled) return;
    if (ctx) {
      ctx.onChange(value);
    } else {
      setStandaloneChecked(e.target.checked);
    }
  }

  return (
    <label
      className={`inline-flex items-center gap-2 cursor-pointer select-none ${isDisabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
    >
      {/* Hidden native input for form / a11y */}
      <input
        type="radio"
        name={name}
        value={value}
        checked={isChecked}
        disabled={isDisabled}
        onChange={handleChange}
        className="sr-only"
      />

      {/* Visual hit target — 44 × 44 px matching Figma */}
      <span
        className={`relative flex items-center justify-center size-[44px] rounded-full transition-colors ${
          !isDisabled ? "hover:bg-[#eef7ec]" : ""
        }`}
        aria-hidden="true"
      >
        {/* 19 × 19 px radio SVG */}
        <span className="relative shrink-0 size-[19px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={isChecked ? imgRadioSelected : imgRadioDefault}
            alt=""
            className="absolute block max-w-none size-full"
          />
        </span>
      </span>

      {/* Optional label text */}
      {children && (
        <span className="text-[14px] font-medium text-[#2d3339] leading-none">
          {children}
        </span>
      )}
    </label>
  );
}
