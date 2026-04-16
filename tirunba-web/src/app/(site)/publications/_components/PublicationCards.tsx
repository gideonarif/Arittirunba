"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { PublicationRecord } from "@/lib/publications-data";
import { publicationCoverUrl } from "@/lib/publications-data";

/** Newspaper — small circular avatar stays editorial; square fits newsprint */
function NewspaperAvatar({ seed, label }: { seed: string; label: string }) {
  return (
    <div className="flex shrink-0 items-center gap-1.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={publicationCoverUrl(seed, 80, 80)}
        alt=""
        className="size-9 shrink-0 rounded-sm border border-[#e7e7e7] object-cover"
      />
      <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-wide text-[#5b7575]">{label}</span>
    </div>
  );
}

/**
 * Newspapers — newsprint panel, bold masthead band, front-page photo, headline serif
 */
export function PublicationNewspaperFeatureCard({
  item,
  ethiopicClassName,
  href = "#",
  className = "",
}: {
  item: PublicationRecord;
  ethiopicClassName?: string;
  href?: string;
  /** Figma 520:7065 — use with `lg:h-full` parent row + `items-stretch` so hero matches sidebar height */
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`flex w-full flex-col rounded-lg border border-[#e7e7e7] bg-white p-4 shadow-[0px_14px_32px_rgba(88,92,95,0.1)] transition-transform hover:-translate-y-0.5 lg:h-full lg:min-h-0 ${className}`}
    >
      <div className="shrink-0 border-b-2 border-[#012730] py-1 text-center">
        <span className="text-[16px] font-semibold uppercase tracking-[0.08em] text-[#012730]">{item.source}</span>
      </div>
      <div className="mt-2 mb-2 flex w-full shrink-0 items-center justify-between gap-2">
        <NewspaperAvatar seed={item.avatarSeed} label="Front page" />
        <span className="rounded-full bg-[#eef7ec] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.45px] text-[#50ac40]">
          Latest
        </span>
      </div>
      <div className="relative mb-2 min-h-[160px] w-full flex-1 basis-0 overflow-hidden rounded-md border border-[#e7e7e7] bg-[#f9f9f9] lg:min-h-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={publicationCoverUrl(item.imageSeed, 700, 400)}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      </div>
      <p className="shrink-0 text-[14px] font-bold leading-[19.25px] text-[#012730] line-clamp-3">{item.title}</p>
      <div className="mt-2 flex shrink-0 items-start gap-2 border-t border-dashed border-[#e7e7e7] pt-2">
        <span className="mt-1 size-2 shrink-0 rounded-full bg-[#50ac40]" aria-hidden />
        <ul className={`list-none text-[10px] leading-relaxed text-[#5b7575] ${ethiopicClassName ?? ""}`}>
          <li>{item.dateEthiopic ?? item.dateDisplay}</li>
        </ul>
      </div>
    </Link>
  );
}

/** Newspapers — compact row: thumb + dateline + deck (`lg:flex-1` splits height with hero column). */
export function PublicationNewspaperRowCard({
  item,
  ethiopicClassName,
  href = "#",
  className = "",
}: {
  item: PublicationRecord;
  ethiopicClassName?: string;
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`flex min-h-0 w-full max-w-[300px] flex-col rounded border border-[#f2f2f2] bg-white p-[11px] shadow-[0px_10px_24px_rgba(1,39,48,0.06)] transition-transform hover:-translate-y-0.5 sm:max-w-none lg:max-w-none ${className}`}
    >
      <div className="mb-1.5 flex shrink-0 items-center gap-2 border-b border-[#f2f2f2] py-1">
        <NewspaperAvatar seed={item.avatarSeed} label={item.source} />
      </div>
      <div className="flex min-h-0 flex-1 gap-2 lg:gap-2.5">
        <div className="relative h-[94px] w-[88px] shrink-0 overflow-hidden border border-[#012730]/20 bg-white sm:w-[102px] lg:h-auto lg:min-h-[48px] lg:self-stretch">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={publicationCoverUrl(item.imageSeed, 204, 188)}
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
        </div>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col justify-center gap-1 overflow-hidden">
          <p
            className={`shrink-0 text-[9px] font-normal uppercase leading-tight tracking-[0.45px] text-[#5b7575] ${ethiopicClassName ?? ""}`}
          >
            {item.dateDisplay}
          </p>
          <p className="line-clamp-3 text-[12px] font-semibold leading-snug text-[#012730] lg:line-clamp-5">
            {item.title}
          </p>
        </div>
      </div>
    </Link>
  );
}

