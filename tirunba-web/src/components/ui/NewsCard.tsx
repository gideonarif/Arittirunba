import Link from "next/link";

/**
 * NewsCard — Arif Tirunba Design System
 *
 * Adapted from the mobile app card (Figma node-id=25-8929) to web.
 * Three-dot "more" icon removed per product spec.
 *
 * Specs:
 *   Card bg        white · rounded-[16px]
 *   Shadow         0px 16px 32px 0px rgba(88,92,95,0.1)  — E2
 *   Image          object-cover · rounded-tl-[8px] rounded-tr-[8px]
 *   Headline       Poppins SemiBold 16px / lh-20 / #012730 · 2-line clamp
 *   Description    Poppins Regular 12px / lh-16 / #5b7575 · 2-line clamp
 *   Meta           avatar 24px + source name 10px + bullet + time 10px
 *   Source font    Poppins Regular 10px / #5b7575
 */

/* Source logo/avatar placeholder from the Tirunba design system */
const imgSourceAvatar = "https://picsum.photos/seed/fana/40/40";

interface NewsCardProps {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  source?: string;
  publishedAt: string;
  category?: string;
  /** How long ago the article was published, e.g. "2hr ago" */
  timeAgo?: string;
}

export default function NewsCard({
  slug,
  title,
  excerpt,
  image,
  source = "Tirunba",
  publishedAt,
  category,
  timeAgo,
}: NewsCardProps) {
  const time = timeAgo ?? publishedAt;

  return (
    <Link
      href={`/news/${slug}`}
      className="group flex flex-col bg-white rounded-[16px] overflow-hidden w-full"
      style={{ boxShadow: "0px 16px 32px 0px rgba(88,92,95,0.1)" }}
    >
      {/* ── Image ──────────────────────────────────────────────── */}
      <div className="relative h-[220px] w-full overflow-hidden rounded-tl-[8px] rounded-tr-[8px] shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={title}
          className="absolute inset-0 size-full object-cover pointer-events-none group-hover:scale-105 transition-transform duration-300"
        />
        {/* Category badge overlay */}
        {category && (
          <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider text-white bg-[#50ac40] px-2.5 py-1 rounded-full z-10">
            {category}
          </span>
        )}
      </div>

      {/* ── Content ────────────────────────────────────────────── */}
      <div className="flex flex-col gap-[10px] p-[16px] flex-1">
        {/* Headline */}
        <p className="font-semibold text-[16px] leading-[20px] text-[#012730] overflow-hidden text-ellipsis line-clamp-2 group-hover:text-[#50ac40] transition-colors">
          {title}
        </p>

        {/* Description */}
        <p className="font-normal text-[12px] leading-[16px] text-[#5b7575] overflow-hidden text-ellipsis line-clamp-2">
          {excerpt}
        </p>

        {/* Meta row — avatar + source + time · no more-icon */}
        <div className="flex items-center gap-[8px] mt-auto pt-1">
          {/* Source avatar */}
          <div className="relative shrink-0 size-[24px] rounded-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imgSourceAvatar}
              alt={source}
              className="absolute block max-w-none size-full"
            />
          </div>

          {/* Source name */}
          <span className="text-[10px] font-normal leading-none text-[#5b7575] whitespace-nowrap">
            {source}
          </span>

          {/* Bullet + time */}
          <ul className="flex text-[10px] font-normal leading-none text-[#5b7575] whitespace-nowrap">
            <li className="list-disc ml-4">
              <span>{time}</span>
            </li>
          </ul>
        </div>
      </div>
    </Link>
  );
}
