"use client";

import Link from "next/link";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { DetailBackNav } from "@/design-system/top-navigation";
import SearchInput from "@/design-system/search";
import { NEWS } from "@/lib/mock-data";
import { isNewsHubTabId, normalizeNewsHubTab, type NewsHubTabId } from "@/lib/news-hub-tabs";

/** Lives inside SiteChrome’s sticky service stack so it stays pinned under ServiceNav + green bar. */

type NewsType = NewsHubTabId;

/** Figma 499:20260 — All tab heart 23×23; other content icons 16×16 */
function AllHeartIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`size-[23px] shrink-0 ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
    </svg>
  );
}

const ICON_SM = "size-4 shrink-0";

const LISTING_NAV_TABS: { id: NewsType; label: string; icon: React.ReactNode }[] = [
  {
    id: "All",
    label: "All",
    icon: <AllHeartIcon />,
  },
  {
    id: "Live",
    label: "Live News",
    icon: null,
  },
  {
    id: "Audio",
    label: "Audio News",
    icon: (
      <svg className={ICON_SM} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
        />
      </svg>
    ),
  },
  {
    id: "Articles",
    label: "Articles",
    icon: (
      <svg className={ICON_SM} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    id: "Video",
    label: "Video News",
    icon: (
      <svg className={ICON_SM} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
    ),
  },
];

type NewsDetailType = "article" | "audio" | "video" | "live";

const DETAIL_NAV_TABS: { id: NewsDetailType | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "live", label: "Live News" },
  { id: "audio", label: "Audio News" },
  { id: "article", label: "Articles" },
  { id: "video", label: "Video News" },
];

const BACK_LABEL: Record<string, string> = {
  all: "All News",
  live: "Live News",
  audio: "Audio News",
  article: "Articles",
  video: "Video News",
};

const DETAIL_PAD = "px-6 sm:px-10 md:px-14 lg:px-[60px] xl:px-[100px]";

function NewsServiceGreenHeader({
  activeType,
}: {
  activeType: NewsType;
}) {
  const router = useRouter();

  function openNewsFromQuery(query: string) {
    const article = NEWS.find((a) => a.title.toLowerCase() === query.trim().toLowerCase());
    if (!article) return;
    const p = new URLSearchParams();
    p.set("type", "article");
    p.set("tab", activeType);
    router.push(`/news/${article.slug}?${p.toString()}`);
  }

  return (
    <div
      className="w-full border-b border-solid border-white bg-[#50ac40] px-4 py-2 sm:px-6 lg:px-12 xl:px-[100px]"
      data-name="ServiceGreenHeader"
      data-node-id="499:20362"
    >
      <div className="mx-auto flex h-[49px] w-full max-w-[1400px] items-center justify-between gap-3">
        <p className="shrink-0 text-[24px] font-semibold leading-8 text-white">News</p>
        <SearchInput
          variant="full"
          surface="marketplace"
          placeholder="Search"
          options={NEWS.map((a) => a.title)}
          className="w-full min-w-[150px] max-w-[551px]"
          onSelect={openNewsFromQuery}
          onSearch={openNewsFromQuery}
        />
      </div>
    </div>
  );
}

function ListingStickyRow() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeType = normalizeNewsHubTab(searchParams);

  function setTab(tab: NewsType) {
    const p = new URLSearchParams(searchParams.toString());
    p.set("tab", tab);
    router.push(`/news?${p.toString()}`);
  }

  return (
    <div className="w-full">
      <NewsServiceGreenHeader activeType={activeType} />
      <div
        className="w-full bg-white px-4 py-1 sm:px-6 lg:px-12 xl:px-[100px]"
        data-name="NewsPageInner"
        data-node-id="499:20260"
      >
        <div className="relative">
          <div
            className="flex w-full items-center gap-2.5 overflow-x-auto whitespace-nowrap py-0.5 pe-8 sm:gap-3"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            data-name="Container"
            data-node-id="499:20261"
          >
            {LISTING_NAV_TABS.map((tab) => {
              const active = activeType === tab.id;
              const isLive = tab.id === "Live";
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTab(tab.id)}
                  data-name="Tabs"
                  className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-[32px] border border-solid px-3.5 py-2 text-left text-[14px] font-semibold leading-[18px] transition-colors ${
                    active
                      ? "border-[#50ac40] border-t-[3px] bg-white text-[#012730]"
                      : "border-[#e7e7e7] bg-[#f9f9f9] text-[#5b7575] hover:border-[#50ac40]/40 hover:text-[#012730]"
                  }`}
                >
                  {isLive ? (
                    active ? (
                      <span
                        className="size-2 shrink-0 rounded-full bg-[#5b7575]/60"
                        aria-hidden
                        data-name="Text"
                      />
                    ) : (
                      <span className="size-2 shrink-0 rounded-full bg-[#5b7575]/40" aria-hidden />
                    )
                  ) : (
                    <span className="flex shrink-0 text-current">{tab.icon}</span>
                  )}
                  <span className="whitespace-nowrap">{tab.label}</span>
                  {isLive && active && (
                    <span
                      className="inline-flex h-[17px] shrink-0 items-center rounded-full bg-[#d00416] px-1.5 text-[9px] font-bold leading-none text-white"
                      data-name="Text"
                    >
                      LIVE
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
        </div>
      </div>
    </div>
  );
}

