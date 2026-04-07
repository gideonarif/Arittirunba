"use client";

import { useState } from "react";
import { ShopHeroSearch } from "@/design-system/search";

/** Figma `572:7047` / `573:16115` — marketplace hero gradient + search module */
const HERO_BG =
  "linear-gradient(157.89deg, rgb(56, 134, 56) 8.49%, rgb(47, 131, 128) 54.15%, rgb(63, 168, 190) 91.51%)";

export default function EventsMarketplaceHero() {
  const [query, setQuery] = useState("");

  return (
    <section
      className="rounded-[20px] px-6 py-8 shadow-[0px_16px_40px_-12px_rgba(56,134,56,0.35)] sm:px-8"
      style={{ backgroundImage: HERO_BG }}
      aria-labelledby="events-marketplace-heading"
    >
      <div className="flex flex-col items-stretch gap-8 lg:flex-row lg:items-center lg:gap-4">
        <div className="flex max-w-xl shrink-0 flex-col gap-2">
          <p className="text-xs font-bold uppercase tracking-[1.2px] text-white/80">Events Marketplace</p>
          <h2
            id="events-marketplace-heading"
            className="text-[24px] font-bold leading-snug text-white sm:text-[28px] sm:leading-[1.35]"
          >
            Find tickets to unforgettable experiences
          </h2>
          <p className="text-[15px] leading-[1.625] text-white/85">
            Get notified about upcoming events · Buy and sell tickets · Support local organizers
          </p>
        </div>
        <div className="min-w-0 flex-1">
          <ShopHeroSearch
            variant="marketplace"
            placeholder="Live music, festivals, conferences..."
            searchButtonLabel="Find Events"
            imageSearchLabel="Find event by image"
            value={query}
            onChange={setQuery}
            onSearch={() => {}}
            inputAriaLabel="Search events"
          />
        </div>
      </div>
    </section>
  );
}
