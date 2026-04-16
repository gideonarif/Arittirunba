"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { NEWS } from "@/lib/mock-data";
import { normalizeNewsHubTab, type NewsHubTabId } from "@/lib/news-hub-tabs";
import { NEWS_FILTER_QUERY, filterNewsList } from "@/lib/news-filter-utils";
import { newsProviderDisplayName } from "@/lib/news-providers";
import { getNewsPhoto, getNewsThumbnail } from "@/lib/news-images";
import { NewsCardFull } from "@/design-system/patterns";
import NewsHubToolbar from "./_components/NewsHubToolbar";

/* Hub tabs — same chrome; `NewsHubTabId` is the single source in `news-hub-tabs.ts` */
type NewsType = NewsHubTabId;
type StoryCardType = "audio" | "video" | "article";

const CATEGORIES = ["All", "Finance", "Technology", "Agriculture", "Energy", "Education", "Tourism"];
const OVERLAY    = "linear-gradient(-89.2deg, rgba(255,255,255,0) 5.3%, rgba(9,64,9,0.75) 68%)";

/** Stable image index from full catalog (filters preserve correct art) */
function photoIdx(article: (typeof NEWS)[number]) {
  const i = NEWS.findIndex((a) => a.id === article.id);
  return i >= 0 ? i : 0;
}

function timeAgo(d: string) {
  const days = Math.floor((Date.now() - new Date(d).getTime()) / 86_400_000);
  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";
  if (days < 7)  return `${days} days ago`;
  return `${Math.floor(days / 7)} weeks ago`;
}

function asClipUrl(videoUrl: string, startSec: number, endSec: number) {
  const safeStart = Math.max(0, Math.floor(startSec));
  const safeEnd = Math.max(safeStart + 1, Math.floor(endSec));
  if (videoUrl.includes("youtube.com/embed/")) {
    return `${videoUrl}${videoUrl.includes("?") ? "&" : "?"}start=${safeStart}&end=${safeEnd}`;
  }
  return videoUrl;
}

function toEmbedUrl(youtubeId: string, autoplay = false) {
  const params = autoplay ? "autoplay=1&mute=1&rel=0&modestbranding=1" : "rel=0&modestbranding=1";
  return `https://www.youtube.com/embed/${youtubeId}?${params}`;
}

function inferStoryCardType(article: (typeof NEWS)[number]): StoryCardType {
  const tags = article.tags.map((t) => t.toLowerCase());
  if (tags.includes("audio") || tags.includes("podcast")) return "audio";
  if (tags.includes("live") || tags.includes("breaking-live")) return "video";
  if (tags.includes("video") || Boolean(article.youtubeId)) return "video";
  return "article";
}

function matchesActiveTabType(article: (typeof NEWS)[number], tab: NewsType): boolean {
  const tags = article.tags.map((t) => t.toLowerCase());
  const isAudio = tags.includes("audio") || tags.includes("podcast");
  const isVideo = tags.includes("video") || Boolean(article.youtubeId);
  const isLive = tags.includes("live") || tags.includes("breaking-live");

  if (tab === "Articles") return !isAudio && !isVideo && !isLive;
  if (tab === "Audio") return isAudio;
  if (tab === "Video") return isVideo;
  if (tab === "Live") return isLive;
  return true;
}

function StoryTypeBadge({ type }: { type: StoryCardType }) {
  const label = type === "audio" ? "🎧 Audio" : type === "video" ? "🎥 Video" : "📄 Article";
  const tone =
    type === "audio"
      ? "bg-[#012730]/80 text-white"
      : type === "video"
        ? "bg-[#d00416]/90 text-white"
        : "bg-white/90 text-[#012730]";

  return (
    <span
      className={`pointer-events-none absolute left-3 top-3 z-[11] inline-flex h-6 items-center rounded-full px-2.5 text-[11px] font-semibold ${tone}`}
    >
      {label}
    </span>
  );
}

function CategoryMiniCard({
  article,
  image,
  hubTab,
}: {
  article: (typeof NEWS)[number];
  image: string;
  hubTab: NewsType;
}) {
  return (
    <Link
      href={`/news/${article.slug}?type=article&tab=${encodeURIComponent(hubTab)}`}
      className="group flex items-start gap-3 rounded-[12px] border border-[#e7e7e7] bg-white p-3 transition-[border-color,box-shadow] hover:border-[#50ac40]/50 hover:shadow-[0px_8px_24px_-10px_rgba(88,92,95,0.16)]"
    >
      <div className="relative size-[58px] shrink-0 overflow-hidden rounded-[8px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt=""
          className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="line-clamp-2 text-[12px] font-semibold leading-[16px] text-[#012730] transition-colors group-hover:text-[#50ac40]">
          {article.title}
        </p>
        <p className="text-[10px] leading-[15px] text-[#5b7575]">
          {newsProviderDisplayName(article.providerSlug)} · {timeAgo(article.publishedAt)}
        </p>
      </div>
    </Link>
  );
}

