"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useRef } from "react";
import type { Event } from "@/lib/mock-data";
import { formatEventDisplayDate } from "@/lib/event-display";

export interface EventDetailModalProps {
  event: Event | null;
  open: boolean;
  organizerUrl: string | null;
  onClose: () => void;
  mounted: boolean;
}

export function EventDetailModal({
  event,
  open,
  organizerUrl,
  onClose,
  mounted,
}: EventDetailModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  if (!mounted || !open || !event) return null;

  const available = Math.max(event.capacity - event.registered, 0);

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px]" aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-modal-title"
        className="relative flex max-h-[min(92dvh,920px)] w-full max-w-[620px] flex-col overflow-hidden rounded-t-[20px] border border-[#e7e7e7] bg-white shadow-[0px_24px_80px_-12px_rgba(0,0,0,0.35)] sm:rounded-[20px]"
      >
        <div className="relative aspect-[16/9] w-full shrink-0 bg-[#0f172a]">
          <Image src={event.imageSrc} alt="" fill className="object-cover" sizes="620px" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65"
            aria-label="Close"
          >
            <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="absolute bottom-4 left-4 right-4">
            <span className="mb-2 inline-flex rounded-full bg-[#50ac40] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
              {event.category}
            </span>
            <h2 id="event-modal-title" className="text-2xl font-bold leading-tight text-white">
              {event.title}
            </h2>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 py-5 sm:px-6">
          <dl className="grid grid-cols-1 gap-2 text-[13px] text-[#5b7575] sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-[#012730]">Date</dt>
              <dd>{formatEventDisplayDate(event.date)}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#012730]">Time</dt>
              <dd>{event.time}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#012730]">Location</dt>
              <dd>{event.location}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#012730]">Organizer</dt>
              <dd>{event.organizer}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#012730]">Price</dt>
              <dd>{event.price === 0 ? "Free" : `${event.price.toLocaleString()} ${event.currency}`}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#012730]">Availability</dt>
              <dd>{available.toLocaleString()} spots left</dd>
            </div>
          </dl>

          <p className="text-[14px] leading-relaxed text-[#012730]">{event.description}</p>

          <div className="flex flex-wrap gap-2">
            {event.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-[#eef7ec] px-2.5 py-1 text-[11px] font-medium text-[#2d6a2d]">
                #{tag}
              </span>
            ))}
          </div>

          <p className="rounded-[10px] border border-[#e7e7e7] bg-[#f9f9f9] px-3 py-2.5 text-[12px] leading-snug text-[#5b7575]">
            Booking continues on the organizer&apos;s page.
          </p>

          <div className="mt-auto border-t border-[#f2f2f2] pt-4">
            <a
              href={organizerUrl ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-12 w-full items-center justify-center rounded-[10px] text-[15px] font-semibold text-white transition-colors ${
                organizerUrl ? "bg-[#50ac40] hover:bg-[#438a36]" : "cursor-not-allowed bg-[#9dbf97]"
              }`}
              onClick={(e) => {
                if (!organizerUrl) e.preventDefault();
              }}
            >
              Book Event
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
