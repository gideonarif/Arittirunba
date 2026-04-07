import type { NewsArticle } from "@/lib/mock-data";

export const NEWS_FILTER_QUERY = {
  /** Repeated query params: provider slug (e.g. `fana`, `ebc`). */
  provider: "provider",
  from: "from",
  to: "to",
} as const;

function startOfDay(isoDate: string): number {
  const d = new Date(isoDate + "T00:00:00");
  return d.getTime();
}

function endOfDay(isoDate: string): number {
  const d = new Date(isoDate + "T23:59:59.999");
  return d.getTime();
}

/** `publishedAt` is YYYY-MM-DD */
export function filterNewsList(
  items: NewsArticle[],
  opts: {
    category?: string;
    /** If non-empty, item `providerSlug` must be in this set */
    providers?: string[] | null;
    from?: string | null;
    to?: string | null;
  },
): NewsArticle[] {
  let out = items;
  const cat = opts.category ?? "All";
  if (cat !== "All") {
    out = out.filter((a) => a.category === cat);
  }
  const prov = (opts.providers ?? []).map((p) => p.trim()).filter(Boolean);
  if (prov.length > 0) {
    out = out.filter((a) => prov.includes(a.providerSlug));
  }
  if (opts.from?.trim()) {
    const t0 = startOfDay(opts.from.trim());
    out = out.filter((a) => new Date(a.publishedAt + "T12:00:00").getTime() >= t0);
  }
  if (opts.to?.trim()) {
    const t1 = endOfDay(opts.to.trim());
    out = out.filter((a) => new Date(a.publishedAt + "T12:00:00").getTime() <= t1);
  }
  return out;
}

/** Remove every entry for `key` (including repeated `provider` params). */
export function stripSearchParamKey(base: URLSearchParams, key: string): URLSearchParams {
  const n = new URLSearchParams();
  base.forEach((v, k) => {
    if (k !== key) n.append(k, v);
  });
  return n;
}

/* ── Date presets (news hub toolbar — Figma) ─────────────────────────── */

export function newsDateToYMD(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export type NewsDatePresetId = "any" | "todays" | "7d" | "30d" | "90d" | "ytd";

export function newsPresetDateRange(
  id: Exclude<NewsDatePresetId, "any">,
  now = new Date(),
): { from: string; to: string } {
  const today = newsDateToYMD(now);
  if (id === "todays") return { from: today, to: today };
  if (id === "ytd") return { from: `${now.getFullYear()}-01-01`, to: today };
  const days = id === "7d" ? 6 : id === "30d" ? 29 : 89;
  const d = new Date(now);
  d.setDate(d.getDate() - days);
  return { from: newsDateToYMD(d), to: today };
}

export function newsDatePresetFromParams(
  from: string | null,
  to: string | null,
  now = new Date(),
): NewsDatePresetId | "custom" {
  const f = from?.trim() ?? "";
  const t = to?.trim() ?? "";
  if (!f && !t) return "any";
  const ids: Exclude<NewsDatePresetId, "any">[] = ["todays", "7d", "30d", "90d", "ytd"];
  for (const id of ids) {
    const r = newsPresetDateRange(id, now);
    if (r.from === f && r.to === t) return id;
  }
  return "custom";
}

export function newsCustomDateRangeLabel(from: string, to: string): string {
  if (from && to) return `${from} – ${to}`;
  if (from) return `From ${from}`;
  return `Until ${to}`;
}