function CategoriesTwoColumnSection({
  articles,
  hubTab,
}: {
  articles: typeof NEWS;
  hubTab: NewsType;
}) {
  const preferred = ["Finance", "Sports", "Politics", "Technology", "Agriculture", "Energy", "Education", "Tourism"];
  const available = Array.from(new Set(articles.map((a) => a.category)));
  const ordered = [
    ...preferred.filter((c) => available.includes(c)),
    ...available.filter((c) => !preferred.includes(c)),
  ];
  // Show more categories while preserving the two-column layout.
  const categories = ordered.length > 0 ? ordered.slice(0, 6) : ["Finance", "Technology"];

  function cardsForCategory(category: string) {
    const primary = articles.filter((a) => a.category === category);
    const fallback = articles.filter((a) => a.category !== category);
    const pool = [...primary, ...fallback];
    if (pool.length === 0) return [];
    return Array.from({ length: Math.min(4, pool.length) }, (_, i) => pool[i % pool.length]!);
  }

  return (
    <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] py-10">
      <div className="mb-6 flex flex-col gap-1">
        <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">Categories</span>
        <h2 className="text-[28px] font-semibold leading-[36px] text-[#012730]">Category Highlights</h2>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {categories.map((category) => {
          const cards = cardsForCategory(category);
          return (
            <div
              key={category}
              className="rounded-[16px] border border-[#e7e7e7] bg-white p-4 sm:p-5"
              style={{ boxShadow: "0px 16px 32px -20px rgba(88,92,95,0.14)" }}
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-[18px] font-semibold leading-6 text-[#012730]">{category}</h3>
                <Link
                  href={`/news?tab=Articles&cat=${encodeURIComponent(category)}`}
                  className="text-[12px] font-semibold text-[#5b7575] transition-colors hover:text-[#50ac40]"
                >
                  View all →
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {cards.map((a, idx) => (
                  <CategoryMiniCard
                    key={`${category}-${a.id}-${idx}`}
                    article={a}
                    image={getNewsThumbnail(photoIdx(a) + idx + 2)}
                    hubTab={hubTab}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ── Section header ──────────────────────────────────────────────────── */
function SectionTitle({ label, title, href }: { label?: string; title: string; href?: string }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-1">
        {label && <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">{label}</span>}
        <h2 className="text-[28px] font-semibold leading-[36px] text-[#012730]">{title}</h2>
      </div>
      {href ? (
        <Link href={href} className="text-[14px] font-semibold text-[#5b7575] hover:text-[#50ac40] transition-colors whitespace-nowrap">
          View all →
        </Link>
      ) : null}
    </div>
  );
}

function HubPreviewSection({
  label,
  title,
  tab,
  activeType,
  articles,
}: {
  label: string;
  title: string;
  tab: NewsHubTabId;
  activeType: NewsType;
  articles: typeof NEWS;
}) {
  const preview = articles.slice(0, 6);
  if (preview.length === 0) return null;
  return (
    <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] py-10">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">{label}</span>
          <h2 className="text-[28px] font-semibold leading-[36px] text-[#012730]">{title}</h2>
        </div>
        <Link
          href={`/news?tab=${encodeURIComponent(tab)}`}
          className="text-[14px] font-semibold text-[#5b7575] hover:text-[#50ac40] transition-colors whitespace-nowrap"
        >
          See more →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {preview.map((a) => (
          <div key={`${tab}-${a.id}`} className="relative">
            <StoryTypeBadge type={inferStoryCardType(a)} />
            <NewsCardFull
              size="big"
              type={inferStoryCardType(a)}
              hubTab={activeType}
              slug={a.slug}
              title={a.title}
              excerpt={a.excerpt}
              image={getNewsPhoto(photoIdx(a) + 1)}
              source={newsProviderDisplayName(a.providerSlug)}
              timeAgo={timeAgo(a.publishedAt)}
              category={a.category}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function pickLatestPreviewItems(list: typeof NEWS, count = 6) {
  if (list.length === 0) return [];
  const base = list.length > 4 ? list.slice(4) : list.slice(1);
  const pool = base.length > 0 ? base : list;
  if (pool.length >= count) return pool.slice(0, count);
  return Array.from({ length: Math.min(count, Math.max(count, pool.length)) }, (_, i) => pool[i % pool.length]!);
}

/* ── Magazine row: 3 small | 1 big | 3 small ─────────────────────────── */
function MagazineSection({
  label, title, href, articles, imgOffset = 0, cardType = "article", hubTab,
}: {
  label?: string; title: string; href: string;
  articles: typeof NEWS; imgOffset?: number;
  cardType?: "article" | "live" | "audio" | "video";
  hubTab?: NewsType;
}) {
  if (articles.length === 0) {
    return (
      <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] py-10">
        {label && title && <SectionTitle label={label} title={title} href={href} />}
        <p className="rounded-[12px] border border-[#e7e7e7] bg-white px-5 py-8 text-center text-[15px] text-[#5b7575]">
          No stories match your filters. Try clearing filters or choosing another category.
        </p>
      </section>
    );
  }

  const left   = articles.slice(0, 3);
  const center = articles[3] ?? articles[0];
  const right  = articles.slice(4, 7);

  return (
    <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] py-10">
      <SectionTitle label={label} title={title} href={href} />
      <div className="grid grid-cols-[1fr_1.8fr_1fr] gap-5 items-start">
        <div className="flex flex-col gap-3">
          {left.map((a) => (
            <NewsCardFull key={a.id} size="small" type={cardType} hubTab={hubTab}
              slug={a.slug} title={a.title} excerpt={a.excerpt}
              image={getNewsThumbnail(photoIdx(a) + imgOffset)}
              thumbnail={getNewsThumbnail(photoIdx(a) + imgOffset)}
              source={newsProviderDisplayName(a.providerSlug)} timeAgo={timeAgo(a.publishedAt)} category={a.category} />
          ))}
        </div>
        <NewsCardFull size="big" type={cardType} hubTab={hubTab}
          slug={center.slug} title={center.title} excerpt={center.excerpt}
          image={getNewsPhoto(photoIdx(center) + imgOffset)}
          source={newsProviderDisplayName(center.providerSlug)} timeAgo={timeAgo(center.publishedAt)} category={center.category} />
        <div className="flex flex-col gap-3">
          {right.map((a) => (
            <NewsCardFull key={a.id} size="small" type={cardType} hubTab={hubTab}
              slug={a.slug} title={a.title} excerpt={a.excerpt}
              image={getNewsThumbnail(photoIdx(a) + imgOffset)}
              thumbnail={getNewsThumbnail(photoIdx(a) + imgOffset)}
              source={newsProviderDisplayName(a.providerSlug)} timeAgo={timeAgo(a.publishedAt)} category={a.category} />
          ))}
        </div>
      </div>
    </section>
  );
}

type CardType = "article" | "audio" | "video" | "live";

function SourceMetaRow({
  providerSlug,
  publishedAt,
}: {
  providerSlug: string;
  publishedAt: string;
}) {
  function reportContent() {
    if (typeof window === "undefined") return;
    window.alert("Thanks. This content has been flagged for review.");
  }

  return (
    <div className="flex flex-wrap items-center gap-4 border-y border-[#e7e7e7] py-3">
      <div className="flex items-center gap-2 shrink-0">
        <span className="size-7 rounded-full bg-[#e7e7e7]" aria-hidden />
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[#012730]">{newsProviderDisplayName(providerSlug)}</p>
          <p className="text-[11px] text-[#5b7575]">News provider</p>
        </div>
      </div>
      <span className="text-[13px] text-[#5b7575] shrink-0">· {timeAgo(publishedAt)}</span>
      <div className="ml-auto flex items-center gap-4 flex-wrap">
        <button className="flex items-center gap-1.5 text-[13px] font-medium text-[#5b7575] hover:text-[#50ac40] transition-colors whitespace-nowrap">
          <svg className="size-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
          2.5k
        </button>
        <button className="flex items-center gap-1.5 text-[13px] font-medium text-[#5b7575] hover:text-[#50ac40] transition-colors whitespace-nowrap">
          <svg className="size-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
          </svg>
          Save
        </button>
        <button className="flex items-center gap-1.5 text-[13px] font-medium text-[#5b7575] hover:text-[#50ac40] transition-colors whitespace-nowrap">
          <svg className="size-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
          </svg>
          Share
        </button>
        <button
          type="button"
          onClick={reportContent}
          className="flex items-center gap-1.5 text-[13px] font-medium text-[#5b7575] hover:text-[#d00416] transition-colors whitespace-nowrap"
        >
          <svg className="size-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v18m0-12h11l-1.5 3L16 15H5" />
          </svg>
          Report
        </button>
      </div>
    </div>
  );
}

function InlineRelatedCard({
  article,
  image,
  active,
  onSelect,
}: {
  article: (typeof NEWS)[number];
  image: string;
  active: boolean;
  onSelect: () => void;
}) {
  function reportInline(e: MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    if (typeof window === "undefined") return;
    window.alert("Thanks. This content has been flagged for review.");
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group flex w-full flex-col gap-2.5 rounded-[16px] border-t-2 bg-white p-4 text-left transition-[border-color,box-shadow] ${
        active
          ? "border-[#50ac40] shadow-[0px_16px_32px_-12px_rgba(80,172,64,0.18)]"
          : "border-[#50ac40] shadow-[0px_4px_16px_0px_rgba(88,92,95,0.08)] hover:shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.12)]"
      }`}
    >
      <div className="flex items-center gap-2">
        <span className="size-4 rounded-full bg-[#e7e7e7]" aria-hidden />
        <span className="text-[10px] text-[#5b7575]">{newsProviderDisplayName(article.providerSlug)}</span>
        <ul className="flex text-[10px] text-[#5b7575]">
          <li className="list-disc ml-3">{timeAgo(article.publishedAt)}</li>
        </ul>
      </div>
      <div className="flex items-start gap-3">
        <div className="relative size-[64px] shrink-0 overflow-hidden rounded-[10px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105" />
        </div>
        <p className="min-w-0 flex-1 text-[13px] font-semibold leading-[18px] text-[#012730] line-clamp-3 group-hover:text-[#50ac40] transition-colors">
          {article.title}
        </p>
      </div>
      <div className="mt-1 flex justify-end">
        <button
          type="button"
          onClick={reportInline}
          className="inline-flex items-center gap-1 rounded-full border border-[#e7e7e7] px-2 py-0.5 text-[10px] font-semibold text-[#5b7575] hover:border-[#d00416]/40 hover:text-[#d00416]"
        >
          <svg className="size-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v18m0-12h11l-1.5 3L16 15H5" />
          </svg>
          Flag content
        </button>
      </div>
    </button>
  );
}

function AudioPlayerInline() {
  return (
    <div
      className="bg-white border border-[#e7e7e7] rounded-[16px] p-6 flex flex-col gap-5"
      style={{ boxShadow: "0px 4px 16px 0px rgba(88,92,95,0.08)" }}
    >
      <div className="flex items-end gap-[3px] h-14 justify-center">
        {[4,7,12,9,16,11,20,14,8,18,13,22,10,17,7,14,19,11,8,15,6,12,9,16,11,20,14,8,13,10].map((h, i) => (
          <div
            key={i}
            className={`rounded-full ${i < 14 ? "bg-[#50ac40]" : "bg-[#e7e7e7]"}`}
            style={{ width: 4, height: `${h * 2.2}px` }}
          />
        ))}
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="w-full h-1.5 bg-[#e7e7e7] rounded-full overflow-hidden cursor-pointer">
          <div className="h-full bg-[#50ac40] rounded-full w-[45%]" />
        </div>
        <div className="flex items-center justify-between text-[12px] text-[#5b7575]">
          <span>1:58</span><span>4:32</span>
        </div>
      </div>
      <div className="flex items-center justify-center gap-8">
        <button className="text-[#5b7575] hover:text-[#012730] transition-colors" type="button">
          <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z"/>
          </svg>
        </button>
        <button type="button" className="size-14 bg-[#50ac40] hover:bg-[#408a32] rounded-full flex items-center justify-center text-white transition-colors shadow-md">
          <svg className="size-7 ml-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden><path d="M8 5v14l11-7z"/></svg>
        </button>
        <button className="text-[#5b7575] hover:text-[#012730] transition-colors" type="button">
          <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z"/>
          </svg>
        </button>
      </div>
      <div className="flex items-center justify-between">
        <button type="button" className="border border-[#e7e7e7] rounded-full px-3 py-1 text-[12px] font-semibold text-[#5b7575] hover:border-[#50ac40] transition-colors">1× speed</button>
        <div className="flex items-center gap-2 text-[#5b7575]">
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M12 6v12m-3.536-9.536a5 5 0 000 7.072"/>
          </svg>
          <div className="w-20 h-1.5 bg-[#e7e7e7] rounded-full cursor-pointer">
            <div className="h-full bg-[#5b7575] rounded-full w-4/5" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MainStoryInline({
  article,
  type,
  hubTab,
  imgIdx,
}: {
  article: (typeof NEWS)[number];
  type: CardType;
  hubTab: NewsType;
  imgIdx: number;
}) {
  const youtubeId = (article as { youtubeId?: string }).youtubeId;
  const directVideoUrl = (article as { videoUrl?: string }).videoUrl;
  const showDirectVideo = (type === "video" || type === "live") && typeof directVideoUrl === "string" && directVideoUrl.length > 0;
  const showYouTube = (type === "video" || type === "live") && !showDirectVideo && typeof youtubeId === "string" && youtubeId.length > 0;
  const isVideoContent = type === "video" || type === "live";
  const clipVideoUrl = directVideoUrl ?? (youtubeId ? toEmbedUrl(youtubeId, type === "live") : "");
  const [hasPlaybackBuffer, setHasPlaybackBuffer] = useState(false);
  const canClip =
    isVideoContent &&
    (type === "live" ? (showDirectVideo ? hasPlaybackBuffer : Boolean(youtubeId)) : Boolean(directVideoUrl || youtubeId));
  const clipReason =
    type === "live" && !directVideoUrl && !youtubeId
      ? "Live clipping is available only when playback buffer exists."
      : "Clipping is available for playable video only.";
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const playbackRef = useRef<HTMLVideoElement | null>(null);
  const MAX_CLIP_SECONDS = 60;
  const TIMELINE_SECONDS = 300;
  const [trimMode, setTrimMode] = useState(false);
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(30);
  const [trimStatus, setTrimStatus] = useState<"idle" | "loading" | "ready">("idle");
  const [clipUrl, setClipUrl] = useState("");
  const [clipError, setClipError] = useState("");
  const [shareError, setShareError] = useState("");

  const [videoDuration, setVideoDuration] = useState(TIMELINE_SECONDS);
  const [timelineFrames, setTimelineFrames] = useState<string[]>([]);
  const [isExtractingFrames, setIsExtractingFrames] = useState(false);
  const timelineMax = Math.max(1, Math.floor(videoDuration || TIMELINE_SECONDS));
  const frameThumbs = useMemo(
    () => (timelineFrames.length > 0 ? timelineFrames : Array.from({ length: 24 }, (_, i) => getNewsThumbnail(imgIdx + i + 1))),
    [timelineFrames, imgIdx],
  );
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [draggingHandle, setDraggingHandle] = useState<"start" | "end" | null>(null);
  const [sharePopupOpen, setSharePopupOpen] = useState(false);

  function seekVideo(seconds: number) {
    if (playbackRef.current) {
      playbackRef.current.currentTime = Math.max(0, Math.min(seconds, timelineMax));
      return;
    }
    if (!iframeRef.current || !showYouTube) return;
    iframeRef.current.contentWindow?.postMessage(
      JSON.stringify({
        event: "command",
        func: "seekTo",
        args: [Math.floor(seconds), true],
      }),
      "*",
    );
  }

  async function extractTimelineFrames(videoUrl: string, durationSeconds: number) {
    if (typeof window === "undefined") return;
    setIsExtractingFrames(true);
    try {
      const extractor = document.createElement("video");
      extractor.crossOrigin = "anonymous";
      extractor.src = videoUrl;
      extractor.muted = true;
      extractor.playsInline = true;
      extractor.preload = "auto";

      await new Promise<void>((resolve, reject) => {
        extractor.addEventListener("loadedmetadata", () => resolve(), { once: true });
        extractor.addEventListener("error", () => reject(new Error("Failed to load video for frame extraction.")), { once: true });
      });

      const targetFrames = 18;
      const actualDuration = Number.isFinite(extractor.duration) && extractor.duration > 0 ? extractor.duration : durationSeconds;
      const canvas = document.createElement("canvas");
      canvas.width = 140;
      canvas.height = 80;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable.");

      const captures: string[] = [];
      for (let i = 0; i < targetFrames; i += 1) {
        const t = (i / Math.max(1, targetFrames - 1)) * Math.max(1, actualDuration - 0.05);
        // eslint-disable-next-line no-await-in-loop
        await new Promise<void>((resolve) => {
          extractor.addEventListener("seeked", () => resolve(), { once: true });
          extractor.currentTime = t;
        });
        ctx.drawImage(extractor, 0, 0, canvas.width, canvas.height);
        captures.push(canvas.toDataURL("image/jpeg", 0.72));
      }
      setTimelineFrames(captures);
    } catch {
      setTimelineFrames([]);
    } finally {
      setIsExtractingFrames(false);
    }
  }

  function updateHandleFromClientX(handle: "start" | "end", clientX: number) {
    const timeline = timelineRef.current;
    if (!timeline) return;
    const rect = timeline.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const nextTime = Math.round(ratio * timelineMax);

    if (handle === "start") {
      const nextStart = Math.min(nextTime, trimEnd - 1);
      const nextEnd = trimEnd - nextStart > MAX_CLIP_SECONDS ? nextStart + MAX_CLIP_SECONDS : trimEnd;
      setTrimStart(nextStart);
      setTrimEnd(nextEnd);
      seekVideo(nextStart);
      return;
    }

    const nextEnd = Math.max(nextTime, trimStart + 1);
    const nextStart = nextEnd - trimStart > MAX_CLIP_SECONDS ? nextEnd - MAX_CLIP_SECONDS : trimStart;
    setTrimStart(nextStart);
    setTrimEnd(nextEnd);
    seekVideo(nextEnd);
  }

  async function createClipInline() {
    setTrimStatus("loading");
    setClipError("");
    setShareError("");
    try {
      const res = await fetch("/api/news/clips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          video_url: clipVideoUrl,
          start_time: trimStart,
          end_time: trimEnd,
          add_watermark: true,
        }),
      });
      const payload = (await res.json()) as { clip_url?: string; error?: string };
      if (!res.ok || !payload.clip_url) throw new Error(payload.error ?? "Clip generation failed.");
      setClipUrl(payload.clip_url);
      setTrimStatus("ready");
    } catch (error) {
      setTrimStatus("idle");
      setClipError(error instanceof Error ? error.message : "Unable to generate clip.");
    }
  }

  async function shareClipInline() {
    if (!clipUrl) return;
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: `${article.title} — Clip`,
          text: "Shared from Tirunba News",
          url: clipUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(clipUrl);
      setShareError("Link copied. Native share is unavailable on this device.");
    } catch {
      setShareError("Share failed. Please try again.");
    }
  }

  async function ensureClipAndOpenShare() {
    if (!clipUrl) {
      await createClipInline();
      return;
    }
    setSharePopupOpen(true);
  }

  const socialShareTargets = useMemo(
    () =>
      clipUrl
        ? [
            {
              id: "whatsapp",
              label: "WhatsApp",
              href: `https://wa.me/?text=${encodeURIComponent(`Shared from Tirunba News: ${clipUrl}`)}`,
            },
            {
              id: "telegram",
              label: "Telegram",
              href: `https://t.me/share/url?url=${encodeURIComponent(clipUrl)}&text=${encodeURIComponent("Shared from Tirunba News")}`,
            },
            {
              id: "instagram",
              label: "Instagram",
              href: `https://www.instagram.com/`,
            },
          ]
        : [],
    [clipUrl],
  );

  useEffect(() => {
    if (!trimMode || !showDirectVideo || !directVideoUrl) return;
    if (timelineFrames.length > 0 || isExtractingFrames) return;
    void extractTimelineFrames(directVideoUrl, timelineMax);
  }, [trimMode, showDirectVideo, directVideoUrl, timelineFrames.length, isExtractingFrames, timelineMax]);

  function renderTrimOverlay() {
    if (!trimMode || !isVideoContent) return null;
    return (
      <>
        <div className="absolute inset-0 bg-black/35" aria-hidden />
        <div className="absolute inset-x-3 bottom-3 z-20 rounded-[12px] bg-black/55 p-2.5 text-white backdrop-blur-sm sm:inset-x-4 sm:bottom-4 sm:p-3">
          <div className="mb-2 flex items-center justify-between gap-2 text-[11px] sm:text-[12px]">
            <button
              type="button"
              onClick={() => {
                setTrimMode(false);
                setTrimStatus("idle");
                setClipUrl("");
                setClipError("");
                setShareError("");
              }}
              className="rounded-full border border-white/35 px-2.5 py-1 font-semibold text-white/90 hover:bg-white/10"
            >
              Cancel
            </button>
            <span className="font-semibold">{Math.floor(trimEnd - trimStart)}s selected</span>
            <button
              type="button"
              disabled={!canClip || trimStatus === "loading"}
              onClick={ensureClipAndOpenShare}
              className="rounded-full bg-[#0b84c6] px-3 py-1 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {trimStatus === "loading" ? "Preparing..." : "Share clip"}
            </button>
          </div>

          <div className="mb-2 overflow-x-auto rounded-[10px]">
            <div className="flex min-w-[580px] gap-1">
              {frameThumbs.map((thumb, idx) => (
                <div key={`overlay-thumb-${idx}`} className="relative h-10 w-16 shrink-0 overflow-hidden rounded-[4px] sm:h-12 sm:w-20">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb} alt="" className="absolute inset-0 size-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div
            ref={timelineRef}
            className="relative h-8 cursor-pointer rounded-full bg-white/25"
            onPointerMove={(e) => {
              if (!draggingHandle) return;
              updateHandleFromClientX(draggingHandle, e.clientX);
            }}
            onPointerUp={() => setDraggingHandle(null)}
            onPointerLeave={() => setDraggingHandle(null)}
          >
            <div className="absolute inset-y-2 left-0 right-0 rounded-full bg-white/30" />
            <div
              className="absolute inset-y-2 rounded-full bg-white"
              style={{
                left: `${(trimStart / timelineMax) * 100}%`,
                width: `${((trimEnd - trimStart) / timelineMax) * 100}%`,
              }}
            />

            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                setDraggingHandle("start");
              }}
              className="absolute top-1/2 z-10 h-6 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-[#0b84c6] shadow-sm"
              style={{ left: `${(trimStart / timelineMax) * 100}%` }}
              aria-label="Drag clip start"
            />

            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                setDraggingHandle("end");
              }}
              className="absolute top-1/2 z-10 h-6 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-[#0b84c6] shadow-sm"
              style={{ left: `${(trimEnd / timelineMax) * 100}%` }}
              aria-label="Drag clip end"
            />
          </div>
          {isExtractingFrames ? <p className="mt-1 text-[10px] text-white/80">Extracting real video frames...</p> : null}
        </div>
      </>
    );
  }

  function renderClipActionButton() {
    if (!isVideoContent) return null;
    return (
      <button
        type="button"
        disabled={!canClip}
        onClick={() => {
          setTrimMode(true);
          setTrimStatus("idle");
          setClipError(canClip ? "" : clipReason);
          setClipUrl("");
          setShareError("");
          seekVideo(trimStart);
        }}
        className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-2 rounded-full bg-[#50ac40] px-3.5 py-2 text-[12px] font-semibold text-white shadow-[0px_8px_18px_-8px_rgba(80,172,64,0.8)] transition-colors hover:bg-[#408a32] disabled:cursor-not-allowed disabled:bg-[#7aa972] disabled:opacity-70 sm:bottom-4 sm:right-4 sm:px-4 sm:text-[13px]"
      >
        <span>✂</span>
        Clip and share
      </button>
    );
  }

  return (
    <article className="flex flex-col gap-6 min-w-0 overflow-hidden">
      {type === "live" && (
        <div className="flex items-center gap-3 bg-[#fbe6e8] border border-[#d00416]/20 rounded-[12px] px-5 py-3">
          <span className="size-2.5 rounded-full bg-[#d00416] animate-pulse shrink-0" />
          <span className="text-[14px] font-bold text-[#d00416] tracking-wide">LIVE</span>
          <span className="text-[14px] text-[#012730]">Broadcasting now — updating every 60 seconds</span>
        </div>
      )}

      <h1 className="text-[32px] font-semibold leading-[40px] text-[#012730]">{article.title}</h1>

      <SourceMetaRow providerSlug={article.providerSlug} publishedAt={article.publishedAt} />

      {type === "article" && (
        <div className="relative w-full max-w-full rounded-[16px] overflow-hidden h-[240px] sm:h-[320px] lg:h-[400px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={getNewsPhoto(imgIdx)} alt={article.title} className="absolute inset-0 size-full object-cover" />
        </div>
      )}

      {type === "video" && (
        <div className="relative rounded-[16px] overflow-hidden aspect-video bg-[#012730]" style={{ boxShadow: "0px 8px 32px 0px rgba(88,92,95,0.12)" }}>
          {showDirectVideo ? (
            <video
              ref={playbackRef}
              src={directVideoUrl}
              controls
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full"
              onLoadedMetadata={(e) => {
                const d = e.currentTarget.duration;
                if (Number.isFinite(d) && d > 0) {
                  const safeDuration = Math.floor(d);
                  setVideoDuration(safeDuration);
                  setTrimStart(0);
                  setTrimEnd(Math.min(30, safeDuration));
                }
                setHasPlaybackBuffer(e.currentTarget.buffered.length > 0);
              }}
              onProgress={(e) => setHasPlaybackBuffer(e.currentTarget.buffered.length > 0)}
              onTimeUpdate={(e) => setHasPlaybackBuffer(e.currentTarget.buffered.length > 0)}
            />
          ) : showYouTube ? (
            <iframe
              ref={iframeRef}
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube.com/embed/${youtubeId}?enablejsapi=1&rel=0&modestbranding=1`}
              title={article.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={getNewsPhoto(imgIdx)} alt={article.title} className="absolute inset-0 size-full object-cover opacity-80" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                <div className="size-20 bg-white/90 rounded-full flex items-center justify-center shadow-xl">
                  <svg className="size-9 text-[#012730] ml-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden><path d="M8 5v14l11-7z"/></svg>
                </div>
              </div>
            </>
          )}
          {!trimMode ? renderClipActionButton() : null}
          {renderTrimOverlay()}
        </div>
      )}

      {type === "live" && (
        <div className="relative rounded-[16px] overflow-hidden aspect-video bg-[#012730]" style={{ boxShadow: "0px 8px 32px 0px rgba(88,92,95,0.12)" }}>
          {showDirectVideo ? (
            <video
              ref={playbackRef}
              src={directVideoUrl}
              controls
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full"
              onLoadedMetadata={(e) => {
                const d = e.currentTarget.duration;
                if (Number.isFinite(d) && d > 0) {
                  const safeDuration = Math.floor(d);
                  setVideoDuration(safeDuration);
                  setTrimStart(0);
                  setTrimEnd(Math.min(30, safeDuration));
                }
                setHasPlaybackBuffer(e.currentTarget.buffered.length > 0);
              }}
              onProgress={(e) => setHasPlaybackBuffer(e.currentTarget.buffered.length > 0)}
              onTimeUpdate={(e) => setHasPlaybackBuffer(e.currentTarget.buffered.length > 0)}
            />
          ) : showYouTube ? (
            <iframe
              ref={iframeRef}
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube.com/embed/${youtubeId}?enablejsapi=1&autoplay=1&mute=1&rel=0&modestbranding=1`}
              title={article.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={getNewsPhoto(imgIdx)} alt={article.title} className="absolute inset-0 size-full object-cover opacity-70" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="size-20 bg-white/90 rounded-full flex items-center justify-center shadow-xl">
                  <svg className="size-9 text-[#d00416] ml-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden><path d="M8 5v14l11-7z"/></svg>
                </div>
              </div>
            </>
          )}
          {!trimMode ? renderClipActionButton() : null}
          {renderTrimOverlay()}
        </div>
      )}

      {clipError && trimMode ? <p className="text-[12px] text-[#d00416]">{clipError}</p> : null}

      {trimStatus === "ready" && clipUrl ? (
        <section className="rounded-[12px] border border-[#e7e7e7] bg-white p-3">
          <p className="mb-2 text-[13px] font-semibold text-[#012730]">Clip preview</p>
          <div className="relative overflow-hidden rounded-[10px] bg-[#012730]" style={{ aspectRatio: "16 / 9" }}>
            <iframe
              className="absolute inset-0 h-full w-full"
              src={asClipUrl(clipUrl, trimStart, trimEnd)}
              title="Clip preview"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <div className="mt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setTrimStatus("idle");
                setClipUrl("");
                setShareError("");
                setTrimMode(true);
              }}
              className="rounded-[10px] border border-[#e7e7e7] px-3 py-1.5 text-[12px] font-semibold text-[#012730]"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => setSharePopupOpen(true)}
              className="rounded-[10px] bg-[#0b84c6] px-3 py-1.5 text-[12px] font-semibold text-white"
            >
              Share clip
            </button>
          </div>
          {shareError ? <p className="mt-2 text-[12px] text-[#5b7575]">{shareError}</p> : null}
        </section>
      ) : null}

      {sharePopupOpen && clipUrl ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-4 sm:items-center">
          <div className="w-full max-w-[420px] rounded-[16px] bg-white p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-[16px] font-semibold text-[#012730]">Share clip</h4>
              <button
                type="button"
                onClick={() => setSharePopupOpen(false)}
                className="rounded-full border border-[#e7e7e7] px-2.5 py-1 text-[12px] text-[#5b7575]"
              >
                Close
              </button>
            </div>
            <div className="mb-3 grid grid-cols-3 gap-2">
              {socialShareTargets.map((target) => (
                <a
                  key={target.id}
                  href={target.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[10px] border border-[#e7e7e7] px-2 py-2 text-center text-[12px] font-semibold text-[#012730] hover:border-[#0b84c6]"
                >
                  {target.label}
                </a>
              ))}
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={shareClipInline}
                className="rounded-[10px] border border-[#e7e7e7] px-3 py-1.5 text-[12px] font-semibold text-[#012730]"
              >
                Native share
              </button>
              <button
                type="button"
                onClick={async () => {
                  await navigator.clipboard.writeText(clipUrl);
                  setShareError("Clip link copied.");
                }}
                className="rounded-[10px] bg-[#0b84c6] px-3 py-1.5 text-[12px] font-semibold text-white"
              >
                Copy link
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {type === "audio" && (
        <>
          <div className="relative w-full max-w-full rounded-[16px] overflow-hidden h-[260px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getNewsPhoto(imgIdx)} alt="" className="absolute inset-0 size-full object-cover blur-sm scale-110 opacity-50" />
            <div className="absolute inset-0 bg-[#012730]/50 flex items-center justify-center">
              <div className="size-24 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-white/10" aria-hidden />
            </div>
          </div>
          <AudioPlayerInline />
        </>
      )}

      {type === "article" && (
        <div className="text-[#5b7575]">
          <p className="text-[16px] font-normal leading-[28px] text-[#5b7575]">{article.body}</p>
        </div>
      )}
    </article>
  );
}

/* ── Inner page (reads URL params) ────────────────────────────────────── */
function NewsPageInner() {
  const router      = useRouter();
  const searchParams = useSearchParams();
  const activeType = normalizeNewsHubTab(searchParams);
  const activeCategory = searchParams.get("cat") ?? "All";

  const filterOpts = useMemo(
    () => ({
      category: activeCategory,
      providers: searchParams.getAll(NEWS_FILTER_QUERY.provider).filter(Boolean),
      from: activeType === "Live" ? null : searchParams.get(NEWS_FILTER_QUERY.from),
      to: activeType === "Live" ? null : searchParams.get(NEWS_FILTER_QUERY.to),
    }),
    [activeCategory, activeType, searchParams],
  );

  const filteredNews = useMemo(() => filterNewsList(NEWS, filterOpts), [filterOpts]);
  const tabScopedNews = useMemo(
    () => (activeType === "All" ? filteredNews : filteredNews.filter((article) => matchesActiveTabType(article, activeType))),
    [activeType, filteredNews],
  );
  const filterVariant = activeType === "Live" ? "providerOnly" : "full";

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [categoryAllVisibleCount, setCategoryAllVisibleCount] = useState(9);
  const allSectionSentinelRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (tabScopedNews.length === 0) {
      setSelectedId(null);
      return;
    }
    const storySlug = searchParams.get("story");
    if (storySlug) {
      const fromSlug = tabScopedNews.find((a) => a.slug === storySlug);
      if (fromSlug) {
        setSelectedId(fromSlug.id);
        return;
      }
    }
    const stillExists = selectedId && tabScopedNews.some((a) => a.id === selectedId);
    if (!stillExists) setSelectedId(null);
  }, [tabScopedNews, selectedId, searchParams]);

  useEffect(() => {
    setCategoryAllVisibleCount(9);
  }, [activeType, tabScopedNews.length]);

  useEffect(() => {
    if (activeType === "All" || selectedId) return;
    const sentinel = allSectionSentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (!first?.isIntersecting) return;
        setCategoryAllVisibleCount((prev) => Math.min(prev + 6, tabScopedNews.length));
      },
      { rootMargin: "320px 0px 320px 0px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [activeType, tabScopedNews.length, selectedId]);

  function setCategory(cat: string) {
    const p = new URLSearchParams(searchParams.toString());
    if (cat === "All") p.delete("cat"); else p.set("cat", cat);
    router.push(`/news?${p.toString()}`);
  }

  function openStory(storySlug: string) {
    const p = new URLSearchParams(searchParams.toString());
    p.set("story", storySlug);
    router.push(`/news?${p.toString()}`);
  }

  function clearStory() {
    const p = new URLSearchParams(searchParams.toString());
    p.delete("story");
    router.push(`/news?${p.toString()}`);
  }

  const selected = selectedId ? tabScopedNews.find((a) => a.id === selectedId) ?? null : null;

  return (
    <div className="bg-[#f9f9f9] min-h-screen">
      <NewsHubToolbar
        activeCategory={activeCategory}
        onCategoryChange={setCategory}
        variant={filterVariant}
      />

      {/* ALL: keep original featured + related + more structure */}
      {activeType === "All" && (
        <>
          {tabScopedNews.length === 0 ? (
            <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] py-10">
              <p className="rounded-[16px] border border-[#e7e7e7] bg-white px-6 py-12 text-center text-[15px] text-[#5b7575]">
                No stories match your filters. Adjust category, provider, or dates.
              </p>
            </section>
          ) : selected ? (
            <>
              <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] py-8">
                <button
                  type="button"
                  onClick={clearStory}
                  className="mb-5 text-[13px] font-semibold text-[var(--color-primary)] underline-offset-2 hover:underline"
                >
                  Back to all news
                </button>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.65fr_1fr]">
                  <MainStoryInline
                    article={selected}
                    type={inferStoryCardType(selected)}
                    hubTab={activeType}
                    imgIdx={photoIdx(selected)}
                  />
                  <div className="flex flex-col gap-4">
                    <div className="flex items-end justify-between">
                      <h3 className="text-[16px] font-semibold leading-6 text-[#012730]">Related</h3>
                    </div>
                    <div className="flex flex-col gap-4">
                      {tabScopedNews
                        .filter((a) => a.id !== selected.id)
                        .slice(0, 4)
                        .map((a) => (
                          <InlineRelatedCard
                            key={a.id}
                            article={a}
                            image={getNewsThumbnail(photoIdx(a) + 2)}
                            active={false}
                            onSelect={() => openStory(a.slug)}
                          />
                        ))}
                    </div>
                  </div>
                </div>
              </section>
              <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] pb-10">
                <div className="mb-6 flex items-end justify-between">
                  <h3 className="text-[20px] font-semibold leading-[30px] text-[#012730]">More news</h3>
                  <span className="text-[13px] text-[#5b7575]">{Math.max(tabScopedNews.length - 1, 0)} stories</span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {tabScopedNews
                    .filter((a) => a.id !== selected.id)
                    .map((a) => (
                      <InlineRelatedCard
                        key={a.id}
                        article={a}
                        image={getNewsThumbnail(photoIdx(a) + 2)}
                        active={false}
                        onSelect={() => openStory(a.slug)}
                      />
                    ))}
                </div>
              </section>
            </>
          ) : (
            <>
              <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] pt-10">
                <Link
                  href={`/news/${tabScopedNews[0]!.slug}?type=article&tab=${encodeURIComponent(activeType)}`}
                  className="group relative block min-h-[480px] w-full overflow-hidden rounded-[16px] p-10"
                  style={{ boxShadow: "0px 16px 32px 0px rgba(88,92,95,0.1)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={getNewsPhoto(photoIdx(tabScopedNews[0]!))} alt="" className="absolute inset-0 size-full object-cover" />
                  <div className="absolute inset-0 rounded-[16px]" style={{ backgroundImage: OVERLAY }} />
                  <div className="relative z-10 flex max-w-2xl flex-col gap-4">
                    <span className="w-fit rounded-full bg-[#50ac40] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      {tabScopedNews[0]!.category}
                    </span>
                    <h2 className="text-[36px] font-bold leading-[44px] text-white transition-colors group-hover:text-white/90">
                      {tabScopedNews[0]!.title}
                    </h2>
                    <p className="text-[16px] text-white/80">{tabScopedNews[0]!.excerpt}</p>
                    <div className="flex items-center gap-3 text-[13px] text-white/70">
                      <span>{newsProviderDisplayName(tabScopedNews[0]!.providerSlug)}</span><span>·</span>
                      <span>{timeAgo(tabScopedNews[0]!.publishedAt)}</span><span>·</span>
                      <span>{tabScopedNews[0]!.readTime} min read</span>
                    </div>
                  </div>
                </Link>
              </section>

              <div>
                <HubPreviewSection
                  label="Watch"
                  title="Live News"
                  tab="Live"
                  activeType={activeType}
                  articles={tabScopedNews.filter((a) => matchesActiveTabType(a, "Live"))}
                />
                <HubPreviewSection
                  label="Listen"
                  title="Audio News"
                  tab="Audio"
                  activeType={activeType}
                  articles={tabScopedNews.filter((a) => matchesActiveTabType(a, "Audio"))}
                />
                <HubPreviewSection
                  label="Read"
                  title="Articles"
                  tab="Articles"
                  activeType={activeType}
                  articles={tabScopedNews.filter((a) => matchesActiveTabType(a, "Articles"))}
                />
              </div>
            </>
          )}
        </>
      )}

      {/* Category pages: listing-only with uniform larger cards and infinite scroll */}
      {activeType !== "All" && (
        <div className="px-4 py-10 sm:px-6 lg:px-12 xl:px-[100px]">
          {tabScopedNews.length === 0 ? (
            <p className="rounded-[16px] border border-[#e7e7e7] bg-white px-6 py-12 text-center text-[15px] text-[#5b7575]">
              No stories match your filters.
            </p>
          ) : selected ? (
            <>
              <section className="pb-8">
                <button
                  type="button"
                  onClick={clearStory}
                  className="mb-5 text-[13px] font-semibold text-[var(--color-primary)] underline-offset-2 hover:underline"
                >
                  Back to {activeType.toLowerCase()} listing
                </button>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.65fr_1fr]">
                  <MainStoryInline
                    article={selected}
                    type={activeType === "Articles" ? "article" : activeType === "Audio" ? "audio" : activeType === "Video" ? "video" : "live"}
                    hubTab={activeType}
                    imgIdx={photoIdx(selected) + (activeType === "Audio" ? 5 : activeType === "Video" ? 7 : activeType === "Live" ? 3 : 2)}
                  />
                  <div className="flex flex-col gap-4">
                    <div className="flex items-end justify-between">
                      <h3 className="text-[16px] font-semibold leading-6 text-[#012730]">Related</h3>
                    </div>
                    <div className="flex flex-col gap-4">
                      {tabScopedNews
                        .filter((a) => a.id !== selected.id)
                        .slice(0, 4)
                        .map((a) => (
                          <InlineRelatedCard
                            key={a.id}
                            article={a}
                            image={getNewsThumbnail(photoIdx(a) + 2)}
                            active={false}
                            onSelect={() => openStory(a.slug)}
                          />
                        ))}
                    </div>
                  </div>
                </div>
              </section>
              <section>
                <div className="mb-6 flex items-end justify-between">
                  <h3 className="text-[20px] font-semibold leading-[30px] text-[#012730]">More {activeType.toLowerCase()}</h3>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {tabScopedNews
                    .filter((a) => a.id !== selected.id)
                    .map((a) => (
                      <InlineRelatedCard
                        key={a.id}
                        article={a}
                        image={getNewsThumbnail(photoIdx(a) + 2)}
                        active={false}
                        onSelect={() => openStory(a.slug)}
                      />
                    ))}
                </div>
              </section>
            </>
          ) : (
            <>
              <section className="pb-8">
                <SectionTitle label="Top" title={`Top ${activeType}`} />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {tabScopedNews.slice(0, 4).map((a) => (
                    <button
                      key={`top-${a.id}`}
                      type="button"
                      onClick={() => openStory(a.slug)}
                      className="relative text-left"
                      aria-label={`Open ${a.title}`}
                    >
                      <StoryTypeBadge type={inferStoryCardType(a)} />
                      <NewsCardFull
                        size="big"
                        type={inferStoryCardType(a)}
                        hubTab={activeType}
                        slug={a.slug}
                        title={a.title}
                        excerpt={a.excerpt}
                        image={getNewsPhoto(photoIdx(a) + 1)}
                        source={newsProviderDisplayName(a.providerSlug)}
                        timeAgo={timeAgo(a.publishedAt)}
                        category={a.category}
                      />
                    </button>
                  ))}
                </div>
              </section>

              <section className="pb-8">
                <SectionTitle label="Latest" title={`Latest ${activeType}`} />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {pickLatestPreviewItems(tabScopedNews, 6).map((a, idx) => (
                    <button
                      key={`latest-${a.id}-${idx}`}
                      type="button"
                      onClick={() => openStory(a.slug)}
                      className="relative text-left"
                      aria-label={`Open ${a.title}`}
                    >
                      <StoryTypeBadge type={inferStoryCardType(a)} />
                      <NewsCardFull
                        size="big"
                        type={inferStoryCardType(a)}
                        hubTab={activeType}
                        slug={a.slug}
                        title={a.title}
                        excerpt={a.excerpt}
                        image={getNewsPhoto(photoIdx(a) + 2)}
                        source={newsProviderDisplayName(a.providerSlug)}
                        timeAgo={timeAgo(a.publishedAt)}
                        category={a.category}
                      />
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <SectionTitle label="All" title={`All ${activeType}`} />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {tabScopedNews.slice(0, categoryAllVisibleCount).map((a) => (
                    <button
                      key={`all-${a.id}`}
                      type="button"
                      onClick={() => openStory(a.slug)}
                      className="relative text-left"
                      aria-label={`Open ${a.title}`}
                    >
                      <StoryTypeBadge type={inferStoryCardType(a)} />
                      <NewsCardFull
                        size="big"
                        type={inferStoryCardType(a)}
                        hubTab={activeType}
                        slug={a.slug}
                        title={a.title}
                        excerpt={a.excerpt}
                        image={getNewsPhoto(photoIdx(a) + 3)}
                        source={newsProviderDisplayName(a.providerSlug)}
                        timeAgo={timeAgo(a.publishedAt)}
                        category={a.category}
                      />
                    </button>
                  ))}
                </div>
                <div ref={allSectionSentinelRef} className="h-6 w-full" aria-hidden />
              </section>
            </>
          )}
        </div>
      )}

    </div>
  );
}

/* ── Page export wraps in Suspense for useSearchParams ────────────────── */
export default function NewsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f9f9f9]" />}>
      <NewsPageInner />
    </Suspense>
  );
}