/**
 * Magazines — Arif DS typography (Poppins / font-sans only).
 * Horizontal editorial card: brand gradient rule, issue pill, cover + title + excerpt.
 */
function MagazineEditorialCard({
  item,
  href = "#",
  compact = false,
  className = "",
}: {
  item: PublicationRecord;
  href?: string;
  compact?: boolean;
  className?: string;
}) {
  const coverH = compact ? "h-[120px]" : "h-[163px]";
  const coverW = compact ? "w-[86px]" : "w-[114px]";
  const imgW = compact ? 172 : 228;
  const imgH = compact ? 240 : 326;
  const titleClamp = compact ? "line-clamp-2" : "line-clamp-3";
  const excerptClamp = compact ? "line-clamp-2" : "line-clamp-3";

  return (
    <Link
      href={href}
      className={`font-sans block w-full overflow-hidden rounded-2xl border border-[#e7e7e7] bg-white px-[13px] pb-px pt-[13px] shadow-[var(--shadow-e2)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[var(--shadow-e3)] ${compact ? "px-3 pt-3 pb-px" : ""} ${className}`}
    >
      <div
        className="mb-2 h-[2px] w-full shrink-0 rounded-full"
        style={{ backgroundImage: "var(--gradient-magazine-editorial-rule)" }}
      />
      <div className={`flex gap-3 ${compact ? "gap-2.5" : ""}`}>
        <div className={`relative ${coverH} ${coverW} shrink-0`}>
          <div className="relative h-full w-full overflow-hidden rounded-lg border border-[#e7e7e7] bg-[#f2f2f2]">
            <div
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                backgroundImage:
                  "linear-gradient(54.52deg, transparent 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.35) 100%)",
              }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={publicationCoverUrl(item.imageSeed, imgW, imgH)}
              alt=""
              className="size-full object-cover"
            />
          </div>
        </div>
        <div className={`flex min-w-0 flex-1 flex-col ${compact ? "gap-1.5" : "gap-2"}`}>
          <div className={`flex flex-wrap items-center gap-2 ${compact ? "" : "min-h-7"}`}>
            <span className="rounded-full bg-[#012730] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.25px] text-white">
              {item.dateDisplay}
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={publicationCoverUrl(item.avatarSeed, 64, 64)}
              alt=""
              className={`rounded-full border border-[#e7e7e7] object-cover ${compact ? "size-6" : "size-7"}`}
            />
            <span className={`font-semibold text-[#5b7575] ${compact ? "text-[9px] leading-[13.5px]" : "text-[10px] leading-[15px]"}`}>
              {item.source}
            </span>
          </div>
          <p
            className={`${titleClamp} font-bold text-[#012730] ${compact ? "text-[13px] leading-[17.875px]" : "text-[14px] leading-[19.25px]"}`}
          >
            {item.title}
          </p>
          {item.excerpt ? (
            <p
              className={`${excerptClamp} font-normal text-[#5b7575] ${compact ? "text-[11px] leading-[17.875px]" : "text-[12px] leading-[19.5px]"}`}
            >
              {item.excerpt}
            </p>
          ) : null}
        </div>
      </div>
    </Link>
  );
}

/** Full-width cell in the 2-column magazine row (Poppins — design system). */
export function PublicationMagazineFeatureCard(props: { item: PublicationRecord; href?: string; className?: string }) {
  return <MagazineEditorialCard {...props} compact={false} />;
}

/** Same layout as the main magazine card, scaled down — use under the two-up row. */
export function PublicationMagazineCompactCard(props: { item: PublicationRecord; href?: string; className?: string }) {
  return <MagazineEditorialCard {...props} compact />;
}

function PlatformBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex max-w-full items-center rounded-full border border-[#d7e7d9] bg-[#eef7ec] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#50ac40]">
      {label}
    </span>
  );
}

function BookFormatBadge({ format }: { format: NonNullable<PublicationRecord["bookFormat"]> }) {
  const label = format === "ebook" ? "E-book" : "Print";
  return (
    <span className="rounded-md bg-[#e7f5ff] px-2 py-0.5 text-[10px] font-medium text-[#3fa8be]">{label}</span>
  );
}

function BookCoverFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      <div
        className="absolute -left-0.5 top-1.5 bottom-1.5 w-2.5 rounded-l-md bg-gradient-to-r from-[#5c4a3a] via-[#8b6914] to-[#c4a35a] shadow-[inset_-1px_0_2px_rgba(0,0,0,0.25)]"
        aria-hidden
      />
      <div className="relative ml-2 overflow-hidden rounded-r-lg border border-[#e5e0d8] bg-[#1a1512] shadow-[6px_10px_20px_-4px_rgba(1,39,48,0.3)]">
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-black/30 to-transparent" />
        {children}
      </div>
    </div>
  );
}

/**
 * Books — catalog hero: hardcover spine + jacket, title block
 */
export function PublicationBookCatalogFeature({ item, href = "#" }: { item: PublicationRecord; href?: string }) {
  return (
    <Link
      href={href}
      className="block min-h-0 overflow-hidden rounded-2xl border border-[#ece8e0] bg-[#fdfcfa] shadow-[var(--shadow-e2)] transition-transform hover:-translate-y-0.5"
    >
      <div className="grid gap-0 lg:grid-cols-[280px_1fr] lg:items-stretch">
        <div
          className="flex items-center justify-center px-5 py-8 lg:min-h-[412px]"
          style={{
            backgroundImage:
              "linear-gradient(180deg, #ebe6de 0%, #e9e3db 20%, #e6e0d8 40%, #e4ded4 60%, #e1dbd1 80%, #dfd8ce 100%)",
          }}
        >
          <div className="w-full max-w-[240px]">
            <BookCoverFrame>
              <div className="relative aspect-[2/3] w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={publicationCoverUrl(item.imageSeed, 560, 840)}
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
            </BookCoverFrame>
          </div>
        </div>
        <div className="flex flex-col gap-3 p-2 sm:p-4 lg:justify-center lg:py-6 lg:pr-6">
          <div className="flex flex-wrap items-center gap-4">
            {item.platform ? <PlatformBadge label={item.platform} /> : null}
            {item.bookFormat ? <BookFormatBadge format={item.bookFormat} /> : null}
          </div>
          <h3 className="text-2xl font-bold leading-[30px] text-[#012730]">{item.title}</h3>
          {item.author ? (
            <p className="text-[13px] leading-[19.5px] text-[#5b7575]">
              by <span className="font-semibold text-[#012730]">{item.author}</span>
            </p>
          ) : null}
          <div className="flex flex-wrap items-center gap-2 text-[12px] leading-[18px] text-[#5b7575]">
            <span>{item.source}</span>
            <span aria-hidden>·</span>
            <span>{item.dateDisplay}</span>
          </div>
          {item.excerpt ? (
            <p className="line-clamp-4 text-[14px] leading-[22.75px] text-[#5b7575]">{item.excerpt}</p>
          ) : null}
          <p className="text-[12px] font-semibold text-[#50ac40]">Open book record →</p>
        </div>
      </div>
    </Link>
  );
}

/** Books — “More Books” row: tall cover, ribbon, format badge (Figma 520:7318). */
export function PublicationBookShowcaseCard({ item, href = "#" }: { item: PublicationRecord; href?: string }) {
  return (
    <Link
      href={href}
      className="group flex w-[min(100%,288px)] shrink-0 flex-col items-center gap-[17px] overflow-hidden rounded-xl border border-[#ece8e0] bg-[#fdfcfa] py-[13px] shadow-[0px_10px_28px_-6px_rgba(1,39,48,0.1)] transition-transform hover:-translate-y-0.5"
    >
      <div className="relative mx-auto h-[380px] w-full max-w-[262px] px-2">
        <div
          className="absolute right-3 top-2 z-20 h-10 w-5 bg-[#50ac40] shadow-[0px_4px_6px_rgba(0,0,0,0.1),0px_2px_4px_rgba(0,0,0,0.1)]"
          style={{ clipPath: "polygon(0 0, 100% 12%, 100% 88%, 0 100%)" }}
          aria-hidden
        />
        <BookCoverFrame>
          <div className="relative aspect-[2/3] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={publicationCoverUrl(item.imageSeed, 520, 780)}
              alt=""
              className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        </BookCoverFrame>
        {item.bookFormat ? (
          <div className="absolute left-4 top-[17px] z-20">
            <BookFormatBadge format={item.bookFormat} />
          </div>
        ) : null}
      </div>
      <div className="flex w-full flex-col gap-2 px-2 text-center">
        <p className="text-[16px] font-semibold leading-5 text-[#012730]">{item.title}</p>
        {item.author ? <p className="text-[11px] leading-[16.5px] text-[#5b7575]">{item.author}</p> : null}
      </div>
    </Link>
  );
}

