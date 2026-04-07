"use client";

/**
 * Input component — Arif Design System
 *
 * Variants (Figma node-id=147-645):
 *   States:  default | focused (native :focus-within) | error | disabled
 *   Icons:   none | left | right
 *
 * Token reference:
 *   Default border    #d7e7d9   (Neutral/Stroke)
 *   Focused border    #50ac40   (Primary/Primary Green)
 *   Error border      #b01f1b   (Error/Darker)  — no-icon
 *                     #f44336   (Error/Active)   — with icon
 *   Label text        #5b7575   (Neutral/Body Text)
 *   Placeholder/val   #5b7575   Poppins Medium 14px
 *   Disabled text     #d7e7d9   (Neutral/Stroke)
 *   Label font        Poppins Regular 10px
 *   Input height      48px
 *   Padding           px-20 py-10
 *   Border radius     8px
 *   Label position    absolute left-20 top-[-8px] bg-white px-4 h-16
 */

import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";

/* ── Icon assets ─────────────────────────────────────────────────────── */
export const INPUT_ICONS = {
  holder:   "http://localhost:3845/assets/fc2cfba66ae61c6ef5552faee8e986db48d3f84b.svg",
  disabled: "http://localhost:3845/assets/119d9098a7662db14982c0b4545464597bc52f1c.svg",
};

/* ── Types ───────────────────────────────────────────────────────────── */
export type InputIconPosition = "none" | "left" | "right";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Floating label text */
  label?: string;
  /** Triggers red error border + optional message */
  error?: boolean | string;
  /** Icon position */
  iconPosition?: InputIconPosition;
  /** Icon element or URL string */
  icon?: string | ReactNode;
  /** Extra class on the outer wrapper */
  wrapperClassName?: string;
}

/* ── Helper: resolve icon ────────────────────────────────────────────── */
function IconEl({ src }: { src: string | ReactNode }) {
  if (typeof src === "string") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt="" aria-hidden className="block size-[16px] shrink-0" />
    );
  }
  return <>{src}</>;
}

/* ── Component ───────────────────────────────────────────────────────── */
const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      iconPosition = "none",
      icon,
      disabled = false,
      wrapperClassName = "",
      className = "",
      id,
      ...rest
    },
    ref
  ) => {
    const hasIcon = !!icon && iconPosition !== "none";
    const isError = !!error;
    const errorMsg = typeof error === "string" ? error : undefined;

    /* Resolve which icon src to render */
    const iconSrc = icon ?? INPUT_ICONS.holder;
    const resolvedIcon = disabled ? INPUT_ICONS.disabled : iconSrc;

    /* ── Border colour logic (matches Figma exactly) ───────────────── */
    const borderClass = disabled
      ? "border-[#e7e7e7]"
      : isError
      ? hasIcon
        ? "border-[#f44336]"   // Error/Active — icon variants
        : "border-[#b01f1b]"   // Error/Darker — no-icon variants
      : "border-[#e7e7e7] focus-within:border-[#50ac40]";

    /* ── Text colour ────────────────────────────────────────────────── */
    const textClass = disabled ? "text-[#d7e7d9]" : "text-[#5b7575]";

    /* ── Label colour ───────────────────────────────────────────────── */
    const labelClass = disabled ? "text-[#d7e7d9]" : "text-[#5b7575]";

    const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className={`relative flex flex-col gap-2 isolate min-w-[150px] ${wrapperClassName}`}>

        {/* Floating label */}
        {label && (
          <div className="absolute left-[20px] top-[-8px] z-[2] bg-white flex items-center px-[4px] h-[16px] pointer-events-none">
            <label
              htmlFor={inputId}
              className={`text-[10px] font-normal leading-none whitespace-nowrap ${labelClass}`}
            >
              {label}
            </label>
          </div>
        )}

        {/* Input row */}
        <div
          className={`bg-white border flex h-[48px] items-center gap-[10px] px-[20px] py-[10px] rounded-[8px] z-[1] transition-colors ${borderClass}`}
        >
          {/* Left icon */}
          {hasIcon && iconPosition === "left" && (
            <IconEl src={resolvedIcon} />
          )}

          {/* Native input */}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            className={`flex-1 min-w-0 bg-transparent text-[14px] font-medium leading-none outline-none placeholder:text-[#d7e7d9] ${textClass} ${disabled ? "cursor-not-allowed" : ""} ${className}`}
            aria-invalid={isError || undefined}
            aria-describedby={errorMsg ? `${inputId}-error` : undefined}
            {...rest}
          />

          {/* Right icon */}
          {hasIcon && iconPosition === "right" && (
            <IconEl src={resolvedIcon} />
          )}
        </div>

        {/* Error message */}
        {errorMsg && (
          <p
            id={`${inputId}-error`}
            className="text-[10px] font-normal text-[#b01f1b] mt-0.5 pl-1"
            role="alert"
          >
            {errorMsg}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
