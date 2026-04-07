/**
 * Arif design system — color tokens (mirror :root in globals.css).
 * Use for inline `style` or arbitrary Tailwind when a component has no DS primitive yet.
 */

export const dsColor = {
  primaryLight: "var(--color-primary-light)",
  primary: "var(--color-primary)",
  primaryDark: "var(--color-primary-dark)",
  secondaryLight: "var(--color-secondary-light)",
  secondary: "var(--color-secondary)",
  secondaryDark: "var(--color-secondary-dark)",
  textBold: "var(--color-text-bold)",
  textSub: "var(--color-text-sub)",
  textDisabled1: "var(--color-text-disabled-1)",
  textDisabled2: "var(--color-text-disabled-2)",
  textWhite: "var(--color-text-white)",
  stroke: "var(--color-stroke)",
  bg2: "var(--color-bg-2)",
  bg1: "var(--color-bg-1)",
  errorLight: "var(--color-error-light)",
  error: "var(--color-error)",
  warningLight: "var(--color-warning-light)",
  warning: "var(--color-warning)",
  successLight: "var(--color-success-light)",
  success: "var(--color-success)",
  neutralBg: "var(--color-neutral-bg)",
  background: "var(--background)",
  foreground: "var(--foreground)",
  siteTopBarGradient: "var(--gradient-site-top-bar)",
  dsShowcaseTypography: "var(--color-ds-showcase-typography)",
  dsShowcaseTopnav: "var(--color-ds-showcase-topnav)",
} as const;

export type DsColorToken = keyof typeof dsColor;
