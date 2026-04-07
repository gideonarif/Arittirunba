"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { NEWS } from "@/lib/mock-data";
import { normalizeNewsHubTab, type NewsHubTabId } from "@/lib/news-hub-tabs";
import { NEWS_FILTER_QUERY, filterNewsList } from "@/lib/news-filter-utils";
import { newsProviderDisplayName } from "@/lib/news-providers";
import { getNewsPhoto, getNewsThumbnail } from "@/lib/news-images";
import { NewsCardFull } from "@/design-system/patterns";
import NewsHubToolbar from "./_components/NewsHubToolbar";
import NewsVideoHubSection from "./_components/NewsVideoHubSection";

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

function inferStoryCardType(article: (typeof NEWS)[number]): StoryCardType {
  const tags = article.tags.map((t) => t.toLowerCase());
  if (tags.includes("audio") || tags.includes("podcast")) return "audio";
  if (tags.includes("video") || Boolean(article.youtubeId)) return "video";
  return "article";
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
function SectionTitle({ label, title, href }: { label?: string; title: string; href: string }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-1">
        {label && <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">{label}</span>}
        <h2 className="text-[28px] font-semibold leading-[36px] text-[#012730]">{title}</h2>
      </div>
      <Link href={href} className="text-[14px] font-semibold text-[#5b7575] hover:text-[#50ac40] transition-colors whitespace-nowrap">
        View all →
      </Link>
    </div>
  );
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
  const showYouTube = type === "video" && typeof youtubeId === "string" && youtubeId.length > 0;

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

      {(type === "article" || type === "live") && (
        <div className="relative w-full max-w-full rounded-[16px] overflow-hidden h-[240px] sm:h-[320px] lg:h-[400px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={getNewsPhoto(imgIdx)} alt={article.title} className="absolute inset-0 size-full object-cover" />
          {type === "live" && (
            <span className="absolute top-4 left-4 flex items-center gap-2 bg-[#d00416] text-white text-[12px] font-bold px-3 py-1.5 rounded-full">
              <span className="size-1.5 rounded-full bg-white animate-pulse" /> LIVE
            </span>
          )}
        </div>
      )}

      {type === "video" && (
        <div className="relative rounded-[16px] overflow-hidden aspect-video bg-[#012730]" style={{ boxShadow: "0px 8px 32px 0px rgba(88,92,95,0.12)" }}>
          {showYouTube ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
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
        </div>
      )}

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

      {(type === "article" || type === "live") && (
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
  const filterVariant = activeType === "Live" ? "providerOnly" : "full";

  const [selectedId, setSelectedId] = useState<string | null>(null);
  useEffect(() => {
    if (filteredNews.length === 0) {
      setSelectedId(null);
      return;
    }
    const storySlug = searchParams.get("story");
    if (storySlug) {
      const fromSlug = filteredNews.find((a) => a.slug === storySlug);
      if (fromSlug) {
        setSelectedId(fromSlug.id);
        return;
      }
    }
    const stillExists = selectedId && filteredNews.some((a) => a.id === selectedId);
    if (!stillExists) setSelectedId(filteredNews[0]!.id);
  }, [filteredNews, selectedId, searchParams]);

  function setCategory(cat: string) {
    const p = new URLSearchParams(searchParams.toString());
    if (cat === "All") p.delete("cat"); else p.set("cat", cat);
    router.push(`/news?${p.toString()}`);
  }

  return (
    <div className="bg-[#f9f9f9] min-h-screen">
      <NewsHubToolbar
        activeCategory={activeCategory}
        onCategoryChange={setCategory}
        variant={filterVariant}
      />

      {/* ════════════════════ CONTENT BY TAB ═════════════════════════ */}

      {/* ALL ─────────────────────────────────────────────────────────── */}
      {activeType === "All" && (
        <>
          {/* Hero banner */}
          {filteredNews[0] ? (
          <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] pt-10">
            <Link href={`/news/${filteredNews[0].slug}?type=article&tab=${encodeURIComponent(activeType)}`}
              className="group relative w-full rounded-[16px] overflow-hidden flex items-end p-10 min-h-[480px] block"
              style={{ boxShadow: "0px 16px 32px 0px rgba(88,92,95,0.1)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={getNewsPhoto(photoIdx(filteredNews[0]))} alt="" className="absolute inset-0 size-full object-cover" />
              <div className="absolute inset-0 rounded-[16px]" style={{ backgroundImage: OVERLAY }} />
              <div className="relative z-10 flex flex-col gap-4 max-w-2xl">
                <span className="text-[11px] font-bold uppercase tracking-wider text-white bg-[#50ac40] px-2.5 py-1 rounded-full w-fit">{filteredNews[0].category}</span>
                <h2 className="text-[36px] font-bold leading-[44px] text-white group-hover:text-white/90 transition-colors">{filteredNews[0].title}</h2>
                <p className="text-[16px] text-white/80">{filteredNews[0].excerpt}</p>
                <div className="flex items-center gap-3 text-[13px] text-white/70">
                  <span>{newsProviderDisplayName(filteredNews[0].providerSlug)}</span><span>·</span>
                  <span>{timeAgo(filteredNews[0].publishedAt)}</span><span>·</span>
                  <span>{filteredNews[0].readTime} min read</span>
                </div>
              </div>
            </Link>
          </section>
          ) : (
            <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] pt-10">
              <p className="rounded-[16px] border border-[#e7e7e7] bg-white px-6 py-12 text-center text-[15px] text-[#5b7575]">
                No stories match your filters. Adjust category, provider, or dates.
              </p>
            </section>
          )}

          {/* Top Stories — now matches Latest Stories grid layout exactly */}
          <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] py-10">
            <SectionTitle label="Breaking" title="Top Stories" href="/news?tab=Articles" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(filteredNews.length >= 3 ? filteredNews.slice(0, 3) : filteredNews).map((a) => {
                const type = inferStoryCardType(a);
                return (
                  <div key={a.id} className="relative">
                    <StoryTypeBadge type={type} />
                    <NewsCardFull
                      size="big"
                      type={type}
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
                );
              })}
            </div>
          </section>
          <div className="border-t border-[#e7e7e7] mx-[100px]" />

          {/* Latest — 3-col grid */}
          <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] py-10">
            <SectionTitle label="Just In" title="Latest Stories" href="/news?tab=Articles" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(filteredNews.length > 3 ? filteredNews.slice(3, 6) : filteredNews).map((a) => {
                const type = inferStoryCardType(a);
                return (
                  <div key={a.id} className="relative">
                    <StoryTypeBadge type={type} />
                    <NewsCardFull
                      size="big"
                      type={type}
                      hubTab={activeType}
                      slug={a.slug}
                      title={a.title}
                      excerpt={a.excerpt}
                      image={getNewsPhoto(photoIdx(a) + 2)}
                      source={newsProviderDisplayName(a.providerSlug)}
                      timeAgo={timeAgo(a.publishedAt)}
                      category={a.category}
                    />
                  </div>
                );
              })}
            </div>
          </section>
          <div className="border-t border-[#e7e7e7] mx-[100px]" />

          {/* Live row */}
          <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] py-10">
            <SectionTitle label="Live" title="Live News" href="/news?tab=Live" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredNews.slice(0, 4).map((a) => (
                <NewsCardFull key={a.id} size="big" type="live" hubTab={activeType}
                  slug={a.slug} title={a.title} excerpt={a.excerpt}
                  image={getNewsPhoto(photoIdx(a) + 3)} source={newsProviderDisplayName(a.providerSlug)}
                  timeAgo={timeAgo(a.publishedAt)} category={a.category} />
              ))}
            </div>
          </section>
          <div className="border-t border-[#e7e7e7] mx-[100px]" />

          {/* Audio row */}
          <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] py-10">
            <SectionTitle label="Audio" title="Audio News" href="/news?tab=Audio" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredNews.slice(0, 4).map((a) => (
                <NewsCardFull key={a.id} size="big" type="audio" hubTab={activeType}
                  slug={a.slug} title={a.title} excerpt={a.excerpt}
                  image={getNewsPhoto(photoIdx(a) + 5)} source={newsProviderDisplayName(a.providerSlug)}
                  timeAgo={timeAgo(a.publishedAt)} category={a.category} />
              ))}
            </div>
          </section>
          <div className="border-t border-[#e7e7e7] mx-[100px]" />

          {/* Video row */}
          <section className="px-4 sm:px-6 lg:px-12 xl:px-[100px] py-10">
            <SectionTitle label="Video" title="Video News" href="/news?tab=Video" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredNews.slice(0, 4).map((a) => (
                <NewsCardFull key={a.id} size="big" type="video" hubTab={activeType}
                  slug={a.slug} title={a.title} excerpt={a.excerpt}
                  image={getNewsPhoto(photoIdx(a) + 7)} source={newsProviderDisplayName(a.providerSlug)}
                  timeAgo={timeAgo(a.publishedAt)} category={a.category} />
              ))}
            </div>
          </section>
          <div className="border-t border-[#e7e7e7] mx-[100px]" />

          <CategoriesTwoColumnSection articles={[...filteredNews].reverse()} hubTab={activeType} />
        </>
      )}

      {/* Articles / Audio / Video / Live: interactive main + related + browse grid */}
      {activeType !== "All" && (
        <div className="px-4 sm:px-6 lg:px-12 xl:px-[100px] py-10">
          {filteredNews.length === 0 || !selectedId ? (
            <p className="rounded-[16px] border border-[#e7e7e7] bg-white px-6 py-12 text-center text-[15px] text-[#5b7575]">
              No stories match your filters.
            </p>
          ) : (
            (() => {
              const type =
                activeType === "Articles"
                  ? ("article" as const)
                  : activeType === "Audio"
                    ? ("audio" as const)
                    : activeType === "Video"
                      ? ("video" as const)
                      : ("live" as const);

              const selected = filteredNews.find((a) => a.id === selectedId) ?? filteredNews[0]!;
              const selectedIdx = photoIdx(selected);
              const selectedImageIdx =
                type === "audio" ? selectedIdx + 5 : type === "video" ? selectedIdx + 7 : selectedIdx;

              const pool = filteredNews.filter((a) => a.id !== selected.id);
              const related = [
                ...pool.filter((a) => a.category === selected.category),
                ...pool.filter((a) => a.providerSlug === selected.providerSlug),
                ...pool,
              ]
                .filter((a, i, arr) => arr.findIndex((x) => x.id === a.id) === i)
                .slice(0, 4);

              const grid = pool;

              const imgOffset =
                type === "audio" ? 5 : type === "video" ? 7 : type === "article" ? 2 : 3;

              return (
                <>
                  <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1.65fr_1fr]">
                    <MainStoryInline article={selected} type={type} hubTab={activeType} imgIdx={selectedImageIdx} />
                    <div className="flex flex-col gap-4">
                      <div className="flex items-end justify-between">
                        <h3 className="text-[16px] font-semibold leading-6 text-[#012730]">Related</h3>
                        <span className="text-[12px] text-[#5b7575]">Click to preview</span>
                      </div>
                      <div className="flex flex-col gap-4">
                        {related.map((a) => (
                          <InlineRelatedCard
                            key={a.id}
                            article={a}
                            image={getNewsThumbnail(photoIdx(a) + imgOffset)}
                            active={a.id === selected.id}
                            onSelect={() => setSelectedId(a.id)}
                          />
                        ))}
                      </div>
                    </div>
                  </section>

                  <section className="mt-10">
                    <div className="mb-6 flex items-end justify-between">
                      <h3 className="text-[20px] font-semibold leading-[30px] text-[#012730]">Browse</h3>
                      <span className="text-[13px] text-[#5b7575]">{grid.length} stories</span>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {grid.map((a) => (
                        <InlineRelatedCard
                          key={a.id}
                          article={a}
                          image={getNewsThumbnail(photoIdx(a) + imgOffset)}
                          active={a.id === selected.id}
                          onSelect={() => setSelectedId(a.id)}
                        />
                      ))}
                    </div>
                  </section>
                </>
              );
            })()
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
