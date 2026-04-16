import Link from "next/link";
import { SOURCE_AVATAR } from "@/lib/news-images";
import type { NewsHubTabId } from "@/lib/news-hub-tabs";

/**
 * NewsCardFull — unified reusable news card for ALL types
 * Used on: listing page, home page, anywhere news is displayed
 *
 * Layout and type styles aligned with Figma MagazineSection / NewsCardFull
 * (node 499:18905 — Arif-Tirunba file).
 *
 * type="article" | "live" | "audio" | "video" | "featured"
 */

/** @alias NewsHubTabId — hub tabs share the same chrome; only listing content changes */
export type NewsHubTab = NewsHubTabId;

export interface NewsCardFullProps {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  thumbnail?: string;
  source?: string;
  timeAgo?: string;
  category?: string;
  readTime?: number;
  type?: "article" | "live" | "audio" | "video" | "featured";
  /** "big" = tall image, "small" = compact horizontal */
  size?: "big" | "small" | "featured";
  /** When set, adds `tab=` so detail pages keep the same hub filter active */
  hubTab?: NewsHubTabId;
}

function IconLocation({ className = "size-3 shrink-0" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function IconHeart({ className = "size-3 shrink-0" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
    </svg>
  );
}

function IconComment({ className = "size-3 shrink-0" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
      />
    </svg>
  );
}

function IconFlag({ className = "size-3 shrink-0" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v18m0-12h11l-1.5 3L16 15H5" />
    </svg>
  );
}

function Meta({ source, timeAgo }: { source: string; timeAgo?: string }) {
  return (
    <div className="flex items-center gap-2 min-h-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={SOURCE_AVATAR} alt={source} className="size-5 rounded-full object-cover shrink-0" />
      <span className="text-[11px] font-normal leading-[16.5px] text-[#5b7575] whitespace-nowrap">{source}</span>
      {timeAgo && (
        <>
          <span className="text-[#e7e7e7] text-base leading-6">•</span>
          <span className="text-[11px] font-normal leading-[16.5px] text-[#5b7575] whitespace-nowrap">{timeAgo}</span>
        </>
      )}
    </div>
  );
}

/** Figma: small cards — gap 12px, no top border; large — gap 16px + divider */
function EngagementRow({ variant }: { variant: "compact" | "featured" }) {
  const gap = variant === "compact" ? "gap-3" : "gap-4";
  const border = variant === "featured" ? "border-t border-[#e7e7e7] pt-2" : "";
  return (
    <div className={`flex items-center ${gap} text-[10px] font-normal leading-[15px] text-[#5b7575] ${border}`}>
      <span className="flex items-center gap-1 min-w-0">
        <IconLocation className="size-3 shrink-0 text-[#5b7575]" />
        <span className="whitespace-nowrap">Addis Ababa</span>
      </span>
      <span className="flex items-center gap-1 shrink-0">
        <IconHeart className="size-3 shrink-0 text-[#5b7575]" />
        1.4k
      </span>
      <span className="flex items-center gap-1 shrink-0">
        <IconComment className="size-3 shrink-0 text-[#5b7575]" />
        20
      </span>
      <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-[#e7e7e7] px-2 py-0.5 text-[10px] font-semibold text-[#5b7575]">
        <IconFlag className="size-3 shrink-0 text-[#5b7575]" />
        Flag
      </span>
    </div>
  );
}

export default function NewsCardFull({
  slug,
  title,
  excerpt,
  image,
  thumbnail,
  source = "Tirunba",
  timeAgo,
  category,
  type = "article",
  size = "big",
  hubTab,
}: NewsCardFullProps) {
  const t = type === "featured" ? "article" : type;
  const q = new URLSearchParams();
  q.set("type", t);
  if (hubTab) q.set("tab", hubTab);
  const href = `/news/${slug}?${q.toString()}`;
  const imgSrc = size === "small" ? (thumbnail ?? image) : image;

  const showExcerptBlock =
    (size === "big" || size === "featured") &&
    Boolean(excerpt?.trim()) &&
    type !== "live" &&
    type !== "audio" &&
    type !== "video";

  /* ── SMALL — Figma: 72px thumb @16px; text column from 100px; gap 6px; shadow E1 ── */
  if (size === "small") {
    return (
      <Link
        href={href}
        className="group relative block min-h-[119px] w-full overflow-hidden rounded-2xl bg-white transition-shadow hover:shadow-[0px_4px_12px_rgba(88,92,95,0.1)]"
        style={{ boxShadow: "0px 2px 8px 0px rgba(88,92,95,0.06)" }}
      >
        <div className="absolute left-4 top-4 size-[72px] overflow-hidden rounded-[10px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgSrc}
            alt=""
            className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {type === "live" && (
            <span className="absolute left-1 top-1 size-2 animate-pulse rounded-full bg-[#d00416]" />
          )}
          {type === "video" && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <div className="flex size-6 items-center justify-center rounded-full bg-white/90">
                <svg className="ml-0.5 size-3 text-[#012730]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          )}
          {type === "audio" && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#012730]/40">
              <svg className="size-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-1.5 py-4 pl-[100px] pr-4">
          <Meta source={source} timeAgo={timeAgo} />
          <p className="line-clamp-2 text-[13px] font-semibold leading-[18px] text-[#012730] transition-colors group-hover:text-[#50ac40]">
            {title}
          </p>
          <EngagementRow variant="compact" />
        </div>
      </Link>
    );
  }

  /* ── BIG / FEATURED — Figma: 220px image (featured keeps taller hero), badge, 20px padding, 12px gaps ── */
  const imageHeight = size === "featured" ? 320 : 220;

  return (
    <Link
      href={href}
      className="group flex w-full flex-col overflow-hidden rounded-2xl bg-white"
      style={{ boxShadow: "0px 16px 32px 0px rgba(88,92,95,0.1)" }}
    >
      <div className="relative w-full overflow-hidden" style={{ height: imageHeight }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt=""
          className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {type === "live" && (
          <span className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-[#d00416] px-2.5 py-1 text-[11px] font-bold text-white">
            <span className="size-1.5 animate-pulse rounded-full bg-white" /> LIVE
          </span>
        )}
        {type === "video" && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#012730]/25">
            <div className="flex size-14 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform group-hover:scale-110">
              <svg className="ml-1 size-7 text-[#012730]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <span className="absolute bottom-3 right-3 rounded bg-[#012730]/80 px-2 py-0.5 text-[11px] font-medium text-white">
              2:34
            </span>
          </div>
        )}
        {type === "audio" && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#012730]/30">
            <div className="flex size-12 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform group-hover:scale-110">
              <svg className="ml-0.5 size-6 text-[#012730]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}

        {category && (
          <span className="absolute right-3 top-3 z-10 rounded-full bg-[#50ac40] px-2 py-0.5 text-[10px] font-semibold uppercase leading-[15px] tracking-[0.5px] text-white">
            {category}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-3 px-5 pb-5 pt-5">
        {type === "audio" && (
          <div className="flex h-5 items-end gap-0.5">
            {[3, 5, 8, 6, 10, 7, 4, 9, 6, 8, 5, 7, 3, 6, 8, 5, 4, 7, 9, 6].map((h, i) => (
              <div key={i} className="w-0.5 rounded-full bg-[#50ac40] opacity-60" style={{ height: `${h * 2}px` }} />
            ))}
            <span className="ml-1 self-center text-[10px] text-[#5b7575]">3:42</span>
          </div>
        )}

        <Meta source={source} timeAgo={timeAgo} />

        <div className="flex min-h-0 flex-col gap-1 overflow-hidden">
          <h3 className="text-[16px] font-semibold leading-[22px] text-[#012730] transition-colors group-hover:text-[#50ac40] line-clamp-2">
            {title}
          </h3>
          {showExcerptBlock && (
            <p className="line-clamp-2 text-[12px] font-normal leading-4 text-[#5b7575]">{excerpt}</p>
          )}
        </div>

        <EngagementRow variant="featured" />
      </div>
    </Link>
  );
}
