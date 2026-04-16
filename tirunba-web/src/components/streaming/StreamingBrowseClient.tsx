"use client";

import { useEffect, useMemo, useState } from "react";
import StreamingDetailModal from "@/components/streaming/StreamingDetailModal";
import StreamingHubToolbar from "@/components/streaming/StreamingHubToolbar";
import StreamingMarketplaceHero from "@/components/streaming/StreamingMarketplaceHero";
import StreamingPosterCard from "@/components/streaming/StreamingPosterCard";
import {
  AGGREGATED_MOVIES,
  CONTENT_LANGUAGE_MULTI_OPTIONS,
  filterMoviesHub,
  isUpcoming,
  MOVIE_BROWSE_FILTER_OPTIONS,
  MOVIE_CATEGORY_OPTIONS,
  MOVIE_HUB_SECTIONS,
  MOVIE_STREAMER_DROPDOWN_OPTIONS,
  moviesForHubSection,
  remainingMovies,
  type AggregatedTitle,
  type MovieHubSectionId,
} from "@/lib/streaming-aggregates";

const PREVIEW_COUNT = 4;
const CATEGORY_SECTION_PREVIEW = 8;

function StreamingCatalogRemainder({
  heading,
  description,
  items,
  reminded,
  setModalItem,
  toggleRemind,
}: {
  heading: string;
  description: string;
  items: AggregatedTitle[];
  reminded: Record<string, boolean>;
  setModalItem: (item: AggregatedTitle) => void;
  toggleRemind: (id: string) => void;
}) {
  if (items.length === 0) return null;
  return (
    <section
      className="mt-14 border-t border-[#e7e7e7] pt-12 lg:mt-16 lg:pt-14"
      aria-labelledby="streaming-catalog-remainder-heading"
    >
      <div className="mb-6 flex max-w-2xl flex-col gap-2">
        <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">Catalog</span>
        <h2
          id="streaming-catalog-remainder-heading"
          className="text-[22px] font-semibold leading-[30px] text-[#012730] sm:text-[28px] sm:leading-[36px]"
        >
          {heading}
        </h2>
        <p className="text-[14px] leading-snug text-[#5b7575]">{description}</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 lg:gap-5">
        {items.map((item) => (
          <StreamingPosterCard
            key={item.id}
            item={item}
            showRemind={isUpcoming(item.releaseDate)}
            reminded={Boolean(reminded[item.id])}
            onOpen={() => setModalItem(item)}
            onToggleRemind={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleRemind(item.id);
            }}
          />
        ))}
      </div>
    </section>
  );
}

