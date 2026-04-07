"use client";

/**
 * Textarea — Arif Design System (multi-line companion to Input)
 *
 * Matches Input (node-id=147-645) for label, borders, error, disabled.
 * Field body is multi-line with min-height; native resize-y.
 */

import { forwardRef, type TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: boolean | string;
  wrapperClassName?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      disabled = false,
      wrapperClassName = "",
      className = "",
      id,
      rows = 8,
      ...rest
    },
    ref,
  ) => {
    const isError = !!error;
    const errorMsg = typeof error === "string" ? error : undefined;

    const borderClass = disabled
      ? "border-[#e7e7e7]"
      : isError
        ? "border-[#b01f1b]"
        : "border-[#e7e7e7] focus-within:border-[#50ac40]";

    const textClass = disabled ? "text-[#d7e7d9]" : "text-[#5b7575]";
    const labelClass = disabled ? "text-[#d7e7d9]" : "text-[#5b7575]";

    const inputId =
      id ?? (label ? label.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "") : undefined);

    return (
      <div className={`relative isolate flex min-w-[150px] flex-col gap-2 ${wrapperClassName}`}>
        {label ? (
          <div className="pointer-events-none absolute left-[20px] top-[-8px] z-[2] flex h-[16px] items-center bg-white px-[4px]">
            <label
              htmlFor={inputId}
              className={`whitespace-nowrap text-[10px] font-normal leading-none ${labelClass}`}
            >
              {label}
            </label>
          </div>
        ) : null}

        <div
          className={`z-[1] flex min-h-[120px] items-start rounded-[8px] border bg-white px-[20px] py-[10px] transition-colors sm:min-h-[140px] ${borderClass}`}
        >
          <textarea
            ref={ref}
            id={inputId}
            rows={rows}
            disabled={disabled}
            className={`min-h-[180px] w-full flex-1 resize-y bg-transparent text-[14px] font-medium leading-normal outline-none placeholder:text-[#d7e7d9] sm:min-h-[220px] ${textClass} ${disabled ? "cursor-not-allowed" : ""} ${className}`}
            aria-invalid={isError || undefined}
            aria-describedby={errorMsg ? `${inputId}-error` : undefined}
            {...rest}
          />
        </div>

        {errorMsg ? (
          <p id={`${inputId}-error`} className="mt-0.5 pl-1 text-[10px] font-normal text-[#b01f1b]" role="alert">
            {errorMsg}
          </p>
        ) : null}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
export default Textarea;
