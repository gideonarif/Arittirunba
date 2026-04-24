"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState, type Dispatch, type SetStateAction } from "react";
import type { AggregatedBlogPost, BlogAggregatorPlatform } from "@/lib/blog-aggregator-data";
import { BLOG_AGGREGATOR_POSTS, blogPlatformLabel } from "@/lib/blog-aggregator-data";
import Checkbox from "@/design-system/checkboxes";
import Dropdown, { type DropdownOption } from "@/design-system/dropdowns";
import { FilterAccordion, FilterToolbarSection } from "@/design-system/patterns";
import { ShopHeroSearch } from "@/design-system/search";
import {
  applyBlogListFilters,
  BLOG_AUDIENCE_OPTIONS,
  BLOG_DATE_PRESET_OPTIONS,
  BLOG_ENGAGEMENT_OPTIONS,
  BLOG_FORMAT_OPTIONS,
  BLOG_LANGUAGE_OPTIONS,
  collectBlogCategories,
  collectBlogTags,
  defaultBlogListFilterState,
  type BlogListFilterState,
} from "@/lib/blog-filter-utils";
import BlogListingCard from "./BlogListingCard";
import { loadBlogLibraryIdSet, persistBlogLibraryIds } from "@/lib/blog-library-storage";

const HERO_GRADIENT =
  "linear-gradient(162.08deg, rgb(56, 134, 56) 8.49%, rgb(47, 131, 128) 54.15%, rgb(63, 168, 190) 91.51%)";
const TOOLBAR_DROPDOWN_STROKE = "border-[#f2f2f2]";

