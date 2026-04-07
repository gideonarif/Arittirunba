"use client";

import Link from "next/link";
import { isNewsHubTabId } from "@/lib/news-hub-tabs";
import { newsProviderDisplayName } from "@/lib/news-providers";

const TYPE_TO_TAB: Record<string, string> = {
  article: "Articles",
  audio: "Audio",
  video: "Video",
  live: "Live",
};

/** Credit + link to provider profile and filtered hub. */
export default function NewsDetailProviderBar({
  providerSlug,
  contentType,
  hubTabFromUrl,
}: {
  providerSlug: string;
  contentType: "article" | "audio" | "video" | "live";
  hubTabFromUrl?: string | null;
}) {
  const name = newsProviderDisplayName(providerSlug);
  const tab =
    hubTabFromUrl && isNewsHubTabId(hubTabFromUrl) ? hubTabFromUrl : TYPE_TO_TAB[contentType] ?? "Articles";

  const hubQs = new URLSearchParams();
  hubQs.set("tab", tab);
  hubQs.append("provider", providerSlug);
  const hubHref = `/news?${hubQs.toString()}`;

  const profileHref = `/news/providers/${encodeURIComponent(providerSlug)}`;

  return (
    <div className="flex flex-col gap-3 rounded-[12px] border border-[#e7e7e7] bg-[#f9f9f9] px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
      <p className="text-[13px] leading-[20px] text-[#5b7575]">
        <span className="font-semibold text-[#012730]">Source:</span> {name}
        <span className="mx-2 text-[#e7e7e7]">|</span>
        Aggregated by <span className="font-semibold text-[#50ac40]">Tirunba</span>
      </p>
      <div className="flex flex-wrap gap-4 text-[13px] font-semibold">
        <Link href={profileHref} className="text-[#50ac40] underline-offset-2 hover:underline">
          Provider profile
        </Link>
        <Link href={hubHref} className="text-[#012730] underline-offset-2 hover:text-[#50ac40] hover:underline">
          More from {name}
        </Link>
      </div>
    </div>
  );
}
