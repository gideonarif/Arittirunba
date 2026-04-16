import Link from "next/link";
import type { Event } from "@/lib/mock-data";
import { formatEventDisplayDate } from "@/lib/event-display";
import { EventCoverImage } from "./EventCoverImage";

/**
 * Horizontal row card — Figma `572:7047` style.
 * `variant` tweaks accent + chip so Top rated vs Upcoming read as siblings, not clones.
 */

function CalendarIcon24({ className = "size-6 shrink-0 text-[#012730]" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function ClockIcon24({ className = "size-6 shrink-0 text-[#012730]" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m6.75 0a9.75 9.75 0 11-19.5 0 9.75 9.75 0 0119.5 0z" />
    </svg>
  );
}

function LocationIcon24({ className = "size-6 shrink-0 text-[#012730]" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function StarIcon12({ className = "size-3 shrink-0 text-[#c9a227]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M6 .75 7.36 4.1l3.64.53-2.63 2.56.62 3.63L6 9.52 2.99 10.82l.62-3.63L.98 4.63l3.64-.53L6 .75Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

const VARIANT_STYLES = {
  topRated: {
    border: "border-t-[#50ac40] group-hover:border-t-[#62c24f]",
    chip: "bg-[rgba(80,172,64,0.12)] ring-1 ring-[rgba(80,172,64,0.08)]",
    chipText: "text-[#3d8a32]",
    titleHover: "group-hover:text-[#50ac40]",
    thumbWash: "from-amber-200/[0.22] via-white/[0.06] to-transparent",
    shadow: "shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.1)] hover:shadow-[0px_18px_36px_-12px_rgba(80,172,64,0.12)]",
    ring: "ring-1 ring-[#012730]/[0.04]",
  },
  upcoming: {
    border: "border-t-[#3db8c9] group-hover:border-t-[#52c9d8]",
    chip: "bg-[rgba(61,184,201,0.14)] ring-1 ring-[rgba(61,184,201,0.12)]",
    chipText: "text-[#1f7a8a]",
    titleHover: "group-hover:text-[#2a9aad]",
    thumbWash: "from-cyan-200/[0.2] via-white/[0.05] to-transparent",
    shadow: "shadow-[0px_16px_32px_-12px_rgba(45,120,135,0.09)] hover:shadow-[0px_18px_36px_-12px_rgba(61,184,201,0.14)]",
    ring: "ring-1 ring-[#012730]/[0.04]",
  },
} as const;

export type EventRowListingVariant = keyof typeof VARIANT_STYLES;

export type EventRowListingCardProps = {
  event: Event;
  /** Default matches Top rated row */
  thumbWidth?: 110 | 130;
  /** Visual accent: community favourites vs. what’s next */
  variant?: EventRowListingVariant;
  className?: string;
  onSelect?: (event: Event) => void;
};

export function EventRowListingCard({
  event,
  thumbWidth = 130,
  variant = "topRated",
  className = "",
  onSelect,
}: EventRowListingCardProps) {
  const href = `/events/${event.id}`;
  const w = thumbWidth === 130 ? "w-[130px]" : "w-[110px]";
  const v = VARIANT_STYLES[variant];
  const DateIcon = variant === "upcoming" ? ClockIcon24 : CalendarIcon24;
  const dateIconClass =
    variant === "upcoming" ? "size-6 shrink-0 text-[#1f7a8a]/90" : "size-6 shrink-0 text-[#012730]";

  return (
    <Link
      href={href}
      onClick={(e) => {
        if (!onSelect) return;
        e.preventDefault();
        onSelect(event);
      }}
      className={`group relative flex min-h-[146px] w-full overflow-hidden rounded-2xl border-t-[3px] bg-white text-left transition-[box-shadow,border-color] duration-200 ${v.border} ${v.shadow} ${v.ring} ${className}`}
    >
      <div
        className={`relative shrink-0 self-stretch ${w} min-h-[146px] overflow-hidden ${event.imageColor}`}
        aria-hidden
      >
        <EventCoverImage
          event={event}
          fill
          sizes={thumbWidth === 130 ? "130px" : "110px"}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${v.thumbWash}`}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.1] to-black/[0.12]"
          aria-hidden
        />
        {variant === "topRated" && (
          <span
            className="pointer-events-none absolute bottom-2 right-2 z-[1] flex size-7 items-center justify-center rounded-full bg-white/92 shadow-[0_2px_8px_rgba(1,39,48,0.08)] ring-1 ring-[#012730]/[0.06]"
            aria-hidden
          >
            <StarIcon12 />
          </span>
        )}
        {variant === "upcoming" && (
          <span className="pointer-events-none absolute left-2 top-2 z-[1] rounded-md bg-[#3db8c9]/95 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.06em] text-white shadow-sm">
            Soon
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5 px-2 py-3 pl-4">
        <div
          className={`inline-flex h-[22px] max-w-full items-center gap-1 rounded px-2 ${v.chip}`}
        >
          {variant === "topRated" && <StarIcon12 className="size-3 shrink-0 text-[#b8941a]" />}
          <span className={`truncate text-[12px] font-medium leading-none ${v.chipText}`}>{event.category}</span>
        </div>
        <h3
          className={`line-clamp-2 text-[16px] font-semibold leading-5 text-[#012730] transition-colors ${v.titleHover}`}
        >
          {event.title}
        </h3>
        <div className="flex items-center gap-2">
          <DateIcon className={dateIconClass} />
          <p className="min-w-0 truncate text-[12px] font-normal leading-4 text-[#012730]">
            {formatEventDisplayDate(event.date)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <LocationIcon24 />
          <p className="line-clamp-2 text-[12px] font-normal leading-4 text-[#012730]">{event.location}</p>
        </div>
      </div>
    </Link>
  );
}
