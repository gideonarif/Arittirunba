import Link from "next/link";
import type { AggregatedPodcastEpisode } from "@/lib/podcast-aggregator-data";
import { formatPodcastPlayCount, podcastThumbnailSrc } from "@/lib/podcast-aggregator-data";
import PodcastPlatformBadge from "./PodcastPlatformBadge";

export default function PodcastAuthorMoreCard({ episode }: { episode: AggregatedPodcastEpisode }) {
  return (
    <Link
      href={`/podcasts/${episode.slug}`}
      className="group flex gap-3 rounded-[14px] border border-[#e7e7e7] bg-white p-3 transition-[border-color,box-shadow] hover:border-[#50ac40]/45 hover:shadow-[0px_8px_20px_-8px_rgba(88,92,95,0.12)]"
    >
      <div className="relative size-[56px] shrink-0 overflow-hidden rounded-[10px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={podcastThumbnailSrc(episode)}
          alt=""
          className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex flex-wrap items-center gap-1.5">
          <PodcastPlatformBadge platform={episode.platform} className="!px-1.5 !py-0 !text-[9px] !normal-case !tracking-normal" />
          <span className="text-[10px] text-[#5b7575]">{formatPodcastPlayCount(episode.playCount)}</span>
        </div>
        <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#012730] group-hover:text-[#50ac40]">{episode.title}</p>
      </div>
    </Link>
  );
}
