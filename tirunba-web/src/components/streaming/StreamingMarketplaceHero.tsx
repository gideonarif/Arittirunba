"use client";

import { useState } from "react";
import { ShopHeroSearch } from "@/design-system/search";

type Variant = "movies" | "music";

/** Same marketplace hero gradient as Events — `EventsMarketplaceHero` / Figma `572:7047` */
const MARKETPLACE_HERO_BG =
  "linear-gradient(157.89deg, rgb(56, 134, 56) 8.49%, rgb(47, 131, 128) 54.15%, rgb(63, 168, 190) 91.51%)";

export default function StreamingMarketplaceHero({
  variant,
  onSearchQuery,
}: {
  variant: Variant;
  onSearchQuery: (q: string) => void;
}) {
  const [query, setQuery] = useState("");

  if (variant === "movies") {
    return (
      <section
        className="rounded-[20px] px-6 py-8 shadow-[0px_16px_40px_-12px_rgba(56,134,56,0.35)] sm:px-8"
        style={{ backgroundImage: MARKETPLACE_HERO_BG }}
        aria-labelledby="streaming-movies-hero-heading"
      >
        <div className="flex flex-col items-stretch gap-8 lg:flex-row lg:items-center lg:gap-4">
          <div className="flex max-w-xl shrink-0 flex-col gap-2">
            <h2
              id="streaming-movies-hero-heading"
              className="text-[24px] font-bold leading-snug text-white sm:text-[28px] sm:leading-[1.35]"
            >
              Every screen. One place to browse.
            </h2>
            <p className="text-[15px] leading-[1.625] text-white/85">
              Discover titles across Netflix, Apple TV+, Disney+, Arts TV, and more — open the app you already subscribe
              to. We never host video; we route you to the right streamer.
            </p>
          </div>
          <div className="min-w-0 flex-1">
            <ShopHeroSearch
              variant="marketplace"
              placeholder="Search movies, directors, genres…"
              searchButtonLabel="Search"
              imageSearchLabel="Find by poster image"
              value={query}
              onChange={setQuery}
              onSearch={(q) => onSearchQuery(q.trim())}
              inputAriaLabel="Search movies"
            />
          </div>
        </div>
      </section>
    );
  }

  const MUSIC_HERO =
    "linear-gradient(135deg, rgb(45, 106, 45) 0%, rgb(10, 74, 10) 42%, rgb(80, 172, 64) 100%)";

  return (
    <section
      className="relative overflow-hidden rounded-[20px] px-6 py-8 shadow-[0px_16px_40px_-12px_rgba(56,134,56,0.4)] sm:px-8"
      style={{ backgroundImage: MUSIC_HERO }}
      aria-labelledby="streaming-music-hero-heading"
    >
      <div
        className="pointer-events-none absolute -right-8 top-1/2 size-[280px] -translate-y-1/2 rounded-full bg-[#facc15]/15 blur-3xl"
        aria-hidden
      />
      <div className="relative z-10 flex flex-col items-stretch gap-8 lg:flex-row lg:items-center lg:gap-6">
        <div className="flex max-w-xl shrink-0 flex-col gap-2">
          <h2
            id="streaming-music-hero-heading"
            className="text-[24px] font-bold leading-snug text-white sm:text-[28px] sm:leading-[1.35]"
          >
            Release radar, playlists, and live energy
          </h2>
          <p className="text-[14px] leading-relaxed text-white/88 sm:text-[15px]">
            Pulls from Spotify, Apple Music, YouTube Music, and regional partners — tap through to listen where your
            library already lives.
          </p>
        </div>
        <div className="min-w-0 flex-1">
          <ShopHeroSearch
            variant="marketplace"
            placeholder="Artists, albums, playlists…"
            searchButtonLabel="Search"
            imageSearchLabel="Find by cover art"
            value={query}
            onChange={setQuery}
            onSearch={(q) => onSearchQuery(q.trim())}
            inputAriaLabel="Search music"
          />
        </div>
      </div>
    </section>
  );
}
