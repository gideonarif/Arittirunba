"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useRef } from "react";
import {
  CONTENT_LANGUAGE_OPTIONS,
  MOVIE_CATEGORY_OPTIONS,
  MUSIC_GENRE_OPTIONS,
  isUpcoming,
  streamerById,
  type AggregatedTitle,
} from "@/lib/streaming-aggregates";

function languageLabels(ids: string[]) {
  return ids
    .map((id) => CONTENT_LANGUAGE_OPTIONS.find((o) => o.value === id)?.label ?? id)
    .join(" · ");
}

function formatReleaseLong(iso: string) {
  try {
    return new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

function jamiUsername(raw: string) {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function StreamingDetailModal({
  item,
  open,
  onClose,
  reminded,
  onToggleRemind,
  mounted,
}: {
  item: AggregatedTitle | null;
  open: boolean;
  onClose: () => void;
  reminded: boolean;
  onToggleRemind: () => void;
  mounted: boolean;
}) {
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

  if (!mounted || !open || !item) return null;

  const streamer = streamerById(item.streamerId);
  const showRemind = isUpcoming(item.releaseDate);
  const ctaLabel = item.kind === "movie" ? `Watch on ${streamer.label}` : `Listen on ${streamer.label}`;

  const dialog = (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px]" aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="streaming-modal-title"
        className="relative flex max-h-[min(92dvh,880px)] w-full max-w-[560px] flex-col overflow-hidden rounded-t-[20px] border border-[#e7e7e7] bg-white shadow-[0px_24px_80px_-12px_rgba(0,0,0,0.35)] sm:rounded-[20px]"
      >
        <div className="relative aspect-[16/9] w-full shrink-0 bg-[#0f172a] sm:aspect-[2/1]">
          <Image
            src={item.posterSrc}
            alt=""
            fill
            className="object-cover object-[center_20%]"
            sizes="560px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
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
            <div
              className={`mb-2 inline-flex items-center gap-2 rounded-lg px-2.5 py-1 text-[11px] font-bold ${streamer.pillClass}`}
            >
              {streamer.iconSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={streamer.iconSrc} alt="" className="size-4 object-contain" />
              ) : null}
              {streamer.label}
            </div>
            <h2 id="streaming-modal-title" className="text-xl font-bold leading-tight text-white sm:text-2xl">
              {item.kind === "music" ? (
                <>
                  {item.title}
                  <span className="mt-1 block text-[15px] font-semibold text-white/85">{item.artist}</span>
                </>
              ) : (
                item.title
              )}
            </h2>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 py-5 sm:px-6">
          <dl className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[#5b7575]">
            <div>
              <dt className="sr-only">Release</dt>
              <dd>
                <span className="font-semibold text-[#012730]">Release · </span>
                {formatReleaseLong(item.releaseDate)}
              </dd>
            </div>
            <div className="basis-full sm:basis-auto">
              <span className="font-semibold text-[#012730]">Provider · </span>
              {streamer.label}
            </div>
            {item.kind === "movie" && (item.runtimeMin || item.ratingLabel) ? (
              <div className="flex flex-wrap gap-3">
                {item.runtimeMin ? (
                  <span>
                    <span className="font-semibold text-[#012730]">Runtime · </span>
                    {item.runtimeMin} min
                  </span>
                ) : null}
                {item.ratingLabel ? (
                  <span>
                    <span className="font-semibold text-[#012730]">Rating · </span>
                    {item.ratingLabel}
                  </span>
                ) : null}
              </div>
            ) : null}
            {item.kind === "music" && item.subtitle ? (
              <div>
                <span className="font-semibold text-[#012730]">Format · </span>
                {item.subtitle}
              </div>
            ) : null}
            {item.kind === "movie" ? (
              <div className="basis-full">
                <span className="font-semibold text-[#012730]">Category · </span>
                {MOVIE_CATEGORY_OPTIONS.find((o) => o.value === item.category)?.label ?? item.category}
              </div>
            ) : (
              <div className="basis-full">
                <span className="font-semibold text-[#012730]">Genre · </span>
                {MUSIC_GENRE_OPTIONS.find((o) => o.value === item.genre)?.label ?? item.genre}
              </div>
            )}
            <div className="basis-full">
              <span className="font-semibold text-[#012730]">Languages · </span>
              {languageLabels(item.languages)}
            </div>
          </dl>

          <p className="text-[14px] leading-relaxed text-[#012730]">{item.synopsis}</p>

          {item.kind === "movie" ? (
            <p className="rounded-[10px] border border-[#e7e7e7] bg-[#f9f9f9] px-3 py-2.5 text-[12px] leading-snug text-[#5b7575]">
              This title streams exclusively on Arts Plus.
            </p>
          ) : (
            <p className="rounded-[10px] border border-[#e7e7e7] bg-[#f9f9f9] px-3 py-2.5 text-[12px] leading-snug text-[#5b7575]">
              You’ll leave Tirunba to open {streamer.label}. If you’re signed in there, playback continues in their app
              or site — we don’t host the content.
            </p>
          )}

          <div className="mt-auto flex flex-col gap-2 border-t border-[#f2f2f2] pt-4">
            <a
              href={item.deepLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-[10px] bg-[#50ac40] text-[15px] font-semibold text-white shadow-[0px_4px_16px_rgba(80,172,64,0.35)] transition-colors hover:bg-[#438a36]"
            >
              {ctaLabel}
            </a>
            {item.kind === "music" ? (
              <a
                href={`https://jami.bio/${jamiUsername(item.artist)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-[10px] border border-[#e7e7e7] bg-white text-[14px] font-semibold text-[#012730] transition-colors hover:border-[#50ac40]"
              >
                Tip the Artist
              </a>
            ) : null}
            {showRemind ? (
              <button
                type="button"
                onClick={onToggleRemind}
                className={`inline-flex h-11 items-center justify-center rounded-[10px] border text-[14px] font-semibold transition-colors ${
                  reminded
                    ? "border-[#50ac40] bg-[#eef9ec] text-[#2d6a2d]"
                    : "border-[#e7e7e7] bg-white text-[#012730] hover:border-[#50ac40]"
                }`}
                aria-pressed={reminded}
              >
                {reminded ? "We’ll notify you at release" : "Remind me at release"}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(dialog, document.body);
}
