"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { NewsArticle } from "@/lib/mock-data";
import { NEWS } from "@/lib/mock-data";
import { newsProviderDisplayName } from "@/lib/news-providers";
import { getNewsYoutubeId, youtubeNocookieEmbedSrc } from "@/lib/news-youtube";
import { getNewsPhoto, getNewsThumbnail, SOURCE_AVATAR } from "@/lib/news-images";
import { NewsCardFull } from "@/design-system/patterns";
import type { NewsHubTabId } from "@/lib/news-hub-tabs";

function photoIdx(article: NewsArticle) {
  const i = NEWS.findIndex((a) => a.id === article.id);
  return i >= 0 ? i : 0;
}

function timeAgo(d: string) {
  const days = Math.floor((Date.now() - new Date(d).getTime()) / 86_400_000);
  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";
  if (days < 7) return `${days} days ago`;
  return `${Math.floor(days / 7)} weeks ago`;
}

export default function NewsVideoHubSection({
  articles,
  hubTab,
}: {
  articles: NewsArticle[];
  hubTab: NewsHubTabId;
}) {
  const [mainIndex, setMainIndex] = useState(0);

  useEffect(() => {
    if (articles.length === 0) {
      setMainIndex(0);
      return;
    }
    setMainIndex((i) => Math.min(Math.max(0, i), articles.length - 1));
  }, [articles]);

  const main = articles[mainIndex];
  const mainYt = main ? getNewsYoutubeId(main, mainIndex) : "";

  const related = useMemo(
    () => (main ? articles.filter((a) => a.id !== main.id).slice(0, 5) : []),
    [articles, main],
  );

  const moreVideos = useMemo(
    () => (main ? articles.filter((a) => a.id !== main.id) : articles),
    [articles, main],
  );

  const missed = useMemo(() => {
    const rest = main ? articles.filter((a) => a.id !== main.id) : [...articles];
    return [...rest].reverse().slice(0, 4);
  }, [articles, main]);

  if (articles.length === 0) {
    return (
      <section className="px-4 py-10 sm:px-6 lg:px-12 xl:px-[100px]">
        <div className="mb-6 flex flex-col gap-1">
          <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">Watch</span>
          <h2 className="text-[28px] font-semibold leading-[36px] text-[#012730]">Video News</h2>
        </div>
        <p className="rounded-[12px] border border-[#e7e7e7] bg-white px-5 py-8 text-center text-[15px] text-[#5b7575]">
          No video stories match your filters.
        </p>
      </section>
    );
  }

  return (
    <div className="px-4 py-10 sm:px-6 lg:px-12 xl:px-[100px]">
      <div className="mb-8 flex flex-col gap-1">
        <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">Watch</span>
        <h1 className="text-[28px] font-semibold leading-[36px] text-[#012730]">Video News</h1>
      </div>

      {/* Main player + related */}
      <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
        <div className="flex min-w-0 flex-col gap-5">
          <div
            className="relative w-full overflow-hidden rounded-[16px] bg-[#012730] shadow-[0px_16px_32px_0px_rgba(88,92,95,0.1)]"
            style={{ aspectRatio: "16 / 9" }}
          >
            <iframe
              key={mainYt}
              title={main.title}
              src={youtubeNocookieEmbedSrc(mainYt)}
              className="absolute inset-0 size-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <div className="flex flex-col gap-3">
            <span className="w-fit rounded-full bg-[#50ac40] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
              {main.category}
            </span>
            <h2 className="text-[24px] font-semibold leading-[32px] text-[#012730] sm:text-[28px] sm:leading-[36px]">
              {main.title}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#5b7575]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={SOURCE_AVATAR} alt="" className="size-8 rounded-full object-cover" />
              <Link
                href={`/news/providers/${encodeURIComponent(main.providerSlug)}`}
                className="font-medium text-[#012730] underline-offset-2 hover:text-[#50ac40] hover:underline"
              >
                {newsProviderDisplayName(main.providerSlug)}
              </Link>
              <span className="text-[#e7e7e7]">·</span>
              <span>{timeAgo(main.publishedAt)}</span>
              <span className="text-[#e7e7e7]">·</span>
              <span>{main.readTime} min read</span>
            </div>
            <p className="max-w-3xl text-[15px] leading-[26px] text-[#5b7575]">{main.excerpt}</p>
            <Link
              href={`/news/${main.slug}?type=video&tab=${encodeURIComponent(hubTab)}`}
              className="w-fit text-[14px] font-semibold text-[#50ac40] underline-offset-2 hover:underline"
            >
              Open full story →
            </Link>
          </div>
        </div>

        <aside className="flex min-w-0 flex-col gap-4">
          <h3 className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">Related videos</h3>
          <ul className="flex flex-col gap-3">
            {related.map((a) => {
              const idx = articles.findIndex((x) => x.id === a.id);
              return (
                <li key={a.id}>
                  <button
                    type="button"
                    onClick={() => setMainIndex(idx >= 0 ? idx : 0)}
                    className="flex w-full gap-3 rounded-[12px] border border-[#e7e7e7] bg-white p-2.5 text-left transition-colors hover:border-[#50ac40]/60 hover:bg-[#f9fdf9]"
                  >
                    <div className="relative size-[88px] shrink-0 overflow-hidden rounded-[10px] bg-[#012730]/10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getNewsThumbnail(photoIdx(a) + 1)}
                        alt=""
                        className="size-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                        <div className="flex size-8 items-center justify-center rounded-full bg-white/90">
                          <svg className="ml-0.5 size-4 text-[#012730]" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
                      <p className="line-clamp-2 text-[13px] font-semibold leading-[18px] text-[#012730]">{a.title}</p>
                      <p className="text-[11px] text-[#5b7575]">{timeAgo(a.publishedAt)}</p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>

      {/* More videos */}
      <section className="mb-14">
        <h3 className="mb-6 text-[20px] font-semibold text-[#012730]">More videos</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {moreVideos.map((a) => (
            <NewsCardFull
              key={a.id}
              size="big"
              type="video"
              hubTab={hubTab}
              slug={a.slug}
              title={a.title}
              excerpt={a.excerpt}
              image={getNewsPhoto(photoIdx(a) + 3)}
              source={newsProviderDisplayName(a.providerSlug)}
              timeAgo={timeAgo(a.publishedAt)}
              category={a.category}
            />
          ))}
        </div>
      </section>

      {/* In case you missed */}
      <section className="mb-14">
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">Don&apos;t miss</span>
            <h3 className="text-[22px] font-semibold leading-[28px] text-[#012730]">In case you missed</h3>
          </div>
          <Link
            href="/news?tab=Articles"
            className="text-[14px] font-semibold text-[#5b7575] hover:text-[#50ac40] transition-colors"
          >
            Browse articles →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {missed.map((a) => (
            <NewsCardFull
              key={a.id}
              size="small"
              type="video"
              hubTab={hubTab}
              slug={a.slug}
              title={a.title}
              excerpt={a.excerpt}
              image={getNewsThumbnail(photoIdx(a) + 5)}
              thumbnail={getNewsThumbnail(photoIdx(a) + 5)}
              source={newsProviderDisplayName(a.providerSlug)}
              timeAgo={timeAgo(a.publishedAt)}
            />
          ))}
        </div>
      </section>

      {/* About */}
      <section
        className="rounded-[16px] border border-[#e7e7e7] bg-white p-6 sm:p-8"
        style={{ boxShadow: "0px 4px 16px 0px rgba(88,92,95,0.08)" }}
      >
        <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">About</h3>
        <h4 className="mb-4 text-[20px] font-semibold text-[#012730]">Tirunba Video News</h4>
        <p className="mb-4 text-[15px] leading-[26px] text-[#5b7575]">
          Tirunba Video News brings you reports from across Ethiopia and East Africa — business, technology, agriculture,
          energy, and culture — in a format you can watch on any device. Our editors curate explainers, field reports, and
          interviews so you can stay informed without leaving the Tirunba ecosystem.
        </p>
        <p className="text-[15px] leading-[26px] text-[#5b7575]">
          Have a tip or a story idea? We&apos;re building deeper coverage every week. Follow the{" "}
          <span className="font-semibold text-[#012730]">Video News</span> tab for the latest uploads and featured playlists.
        </p>
      </section>
    </div>
  );
}
