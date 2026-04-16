import Link from "next/link";
import type { Event } from "@/lib/mock-data";
import { eventPriceTiers, formatEventDisplayDate } from "@/lib/event-display";
import { EventCoverImage } from "./EventCoverImage";

/**
 * Featured vertical event card — Figma ArifEvents `24:1521`.
 * Image (5:4), gradient category chip, title, date/location, ticket + tier row.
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

function TicketIcon({ className = "size-[18px] shrink-0 text-[#012730]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2 9a2 2 0 012-2h16a2 2 0 012 2v1a2 2 0 00-2 2v2a2 2 0 002 2v1a2 2 0 01-2 2H4a2 2 0 01-2-2v-1a2 2 0 012-2V11a2 2 0 00-2-2V9z"
      />
    </svg>
  );
}

const BADGE_GRADIENT = "bg-gradient-to-b from-[#34b734] to-[#52bde5]";

export interface EventFeaturedCardProps {
  event: Event;
  className?: string;
  onSelect?: (event: Event) => void;
}

export function EventFeaturedCard({ event, className = "", onSelect }: EventFeaturedCardProps) {
  const href = `/events/${event.id}`;
  const tiers = eventPriceTiers(event.price);

  function formatTierAmount(amount: number) {
    return `${amount.toLocaleString()} ${event.currency}`;
  }

  return (
    <Link
      href={href}
      onClick={(e) => {
        if (!onSelect) return;
        e.preventDefault();
        onSelect(event);
      }}
      className={`group flex h-full w-full flex-col overflow-hidden rounded-lg border border-[#f2f2f2] bg-white text-left shadow-[0px_2px_8px_0px_rgba(88,92,95,0.06)] transition-shadow hover:shadow-[0px_8px_24px_-6px_rgba(88,92,95,0.12)] ${className}`}
    >
      <div className={`relative aspect-[1350/1080] w-full shrink-0 overflow-hidden ${event.imageColor}`}>
        <EventCoverImage
          event={event}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 420px"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent"
          aria-hidden
        />
        <div className="absolute bottom-0 left-0 right-0 z-[1] flex items-end p-2">
          <div className={`${BADGE_GRADIENT} rounded-lg p-2`}>
            <span className="block max-w-[12rem] truncate text-[14px] font-normal leading-[18px] text-white">
              {event.category}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 p-2">
        <div className="flex flex-col gap-2">
          <h3 className="line-clamp-2 text-[20px] font-semibold leading-6 text-[#012730] transition-colors group-hover:text-[#50ac40]">
            {event.title}
          </h3>
          <div className="flex items-center gap-2">
            <CalendarIcon24 />
            <p className="min-w-0 flex-1 truncate text-[12px] font-normal leading-4 text-[#012730]">
              {formatEventDisplayDate(event.date)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <LocationIcon24 />
            <p className="min-w-0 flex-1 truncate text-[12px] font-normal leading-4 text-[#012730]">
              {event.location}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-lg bg-[#f9f9f9] p-2">
          <div className="flex w-9 shrink-0 items-center justify-center self-stretch rounded-lg bg-[#f9f9f9]">
            <TicketIcon />
          </div>
          {tiers === null ? (
            <div className="flex min-w-0 flex-1 items-center py-0.5">
              <p className="text-[14px] font-semibold leading-[18px] text-[#50ac40]">Free entry</p>
            </div>
          ) : (
            <div className="flex min-w-0 flex-1 gap-4">
              {tiers.map((tier) => (
                <div key={tier.label} className="flex min-w-0 flex-1 flex-col items-start text-left text-[#012730]">
                  <p className="w-full text-[14px] font-semibold leading-[18px]">{formatTierAmount(tier.amount)}</p>
                  <p className="w-full text-[10px] font-normal leading-normal text-[#012730]/90">{tier.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
