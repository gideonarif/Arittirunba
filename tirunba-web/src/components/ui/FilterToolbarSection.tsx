"use client";

import type { ReactNode } from "react";

/**
 * Full-bleed filter strip — matches `EventsHubToolbar` / Events Figma `572:7047`:
 * white background, horizontal padding only (no outer border).
 */
export const FILTER_TOOLBAR_SECTION_CLASS =
  "w-full bg-white px-4 py-4 sm:px-6 lg:px-12 xl:px-[100px]";

export default function FilterToolbarSection({
  children,
  className = "",
  "aria-label": ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
}) {
  return (
    <section
      className={`${FILTER_TOOLBAR_SECTION_CLASS} ${className}`.trim()}
      aria-label={ariaLabel}
      data-name="Filter toolbar"
    >
      {children}
    </section>
  );
}
