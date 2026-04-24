"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import Checkbox from "@/design-system/checkboxes";
import Dropdown, { type DropdownOption } from "@/design-system/dropdowns";
import { FilterAccordion, FilterToolbarSection } from "@/design-system/patterns";
import { ShopHeroSearch } from "@/design-system/search";
import {
  PODCAST_AGGREGATOR_EPISODES,
  podcastPlatformLabel,
  type PodcastAggregatorPlatform,
} from "@/lib/podcast-aggregator-data";

const HERO_GRADIENT =
  "linear-gradient(162.08deg, rgb(56, 134, 56) 8.49%, rgb(47, 131, 128) 54.15%, rgb(63, 168, 190) 91.51%)";
const TOOLBAR_DROPDOWN_STROKE = "border-[#f2f2f2]";

type QuickFilter = "all" | "today" | "interviews" | "panels" | "amharic";

function matchesSearch(raw: string, fields: string[]) {
  const q = raw.trim().toLowerCase();
  if (!q) return true;
  return fields.join(" ").toLowerCase().includes(q);
}

export default function PodcastsListingClient() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [quickFilter, setQuickFilter] = useState<QuickFilter>("all");
  const [platforms, setPlatforms] = useState<PodcastAggregatorPlatform[]>([]);
  const [topics, setTopics] = useState<string[]>([]);
  const [languages, setLanguages] = useState<Array<"EN" | "AM">>([]);

  const titleSuggestions = useMemo(() => PODCAST_AGGREGATOR_EPISODES.map((p) => p.title), []);

  const filtered = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return PODCAST_AGGREGATOR_EPISODES.filter((ep) => {
      if (platforms.length && !platforms.includes(ep.platform)) return false;
      if (topics.length && !topics.includes(ep.category)) return false;
      if (languages.length && !languages.includes(ep.language)) return false;
      if (
        !matchesSearch(keyword, [
          ep.title,
          ep.excerpt,
          ep.authorName,
          ep.publicationName,
          ep.category,
          ...ep.tags,
          podcastPlatformLabel(ep.platform),
        ])
      )
        return false;
      if (quickFilter === "today") return ep.publishedAt === today;
      if (quickFilter === "interviews") return ep.contentFormat === "interview";
      if (quickFilter === "panels") return ep.contentFormat === "panel";
      if (quickFilter === "amharic") return ep.language === "AM";
      return true;
    });
  }, [keyword, languages, platforms, quickFilter, topics]);

  const creatorCards = useMemo(() => {
    const map = new Map<string, { authorId: string; authorName: string; platforms: PodcastAggregatorPlatform[]; count: number }>();
    for (const ep of filtered) {
      if (!map.has(ep.authorId)) {
        map.set(ep.authorId, { authorId: ep.authorId, authorName: ep.authorName, platforms: [ep.platform], count: 0 });
      }
      const row = map.get(ep.authorId)!;
      if (!row.platforms.includes(ep.platform)) row.platforms.push(ep.platform);
      row.count += 1;
    }
    return [...map.values()].sort((a, b) => b.count - a.count);
  }, [filtered]);

  const quickTabs: Array<{ id: QuickFilter; label: string }> = [
    { id: "all", label: "All" },
    { id: "today", label: "Today" },
    { id: "interviews", label: "Interviews" },
    { id: "panels", label: "Panels" },
    { id: "amharic", label: "Amharic" },
  ];

  const sourceDropdownOptions: DropdownOption[] = [
    { value: "all-events", label: "All events" },
    { value: "spotify", label: "Spotify" },
    { value: "apple", label: "Apple Podcasts" },
    { value: "youtube", label: "YouTube" },
  ];
  const selectedSource = platforms.length === 1 ? platforms[0] : "all-events";

  return (
    <>
      <section className="bg-white px-4 pb-6 pt-7 sm:px-6 lg:px-12 xl:px-[100px]">
        <div
          className="mx-auto max-w-[1320px] overflow-hidden rounded-[20px] px-4 pb-6 pt-8 shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.1)] sm:px-8"
          style={{ backgroundImage: HERO_GRADIENT }}
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-4">
            <div className="flex min-w-0 flex-1 flex-col gap-2 lg:max-w-xl">
              <p className="text-[12px] font-bold uppercase leading-[18px] tracking-[1.2px] text-white/80">Podcast library</p>
              <h1 className="text-[26px] font-bold leading-tight text-white sm:text-[28px] sm:leading-[38.5px]">Discover voices worth following</h1>
              <p className="max-w-[530px] text-[15px] font-normal leading-relaxed text-white/85">
                Search from this banner, refine with the sticky filters strip, and open creator profiles from each card.
              </p>
            </div>
            <div className="w-full min-w-0 flex-1 lg:max-w-xl">
              <ShopHeroSearch
                variant="marketplace"
                showImageSearch={false}
                searchButtonLabel="Search podcasts"
                inputAriaLabel="Podcast title, host, or keyword"
                placeholder="Try AI, Addis Product Talks…"
                options={titleSuggestions}
                value={keyword}
                onChange={setKeyword}
                onSearch={() => {}}
                onSelect={(title) => {
                  const ep = PODCAST_AGGREGATOR_EPISODES.find((p) => p.title === title);
                  if (ep) router.push(`/podcasts/${ep.slug}`);
                }}
                className="w-full"
              />
            </div>
          </div>
        </div>

        <FilterToolbarSection className="mt-4 rounded-[14px] border border-[#f2f2f2] !px-3 !py-3 sm:!px-4" aria-label="Filter podcasts">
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
              <div className="w-[min(100%,220px)] min-w-[168px] shrink-0">
                <Dropdown
                  variant="single"
                  label="Source"
                  placeholder="All events"
                  options={sourceDropdownOptions}
                  value={selectedSource}
                  onChange={(value) => setPlatforms(value === "all-events" ? [] : [value as PodcastAggregatorPlatform])}
                  closedBorderClassName={TOOLBAR_DROPDOWN_STROKE}
                  className="w-full max-w-none min-w-0"
                />
              </div>
              <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent sm:hidden" />
            </div>
          </div>
        </FilterToolbarSection>
      </section>

      <div className="mx-auto flex min-w-0 max-w-[1320px] flex-col gap-5 bg-[var(--color-bg-2)] px-4 py-6 sm:gap-6 sm:px-6 sm:py-8 lg:flex-row lg:items-start lg:gap-8 lg:px-12 xl:px-[100px]">
        <aside className="order-1 w-full lg:sticky lg:top-[calc(var(--site-service-sticky-stack-height)+12px)] lg:w-[240px] lg:min-w-[240px]">
          <FilterAccordion title="Channels" defaultOpen compact>
            {(["spotify", "apple", "youtube"] as PodcastAggregatorPlatform[]).map((platform) => (
              <div key={platform} className="flex items-center gap-3 py-2">
                <Checkbox
                  id={`pod-${platform}`}
                  checked={platforms.includes(platform)}
                  onChange={(v) => setPlatforms((prev) => (v ? [...new Set([...prev, platform])] : prev.filter((p) => p !== platform)))}
                />
                <button type="button" className="text-[13px] text-[#5b7575]" onClick={() => setPlatforms((prev) => (prev.includes(platform) ? prev.filter((p) => p !== platform) : [...prev, platform]))}>
                  {podcastPlatformLabel(platform)}
                </button>
              </div>
            ))}
          </FilterAccordion>
          <FilterAccordion title="Topics" defaultOpen compact>
            {["Business", "Culture", "Technology"].map((topic) => (
              <div key={topic} className="flex items-center gap-3 py-2">
                <Checkbox id={`pod-topic-${topic}`} checked={topics.includes(topic)} onChange={(v) => setTopics((prev) => (v ? [...prev, topic] : prev.filter((t) => t !== topic)))} />
                <button type="button" className="text-[13px] text-[#5b7575]" onClick={() => setTopics((prev) => (prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]))}>
                  {topic}
                </button>
              </div>
            ))}
          </FilterAccordion>
          <FilterAccordion title="Language" defaultOpen compact>
            {(["EN", "AM"] as const).map((lang) => (
              <div key={lang} className="flex items-center gap-3 py-2">
                <Checkbox id={`pod-lang-${lang}`} checked={languages.includes(lang)} onChange={(v) => setLanguages((prev) => (v ? [...prev, lang] : prev.filter((l) => l !== lang)))} />
                <button type="button" className="text-[13px] text-[#5b7575]" onClick={() => setLanguages((prev) => (prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]))}>
                  {lang}
                </button>
              </div>
            ))}
          </FilterAccordion>
        </aside>

        <main className="order-2 min-w-0 flex-1">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-[17px] font-semibold text-[var(--color-text-bold)] sm:text-[18px]">Featured creators</h2>
          </div>
          {creatorCards.length === 0 ? (
            <p className="rounded-[16px] border border-[var(--color-stroke)] bg-[var(--background)] px-6 py-12 text-center text-[15px] text-[var(--color-text-sub)]">
              No creators match the current filters.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {creatorCards.map((creator) => (
                <button
                  key={creator.authorId}
                  type="button"
                  onClick={() => router.push(`/podcasts/creator/${creator.authorId}`)}
                  className="rounded-[16px] border border-[var(--color-stroke)] bg-white p-3 text-left transition-colors hover:border-[#50ac40] sm:p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-full border border-[#e7e7e7]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://picsum.photos/seed/${encodeURIComponent(`podcast-creator-${creator.authorId}`)}/96/96`}
                        alt={creator.authorName}
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] font-semibold text-[var(--color-text-bold)]">{creator.authorName}</p>
                      <p className="text-[13px] text-[var(--color-text-sub)]">
                        {creator.platforms.map((p) => podcastPlatformLabel(p)).join(" · ")}
                      </p>
                      <p className="mt-2 text-[12px] text-[var(--color-text-sub)]">{creator.count} episodes match current filters</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  );
}
