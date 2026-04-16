"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import StreamingDetailModal from "@/components/streaming/StreamingDetailModal";
import StreamingHubToolbar from "@/components/streaming/StreamingHubToolbar";
import StreamingMarketplaceHero from "@/components/streaming/StreamingMarketplaceHero";
import {
  AGGREGATED_MUSIC,
  CONTENT_LANGUAGE_MULTI_OPTIONS,
  filterMusicArtists,
  filterMusicHub,
  MUSIC_ARTISTS,
  MUSIC_BROWSE_FILTER_OPTIONS,
  MUSIC_GENRE_OPTIONS,
  MUSIC_STREAMER_DROPDOWN_OPTIONS,
  musicForHubSection,
  pickMusicNewRelease,
  releaseYearLabel,
  streamerById,
  type AggregatedTitle,
  type MusicHubSectionId,
} from "@/lib/streaming-aggregates";

/** Square cover + text block — same footprint as Trending / New release / All musics cards */
const MUSIC_CARD_WIDTH =
  "flex w-[10.5rem] shrink-0 snap-start flex-col text-left transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#50ac40] sm:w-[11.5rem]";
const MUSIC_CARD_SQUARE =
  "relative aspect-square w-full overflow-hidden rounded-[12px] bg-[#e8ecec] shadow-[0px_8px_24px_-8px_rgba(88,92,95,0.12)]";
const MUSIC_CARD_IMAGE_SIZES = "(max-width: 640px) 10.5rem, 11.5rem";

function jamiUsername(raw: string) {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function ProviderPill({
  streamerId,
  className = "",
}: {
  streamerId: Parameters<typeof streamerById>[0];
  className?: string;
}) {
  const streamer = streamerById(streamerId);
  return (
    <span
      className={`inline-flex w-fit max-w-full items-center gap-1.5 rounded-md px-2 py-0.5 text-[10px] font-bold leading-tight shadow-sm ${streamer.pillClass} ${className}`}
    >
      {streamer.iconSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={streamer.iconSrc} alt="" className="size-3.5 shrink-0 object-contain" />
      ) : null}
      <span className="truncate">{streamer.label}</span>
    </span>
  );
}

