"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { TRAVEL_DISCOVER_TRIPS, type TravelTrip } from "@/lib/travel-discover-data";

type TravelFilter = "all" | "this-week" | "popular";

const FILTERS: Array<{ id: TravelFilter; label: string }> = [
  { id: "all", label: "All" },
  { id: "this-week", label: "This Week" },
  { id: "popular", label: "Popular" },
];

function formatBirr(value: number) {
  return `${value.toLocaleString()} ETB`;
}

function matchTripByFilter(trip: TravelTrip, filter: TravelFilter) {
  if (filter === "this-week") return trip.thisWeek;
  if (filter === "popular") return trip.popular;
  return true;
}

function CompactTripCard({ trip }: { trip: TravelTrip }) {
  return (
    <article className="overflow-hidden rounded-[12px] border-t border-[var(--color-primary)] bg-white p-2 shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.1)]">
      <div className="mb-2 flex items-center gap-2">
        <span className="flex size-[22px] items-center justify-center rounded-full bg-[#001420] text-[10px] font-semibold text-white">
          NU
        </span>
        <p className="text-[12px] leading-4 text-[#001420]">{trip.operator}</p>
      </div>
      <div className="flex gap-2">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-[4px]">
          <Image src={trip.image} alt={trip.title} fill className="object-cover" sizes="80px" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-[16px] font-semibold leading-5 text-[#012730]">{trip.title}</h3>
          <p className="mt-1 text-[12px] leading-4 text-[#012730]">
            {trip.startDate} - {trip.endDate}
          </p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-[8px] bg-[#f9f9f9] px-2 py-2">
        <p className="text-[16px] font-semibold leading-5 text-[#012730]">{trip.durationLabel}</p>
        <p className="text-[20px] font-bold leading-6 text-[#3fa8be]">{formatBirr(trip.priceBirr)}</p>
      </div>
    </article>
  );
}

function FullTripCard({ trip }: { trip: TravelTrip }) {
  return (
    <article className="overflow-hidden rounded-[12px] border-t border-[var(--color-primary)] bg-white p-2 shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.1)]">
      <div className="mb-2 flex items-center gap-2">
        <span className="flex size-[30px] items-center justify-center rounded-full bg-[#001420] text-[10px] font-semibold text-white">
          NU
        </span>
        <p className="text-[13px] leading-4 text-[#001420]">{trip.operator}</p>
      </div>
      <div className="relative h-[220px] w-full overflow-hidden rounded-[4px]">
        <Image src={trip.image} alt={trip.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
      </div>
      <div className="flex flex-col gap-2 py-2">
        <h3 className="text-[20px] font-semibold leading-7 text-[#012730]">{trip.title}</h3>
        <div className="flex items-center justify-between rounded-[8px] bg-[#f9f9f9] px-3 py-2">
          <p className="text-[16px] font-semibold leading-5 text-[#012730]">{trip.durationLabel}</p>
          <p className="text-[24px] font-bold leading-7 text-[#3fa8be]">{formatBirr(trip.priceBirr)}</p>
        </div>
        <p className="text-[13px] leading-4 text-[#012730]">
          {trip.startDate} - {trip.endDate}
        </p>
        <div className="flex flex-wrap gap-2">
          {trip.tags.map((tag) => (
            <span
              key={`${trip.id}-${tag}`}
              className="rounded-[4px] bg-[rgba(80,172,64,0.1)] px-2 py-1 text-[12px] leading-4 text-[var(--color-primary)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function TourTravelDiscoverClient() {
  const [filter, setFilter] = useState<TravelFilter>("all");
  const [query, setQuery] = useState("");

  const filteredTrips = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRAVEL_DISCOVER_TRIPS.filter((trip) => {
      if (!matchTripByFilter(trip, filter)) return false;
      if (!q) return true;
      return [trip.title, trip.operator, trip.location].some((v) => v.toLowerCase().includes(q));
    });
  }, [filter, query]);

  const thisWeekTrips = filteredTrips.filter((t) => t.thisWeek).slice(0, 2);
  const featuredTrips = filteredTrips.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <section className="px-4 pb-6 pt-4 sm:px-6 xl:px-[100px]">
        <div className="mx-auto w-full max-w-[1521px]">
          <div
            className="flex w-full flex-col gap-5 overflow-hidden rounded-[20px] px-6 pb-6 pt-7 shadow-[0px_16px_40px_-12px_rgba(56,134,56,0.35)] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8"
            style={{ background: "linear-gradient(162.08deg, #388638 8.49%, #2f8380 54.15%, #3fa8be 91.51%)" }}
          >
            <div className="min-w-0 space-y-2 lg:max-w-[560px]">
              <p className="text-[12px] font-bold uppercase tracking-[1.2px] text-white/80">Tour & Travel</p>
              <h1 className="text-[34px] font-bold leading-[44px] text-white">Discover unforgettable Ethiopian trips</h1>
              <p className="text-[15px] leading-6 text-white/90">
                Browse curated experiences, compare dates and pricing, and book trusted packages from verified local operators.
              </p>
            </div>

            <div className="w-full max-w-[520px] rounded-[24px] border border-white/40 bg-white p-4">
              <div className="rounded-[12px] border border-[#f2f2f2] px-4 py-3">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Omo Valley, Lalibela, Simien..."
                  className="w-full border-none bg-transparent text-[14px] font-medium leading-[18px] text-[#012730] outline-none placeholder:text-[#8aa0a0]"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#e7e7e7] pt-3">
                <p className="text-[14px] font-medium text-[#5b7575]">Search by destination, operator, or package</p>
                <button
                  type="button"
                  className="h-10 rounded-[999px] bg-[var(--color-primary)] px-5 text-[14px] font-semibold text-white"
                >
                  Find Trips
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-3 sm:px-6 xl:px-[100px]">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="relative">
            <div className="flex gap-2 overflow-x-auto whitespace-nowrap pe-8 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {FILTERS.map((item) => {
                const active = item.id === filter;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    className={[
                      "h-8 shrink-0 rounded-[32px] px-4 text-[12px] transition-colors",
                      active
                        ? "border border-[var(--color-primary)] border-t-4 bg-white font-semibold text-[#012730]"
                        : "border border-[#f2f2f2] bg-white text-[#5b7575]",
                    ].join(" ")}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
          </div>
        </div>
      </section>

      <section className="px-4 py-6 sm:px-6 xl:px-[100px]">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-8">
          <div className="space-y-4 rounded-[12px] bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[24px] font-semibold leading-8 text-[#012730]">This week</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {thisWeekTrips.length > 0
                ? thisWeekTrips.map((trip) => (
                    <Link key={trip.id} href={`/discover/travel/${trip.id}`} className="block">
                      <CompactTripCard trip={trip} />
                    </Link>
                  ))
                : null}
            </div>
            <div className="flex justify-center pt-1">
              <Link
                href="/discover?cat=travel"
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#e7e7e7] bg-white px-5 text-[14px] font-semibold text-[#012730] transition-colors hover:border-[#50ac40] hover:text-[#50ac40]"
              >
                See more
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {featuredTrips.map((trip) => (
              <Link key={trip.id} href={`/discover/travel/${trip.id}`} className="block">
                <FullTripCard trip={trip} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
