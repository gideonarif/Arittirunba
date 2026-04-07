import { describe, expect, it } from "vitest";
import type { AggregatedBlogPost } from "@/lib/blog-aggregator-data";
import {
  applyBlogListFilters,
  blogFilterActiveCount,
  buildBlogSourceOptions,
  collectBlogCategories,
  collectBlogTags,
  defaultBlogListFilterState,
  isBlogFilterStateActive,
} from "@/lib/blog-filter-utils";

function post(over: Partial<AggregatedBlogPost> & Pick<AggregatedBlogPost, "id" | "slug">): AggregatedBlogPost {
  return {
    title: "Title",
    excerpt: "Excerpt",
    body: "Body",
    authorId: "author-1",
    authorName: "Alex Writer",
    platform: "medium",
    publicationName: "Sunday Sketch",
    category: "Design & UX",
    tags: ["alpha"],
    contentFormat: "article",
    readTimeMinutes: 5,
    audienceLevel: "general",
    language: "en",
    readCount: 5000,
    thumbnailSeed: "seed",
    publishedAt: "2026-02-01",
    ...over,
  };
}

describe("defaultBlogListFilterState", () => {
  it("returns an inactive baseline", () => {
    const s = defaultBlogListFilterState();
    expect(s.sources).toEqual([]);
    expect(s.datePreset).toBe("all");
    expect(s.engagement).toBe("any");
    expect(blogFilterActiveCount(s)).toBe(0);
    expect(isBlogFilterStateActive(s)).toBe(false);
  });
});

describe("buildBlogSourceOptions", () => {
  it("merges writers and publications and sorts by label", () => {
    const opts = buildBlogSourceOptions([
      post({ id: "1", slug: "a", authorId: "w2", authorName: "Zed", publicationName: "Zebra Pub" }),
      post({ id: "2", slug: "b", authorId: "w1", authorName: "Ann", publicationName: "Acme Pub" }),
    ]);
    // Combined list is sorted by human-readable `label` (not grouped by kind).
    expect(opts.map((o) => o.key)).toEqual([
      "pub:Acme%20Pub",
      "author:w1",
      "pub:Zebra%20Pub",
      "author:w2",
    ]);
  });
});

describe("collectBlogCategories / collectBlogTags", () => {
  it("dedupe and sort", () => {
    expect(
      collectBlogCategories([
        post({ id: "1", slug: "a", category: "Engineering" }),
        post({ id: "2", slug: "b", category: "Design & UX" }),
        post({ id: "3", slug: "c", category: "Engineering" }),
      ]),
    ).toEqual(["Design & UX", "Engineering"]);

    expect(
      collectBlogTags([
        post({ id: "1", slug: "a", tags: ["z", "a"] }),
        post({ id: "2", slug: "b", tags: ["b", "a"] }),
      ]),
    ).toEqual(["a", "b", "z"]);
  });
});

describe("applyBlogListFilters", () => {
  const posts = [
    post({
      id: "p1",
      slug: "one",
      authorId: "w1",
      publicationName: "Pub A",
      platform: "x",
      category: "Engineering",
      contentFormat: "thread",
      tags: ["ethiopia"],
      audienceLevel: "technical",
      language: "am",
      readCount: 1200,
      publishedAt: "2026-03-10",
    }),
    post({
      id: "p2",
      slug: "two",
      authorId: "w2",
      publicationName: "Pub B",
      platform: "telegram",
      category: "Design & UX",
      contentFormat: "article",
      tags: ["design"],
      audienceLevel: "practitioner",
      language: "en",
      readCount: 200,
      publishedAt: "2026-01-05",
    }),
  ];

  const nowMs = new Date("2026-03-20T12:00:00.000Z").getTime();

  it("returns all posts when filters are empty", () => {
    expect(applyBlogListFilters(posts, defaultBlogListFilterState(), nowMs)).toHaveLength(2);
  });

  it("OR within sources; AND across dimensions", () => {
    const state = defaultBlogListFilterState();
    state.sources = ["author:w2", "pub:Pub%20A"];
    state.platforms = ["telegram"];
    expect(applyBlogListFilters(posts, state, nowMs).map((p) => p.slug)).toEqual(["two"]);
  });

  it("filters by date preset and custom range", () => {
    const s1 = defaultBlogListFilterState();
    s1.datePreset = "last_month";
    const r1 = applyBlogListFilters(posts, s1, nowMs);
    expect(r1.some((p) => p.slug === "one")).toBe(true);
    expect(r1.some((p) => p.slug === "two")).toBe(false);

    const s2 = defaultBlogListFilterState();
    s2.datePreset = "custom";
    s2.customDateFrom = "2026-01-01";
    s2.customDateTo = "2026-01-31";
    expect(applyBlogListFilters(posts, s2, nowMs).map((p) => p.slug)).toEqual(["two"]);
  });

  it("filters categories, formats, tags, audience, language, engagement", () => {
    const s = defaultBlogListFilterState();
    s.categories = ["Design & UX"];
    s.contentFormats = ["article"];
    s.tags = ["design"];
    s.audienceLevels = ["practitioner"];
    s.languages = ["en"];
    s.engagement = "1k";
    expect(applyBlogListFilters(posts, s, nowMs)).toHaveLength(0);

    const s2 = { ...s, engagement: "any" as const };
    expect(applyBlogListFilters(posts, s2, nowMs).map((p) => p.slug)).toEqual(["two"]);
  });

  it("10k+ engagement keeps only high-read posts", () => {
    const s = defaultBlogListFilterState();
    s.engagement = "10k";
    const hi = posts.map((p) => (p.slug === "one" ? { ...p, readCount: 15_000 } : p));
    expect(applyBlogListFilters(hi, s, nowMs).map((p) => p.slug)).toEqual(["one"]);
    expect(applyBlogListFilters(posts, s, nowMs)).toHaveLength(0);
  });
});

describe("blogFilterActiveCount", () => {
  it("counts active dimensions", () => {
    const s = defaultBlogListFilterState();
    s.sources = ["a", "b"];
    s.platforms = ["x"];
    s.datePreset = "last_week";
    s.categories = ["Engineering"];
    s.contentFormats = ["article"];
    s.tags = ["t"];
    s.audienceLevels = ["general"];
    s.languages = ["en"];
    s.engagement = "1k";
    // 2 + 1 + 1 + 1 + 1 + 1 + 1 + 1 + 1 = 10
    expect(blogFilterActiveCount(s)).toBe(10);
    expect(isBlogFilterStateActive(s)).toBe(true);
  });
});
