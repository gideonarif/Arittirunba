import type { CSSProperties } from "react";

/**
 * Top marketing bar (logo, notifications, auth) — single config, no inline nav strings in components.
 */

export const SITE_TOP_BAR = {
  /** Dark forest band behind logo + actions (matches Tirunba header reference) */
  backgroundStyle: {
    background: "var(--gradient-site-top-bar)",
  } satisfies CSSProperties,

  logoHref: "/" as const,

  notifications: {
    href: "/notifications" as const,
    /** Replace with live data from an API or context when available */
    defaultCount: 3,
  },

  downloadApp: {
    href: "#" as const,
    label: "Download App",
    /** Tailwind: hide on small screens to match dense desktop header */
    wrapperClassName: "hidden lg:block",
  },

  auth: {
    signIn: { href: "/auth/sign-in" as const, label: "Sign In" },
    signUp: { href: "/auth/sign-up" as const, label: "Sign Up" },
  },

  /** Mobile drawer: extra links after service shortcuts (optional) */
  mobileQuickLinks: [
    { label: "All services", href: "/services" },
  ] as const,
} as const;

export type SiteTopBarConfig = typeof SITE_TOP_BAR;
