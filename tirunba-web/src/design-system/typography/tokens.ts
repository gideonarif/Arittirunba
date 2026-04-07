/**
 * Typography utility classes — Poppins scale from CSS variables (globals.css).
 * Prefer these over raw pixel Tailwind on pages.
 */

export const dsTypo = {
  displayVbig:
    "font-semibold text-[length:var(--text-display-vbig-size)] leading-[length:var(--text-display-vbig-lh)]",
  displayBig:
    "font-semibold text-[length:var(--text-display-big-size)] leading-[length:var(--text-display-big-lh)]",
  displayMd:
    "font-bold text-[length:var(--text-display-md-size)] leading-[length:var(--text-display-md-lh)]",
  displaySm:
    "font-semibold text-[length:var(--text-display-sm-size)] leading-[length:var(--text-display-sm-lh)]",
  h1: "font-semibold text-[length:var(--text-h1-size)] leading-[length:var(--text-h1-lh)]",
  h2: "font-semibold text-[length:var(--text-h2-size)] leading-[length:var(--text-h2-lh)]",
  h3: "font-normal text-[length:var(--text-h3-size)] leading-[length:var(--text-h3-lh)]",
  h4: "font-semibold text-[length:var(--text-h4-size)] leading-[length:var(--text-h4-lh)]",
  p1: "font-normal text-[length:var(--text-p1-size)] leading-[length:var(--text-p1-lh)]",
  p2: "font-normal text-[length:var(--text-p2-size)] leading-[length:var(--text-p2-lh)]",
  p3: "font-normal text-[length:var(--text-p3-size)] leading-[length:var(--text-p3-lh)]",
  labelLg: "font-normal text-[length:var(--text-label-lg-size)]",
  labelMd: "font-semibold text-[length:var(--text-label-md-size)]",
  labelSm: "font-normal text-[length:var(--text-label-sm-size)]",
} as const;

export type DsTypoToken = keyof typeof dsTypo;
