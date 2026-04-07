import Link from "next/link";
import type { Event } from "@/lib/mock-data";
import { formatEventDisplayDate } from "@/lib/event-display";

/**
 * Horizontal event row card — Figma node `97:6414` (mobile app card, adapted for web grid).
 * 110×146 image column, 16px padding, green category pill, Poppins-scale type.
 */

function CalendarIcon24({ className = "size-6 shrink-0 text-[#012730]" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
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

export interface EventListingCardProps {
  event: Event;
  className?: string;
}

export function EventListingCard({ event, className = "" }: EventListingCardProps) {
  const href = `/events/${event.id}`;
  return (
    <Link
      href={href}
      className={`group flex h-[146px] w-full cursor-pointer items-stretch overflow-hidden rounded-2xl border-t-[3px] border-[#50ac40] bg-white text-left shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.1)] transition-shadow hover:shadow-[0px_16px_40px_-12px_rgba(88,92,95,0.14)] ${className}`}
    >
      <div className={`relative h-full w-[110px] shrink-0 overflow-hidden ${event.imageColor}`}>
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.12] to-black/[0.08]"
          aria-hidden
        />
      </div>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col justify-center gap-1.5 px-4 py-3">
        <div className="flex h-[22px] w-full max-w-full items-center rounded bg-[rgba(80,172,64,0.1)] px-2 py-0.5">
          <span className="truncate text-left text-[12px] font-normal leading-none text-[#50ac40]">
            {event.category}
          </span>
        </div>
        <h3 className="line-clamp-2 text-[16px] font-semibold leading-5 text-[#012730] transition-colors group-hover:text-[#50ac40]">
          {event.title}
        </h3>
        <div className="flex min-w-0 items-center gap-2">
          <CalendarIcon24 />
          <p className="min-h-px min-w-0 flex-1 truncate text-left text-[12px] font-normal leading-4 text-[#012730]">
            {formatEventDisplayDate(event.date)}
          </p>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <LocationIcon24 />
          <p className="min-h-px min-w-0 flex-1 truncate text-left text-[12px] font-normal leading-4 text-[#012730]">
            {event.location}
          </p>
        </div>
      </div>
    </Link>
  );
}
