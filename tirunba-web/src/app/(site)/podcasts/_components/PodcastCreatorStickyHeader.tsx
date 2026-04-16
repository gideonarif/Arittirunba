"use client";

import type { PodcastCreatorProfile } from "@/lib/podcast-aggregator-data";

export default function PodcastCreatorStickyHeader({
  creator,
  sticky = true,
}: {
  creator: PodcastCreatorProfile;
  sticky?: boolean;
}) {
  return (
    <div
      className={`${sticky ? "sticky top-[calc(var(--site-service-sticky-stack-height)+8px)] z-20" : ""} mb-6 overflow-hidden rounded-[18px] border border-[#2f7f84]/30 bg-white shadow-[0px_20px_36px_-22px_rgba(47,127,132,0.55)]`}
    >
      <div className="bg-[linear-gradient(162.08deg,rgb(56,134,56)_8.49%,rgb(47,131,128)_54.15%,rgb(63,168,190)_91.51%)] px-4 py-4 sm:px-5 sm:py-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative size-16 shrink-0 overflow-hidden rounded-full border-2 border-white/60 bg-white/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={creator.avatarSrc} alt={creator.authorName} className="size-full object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-[1px] text-white/80">Creator profile</p>
            <p className="text-[20px] font-semibold leading-tight text-white">{creator.authorName}</p>
            <p className="mt-1 text-[12px] text-white/90">{creator.channels.join(" · ")}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="inline-flex h-10 items-center justify-center rounded-[10px] border border-white/45 bg-white/20 px-3.5 text-[12px] font-semibold text-white transition-colors hover:bg-white/30"
            >
              Subscribe
            </button>
            <a
              href={`https://jami.bio/${creator.jamiUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-[10px] bg-white px-3.5 text-[12px] font-semibold text-[#146275] transition-colors hover:bg-[#eef9fb]"
            >
              Tip the Creator
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