export default function StreamingBrowseClient() {
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [modalItem, setModalItem] = useState<AggregatedTitle | null>(null);
  const [reminded, setReminded] = useState<Record<string, boolean>>({});

  const [movieStreamers, setMovieStreamers] = useState<string[]>([]);
  const [movieCategory, setMovieCategory] = useState("all");
  const [movieLanguages, setMovieLanguages] = useState<string[]>([]);
  const [movieHighlight, setMovieHighlight] = useState("all");

  useEffect(() => {
    setMounted(true);
  }, []);

  const moviePool = useMemo(
    () => filterMoviesHub(AGGREGATED_MOVIES, movieStreamers, query, movieCategory, movieLanguages),
    [movieStreamers, query, movieCategory, movieLanguages],
  );

  function toggleRemind(id: string) {
    setReminded((r) => ({ ...r, [id]: !r[id] }));
  }

  const hasAnyMovies = moviePool.length > 0;

  return (
    <>
      <div className="bg-[#f9f9f9] px-4 pb-8 pt-8 sm:px-6 xl:px-[100px]">
        <div className="mx-auto max-w-[1400px]">
          <StreamingMarketplaceHero variant="movies" onSearchQuery={setQuery} />
        </div>
      </div>

      <StreamingHubToolbar
        ariaLabel="Filter movies"
        highlightsLabel="Highlights"
        highlightsOptions={MOVIE_BROWSE_FILTER_OPTIONS}
        highlightsValue={movieHighlight}
        onHighlightsChange={setMovieHighlight}
        categoryLabel="Category"
        categoryOptions={MOVIE_CATEGORY_OPTIONS}
        categoryValue={movieCategory}
        onCategoryChange={setMovieCategory}
        languageLabel="Language"
        languageOptions={CONTENT_LANGUAGE_MULTI_OPTIONS}
        selectedLanguages={movieLanguages}
        onLanguagesChange={setMovieLanguages}
        streamerOptions={MOVIE_STREAMER_DROPDOWN_OPTIONS}
        selectedStreamers={movieStreamers}
        onStreamersChange={setMovieStreamers}
      />

      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 xl:px-[100px]">
        {!hasAnyMovies ? (
          <p className="rounded-2xl border border-[#e7e7e7] bg-white px-6 py-12 text-center text-[15px] text-[#5b7575]">
            Nothing matches these filters. Try clearing language, streamer, or category.
          </p>
        ) : movieHighlight === "all" ? (
          <>
            <div className="flex flex-col gap-12 lg:gap-14">
              {MOVIE_HUB_SECTIONS.map(({ id, title }) => {
                const row = moviesForHubSection(moviePool, id);
                if (row.length === 0) return null;
                const visible = row.slice(0, PREVIEW_COUNT);
                return (
                  <section key={id} aria-labelledby={`movie-section-${id}`}>
                    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div className="flex flex-col gap-1">
                        <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">
                          Browse
                        </span>
                        <h2
                          id={`movie-section-${id}`}
                          className="text-[22px] font-semibold leading-[30px] text-[#012730] sm:text-[28px] sm:leading-[36px]"
                        >
                          {title}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMovieHighlight(id)}
                        className="self-start text-[14px] font-semibold text-[#5b7575] transition-colors hover:text-[#50ac40] sm:self-auto"
                      >
                        See more →
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-5">
                      {visible.map((item) => (
                        <StreamingPosterCard
                          key={item.id}
                          item={item}
                          showRemind={isUpcoming(item.releaseDate)}
                          reminded={Boolean(reminded[item.id])}
                          onOpen={() => setModalItem(item)}
                          onToggleRemind={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleRemind(item.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
            <StreamingCatalogRemainder
              heading="More titles"
              description="Everything else that matches your filters — keep scrolling to browse the full list."
              items={remainingMovies(moviePool, "all")}
              reminded={reminded}
              setModalItem={setModalItem}
              toggleRemind={toggleRemind}
            />
          </>
        ) : (
          (() => {
            const id = movieHighlight as MovieHubSectionId;
            const titleMeta = MOVIE_HUB_SECTIONS.find((s) => s.id === id);
            const title = titleMeta?.title ?? "Movies";
            const row = moviesForHubSection(moviePool, id);
            if (row.length === 0) {
              return (
                <p className="rounded-2xl border border-[#e7e7e7] bg-white px-6 py-12 text-center text-[15px] text-[#5b7575]">
                  No titles in this highlight match your filters. Try Highlights → All or loosen filters.
                </p>
              );
            }
            const byReleaseDate = [...row].sort(
              (a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime(),
            );
            const newTitles = byReleaseDate.slice(0, CATEGORY_SECTION_PREVIEW);
            const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
            const thisWeekTitles = byReleaseDate.filter(
              (item) => new Date(item.releaseDate).getTime() >= weekAgo,
            );
            return (
              <>
                <section aria-labelledby={`movie-focus-${id}`}>
                  <div className="mb-6 flex flex-col gap-1">
                    <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">
                      Highlights
                    </span>
                    <h2
                      id={`movie-focus-${id}`}
                      className="text-[22px] font-semibold leading-[30px] text-[#012730] sm:text-[28px] sm:leading-[36px]"
                    >
                      {title}
                    </h2>
                  </div>
                </section>
                <section className="mb-10" aria-labelledby={`movie-focus-new-${id}`}>
                  <div className="mb-4 flex flex-col gap-1">
                    <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">
                      New
                    </span>
                    <h3
                      id={`movie-focus-new-${id}`}
                      className="text-[20px] font-semibold leading-[28px] text-[#012730]"
                    >
                      New titles
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-5">
                    {newTitles.map((item) => (
                      <StreamingPosterCard
                        key={`new-${item.id}`}
                        item={item}
                        showRemind={isUpcoming(item.releaseDate)}
                        reminded={Boolean(reminded[item.id])}
                        onOpen={() => setModalItem(item)}
                        onToggleRemind={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleRemind(item.id);
                        }}
                      />
                    ))}
                  </div>
                </section>
                <section className="mb-10" aria-labelledby={`movie-focus-week-${id}`}>
                  <div className="mb-4 flex flex-col gap-1">
                    <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">
                      This Week
                    </span>
                    <div className="flex flex-col gap-1">
                      <h2
                        id={`movie-focus-week-${id}`}
                        className="text-[20px] font-semibold leading-[28px] text-[#012730]"
                      >
                        This week
                      </h2>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-5">
                    {(thisWeekTitles.length > 0 ? thisWeekTitles : newTitles).map((item) => (
                      <StreamingPosterCard
                        key={`week-${item.id}`}
                        item={item}
                        showRemind={isUpcoming(item.releaseDate)}
                        reminded={Boolean(reminded[item.id])}
                        onOpen={() => setModalItem(item)}
                        onToggleRemind={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleRemind(item.id);
                        }}
                      />
                    ))}
                  </div>
                </section>
                <section aria-labelledby={`movie-focus-all-${id}`}>
                  <div className="mb-4 flex flex-col gap-1">
                    <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">
                      All
                    </span>
                    <h3
                      id={`movie-focus-all-${id}`}
                      className="text-[20px] font-semibold leading-[28px] text-[#012730]"
                    >
                      All {title}
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 lg:gap-5">
                    {row.map((item) => (
                      <StreamingPosterCard
                        key={`all-${item.id}`}
                        item={item}
                        showRemind={isUpcoming(item.releaseDate)}
                        reminded={Boolean(reminded[item.id])}
                        onOpen={() => setModalItem(item)}
                        onToggleRemind={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleRemind(item.id);
                        }}
                      />
                    ))}
                  </div>
                </section>
              </>
            );
          })()
        )}
      </div>

      <StreamingDetailModal
        mounted={mounted}
        open={modalItem != null}
        item={modalItem}
        onClose={() => setModalItem(null)}
        reminded={modalItem ? Boolean(reminded[modalItem.id]) : false}
        onToggleRemind={() => {
          if (modalItem) toggleRemind(modalItem.id);
        }}
      />
    </>
  );
}
