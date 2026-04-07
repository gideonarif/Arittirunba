import Image from "next/image";
import Link from "next/link";

/**
 * EventCard — Arif Tirunba design system
 * Big:    Figma node-id=25-9110 (featured / discovery)
 * Small:  Figma node-id=25-9140 (list / grid)
 */

export type EventCardData = {
  id: string;
  title: string;
  organizer: string;
  location: string;
  date: string;
  time: string;
  price: number;
  currency: string;
  category: string;
  capacity: number;
  registered: number;
  imageColor: string;
  /** When set, shown as cover (falls back to `imageColor` only). */
  imageSrc?: string;
};

export interface EventCardProps {
  event: EventCardData;
  size?: "big" | "small";
  className?: string;
}

function CalendarIcon({ className = "size-4 shrink-0 text-[#5b7575]" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function ClockIcon({ className = "size-4 shrink-0 text-[#5b7575]" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function MapPinIcon({ className = "size-4 shrink-0 text-[#5b7575]" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function CapacityBar({ registered, capacity, thin }: { registered: number; capacity: number; thin?: boolean }) {
  const pct = Math.min(100, Math.round((registered / capacity) * 100));
  const spots = Math.max(0, capacity - registered);
  return (
    <div className="flex flex-col gap-1.5 w-full min-w-0">
      <div className={`w-full bg-[#e7e7e7] rounded-full overflow-hidden ${thin ? "h-1" : "h-1.5"}`}>
        <div
          className="h-full bg-[#3fa8be] rounded-full transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between gap-2 text-[11px] text-[#5b7575]">
        <span>{pct}% registered</span>
        <span className="tabular-nums shrink-0">{spots} spots left</span>
      </div>
    </div>
  );
}

function PriceLabel({
  price,
  currency,
  className = "text-[16px]",
}: {
  price: number;
  currency: string;
  className?: string;
}) {
  if (price === 0) {
    return <span className={`font-bold text-[#50ac40] ${className}`}>Free</span>;
  }
  return (
    <span className={`font-bold text-[#012730] ${className}`}>
      {currency} {price.toLocaleString()}
    </span>
  );
}

export default function EventCard({ event, size = "big", className = "" }: EventCardProps) {
  const href = `/events/${event.id}`;
  const pct = Math.min(100, Math.round((event.registered / event.capacity) * 100));

  if (size === "small") {
    return (
      <Link
        href={href}
        className={`group flex gap-3 sm:gap-4 bg-white rounded-[14px] border border-[#e7e7e7] p-3 sm:p-4 w-full text-left transition-all hover:border-[#50ac40]/50 hover:shadow-[0px_8px_24px_-6px_rgba(88,92,95,0.12)] ${className}`}
        style={{ boxShadow: "0px 2px 8px 0px rgba(88,92,95,0.06)" }}
      >
        <div
          className={`relative shrink-0 h-[96px] w-[96px] overflow-hidden rounded-[12px] sm:h-[104px] sm:w-[104px] ${event.imageColor}`}
        >
          {event.imageSrc ? (
            <Image
              src={event.imageSrc}
              alt={`${event.title} — cover`}
              fill
              sizes="104px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : null}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" aria-hidden />
          <span className="absolute left-2 top-2 z-[1] max-w-[calc(100%-1rem)] truncate rounded-full bg-[#50ac40] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
            {event.category}
          </span>
          {pct >= 85 && (
            <span className="absolute bottom-2 left-2 right-2 text-center text-[9px] font-semibold bg-[#d00416] text-white py-0.5 rounded-md">
              Filling fast
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5 flex-1 min-w-0 py-0.5">
          <h3 className="text-[14px] sm:text-[15px] font-semibold leading-[20px] text-[#012730] line-clamp-2 group-hover:text-[#50ac40] transition-colors">
            {event.title}
          </h3>
          <p className="text-[11px] sm:text-[12px] text-[#5b7575] truncate">by {event.organizer}</p>

          <div className="flex flex-col gap-1 text-[11px] sm:text-[12px] text-[#5b7575]">
            <span className="flex items-center gap-1.5 min-w-0">
              <CalendarIcon className="size-3.5 shrink-0 text-[#3fa8be]" />
              <span className="truncate">{event.date}</span>
            </span>
            <span className="flex items-center gap-1.5 min-w-0">
              <ClockIcon className="size-3.5 shrink-0 text-[#3fa8be]" />
              <span className="truncate">{event.time}</span>
            </span>
            <span className="flex items-start gap-1.5 min-w-0">
              <MapPinIcon className="size-3.5 shrink-0 text-[#3fa8be] mt-0.5" />
              <span className="line-clamp-2 leading-snug">{event.location}</span>
            </span>
          </div>

          <div className="flex items-end justify-between gap-3 mt-auto pt-2 border-t border-[#e7e7e7]">
            <PriceLabel price={event.price} currency={event.currency} className="text-[14px] sm:text-[15px]" />
            <div className="w-24 shrink-0">
              <CapacityBar registered={event.registered} capacity={event.capacity} thin />
            </div>
          </div>
        </div>
      </Link>
    );
  }

  /* ── BIG ───────────────────────────────────────────────────────── */
  return (
    <Link
      href={href}
      className={`group flex flex-col bg-white rounded-[16px] overflow-hidden border border-[#e7e7e7] w-full text-left transition-all hover:border-[#50ac40]/40 hover:shadow-[0px_16px_40px_-12px_rgba(88,92,95,0.14)] ${className}`}
      style={{ boxShadow: "0px 16px 32px 0px rgba(88,92,95,0.1)" }}
    >
      <div
        className={`relative min-h-[200px] overflow-hidden sm:min-h-[240px] md:min-h-[260px] ${event.imageColor}`}
      >
        {event.imageSrc ? (
          <Image
            src={event.imageSrc}
            alt={`${event.title} — cover`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : null}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#012730]/55 via-[#012730]/15 to-transparent"
          aria-hidden
        />
        <span className="absolute left-4 top-4 z-10 rounded-full bg-[#50ac40] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-[0px_4px_12px_rgba(0,0,0,0.15)]">
          {event.category}
        </span>
        {event.price === 0 ? (
          <span className="absolute top-4 right-4 text-[11px] font-bold text-[#012730] bg-white/95 px-3 py-1 rounded-full z-10">
            Free entry
          </span>
        ) : (
          <span className="absolute top-4 right-4 text-[11px] font-bold text-white bg-[#012730]/85 px-3 py-1 rounded-full z-10">
            From {event.currency} {event.price.toLocaleString()}
          </span>
        )}
        <div className="absolute bottom-4 left-4 right-4 z-10">
          <h3 className="text-[20px] sm:text-[22px] md:text-[24px] font-semibold leading-[28px] sm:leading-[30px] text-white drop-shadow-md line-clamp-2 group-hover:text-white/95 transition-colors">
            {event.title}
          </h3>
          <p className="text-[13px] text-white/90 mt-1.5 drop-shadow">Hosted by {event.organizer}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-5 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="flex items-start gap-3 rounded-[10px] bg-[#f9f9f9] px-4 py-3 border border-[#e7e7e7]/80">
            <CalendarIcon />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[#5b7575]">Date</p>
              <p className="text-[14px] font-semibold text-[#012730] mt-0.5">{event.date}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-[10px] bg-[#f9f9f9] px-4 py-3 border border-[#e7e7e7]/80">
            <ClockIcon />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[#5b7575]">Time</p>
              <p className="text-[14px] font-semibold text-[#012730] mt-0.5">{event.time}</p>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPinIcon className="mt-0.5" />
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#5b7575]">Venue</p>
            <p className="text-[14px] font-medium text-[#012730] mt-0.5 leading-snug">{event.location}</p>
          </div>
        </div>

        <CapacityBar registered={event.registered} capacity={event.capacity} />

        <div className="flex items-center justify-between gap-4 pt-1 border-t border-[#e7e7e7] mt-1">
          <span className="text-[13px] text-[#5b7575]">
            <span className="font-semibold text-[#012730]">{event.registered.toLocaleString()}</span> attending
          </span>
          <span className="text-[13px] font-semibold text-[#3fa8be] group-hover:text-[#50ac40] transition-colors shrink-0">
            View details →
          </span>
        </div>
      </div>
    </Link>
  );
}
