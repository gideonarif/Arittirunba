import type { PodcastAggregatorPlatform } from "@/lib/podcast-aggregator-data";
import { podcastPlatformLabel } from "@/lib/podcast-aggregator-data";

function PlatformGlyph({ platform }: { platform: PodcastAggregatorPlatform }) {
  const common = "size-3.5 shrink-0";
  if (platform === "spotify") {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2zm4.59 14.52a.75.75 0 01-1.03.25 8.86 8.86 0 00-8.95-.34.75.75 0 11-.7-1.33 10.36 10.36 0 0110.45.4c.36.22.48.68.23 1.02zm1.47-2.72a.94.94 0 01-1.29.31 10.98 10.98 0 00-11.04-.43.94.94 0 11-.87-1.66 12.85 12.85 0 0112.95.5c.43.25.56.84.25 1.28zm.13-2.84a13.9 13.9 0 00-13.96-.56 1.12 1.12 0 11-1.04-1.98 16.1 16.1 0 0116.22.65 1.12 1.12 0 11-1.22 1.89z" />
      </svg>
    );
  }
  if (platform === "apple") {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2a7 7 0 100 14 7 7 0 000-14zm0 2.2a4.8 4.8 0 110 9.6 4.8 4.8 0 010-9.6zm0 11.2c-1.3 0-2.2.9-2.2 2.2v2.4h4.4v-2.4c0-1.3-.9-2.2-2.2-2.2z" />
      </svg>
    );
  }
  return (
    <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
    </svg>
  );
}

export default function PodcastPlatformBadge({
  platform,
  className = "",
}: {
  platform: PodcastAggregatorPlatform;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-[#e7e7e7] bg-white px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#5b7575] ${className}`}
    >
      <PlatformGlyph platform={platform} />
      {podcastPlatformLabel(platform)}
    </span>
  );
}
