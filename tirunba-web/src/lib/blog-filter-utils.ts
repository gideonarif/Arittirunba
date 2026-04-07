/**
 * Blog listing filters — all dimensions combine with **AND**.
 * Within a dimension, multiple selections use **OR** (except engagement & date — see below).
 *
 * | Dimension        | Multi-select? | Logic |
 * |-----------------|---------------|--------|
 * | Source (writer/publication) | Yes | OR — match any selected source |
 * | Platform        | Yes           | OR — match any selected channel |
 * | Date            | Preset or custom range | AND — publishedAt within [start, end] |
 * | Category        | Yes           | OR — match any selected category |
 * | Content format  | Yes           | OR — match any selected format |
 * | Tags            | Yes           | OR — post must have at least one selected tag |
 * | Audience        | Yes           | OR — match any selected level |
 * | Language        | Yes           | OR — match any selected language |
 * | Popularity      | Single tier   | AND — readCount ≥ threshold |
 */

import type {
  AggregatedBlogPost,
  BlogAggregatorPlatform,
  BlogContentFormat,
} from "@/lib/blog-aggregator-data";

export type BlogAudienceLevel = AggregatedBlogPost["audienceLevel"];
export type BlogLanguageCode = AggregatedBlogPost["language"];

export type BlogDatePreset = "all" | "last_week" | "last_month" | "last_year" | "custom";

export type BlogEngagementTier = "any" | "1k" | "10k" | "50k";

export interface BlogListFilterState {
  /** `author:${authorId}` or `pub:${encodeURIComponent(publicationName)}` */
  sources: string[];
  platforms: BlogAggregatorPlatform[];
  datePreset: BlogDatePreset;
  customDateFrom: string;
  customDateTo: string;
  categories: string[];
  contentFormats: BlogContentFormat[];
  tags: string[];
  audienceLevels: BlogAudienceLevel[];
  languages: BlogLanguageCode[];
  engagement: BlogEngagementTier;
}

export interface BlogSourceOption {
  key: string;
  label: string;
  kind: "Writer" | "Publication";
}

export const BLOG_DATE_PRESET_OPTIONS: { value: BlogDatePreset; label: string }[] = [
  { value: "all", label: "All time" },
  { value: "last_week", label: "Last week" },
  { value: "last_month", label: "Last month" },
  { value: "last_year", label: "Last year" },
  { value: "custom", label: "Custom range" },
];

export const BLOG_ENGAGEMENT_OPTIONS: { value: BlogEngagementTier; label: string }[] = [
  { value: "any", label: "Any reach" },
  { value: "1k", label: "1k+ reads" },
  { value: "10k", label: "10k+ reads" },
  { value: "50k", label: "50k+ reads" },
];

export const BLOG_FORMAT_OPTIONS: { value: BlogContentFormat; label: string }[] = [
  { value: "article", label: "Article" },
  { value: "thread", label: "Thread / series" },
  { value: "newsletter", label: "Newsletter" },
  { value: "dispatch", label: "Dispatch / note" },
];

export const BLOG_AUDIENCE_OPTIONS: { value: BlogAudienceLevel; label: string }[] = [
  { value: "general", label: "General" },
  { value: "practitioner", label: "Practitioner" },
  { value: "technical", label: "Technical / advanced" },
];

export const BLOG_LANGUAGE_OPTIONS: { value: BlogLanguageCode; label: string }[] = [
  { value: "en", label: "English" },
  { value: "am", label: "አማርኛ · Amharic" },
];

export function defaultBlogListFilterState(): BlogListFilterState {
  return {
    sources: [],
    platforms: [],
    datePreset: "all",
    customDateFrom: "",
    customDateTo: "",
    categories: [],
    contentFormats: [],
    tags: [],
    audienceLevels: [],
    languages: [],
    engagement: "any",
  };
}

export function buildBlogSourceOptions(posts: AggregatedBlogPost[]): BlogSourceOption[] {
  const authors = new Map<string, string>();
  const pubs = new Set<string>();
  for (const p of posts) {
    authors.set(p.authorId, p.authorName);
    pubs.add(p.publicationName);
  }
  const writerOpts: BlogSourceOption[] = [...authors].map(([id, name]) => ({
    key: `author:${id}`,
    label: name,
    kind: "Writer",
  }));
  const pubOpts: BlogSourceOption[] = [...pubs]
    .sort((a, b) => a.localeCompare(b))
    .map((pub) => ({
      key: `pub:${encodeURIComponent(pub)}`,
      label: pub,
      kind: "Publication",
    }));
  return [...writerOpts, ...pubOpts].sort((a, b) => a.label.localeCompare(b.label));
}

