"use client";

import { useEffect, useMemo, useState } from "react";
import { EVENTS } from "@/lib/mock-data";
import {
  EventDetailModal,
  EventFeaturedCard,
  EventNearbyCard,
  EventRowListingCard,
} from "@/design-system/patterns";
import EventsHubToolbar, {
  type EventFormatPill,
  filterEventsForToolbar,
} from "./EventsHubToolbar";
import EventsMarketplaceHero from "./EventsMarketplaceHero";

const SECTIONS = [
  { title: "This week", offset: 0 },
  { title: "Nearby", offset: 1 },
  { title: "Top rated", offset: 2 },
  { title: "Upcoming", offset: 3 },
] as const;

function pickEvents(pool: typeof EVENTS, offset: number, count: number) {
  if (pool.length === 0) return [];
  return Array.from({ length: count }, (_, i) => pool[(offset + i) % pool.length]!);
}

export default function EventsBrowse() {
  const [mounted, setMounted] = useState(false);
  const [activeFormat, setActiveFormat] = useState<EventFormatPill>("Conferences");
  const [dateKey, setDateKey] = useState("any");
  const [priceKey, setPriceKey] = useState("all");
  const [selectedEvent, setSelectedEvent] = useState<(typeof EVENTS)[number] | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filtered = useMemo(
    () => filterEventsForToolbar(EVENTS, activeFormat, dateKey, priceKey),
    [activeFormat, dateKey, priceKey],
  );

  const pool = filtered.length > 0 ? filtered : EVENTS;

  function organizerUrl(event: (typeof EVENTS)[number] | null): string | null {
    if (!event) return null;
    const q = encodeURIComponent(`${event.organizer} event booking`);
    return `https://www.google.com/search?q=${q}`;
  }

  return (
    <>
      <div className="bg-[#f9f9f9] px-4 pb-8 pt-8 sm:px-6 xl:px-[100px]">
        <div className="mx-auto max-w-[1400px]">
          <EventsMarketplaceHero />
        </div>
      </div>

      <EventsHubToolbar
        activeFormat={activeFormat}
        onFormatChange={setActiveFormat}
        dateKey={dateKey}
        onDateChange={setDateKey}
        priceKey={priceKey}
        onPriceChange={setPriceKey}
      />

      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 xl:px-[100px]">
        <header className="mb-10 lg:mb-12">
          <h1 className="text-[32px] font-semibold leading-10 text-[#012730]">Events</h1>
          <p className="mt-2 max-w-xl text-[15px] leading-snug text-[#5b7575]">
            Discover what&apos;s on near you — curated rows update as we wire live data.
          </p>
        </header>

        {filtered.length === 0 ? (
          <p className="rounded-2xl border border-[#e7e7e7] bg-white px-6 py-12 text-center text-[15px] text-[#5b7575]">
            No events match these filters. Try another format or date range.
          </p>
        ) : (
          <div className="flex flex-col gap-10 lg:gap-12">
            {SECTIONS.map(({ title, offset }) => {
              const eventsThisWeek = pickEvents(pool, offset, 3);
              const eventsThree = pickEvents(pool, offset, 3);
              const sectionId = `events-${title.replace(/\s+/g, "-").toLowerCase()}`;

              if (title === "This week") {
                return (
                  <section key={title} aria-labelledby={sectionId}>
                    <h2
                      id={sectionId}
                      className="mb-6 text-[20px] font-semibold leading-[30px] text-[#012730]"
                    >
                      {title}
                    </h2>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {eventsThisWeek.map((event, index) => (
                        <EventFeaturedCard
                          key={`${title}-${event.id}-${index}`}
                          event={event}
                          onSelect={setSelectedEvent}
                        />
                      ))}
                    </div>
                  </section>
                );
              }

              if (title === "Nearby") {
                return (
                  <section key={title} aria-labelledby={sectionId}>
                    <h2
                      id={sectionId}
                      className="mb-2 text-[20px] font-semibold leading-6 text-[#012730]"
                    >
                      {title}
                    </h2>
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                      {eventsThree.map((event, index) => (
                        <EventNearbyCard
                          key={`${title}-${event.id}-${index}`}
                          event={event}
                          onSelect={setSelectedEvent}
                        />
                      ))}
                    </div>
                  </section>
                );
              }

              if (title === "Top rated") {
                return (
                  <section key={title} aria-labelledby={sectionId}>
                    <h2
                      id={sectionId}
                      className="mb-6 text-[20px] font-semibold leading-[30px] text-[#012730]"
                    >
                      {title}
                    </h2>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {eventsThree.map((event, index) => (
                        <EventRowListingCard
                          key={`${title}-${event.id}-${index}`}
                          event={event}
                          thumbWidth={130}
                          variant="topRated"
                          onSelect={setSelectedEvent}
                        />
                      ))}
                    </div>
                  </section>
                );
              }

              if (title === "Upcoming") {
                return (
                  <section key={title} aria-labelledby={sectionId}>
                    <h2
                      id={sectionId}
                      className="mb-6 text-[20px] font-semibold leading-[30px] text-[#012730]"
                    >
                      {title}
                    </h2>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {eventsThree.map((event, index) => (
                        <EventRowListingCard
                          key={`${title}-${event.id}-${index}`}
                          event={event}
                          thumbWidth={130}
                          variant="upcoming"
                          onSelect={setSelectedEvent}
                        />
                      ))}
                    </div>
                  </section>
                );
              }

              const _exhaustive: never = title;
              return _exhaustive;
            })}
          </div>
        )}
      </div>
      <EventDetailModal
        mounted={mounted}
        open={selectedEvent != null}
        event={selectedEvent}
        organizerUrl={organizerUrl(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
      />
    </>
  );
}
