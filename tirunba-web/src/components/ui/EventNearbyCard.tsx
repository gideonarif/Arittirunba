import Link from "next/link";
import type { Event } from "@/lib/mock-data";
import { formatEventDisplayDate } from "@/lib/event-display";
import { EventCoverImage } from "./EventCoverImage";

/**
 * Wide horizontal card — Figma `572:7047` Nearby (flex image + green top border on copy column).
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

const BADGE_GRADIENT =
  "bg-gradient-to-b from-[#34b734] via-[#63bc99] to-[#52bde5]";

export interface EventNearbyCardProps {
  event: Event;
  className?: string;
  onSelect?: (event: Event) => void;
}

export function EventNearbyCard({ event, className = "", onSelect }: EventNearbyCardProps) {
  const href = `/events/${event.id}`;

  return (
    <Link
      href={href}
      onClick={(e) => {
        if (!onSelect) return;
        e.preventDefault();
        onSelect(event);
      }}
      className={`group flex min-h-[178px] w-full overflow-hidden rounded-lg border border-[#f2f2f2] bg-white p-px text-left shadow-[0px_2px_8px_0px_rgba(88,92,95,0.06)] transition-shadow hover:shadow-[0px_8px_24px_-6px_rgba(88,92,95,0.12)] ${className}`}
    >
      <div
        className={`relative min-h-[178px] min-w-0 flex-1 self-stretch overflow-hidden ${event.imageColor}`}
        aria-hidden
      >
        <EventCoverImage
          event={event}
          fill
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-transparent"
          aria-hidden
        />
      </div>
      <div
        className={`flex shrink-0 flex-col gap-2 rounded-br-lg rounded-tr-lg border-t-[3px] border-[#50ac40] p-2`}
      >
        <div className={`${BADGE_GRADIENT} inline-flex max-w-full self-start rounded-lg px-2 pb-2 pt-2`}>
          <span className="truncate text-[14px] font-normal leading-[18px] text-white">{event.category}</span>
        </div>
        <div className="flex max-w-[min(100%,280px)] flex-col gap-2">
          <h3 className="line-clamp-2 text-[16px] font-semibold leading-5 text-[#012730] transition-colors group-hover:text-[#50ac40]">
            {event.title}
          </h3>
          <div className="flex items-center gap-2">
            <CalendarIcon24 />
            <p className="min-w-0 truncate text-[12px] font-normal leading-4 text-[#012730]">
              {formatEventDisplayDate(event.date)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <LocationIcon24 />
            <p className="line-clamp-2 text-[12px] font-normal leading-4 text-[#012730]">{event.location}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
