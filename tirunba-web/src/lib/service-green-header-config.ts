import type { ReadonlyURLSearchParams } from "next/navigation";
import { getActiveTirunbaService } from "@/lib/service-nav-active";
import type { TirunbaService } from "@/lib/services-config";

type Search = ReadonlyURLSearchParams | URLSearchParams;

export type GreenHeaderTrailingIcon = "cart" | "library" | "applications" | "tickets" | "publications";

/** Right-side action in the green service context bar */
export type GreenHeaderTrailing = {
  href: string;
  label: string;
  /** Omit for a text-only link */
  icon?: GreenHeaderTrailingIcon;
};

export type GreenHeaderRule = {
  id: string;
  match: (pathname: string) => boolean;
  headline: string | ((active: TirunbaService) => string);
  trailing: GreenHeaderTrailing | null;
};

/**
 * First matching rule wins. Default rule must be last.
 * Keeps pathname-specific copy out of React components.
 */
export const GREEN_HEADER_RULES: GreenHeaderRule[] = [
  {
    id: "library",
    match: (p) => p.startsWith("/library"),
    headline: "Library",
    trailing: { href: "/publications", label: "Publications", icon: "publications" },
  },
  {
    id: "publications",
    match: (p) => p.startsWith("/publications"),
    headline: (active) => active.label,
    trailing: { href: "/library", label: "Library", icon: "library" },
  },
  {
    id: "jobs",
    match: (p) => p.startsWith("/jobs"),
    headline: (active) => active.label,
    trailing: { href: "/profile", label: "Your applications", icon: "applications" },
  },
  {
    id: "blogs-library",
    match: (p) => p.startsWith("/blogs/library"),
    headline: "Blog library",
    trailing: { href: "/blogs", label: "Browse blogs", icon: "publications" },
  },
  {
    id: "blogs",
    match: (p) => p.startsWith("/blogs"),
    headline: (active) => active.label,
    trailing: { href: "/blogs/library", label: "Saved posts", icon: "library" },
  },
  {
    id: "podcasts",
    match: (p) => p.startsWith("/podcasts"),
    headline: (active) => active.label,
    trailing: null,
  },
  {
    id: "events",
    match: (p) => p.startsWith("/events"),
    headline: "Events",
    trailing: { href: "/profile", label: "Your tickets", icon: "tickets" },
  },
  {
    id: "news",
    match: (p) => p.startsWith("/news"),
    headline: (active) => active.label,
    trailing: null,
  },
  {
    id: "movies",
    match: (p) => p.startsWith("/movies"),
    headline: (active) => active.label,
    trailing: null,
  },
  {
    id: "music",
    match: (p) => p.startsWith("/music"),
    headline: (active) => active.label,
    trailing: null,
  },
  {
    id: "discover",
    match: (p) => p.startsWith("/discover"),
    headline: (active) => active.label,
    trailing: null,
  },
  {
    id: "default",
    match: () => true,
    headline: (active) => active.label,
    trailing: { href: "/shop", label: "Your Cart", icon: "cart" },
  },
];

export function resolveGreenHeaderDisplay(
  pathname: string,
  searchParams: Search,
): { headline: string; trailing: GreenHeaderTrailing | null } | null {
  const active = getActiveTirunbaService(pathname, searchParams);
  if (!active) return null;

  for (const rule of GREEN_HEADER_RULES) {
    if (!rule.match(pathname)) continue;
    const headline = typeof rule.headline === "function" ? rule.headline(active) : rule.headline;
    return { headline, trailing: rule.trailing };
  }
  return null;
}
