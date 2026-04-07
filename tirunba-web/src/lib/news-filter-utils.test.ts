import { describe, expect, it } from "vitest";
import type { NewsArticle } from "@/lib/mock-data";
import {
  filterNewsList,
  newsCustomDateRangeLabel,
  newsDatePresetFromParams,
  newsDateToYMD,
  newsPresetDateRange,
  stripSearchParamKey,
} from "@/lib/news-filter-utils";

function article(over: Partial<NewsArticle> & Pick<NewsArticle, "id" | "slug">): NewsArticle {
  return {
    title: "T",
    excerpt: "E",
    body: "B",
    category: "Finance",
    providerSlug: "fana",
    publishedAt: "2026-03-15",
    readTime: 3,
    imageColor: "bg-white",
    tags: [],
    ...over,
  };
}

describe("filterNewsList", () => {
  const items = [
    article({ id: "1", slug: "a", category: "Finance", providerSlug: "fana", publishedAt: "2026-03-20" }),
    article({ id: "2", slug: "b", category: "Technology", providerSlug: "ebc", publishedAt: "2026-03-10" }),
  ];

  it("passes through when category is All", () => {
    expect(filterNewsList(items, { category: "All" })).toHaveLength(2);
  });

  it("filters by category", () => {
    expect(filterNewsList(items, { category: "Technology" }).map((a) => a.id)).toEqual(["2"]);
  });

  it("filters by provider set", () => {
    expect(filterNewsList(items, { providers: ["fana", " "] } as { providers: string[] }).map((a) => a.id)).toEqual([
      "1",
    ]);
  });

  it("filters by from / to date (inclusive)", () => {
    expect(filterNewsList(items, { from: "2026-03-15", to: "2026-03-20" }).map((a) => a.id)).toEqual(["1"]);
    expect(filterNewsList(items, { from: "2026-03-25" })).toHaveLength(0);
  });
});

describe("stripSearchParamKey", () => {
  it("removes all entries for a key", () => {
    const base = new URLSearchParams();
    base.append("provider", "a");
    base.append("provider", "b");
    base.append("x", "1");
    const next = stripSearchParamKey(base, "provider");
    expect(next.toString()).toBe("x=1");
  });
});

describe("newsDateToYMD / presets / param matching", () => {
  it("formats YMD", () => {
    const d = new Date(2026, 2, 7); // Mar 7 2026 local
    expect(newsDateToYMD(d)).toBe("2026-03-07");
  });

  it("returns today-only range for todays", () => {
    const now = new Date(2026, 0, 10);
    expect(newsPresetDateRange("todays", now)).toEqual({ from: "2026-01-10", to: "2026-01-10" });
  });

  it("returns ytd through today", () => {
    const now = new Date(2026, 5, 15);
    const r = newsPresetDateRange("ytd", now);
    expect(r.from).toBe("2026-01-01");
    expect(r.to).toBe("2026-06-15");
  });

  it("steps back N-1 days for 7d/30d/90d", () => {
    const now = new Date(2026, 3, 10); // Apr 10
    expect(newsPresetDateRange("7d", now).from).toBe("2026-04-04");
    expect(newsPresetDateRange("30d", now).from).toBe("2026-03-12");
    expect(newsPresetDateRange("90d", now).from).toBe("2026-01-11");
  });

  it("newsDatePresetFromParams recognizes preset tuples", () => {
    const now = new Date(2026, 1, 1);
    const r = newsPresetDateRange("7d", now);
    expect(newsDatePresetFromParams(r.from, r.to, now)).toBe("7d");
    expect(newsDatePresetFromParams("2020-01-01", "2020-02-02", now)).toBe("custom");
    expect(newsDatePresetFromParams(null, null, now)).toBe("any");
  });
});

describe("newsCustomDateRangeLabel", () => {
  it("formats pair, from-only, to-only", () => {
    expect(newsCustomDateRangeLabel("2026-01-01", "2026-01-02")).toBe("2026-01-01 – 2026-01-02");
    expect(newsCustomDateRangeLabel("2026-01-01", "")).toBe("From 2026-01-01");
    expect(newsCustomDateRangeLabel("", "2026-01-02")).toBe("Until 2026-01-02");
    expect(newsCustomDateRangeLabel("", "")).toBe("Until ");
  });
});
