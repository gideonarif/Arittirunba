import Link from "next/link";
import type { AggregatedPodcastEpisode } from "@/lib/podcast-aggregator-data";
import { formatPodcastPlayCount, podcastThumbnailSrc } from "@/lib/podcast-aggregator-data";
import PodcastPlatformBadge from "./PodcastPlatformBadge";

export default function PodcastRelatedCard({ episode }: { episode: AggregatedPodcastEpisode }) {
  return (
    <Link
      href={`/podcasts/${episode.slug}`}
      className="group flex flex-col overflow-hidden rounded-[16px] border border-[#e7e7e7] bg-white transition-[border-color,box-shadow] hover:border-[#50ac40]/40 hover:shadow-[0px_8px_24px_-10px_rgba(88,92,95,0.12)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={podcastThumbnailSrc(episode)}
          alt=""
          className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-semibold text-[#012730]">{episode.authorName}</span>
          <PodcastPlatformBadge platform={episode.platform} className="!normal-case !tracking-normal !text-[9px]" />
        </div>
        <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-[#012730] group-hover:text-[#50ac40]">
          {episode.title}
        </h3>
        <p className="line-clamp-2 text-[13px] leading-relaxed text-[#5b7575]">{episode.excerpt}</p>
        <p className="text-[11px] text-[#5b7575]">{formatPodcastPlayCount(episode.playCount)}</p>
      </div>
    </Link>
  );
}
