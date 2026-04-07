import type { ReadonlyURLSearchParams } from "next/navigation";

type Search = ReadonlyURLSearchParams | URLSearchParams;

/**
 * News hub second-row tabs — same chrome for all; only the main content below changes.
 */
export const NEWS_HUB_TAB_IDS = ["All", "Live", "Audio", "Articles", "Video"] as const;

export type NewsHubTabId = (typeof NEWS_HUB_TAB_IDS)[number];

export function isNewsHubTabId(value: string | null | undefined): value is NewsHubTabId {
  return value != null && (NEWS_HUB_TAB_IDS as readonly string[]).includes(value);
}

/** Invalid or missing `tab` → `"All"` so highlight + content stay in sync */
export function normalizeNewsHubTab(searchParams: Search): NewsHubTabId {
  const raw = searchParams.get("tab");
  if (isNewsHubTabId(raw)) return raw;
  return "All";
}