export function collectBlogCategories(posts: AggregatedBlogPost[]): string[] {
  return [...new Set(posts.map((p) => p.category))].sort((a, b) => a.localeCompare(b));
}

export function collectBlogTags(posts: AggregatedBlogPost[]): string[] {
  const s = new Set<string>();
  for (const p of posts) for (const t of p.tags) s.add(t);
  return [...s].sort((a, b) => a.localeCompare(b));
}

function engagementMinReads(tier: BlogEngagementTier): number {
  switch (tier) {
    case "any":
      return 0;
    case "1k":
      return 1000;
    case "10k":
      return 10000;
    case "50k":
      return 50000;
    default:
      return 0;
  }
}

function dateBoundsMs(
  preset: BlogDatePreset,
  customFrom: string,
  customTo: string,
  nowMs: number,
): { start: number | null; end: number | null } {
  if (preset === "all") return { start: null, end: null };
  if (preset === "last_week") return { start: nowMs - 7 * 86_400_000, end: nowMs };
  if (preset === "last_month") return { start: nowMs - 30 * 86_400_000, end: nowMs };
  if (preset === "last_year") return { start: nowMs - 365 * 86_400_000, end: nowMs };
  let start: number | null = null;
  let end: number | null = nowMs;
  if (customFrom.trim()) start = new Date(`${customFrom.trim()}T00:00:00`).getTime();
  if (customTo.trim()) end = new Date(`${customTo.trim()}T23:59:59.999`).getTime();
  return { start, end };
}

function sourceMatches(post: AggregatedBlogPost, key: string): boolean {
  if (key.startsWith("author:")) return post.authorId === key.slice(7);
  if (key.startsWith("pub:")) {
    const name = decodeURIComponent(key.slice(4));
    return post.publicationName === name;
  }
  return false;
}

export function applyBlogListFilters(
  posts: AggregatedBlogPost[],
  state: BlogListFilterState,
  nowMs: number = Date.now(),
): AggregatedBlogPost[] {
  const { start, end } = dateBoundsMs(state.datePreset, state.customDateFrom, state.customDateTo, nowMs);
  const minReads = engagementMinReads(state.engagement);

  return posts.filter((post) => {
    if (state.sources.length > 0 && !state.sources.some((k) => sourceMatches(post, k))) return false;
    if (state.platforms.length > 0 && !state.platforms.includes(post.platform)) return false;
    if (start != null || end != null) {
      const t = new Date(post.publishedAt).getTime();
      if (start != null && t < start) return false;
      if (end != null && t > end) return false;
    }
    if (state.categories.length > 0 && !state.categories.includes(post.category)) return false;
    if (state.contentFormats.length > 0 && !state.contentFormats.includes(post.contentFormat)) return false;
    if (state.tags.length > 0 && !post.tags.some((tg) => state.tags.includes(tg))) return false;
    if (state.audienceLevels.length > 0 && !state.audienceLevels.includes(post.audienceLevel)) return false;
    if (state.languages.length > 0 && !state.languages.includes(post.language)) return false;
    if (minReads > 0 && post.readCount < minReads) return false;
    return true;
  });
}

export function blogFilterActiveCount(state: BlogListFilterState): number {
  let n = 0;
  if (state.sources.length) n += state.sources.length;
  if (state.platforms.length) n += state.platforms.length;
  if (state.datePreset !== "all") n += 1;
  if (state.categories.length) n += state.categories.length;
  if (state.contentFormats.length) n += state.contentFormats.length;
  if (state.tags.length) n += state.tags.length;
  if (state.audienceLevels.length) n += state.audienceLevels.length;
  if (state.languages.length) n += state.languages.length;
  if (state.engagement !== "any") n += 1;
  return n;
}

export function isBlogFilterStateActive(state: BlogListFilterState): boolean {
  return blogFilterActiveCount(state) > 0;
}