const DETAIL_TYPE_TO_LISTING_TAB: Record<string, string> = {
  live: "Live",
  audio: "Audio",
  article: "Articles",
  video: "Video",
};

/** Listing `tab=` → detail subnav row id */
const LISTING_TAB_TO_DETAIL_ID: Record<string, string> = {
  All: "all",
  Live: "live",
  Audio: "audio",
  Articles: "article",
  Video: "video",
};

const TAB_BACK_LABEL: Record<string, string> = {
  All: "All News",
  Live: "Live News",
  Audio: "Audio News",
  Articles: "Articles",
  Video: "Video News",
};

function DetailStickyNav({
  slug,
  active,
  hubTab,
}: {
  slug: string;
  active: string;
  hubTab: string | null;
}) {
  const hubDetailId = hubTab && LISTING_TAB_TO_DETAIL_ID[hubTab] ? LISTING_TAB_TO_DETAIL_ID[hubTab] : null;
  const listingTabFromType = DETAIL_TYPE_TO_LISTING_TAB[active];
  const backHref = hubTab
    ? `/news?tab=${encodeURIComponent(hubTab)}`
    : listingTabFromType
      ? `/news?tab=${listingTabFromType}`
      : "/news";
  const backLabel =
    hubTab && TAB_BACK_LABEL[hubTab] ? TAB_BACK_LABEL[hubTab] : BACK_LABEL[active] ?? "News";

  function detailTabHref(tabId: string) {
    if (tabId === "all") {
      const p = new URLSearchParams();
      if (hubTab) p.set("tab", hubTab);
      const q = p.toString();
      return q ? `/news?${q}` : "/news";
    }
    const p = new URLSearchParams();
    p.set("type", tabId);
    if (hubTab) p.set("tab", hubTab);
    return `/news/${slug}?${p.toString()}`;
  }

  return (
    <div className="w-full border-t border-[#f2f2f2] bg-white shadow-[0_4px_12px_rgba(1,39,48,0.08)]">
      <div
        className={`${DETAIL_PAD} flex items-center gap-0 overflow-x-auto border-b border-[#e7e7e7]`}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {DETAIL_NAV_TABS.map((tab) => {
          const isActive = hubDetailId ? tab.id === hubDetailId : active === tab.id || (tab.id === "all" && !active);
          const href = detailTabHref(tab.id);
          return (
            <Link
              key={tab.id}
              href={href}
              className={`flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-3 py-2 text-[14px] font-semibold transition-all ${
                isActive
                  ? "border-[#50ac40] text-[#50ac40]"
                  : "border-transparent text-[#5b7575] hover:border-[#e7e7e7] hover:text-[#012730]"
              }`}
            >
              {tab.id === "live" && <span className="inline-block size-1.5 shrink-0 animate-pulse rounded-full bg-current" />}
              {tab.label}
              {tab.id === "live" && (
                <span className="ml-1 inline-flex h-[17px] items-center rounded-full bg-[#d00416] px-1.5 text-[9px] font-bold leading-none text-white">
                  LIVE
                </span>
              )}
            </Link>
          );
        })}
      </div>
      <DetailBackNav href={backHref} label={backLabel} variant="nested" />
    </div>
  );
}

export default function NewsChromeStickyNav() {
  const pathname = usePathname();
  const params = useParams();
  const searchParams = useSearchParams();

  if (!pathname.startsWith("/news")) return null;

  if (pathname === "/news" || pathname === "/news/") {
    return <ListingStickyRow />;
  }

  if (pathname.startsWith("/news/providers/")) {
    return <ListingStickyRow />;
  }

  const slug = params.slug;
  if (typeof slug !== "string") return null;

  const rawType = searchParams.get("type") ?? "article";
  const active = rawType as string;
  /** Only when `tab` is a real hub id — otherwise fall back to content `type` for active row */
  const rawHub = searchParams.get("tab");
  const hubTab = isNewsHubTabId(rawHub) ? rawHub : null;

  return <DetailStickyNav slug={slug} active={active} hubTab={hubTab} />;
}