function matchesBlogSearch(post: AggregatedBlogPost, raw: string): boolean {
  const q = raw.trim().toLowerCase();
  if (!q) return true;
  const hay = [
    post.title,
    post.excerpt,
    post.authorName,
    post.publicationName,
    post.category,
    ...post.tags,
    blogPlatformLabel(post.platform),
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

function filterRow(
  id: string,
  checked: boolean,
  onToggle: (v: boolean) => void,
  label: string,
  hint?: string,
) {
  return (
    <div key={id} className="flex items-start gap-3 py-2">
      <Checkbox id={id} checked={checked} onChange={onToggle} className="mt-0.5 shrink-0" />
      <div className="min-w-0 flex-1">
        <button
          type="button"
          className="block w-full text-left text-[13px] font-normal leading-snug text-[#5b7575] hover:text-[#012730]"
          onClick={() => onToggle(!checked)}
        >
          {label}
        </button>
        {hint ? <p className="mt-0.5 text-[11px] text-[#5b7575]/80">{hint}</p> : null}
      </div>
    </div>
  );
}

function PresetButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors ${
        active
          ? "border-[#50ac40] bg-[#50ac40]/10 text-[#012730]"
          : "border-[#e7e7e7] bg-white text-[#5b7575] hover:border-[#50ac40]/40"
      }`}
    >
      {label}
    </button>
  );
}

type Chip = { key: string; label: string; onRemove: () => void };

function buildChips(
  state: BlogListFilterState,
  setState: Dispatch<SetStateAction<BlogListFilterState>>,
  searchQuery: string,
  setSearchQuery: (v: string) => void,
): Chip[] {
  const chips: Chip[] = [];
  const sq = searchQuery.trim();
  if (sq) {
    chips.push({
      key: "search",
      label: `Search · ${sq}`,
      onRemove: () => setSearchQuery(""),
    });
  }
  for (const p of state.platforms) {
    chips.push({
      key: `plat-${p}`,
      label: blogPlatformLabel(p),
      onRemove: () => setState((prev) => ({ ...prev, platforms: prev.platforms.filter((x) => x !== p) })),
    });
  }
  if (state.datePreset !== "all") {
    const presetLabel =
      BLOG_DATE_PRESET_OPTIONS.find((o) => o.value === state.datePreset)?.label ?? state.datePreset;
    chips.push({
      key: "date",
      label:
        state.datePreset === "custom" && (state.customDateFrom || state.customDateTo)
          ? `Date · ${state.customDateFrom || "…"} – ${state.customDateTo || "…"}`
          : `Date · ${presetLabel}`,
      onRemove: () =>
        setState((prev) => ({
          ...prev,
          datePreset: "all",
          customDateFrom: "",
          customDateTo: "",
        })),
    });
  }
  for (const c of state.categories) {
    chips.push({
      key: `cat-${c}`,
      label: `Topic · ${c}`,
      onRemove: () => setState((prev) => ({ ...prev, categories: prev.categories.filter((x) => x !== c) })),
    });
  }
  for (const f of state.contentFormats) {
    const lab = BLOG_FORMAT_OPTIONS.find((o) => o.value === f)?.label ?? f;
    chips.push({
      key: `fmt-${f}`,
      label: `Format · ${lab}`,
      onRemove: () => setState((prev) => ({ ...prev, contentFormats: prev.contentFormats.filter((x) => x !== f) })),
    });
  }
  for (const t of state.tags) {
    chips.push({
      key: `tag-${t}`,
      label: `Tag · ${t}`,
      onRemove: () => setState((prev) => ({ ...prev, tags: prev.tags.filter((x) => x !== t) })),
    });
  }
  for (const a of state.audienceLevels) {
    const lab = BLOG_AUDIENCE_OPTIONS.find((o) => o.value === a)?.label ?? a;
    chips.push({
      key: `aud-${a}`,
      label: `Audience · ${lab}`,
      onRemove: () => setState((prev) => ({ ...prev, audienceLevels: prev.audienceLevels.filter((x) => x !== a) })),
    });
  }
  for (const lang of state.languages) {
    const lab = BLOG_LANGUAGE_OPTIONS.find((o) => o.value === lang)?.label ?? lang;
    chips.push({
      key: `lang-${lang}`,
      label: `Language · ${lab}`,
      onRemove: () => setState((prev) => ({ ...prev, languages: prev.languages.filter((x) => x !== lang) })),
    });
  }
  if (state.engagement !== "any") {
    const lab = BLOG_ENGAGEMENT_OPTIONS.find((o) => o.value === state.engagement)?.label;
    chips.push({
      key: "reach",
      label: `Reach · ${lab}`,
      onRemove: () => setState((prev) => ({ ...prev, engagement: "any" })),
    });
  }
  return chips;
}

function FiltersPanel({
  state,
  onChange,
  categories,
  tags,
}: {
  state: BlogListFilterState;
  onChange: (next: BlogListFilterState) => void;
  categories: string[];
  tags: string[];
}) {
  const channels: { id: BlogAggregatorPlatform; label: string }[] = [
    { id: "telegram", label: "Telegram" },
    { id: "x", label: "X (Twitter)" },
    { id: "medium", label: "Medium" },
  ];

  return (
    <div className="flex flex-col gap-4" data-name="BlogFiltersPanel">
      <details className="rounded-[12px] border border-[#e7e7e7] bg-white p-3">
        <summary className="cursor-pointer list-none text-[13px] font-semibold text-[#012730]">
          Channels
        </summary>
        <div className="mt-2 flex flex-col gap-0.5">
          {channels.map((channel) =>
            filterRow(
              `blog-channel-${channel.id}`,
              state.platforms.includes(channel.id),
              (v) =>
                onChange({
                  ...state,
                  platforms: v
                    ? [...new Set([...state.platforms, channel.id])]
                    : state.platforms.filter((p) => p !== channel.id),
                }),
              channel.label,
            ),
          )}
        </div>
      </details>

      <FilterAccordion title="Topic" defaultOpen compact>
        <div className="flex flex-col gap-0.5 pt-1">
          {categories.map((cat) =>
            filterRow(
              `blog-cat-${cat}`,
              state.categories.includes(cat),
              (v) =>
                onChange({
                  ...state,
                  categories: v ? [...state.categories, cat] : state.categories.filter((c) => c !== cat),
                }),
              cat,
            ),
          )}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Format" defaultOpen compact>
        <div className="flex flex-col gap-0.5 pt-1">
          {BLOG_FORMAT_OPTIONS.map(({ value, label }) =>
            filterRow(
              `blog-fmt-${value}`,
              state.contentFormats.includes(value),
              (v) =>
                onChange({
                  ...state,
                  contentFormats: v ? [...state.contentFormats, value] : state.contentFormats.filter((x) => x !== value),
                }),
              label,
            ),
          )}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Tags" defaultOpen={false} compact>
        <div className="flex flex-col gap-0.5 pt-1">
          {tags.map((tag) =>
            filterRow(
              `blog-tag-${tag}`,
              state.tags.includes(tag),
              (v) => onChange({ ...state, tags: v ? [...state.tags, tag] : state.tags.filter((t) => t !== tag) }),
              `#${tag}`,
              "Match posts with this keyword",
            ),
          )}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Reach & reading" defaultOpen={false} compact>
        <p className="mb-2 text-[12px] text-[#5b7575]">Popularity is minimum reads; audience and language match <strong>any</strong> ticked option.</p>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#5b7575]">Minimum reads</p>
        <div className="mb-3 mt-1 flex flex-wrap gap-2">
          {BLOG_ENGAGEMENT_OPTIONS.map(({ value, label }) => (
            <PresetButton
              key={value}
              active={state.engagement === value}
              label={label}
              onClick={() => onChange({ ...state, engagement: value })}
            />
          ))}
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#5b7575]">Audience</p>
        <div className="mb-3 mt-1 flex flex-col gap-0.5">
          {BLOG_AUDIENCE_OPTIONS.map(({ value, label }) =>
            filterRow(
              `blog-aud-${value}`,
              state.audienceLevels.includes(value),
              (v) =>
                onChange({
                  ...state,
                  audienceLevels: v
                    ? [...state.audienceLevels, value]
                    : state.audienceLevels.filter((x) => x !== value),
                }),
              label,
            ),
          )}
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#5b7575]">Language / region</p>
        <div className="mt-1 flex flex-col gap-0.5">
          {BLOG_LANGUAGE_OPTIONS.map(({ value, label }) =>
            filterRow(
              `blog-lang-${value}`,
              state.languages.includes(value),
              (v) =>
                onChange({
                  ...state,
                  languages: v ? [...state.languages, value] : state.languages.filter((x) => x !== value),
                }),
              label,
            ),
          )}
        </div>
      </FilterAccordion>
    </div>
  );
}

