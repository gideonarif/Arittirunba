/** Shadow / elevation tokens — mirror :root in globals.css */

export const dsShadow = {
  e0: "var(--shadow-e0)",
  e1: "var(--shadow-e1)",
  e2: "var(--shadow-e2)",
  e3: "var(--shadow-e3)",
  navbarScrollHover: "var(--shadow-navbar-scroll-hover)",
  navbarScrollDisabled: "var(--shadow-navbar-scroll-disabled)",
  siteStickyStack: "var(--shadow-site-sticky-stack)",
} as const;

export type DsShadowToken = keyof typeof dsShadow;
