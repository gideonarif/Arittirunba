"use client";

import Image from "next/image";
import { streamerById, type AggregatedTitle } from "@/lib/streaming-aggregates";

function formatReleaseDate(iso: string) {
  try {
    return new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export default function StreamingPosterCard({
  item,
  reminded,
  showRemind = false,
  onOpen,
  onToggleRemind,
}: {
  item: AggregatedTitle;
  reminded: boolean;
  /** Only for upcoming / unreleased titles */
  showRemind?: boolean;
  onOpen: () => void;
  onToggleRemind: (e: React.MouseEvent) => void;
}) {
  const streamer = streamerById(item.streamerId);
  const releaseLabel = formatReleaseDate(item.releaseDate);
  const primaryLine = item.kind === "music" ? item.artist : item.title;
  const secondaryLine = item.kind === "music" ? item.title : null;

  return (
    <article
      className="group relative flex flex-col rounded-[12px] border border-[#e7e7e7] bg-white p-2 shadow-[0px_3px_24px_0px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0px_12px_40px_-8px_rgba(88,92,95,0.18)]"
    >
      <button
        type="button"
        onClick={onOpen}
        className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#50ac40] rounded-[8px]"
      >
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[8px] bg-[#e8ecec]">
          <Image
            src={item.posterSrc}
            alt=""
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
          <div className="absolute bottom-2 left-2 right-2 flex flex-col gap-1">
            <div
              className={`inline-flex w-fit max-w-full items-center gap-1.5 rounded-md px-2 py-0.5 text-[10px] font-bold leading-tight shadow-sm ${streamer.pillClass}`}
            >
              {streamer.iconSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={streamer.iconSrc} alt="" className="size-3.5 shrink-0 object-contain" />
              ) : null}
              <span className="truncate">{streamer.label}</span>
            </div>
          </div>
        </div>
        <div className="mt-3 flex min-h-0 flex-col gap-1 px-0.5 pb-1">
          <h3 className="line-clamp-2 text-[14px] font-semibold leading-snug text-[#012730]">{primaryLine}</h3>
          {secondaryLine ? (
            <p className="line-clamp-2 text-[13px] font-medium text-[#5b7575]">{secondaryLine}</p>
          ) : null}
          <p className="text-[12px] text-[#5b7575]">{releaseLabel}</p>
        </div>
      </button>

      {showRemind ? (
        <div className="mt-auto flex items-center gap-2 px-0.5 pb-1 pt-1">
          <button
            type="button"
            onClick={onToggleRemind}
            className={`inline-flex h-9 flex-1 items-center justify-center rounded-[8px] border text-[12px] font-semibold transition-colors ${
              reminded
                ? "border-[#50ac40] bg-[#eef9ec] text-[#2d6a2d]"
                : "border-[#e7e7e7] bg-white text-[#012730] hover:border-[#50ac40] hover:text-[#50ac40]"
            }`}
            aria-pressed={reminded}
          >
            {reminded ? "Reminder on" : "Remind me"}
          </button>
        </div>
      ) : null}
    </article>
  );
}