export default function BlogsListingClient() {
  const router = useRouter();
  const [state, setState] = useState<BlogListFilterState>(() => defaultBlogListFilterState());
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [libraryIds, setLibraryIds] = useState<Set<string>>(new Set());
  const [quickFilter, setQuickFilter] = useState<"all" | "today" | "podcasts" | "case-studies" | "ebooks">("all");

  useEffect(() => {
    setLibraryIds(loadBlogLibraryIdSet());
  }, []);

  const handleToggleLibrary = useCallback((postId: string) => {
    setLibraryIds((prev) => {
      const next = new Set(prev);
      if (next.has(postId)) next.delete(postId);
      else next.add(postId);
      persistBlogLibraryIds(next);
      return next;
    });
  }, []);

  const baseSorted = useMemo(
    () => [...BLOG_AGGREGATOR_POSTS].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()),
    [],
  );

  const categories = useMemo(() => collectBlogCategories(BLOG_AGGREGATOR_POSTS), []);
  const tags = useMemo(() => collectBlogTags(BLOG_AGGREGATOR_POSTS), []);

  const filtered = useMemo(() => applyBlogListFilters(baseSorted, state), [baseSorted, state]);

  const quickFiltered = useMemo(() => {
    if (quickFilter === "all") return filtered;
    const today = new Date().toISOString().slice(0, 10);
    return filtered.filter((post) => {
      if (quickFilter === "today") {
        return post.publishedAt.slice(0, 10) === today;
      }
      if (quickFilter === "podcasts") {
        const hay = `${post.category} ${post.contentFormat} ${post.tags.join(" ")}`.toLowerCase();
        return hay.includes("podcast") || hay.includes("audio");
      }
      if (quickFilter === "case-studies") {
        const hay = `${post.category} ${post.contentFormat} ${post.tags.join(" ")}`.toLowerCase();
        return hay.includes("case study") || hay.includes("case-study");
      }
      const hay = `${post.category} ${post.contentFormat} ${post.tags.join(" ")}`.toLowerCase();
      return hay.includes("ebook") || hay.includes("e-book");
    });
  }, [filtered, quickFilter]);

  const displayed = useMemo(() => quickFiltered.filter((p) => matchesBlogSearch(p, keyword)), [quickFiltered, keyword]);
  const creatorCards = useMemo(() => {
    const map = new Map<
      string,
      { authorId: string; authorName: string; platforms: BlogAggregatorPlatform[]; publicationName: string; count: number }
    >();
    for (const post of displayed) {
      if (!map.has(post.authorId)) {
        map.set(post.authorId, {
          authorId: post.authorId,
          authorName: post.authorName,
          platforms: [post.platform],
          publicationName: post.publicationName,
          count: 0,
        });
      }
      const existing = map.get(post.authorId)!;
      if (!existing.platforms.includes(post.platform)) {
        existing.platforms.push(post.platform);
      }
      map.get(post.authorId)!.count += 1;
    }
    return [...map.values()].sort((a, b) => b.count - a.count);
  }, [displayed]);

  const titleSuggestions = useMemo(() => BLOG_AGGREGATOR_POSTS.map((p) => p.title), []);

  const chips = useMemo(
    () => buildChips(state, setState, keyword, setKeyword),
    [state, keyword],
  );

  const quickTabs = [
    { id: "all", label: "All" },
    { id: "today", label: "Today" },
    { id: "podcasts", label: "Podcasts" },
    { id: "case-studies", label: "Case studies" },
    { id: "ebooks", label: "E-books" },
  ] as const;

  const selectedSource = useMemo(() => {
    if (state.platforms.length !== 1) return "all-events";
    return state.platforms[0];
  }, [state.platforms]);
  const dateDropdownOptions: DropdownOption[] = useMemo(
    () => [
      { value: "all", label: "Any time" },
      { value: "custom", label: "Past 24 hours" },
      { value: "last_week", label: "This week" },
      { value: "last_month", label: "This month" },
      { value: "last_year", label: "This year" },
    ],
    [],
  );
  const sourceDropdownOptions: DropdownOption[] = useMemo(
    () => [
      { value: "all-events", label: "All events" },
      { value: "telegram", label: "Telegram" },
      { value: "x", label: "X" },
      { value: "medium", label: "Medium" },
    ],
    [],
  );

  function clearAll() {
    setState(defaultBlogListFilterState());
    setKeyword("");
  }

  function setDateRange(value: string) {
    if (value === "all") {
      setState((prev) => ({ ...prev, datePreset: "all", customDateFrom: "", customDateTo: "" }));
      return;
    }
    if (value === "last_week") {
      setState((prev) => ({ ...prev, datePreset: "last_week", customDateFrom: "", customDateTo: "" }));
      return;
    }
    if (value === "last_month") {
      setState((prev) => ({ ...prev, datePreset: "last_month", customDateFrom: "", customDateTo: "" }));
      return;
    }
    if (value === "last_year") {
      setState((prev) => ({ ...prev, datePreset: "last_year", customDateFrom: "", customDateTo: "" }));
      return;
    }
    const now = new Date();
    const from = new Date(now);
    from.setDate(now.getDate() - 1);
    const fromIso = from.toISOString().slice(0, 10);
    const toIso = now.toISOString().slice(0, 10);
    setState((prev) => ({ ...prev, datePreset: "custom", customDateFrom: fromIso, customDateTo: toIso }));
  }

  function setSource(value: string) {
    if (value === "all-events") {
      setState((prev) => ({ ...prev, platforms: [] }));
      return;
    }
    setState((prev) => ({ ...prev, platforms: [value as BlogAggregatorPlatform] }));
  }

  return (
    <>
      {/* Hero + search — matches Jobs marketplace pattern */}
      <section className="bg-white px-4 pb-6 pt-7 sm:px-6 lg:px-12 xl:px-[100px]">
        <div
          className="mx-auto max-w-[1320px] overflow-hidden rounded-[20px] px-4 pb-6 pt-8 shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.1)] sm:px-8"
          style={{ backgroundImage: HERO_GRADIENT }}
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-4">
            <div className="flex min-w-0 flex-1 flex-col gap-2 lg:max-w-xl">
              <p className="text-[12px] font-bold uppercase leading-[18px] tracking-[1.2px] text-white/80">Blog library</p>
              <h1 className="text-[26px] font-bold leading-tight text-white sm:text-[28px] sm:leading-[38.5px]">
                Discover articles worth saving
              </h1>
              <p className="max-w-[530px] text-[15px] font-normal leading-relaxed text-white/85">
                Search from this banner, refine with the sticky filters strip, and add posts to your library from each card.
              </p>
            </div>
            <div className="w-full min-w-0 flex-1 lg:max-w-xl">
              <ShopHeroSearch
                variant="marketplace"
                showImageSearch={false}
                searchButtonLabel="Search blogs"
                inputAriaLabel="Blog title, author, or keyword"
                placeholder="Try design, Helina, Medium…"
                options={titleSuggestions}
                value={keyword}
                onChange={setKeyword}
                onSearch={() => {}}
                onSelect={(title) => {
                  const post = BLOG_AGGREGATOR_POSTS.find((p) => p.title === title);
                  if (post) router.push(`/blogs/${post.slug}`);
                }}
                className="w-full"
              />
            </div>
          </div>
        </div>
        <FilterToolbarSection className="mt-4 rounded-[14px] border border-[#f2f2f2] !px-3 !py-3 sm:!px-4" aria-label="Filter blogs">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-4">
            <div className="relative">
              <div className="flex min-w-0 items-center gap-2 overflow-x-auto whitespace-nowrap pe-8 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {quickTabs.map((tab) => {
                  const active = quickFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setQuickFilter(tab.id)}
                      className={`inline-flex h-[37px] shrink-0 items-center justify-center rounded-full px-5 text-[13px] font-medium leading-[19.5px] transition-colors ${
                        active
                          ? "bg-[#50ac40] text-white"
                          : "border border-solid border-[#e7e7e7] bg-[#f9f9f9] text-[#5b7575] hover:border-[#50ac40] hover:text-[#50ac40]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
            </div>
            <div className="relative">
              <div className="flex w-full max-w-full flex-row items-start justify-start gap-3 overflow-x-auto whitespace-nowrap pb-0.5 pe-8 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <div className="w-[min(100%,220px)] min-w-[168px] shrink-0">
                  <Dropdown
                    variant="single"
                    label="Date range"
                    placeholder="Any time"
                    options={dateDropdownOptions}
                    value={state.datePreset}
                    onChange={setDateRange}
                    closedBorderClassName={TOOLBAR_DROPDOWN_STROKE}
                    className="w-full max-w-none min-w-0"
                  />
                </div>
                <div className="w-[min(100%,220px)] min-w-[168px] shrink-0">
                  <Dropdown
                    variant="single"
                    label="Source"
                    placeholder="All events"
                    options={sourceDropdownOptions}
                    value={selectedSource}
                    onChange={setSource}
                    closedBorderClassName={TOOLBAR_DROPDOWN_STROKE}
                    className="w-full max-w-none min-w-0"
                  />
                </div>
              </div>
              <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
            </div>
          </div>
        </FilterToolbarSection>
      </section>

      <div className="mx-auto flex min-w-0 max-w-[1320px] flex-col gap-5 bg-[var(--color-bg-2)] px-4 py-6 sm:gap-6 sm:px-6 sm:py-8 lg:flex-row lg:items-start lg:gap-8 lg:px-12 xl:px-[100px]">
        {/* Left: filter rail — sticky below global chrome (matches shop/jobs pattern) */}
        <div
          className={`order-1 max-lg:basis-auto shrink-0 grow-0 basis-[220px] lg:order-1 lg:block lg:basis-[240px] ${
            mobileFiltersOpen ? "block w-full" : "hidden"
          } lg:!block lg:w-[240px] lg:min-w-[240px] lg:max-w-[240px]`}
        >
          <div
            className="mx-auto w-full max-w-full min-w-0 lg:mx-0 lg:max-w-[240px] lg:sticky lg:top-[calc(var(--site-service-sticky-stack-height)+12px)] lg:z-[5]"
            aria-label="Blog filters"
          >
            <FiltersPanel
              state={state}
              onChange={setState}
              categories={categories}
              tags={tags}
            />
          </div>
        </div>

        {/* Main column — single list of horizontal cards */}
        <div
          className={`min-w-0 flex-1 basis-0 lg:order-2 lg:min-w-0 ${mobileFiltersOpen ? "order-2" : "order-1"}`}
        >
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {chips.length === 0 ? (
              <p className="text-[12px] text-[#5b7575]">
                Showing all <span className="font-semibold text-[#012730]">{baseSorted.length}</span> posts
              </p>
            ) : (
              chips.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={c.onRemove}
                  className="inline-flex items-center gap-1 rounded-full border border-[#50ac40]/40 bg-white px-2.5 py-1 text-[11px] font-medium text-[#012730]"
                  aria-label={`Remove filter: ${c.label}`}
                >
                  <span>{c.label}</span>
                  <span aria-hidden>×</span>
                </button>
              ))
            )}
            <button
              type="button"
              onClick={clearAll}
              disabled={chips.length === 0 && !keyword.trim()}
              className="ml-auto text-[12px] font-semibold text-[#388638] disabled:opacity-40"
            >
              Clear all
            </button>
            <button
              type="button"
              className="rounded-full border border-[var(--color-stroke)] bg-[var(--background)] px-3 py-1.5 text-[12px] font-semibold text-[var(--color-text-bold)] lg:hidden"
              onClick={() => setMobileFiltersOpen((o) => !o)}
              aria-expanded={mobileFiltersOpen}
            >
              {mobileFiltersOpen ? "Hide" : "Edit"} filters
            </button>
          </div>
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-[17px] font-semibold text-[var(--color-text-bold)] sm:text-[18px]">Featured creators</h2>
          </div>

          {filtered.length === 0 ? (
            <p className="rounded-[16px] border border-[var(--color-stroke)] bg-[var(--background)] px-6 py-12 text-center text-[15px] text-[var(--color-text-sub)]">
              Nothing matches these filters. Try removing one or{" "}
              <button type="button" className="font-semibold text-[#50ac40] underline-offset-2 hover:underline" onClick={clearAll}>
                clear all
              </button>
              .
            </p>
          ) : displayed.length === 0 ? (
            <p className="rounded-[16px] border border-[var(--color-stroke)] bg-[var(--background)] px-6 py-12 text-center text-[15px] text-[var(--color-text-sub)]">
              No posts match &ldquo;{keyword.trim()}&rdquo;. Try a different keyword or{" "}
              <button type="button" className="font-semibold text-[#50ac40] underline-offset-2 hover:underline" onClick={() => setKeyword("")}>
                clear search
              </button>
              .
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {creatorCards.map((provider) => (
                <button
                  key={provider.authorId}
                  type="button"
                  onClick={() => router.push(`/blogs/creator/${provider.authorId}`)}
                  className="rounded-[16px] border border-[var(--color-stroke)] bg-white p-3 text-left transition-colors hover:border-[#50ac40] sm:p-4"
                  aria-label={`Open ${provider.authorName} creator profile`}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-full border border-[#e7e7e7]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://picsum.photos/seed/${encodeURIComponent(`creator-${provider.authorId}`)}/96/96`}
                        alt={provider.authorName}
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] font-semibold text-[var(--color-text-bold)]">{provider.authorName}</p>
                      <p className="text-[13px] text-[var(--color-text-sub)]">
                        {provider.platforms.map((p) => blogPlatformLabel(p)).join(" · ")}
                      </p>
                      <p className="mt-2 text-[12px] text-[var(--color-text-sub)]">{provider.count} posts match current filters</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