export default function MusicStreamingClient() {
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [modalItem, setModalItem] = useState<AggregatedTitle | null>(null);
  const [reminded, setReminded] = useState<Record<string, boolean>>({});

  const [musicStreamers, setMusicStreamers] = useState<string[]>([]);
  const [musicGenre, setMusicGenre] = useState("all");
  const [musicLanguages, setMusicLanguages] = useState<string[]>([]);
  const [musicHighlight, setMusicHighlight] = useState("all");

  useEffect(() => {
    setMounted(true);
  }, []);

  const musicPool = useMemo(
    () => filterMusicHub(AGGREGATED_MUSIC, musicStreamers, query, musicGenre, musicLanguages),
    [musicStreamers, query, musicGenre, musicLanguages],
  );

  const musicScope = useMemo(() => {
    if (musicHighlight === "all") return musicPool;
    return musicForHubSection(musicPool, musicHighlight as MusicHubSectionId);
  }, [musicPool, musicHighlight]);

  const artistsRow = useMemo(
    () => filterMusicArtists(MUSIC_ARTISTS, musicStreamers),
    [musicStreamers],
  );

  const newRelease = useMemo(() => {
    if (musicHighlight !== "all" && musicScope.length === 0) return null;
    const pool = musicScope.length > 0 ? musicScope : musicPool;
    return pickMusicNewRelease(pool);
  }, [musicHighlight, musicScope, musicPool]);

  const trendingMusics = useMemo(() => musicForHubSection(musicPool, "trending"), [musicPool]);

  const allTracksSorted = useMemo(() => {
    const list = musicHighlight === "all" ? musicPool : musicScope;
    return [...list].sort((a, b) => a.artist.localeCompare(b.artist) || a.title.localeCompare(b.title));
  }, [musicPool, musicScope, musicHighlight]);

  function toggleRemind(id: string) {
    setReminded((r) => ({ ...r, [id]: !r[id] }));
  }

  const hasAnyMusic = musicPool.length > 0;

  return (
    <>
      <div className="bg-[#f9f9f9] px-4 pb-8 pt-8 sm:px-6 xl:px-[100px]">
        <div className="mx-auto max-w-[1400px]">
          <StreamingMarketplaceHero variant="music" onSearchQuery={setQuery} />
        </div>
      </div>

      <StreamingHubToolbar
        ariaLabel="Filter music"
        highlightsLabel="Highlights"
        highlightsOptions={MUSIC_BROWSE_FILTER_OPTIONS}
        highlightsValue={musicHighlight}
        onHighlightsChange={setMusicHighlight}
        categoryLabel="Genre"
        categoryOptions={MUSIC_GENRE_OPTIONS}
        categoryValue={musicGenre}
        onCategoryChange={setMusicGenre}
        languageLabel="Language"
        languageOptions={CONTENT_LANGUAGE_MULTI_OPTIONS}
        selectedLanguages={musicLanguages}
        onLanguagesChange={setMusicLanguages}
        streamerOptions={MUSIC_STREAMER_DROPDOWN_OPTIONS}
        selectedStreamers={musicStreamers}
        onStreamersChange={setMusicStreamers}
      />

      <section
        className="border-b border-[#e7e7e7] bg-[#f9f9f9]"
        aria-labelledby="heading-music-artists"
      >
        <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 xl:px-[100px]">
          <div className="mb-6 flex flex-col gap-1">
            <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">Browse</span>
            <h2
              id="heading-music-artists"
              className="text-[22px] font-semibold leading-[30px] text-[#012730] sm:text-[28px] sm:leading-[36px]"
            >
              Artists
            </h2>
          </div>
          {artistsRow.length === 0 ? (
            <p className="text-[14px] text-[#5b7575]">
              No artists match the selected providers. Try clearing streamer filters.
            </p>
          ) : (
            <div className="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:thin]">
              {artistsRow.map((artist) => {
                const streamer = streamerById(artist.streamerId);
                return (
                  <div
                    key={artist.id}
                    className="flex w-[7.75rem] shrink-0 snap-start flex-col gap-2.5 sm:w-[8.25rem]"
                  >
                    <div className="relative mx-auto size-[7rem] overflow-hidden rounded-full border-2 border-[#e7e7e7] bg-[#e8ecec] sm:size-[7.5rem]">
                      <Image
                        src={artist.portraitSrc}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 7rem, 7.5rem"
                      />
                    </div>
                    <div className="min-w-0 text-left">
                      <p className="text-[14px] font-bold leading-tight text-[#012730]">{artist.name}</p>
                      <p className="mt-0.5 text-[12px] font-normal leading-snug text-[#5b7575]">{artist.artistLabel}</p>
                      <p className="mt-1 text-[11px] font-medium leading-tight text-[#5b7575]">
                        <span className="text-[#5b7575]/80">Provider · </span>
                        {streamer.label}
                      </p>
                      <a
                        href={`https://jami.bio/${jamiUsername(artist.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex text-[11px] font-semibold text-[#012730] underline-offset-2 hover:text-[#50ac40] hover:underline"
                      >
                        Tip the Artist
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 sm:py-12 xl:px-[100px]">
        {!hasAnyMusic ? (
          <p className="rounded-2xl border border-[#e7e7e7] bg-white px-6 py-12 text-center text-[15px] text-[#5b7575]">
            Nothing matches these filters. Try clearing language, streamer, or genre.
          </p>
        ) : (
          <>
            {newRelease ? (
              <section className="mb-14 lg:mb-16" aria-labelledby="music-new-release-heading">
                <div className="mb-4 flex flex-col gap-1">
                  <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">Featured</span>
                  <h2
                    id="music-new-release-heading"
                    className="text-[22px] font-semibold leading-[30px] text-[#012730] sm:text-[28px] sm:leading-[36px]"
                  >
                    New release
                  </h2>
                </div>
                <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:gap-5 sm:px-0 [scrollbar-width:thin]">
                  <button
                    type="button"
                    onClick={() => setModalItem(newRelease)}
                    className={`${MUSIC_CARD_WIDTH} rounded-none border-0 bg-transparent p-0`}
                  >
                    <div className={MUSIC_CARD_SQUARE}>
                      <Image
                        src={newRelease.posterSrc}
                        alt=""
                        fill
                        className="object-cover"
                        sizes={MUSIC_CARD_IMAGE_SIZES}
                        priority
                      />
                    </div>
                    <p className="mt-2 text-[13px] font-semibold leading-snug text-[#012730]">{newRelease.artist}</p>
                    <p className="mt-0.5 text-[12px] text-[#5b7575]">{releaseYearLabel(newRelease.releaseDate)}</p>
                    <div className="mt-1.5">
                      <ProviderPill streamerId={newRelease.streamerId} />
                    </div>
                  </button>
                </div>
              </section>
            ) : null}

            {trendingMusics.length > 0 ? (
              <section className="mb-14 lg:mb-16" aria-labelledby="music-trending-heading">
                <div className="mb-4 flex flex-col gap-1">
                  <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">Popular</span>
                  <h2
                    id="music-trending-heading"
                    className="text-[22px] font-semibold leading-[30px] text-[#012730] sm:text-[28px] sm:leading-[36px]"
                  >
                    Trending musics
                  </h2>
                </div>
                <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:gap-5 sm:px-0 [scrollbar-width:thin]">
                  {trendingMusics.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setModalItem(item)}
                      className={`${MUSIC_CARD_WIDTH} rounded-none border-0 bg-transparent p-0`}
                    >
                      <div className={MUSIC_CARD_SQUARE}>
                        <Image
                          src={item.posterSrc}
                          alt=""
                          fill
                          className="object-cover"
                          sizes={MUSIC_CARD_IMAGE_SIZES}
                        />
                      </div>
                      <p className="mt-2 line-clamp-2 text-[13px] font-semibold leading-snug text-[#012730]">{item.title}</p>
                      <p className="line-clamp-1 text-[12px] text-[#5b7575]">{item.artist}</p>
                      <div className="mt-1.5">
                        <ProviderPill streamerId={item.streamerId} />
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            ) : null}

            <section aria-labelledby="music-all-heading">
              <div className="mb-4 flex flex-col gap-1">
                <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">Catalog</span>
                <h2
                  id="music-all-heading"
                  className="text-[22px] font-semibold leading-[30px] text-[#012730] sm:text-[28px] sm:leading-[36px]"
                >
                  All musics
                </h2>
              </div>
              {allTracksSorted.length === 0 ? (
                <p className="rounded-2xl border border-[#e7e7e7] bg-white px-5 py-10 text-center text-[14px] text-[#5b7575]">
                  No tracks match this highlight with your other filters. Try Highlights → All.
                </p>
              ) : (
                <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:gap-5 sm:px-0 [scrollbar-width:thin]">
                  {allTracksSorted.map((track) => (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setModalItem(track)}
                      className={`${MUSIC_CARD_WIDTH} rounded-none border-0 bg-transparent p-0`}
                    >
                      <div className={MUSIC_CARD_SQUARE}>
                        <Image
                          src={track.posterSrc}
                          alt=""
                          fill
                          className="object-cover"
                          sizes={MUSIC_CARD_IMAGE_SIZES}
                        />
                      </div>
                      <p className="mt-2 line-clamp-2 text-[13px] font-semibold leading-snug text-[#012730]">
                        {track.title}
                      </p>
                      <p className="line-clamp-1 text-[12px] text-[#5b7575]">{track.artist}</p>
                      <p className="mt-0.5 text-[12px] tabular-nums text-[#5b7575]">
                        {releaseYearLabel(track.releaseDate)}
                      </p>
                      <div className="mt-1.5">
                        <ProviderPill streamerId={track.streamerId} />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </section>
          </>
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
