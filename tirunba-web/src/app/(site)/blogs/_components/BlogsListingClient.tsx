"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState, type Dispatch, type SetStateAction } from "react";
import type { AggregatedBlogPost, BlogAggregatorPlatform } from "@/lib/blog-aggregator-data";
import { BLOG_AGGREGATOR_POSTS, blogPlatformLabel } from "@/lib/blog-aggregator-data";
import Checkbox from "@/design-system/checkboxes";
import { FilterAccordion } from "@/design-system/patterns";
import { ShopHeroSearch } from "@/design-system/search";
import {
  applyBlogListFilters,
  BLOG_AUDIENCE_OPTIONS,
  BLOG_DATE_PRESET_OPTIONS,
  BLOG_ENGAGEMENT_OPTIONS,
  BLOG_FORMAT_OPTIONS,
  BLOG_LANGUAGE_OPTIONS,
  buildBlogSourceOptions,
  collectBlogCategories,
  collectBlogTags,
  defaultBlogListFilterState,
  type BlogListFilterState,
  type BlogSourceOption,
} from "@/lib/blog-filter-utils";
import BlogListingCard from "./BlogListingCard";
import { loadBlogLibraryIdSet, persistBlogLibraryIds } from "@/lib/blog-library-storage";

const HERO_GRADIENT =
  "linear-gradient(162.08deg, rgb(56, 134, 56) 8.49%, rgb(47, 131, 128) 54.15%, rgb(63, 168, 190) 91.51%)";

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
  const sourceOpts = buildBlogSourceOptions(BLOG_AGGREGATOR_POSTS);
  for (const key of state.sources) {
    const opt = sourceOpts.find((o) => o.key === key);
    chips.push({
      key: `src-${key}`,
      label: opt ? `${opt.label} · ${opt.kind}` : key,
      onRemove: () => setState((prev) => ({ ...prev, sources: prev.sources.filter((k) => k !== key) })),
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
  sourceOptions,
  categories,
  tags,
}: {
  state: BlogListFilterState;
  onChange: (next: BlogListFilterState) => void;
  sourceOptions: BlogSourceOption[];
  categories: string[];
  tags: string[];
}) {
  const platforms: BlogAggregatorPlatform[] = ["medium", "telegram", "x", "threads", "substack"];

  return (
    <div className="flex flex-col gap-4" data-name="BlogFiltersPanel">
      <FilterAccordion title="Source" defaultOpen compact>
        <p className="mb-2 text-[12px] leading-relaxed text-[#5b7575]">Writers, publications, and channels — match <strong>any</strong> selection.</p>
        <div className="max-h-48 overflow-y-auto pr-1">
          {sourceOptions.map((opt) =>
            filterRow(
              `blog-src-${opt.key}`,
              state.sources.includes(opt.key),
              (v) =>
                onChange({
                  ...state,
                  sources: v
                    ? [...new Set([...state.sources, opt.key])]
                    : state.sources.filter((k) => k !== opt.key),
                }),
              opt.label,
              opt.kind,
            ),
          )}
        </div>
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-[#5b7575]">Channel</p>
        <div className="mt-1 flex flex-col gap-0.5">
          {platforms.map((p) =>
            filterRow(
              `blog-plat-${p}`,
              state.platforms.includes(p),
              (v) =>
                onChange({
                  ...state,
                  platforms: v
                    ? [...new Set([...state.platforms, p])]
                    : state.platforms.filter((x) => x !== p),
                }),
              blogPlatformLabel(p),
            ),
          )}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Published" defaultOpen compact>
        <div className="flex flex-wrap gap-2 pt-1">
          {BLOG_DATE_PRESET_OPTIONS.map(({ value, label }) => (
            <PresetButton
              key={value}
              active={state.datePreset === value}
              label={label}
              onClick={() => onChange({ ...state, datePreset: value })}
            />
          ))}
        </div>
        {state.datePreset === "custom" && (
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[#5b7575]">From</span>
              <input
                type="date"
                value={state.customDateFrom}
                onChange={(e) => onChange({ ...state, customDateFrom: e.target.value })}
                className="h-10 rounded-[8px] border border-[#e7e7e7] bg-white px-3 text-[13px] text-[#012730] outline-none focus:border-[#50ac40]"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[#5b7575]">To</span>
              <input
                type="date"
                value={state.customDateTo}
                onChange={(e) => onChange({ ...state, customDateTo: e.target.value })}
                className="h-10 rounded-[8px] border border-[#e7e7e7] bg-white px-3 text-[13px] text-[#012730] outline-none focus:border-[#50ac40]"
              />
            </label>
          </div>
        )}
      </FilterAccordion>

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

  const sourceOptions = useMemo(() => buildBlogSourceOptions(BLOG_AGGREGATOR_POSTS), []);
  const categories = useMemo(() => collectBlogCategories(BLOG_AGGREGATOR_POSTS), []);
  const tags = useMemo(() => collectBlogTags(BLOG_AGGREGATOR_POSTS), []);

  const filtered = useMemo(() => applyBlogListFilters(baseSorted, state), [baseSorted, state]);

  const displayed = useMemo(() => filtered.filter((p) => matchesBlogSearch(p, keyword)), [filtered, keyword]);

  const titleSuggestions = useMemo(() => BLOG_AGGREGATOR_POSTS.map((p) => p.title), []);

  const chips = useMemo(
    () => buildChips(state, setState, keyword, setKeyword),
    [state, keyword],
  );

  function clearAll() {
    setState(defaultBlogListFilterState());
    setKeyword("");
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
      </section>

      {/* Sticky: active filters + counts (search lives only in hero) */}
      <section
        className="sticky top-[var(--site-service-sticky-stack-height)] z-20 border-b border-[var(--color-stroke)] bg-[var(--color-bg-2)]/95 px-4 py-2 backdrop-blur-sm sm:px-6 lg:px-12 xl:px-[100px]"
        aria-label="Active blog filters"
      >
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-4 gap-y-2">
          <p className="min-w-0 max-w-full text-[12px] text-[var(--color-text-sub)] lg:max-w-[55%]">
            <span className="font-medium text-[var(--color-text-bold)]">Tip:</span> use the search in the banner above — this bar shows your active filters only.
          </p>

          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            <span className="shrink-0 text-[12px] font-semibold text-[var(--color-text-bold)]">Active filters</span>
            {chips.length === 0 ? (
              <span className="min-w-0 text-[12px] text-[var(--color-text-sub)]">None — showing all {baseSorted.length} posts</span>
            ) : (
              chips.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={c.onRemove}
                  aria-label={`Remove filter: ${c.label}`}
                  className="group inline-flex max-w-full items-center gap-1 rounded-full border border-[#50ac40]/40 bg-white py-1 pl-2.5 pr-1 text-left text-[11px] font-medium text-[#012730] shadow-sm hover:bg-[#50ac40]/8"
                >
                  <span className="truncate">{c.label}</span>
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full text-[#5b7575] group-hover:bg-[#f2f2f2] group-hover:text-[#012730]" aria-hidden>
                    ×
                  </span>
                </button>
              ))
            )}
          </div>

          <p className="shrink-0 text-[12px] text-[var(--color-text-sub)]">
            <span className="font-semibold text-[var(--color-text-bold)]">{displayed.length}</span> of {baseSorted.length} posts
            {keyword.trim() ? (
              <span className="text-[#5b7575]">
                {" "}
                (after search & filters)
              </span>
            ) : null}
          </p>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={clearAll}
              disabled={chips.length === 0 && !keyword.trim()}
              className="whitespace-nowrap text-[13px] font-semibold text-[var(--color-primary)] hover:underline disabled:cursor-not-allowed disabled:opacity-40 disabled:no-underline"
            >
              Clear all
            </button>
            <button
              type="button"
              className="whitespace-nowrap rounded-full border border-[var(--color-stroke)] bg-[var(--background)] px-3 py-1.5 text-[12px] font-semibold text-[var(--color-text-bold)] lg:hidden"
              onClick={() => setMobileFiltersOpen((o) => !o)}
              aria-expanded={mobileFiltersOpen}
            >
              {mobileFiltersOpen ? "Hide" : "Edit"} filters
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto flex min-w-0 max-w-[1320px] flex-col gap-6 bg-[var(--color-bg-2)] px-4 py-8 sm:px-6 lg:flex-row lg:items-start lg:gap-8 lg:px-12 xl:px-[100px]">
        {/* Left: filter rail — sticky below global chrome (matches shop/jobs pattern) */}
        <div
          className={`order-1 max-lg:basis-auto shrink-0 grow-0 basis-[220px] lg:order-1 lg:block lg:basis-[240px] ${
            mobileFiltersOpen ? "block w-full" : "hidden"
          } lg:!block lg:w-[240px] lg:min-w-[240px] lg:max-w-[240px]`}
        >
          <div
            className="mx-auto w-full max-w-full min-w-0 lg:mx-0 lg:max-w-[240px] lg:sticky lg:top-[calc(var(--site-service-sticky-stack-height)+var(--blogs-active-filters-bar-height)+12px)] lg:z-[5] lg:max-h-[calc(100dvh-var(--site-service-sticky-stack-height)-var(--blogs-active-filters-bar-height)-28px)] lg:self-start lg:overflow-y-auto lg:overscroll-contain lg:pr-1"
            aria-label="Blog filters"
          >
            <FiltersPanel
              state={state}
              onChange={setState}
              sourceOptions={sourceOptions}
              categories={categories}
              tags={tags}
            />
          </div>
        </div>

        {/* Main column — single list of horizontal cards */}
        <div
          className={`min-w-0 flex-1 basis-0 lg:order-2 lg:min-w-0 ${mobileFiltersOpen ? "order-2" : "order-1"}`}
        >
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-[17px] font-semibold text-[var(--color-text-bold)] sm:text-[18px]">Articles</h2>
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
            <ul className="flex flex-col gap-3" role="list">
              {displayed.map((post: AggregatedBlogPost) => (
                <li key={post.id} className="min-w-0">
                  <BlogListingCard
                    post={post}
                    inLibrary={libraryIds.has(post.id)}
                    onToggleLibrary={handleToggleLibrary}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