/** Books — shelf tile: spine shadow, optional ribbon, portrait cover */
export function PublicationBookGridCard({
  item,
  href = "#",
  className = "",
}: {
  item: PublicationRecord;
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group flex flex-col overflow-hidden rounded-xl border border-[#ece8e0] bg-[#fdfcfa] p-3 shadow-[0px_10px_28px_-6px_rgba(1,39,48,0.1)] transition-all hover:border-[#50ac40]/35 hover:shadow-[0px_14px_32px_-6px_rgba(80,172,64,0.15)] ${className}`}
    >
      <div className="relative mb-3">
        <div
          className="absolute -right-1 top-2 z-20 h-10 w-5 bg-[#50ac40] shadow-md"
          style={{ clipPath: "polygon(0 0, 100% 12%, 100% 88%, 0 100%)" }}
          aria-hidden
        />
        <BookCoverFrame>
          <div className="relative aspect-[2/3] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={publicationCoverUrl(item.imageSeed, 400, 600)}
              alt=""
              className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        </BookCoverFrame>
        {item.bookFormat ? (
          <div className="absolute left-3 top-3 z-20">
            <BookFormatBadge format={item.bookFormat} />
          </div>
        ) : null}
      </div>
      <p className="line-clamp-2 text-[13px] font-bold leading-snug text-[#012730]">{item.title}</p>
      {item.author ? <p className="mt-1 line-clamp-1 text-[11px] text-[#5b7575]">{item.author}</p> : null}
      {item.platform ? (
        <p className="mt-2 line-clamp-1 text-[10px] font-semibold uppercase tracking-wide text-[#50ac40]">
          {item.platform}
        </p>
      ) : null}
    </Link>
  );
}

/**
 * Books — library shelf spines
 */
export function PublicationBookShelfCard({ item, href = "#" }: { item: PublicationRecord; href?: string }) {
  return (
    <Link
      href={href}
      className="flex h-[136px] w-[54px] shrink-0 flex-col overflow-hidden rounded-md border border-black/20 bg-gradient-to-b from-[#2c4a4e] via-[#1a3d42] to-[#012730] shadow-[0px_8px_16px_rgba(1,39,48,0.35),inset_0_1px_0_rgba(255,255,255,0.12)] transition-transform hover:-translate-y-1 sm:h-[152px] sm:w-[58px]"
    >
      <div className="relative h-11 w-full shrink-0 overflow-hidden border-b border-black/20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={publicationCoverUrl(item.imageSeed, 120, 160)} alt="" className="size-full object-cover opacity-90" />
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center px-0.5 py-2">
        <p
          className="max-h-[76px] text-[9px] font-bold leading-tight text-white/95 sm:max-h-[88px] sm:text-[10px]"
          style={{ writingMode: "vertical-rl", textOrientation: "mixed", transform: "rotate(180deg)" }}
        >
          {item.title}
        </p>
      </div>
    </Link>
  );
}

export function PublicationSectionHeader({
  title,
  subtitle,
  seeMoreHref,
  onSeeMore,
}: {
  title: string;
  subtitle?: string;
  seeMoreHref?: string;
  onSeeMore?: () => void;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
      <div className="min-w-0 flex-1">
        <h2 className="text-xl font-semibold leading-6 text-[#012730]">{title}</h2>
        {subtitle ? <p className="mt-1 text-xs leading-[19.5px] text-[#5b7575]">{subtitle}</p> : null}
      </div>
      {onSeeMore ? (
        <button
          type="button"
          onClick={onSeeMore}
          className="shrink-0 text-sm font-normal leading-[21px] text-[#012730] underline decoration-solid sm:pb-0.5"
        >
          See more
        </button>
      ) : seeMoreHref ? (
        <Link
          href={seeMoreHref}
          className="shrink-0 text-sm font-normal leading-[21px] text-[#012730] underline decoration-solid sm:pb-0.5"
        >
          See more
        </Link>
      ) : null}
    </div>
  );
}
