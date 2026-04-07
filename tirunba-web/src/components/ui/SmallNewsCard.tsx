import Link from "next/link";

/**
 * SmallNewsCard — horizontal compact variant
 * Used in the sidebar columns of the magazine layout.
 *
 * Layout: text (flex-1, left) + thumbnail (right, 80px)
 * Shadow: E2  0px 16px 32px -12px rgba(88,92,95,0.1)
 */

const imgSourceAvatar = "https://picsum.photos/seed/fana/40/40";

interface SmallNewsCardProps {
  slug: string;
  title: string;
  image: string;
  source?: string;
  timeAgo?: string;
  likes?: string;
  comments?: number;
  location?: string;
  /** e.g. `type=article&tab=All` — preserves hub tab on navigation */
  search?: string;
}

export default function SmallNewsCard({
  slug,
  title,
  image,
  source = "Tirunba",
  timeAgo = "2hr ago",
  likes = "1.4k",
  comments = 20,
  location = "Addis Ababa",
  search,
}: SmallNewsCardProps) {
  const href = search ? `/news/${slug}?${search}` : `/news/${slug}`;
  return (
    <Link
      href={href}
      className="group flex items-start gap-3 bg-white rounded-[16px] p-4 w-full hover:shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.1)] transition-shadow"
      style={{ boxShadow: "0px 2px 8px 0px rgba(88,92,95,0.06)" }}
    >
      {/* Left — text */}
      <div className="flex flex-col gap-2 flex-1 min-w-0">
        {/* Source + time */}
        <div className="flex items-center gap-1.5">
          <div className="relative shrink-0 size-[20px] rounded-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgSourceAvatar} alt={source} className="absolute block max-w-none size-full" />
          </div>
          <span className="text-[10px] font-normal text-[#5b7575] whitespace-nowrap">{source}</span>
          <span className="text-[#e7e7e7]">•</span>
          <span className="text-[10px] font-normal text-[#5b7575] whitespace-nowrap">{timeAgo}</span>
        </div>

        {/* Headline */}
        <p className="text-[12px] lg:text-[13px] font-semibold leading-[18px] text-[#012730] line-clamp-3 group-hover:text-[#50ac40] transition-colors">
          {title}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-3 mt-auto">
          <span className="text-[10px] font-normal text-[#5b7575] flex items-center gap-1">
            <svg className="size-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {location}
          </span>
          <span className="text-[10px] font-normal text-[#5b7575] flex items-center gap-1">
            <svg className="size-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {likes}
          </span>
          <span className="text-[10px] font-normal text-[#5b7575] flex items-center gap-1">
            <svg className="size-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            {comments}
          </span>
        </div>
      </div>

      {/* Right — thumbnail, slightly smaller on tight screens */}
      <div className="relative size-[64px] lg:size-[72px] xl:size-[80px] shrink-0 rounded-[10px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={title}
          className="absolute inset-0 size-full object-cover pointer-events-none group-hover:scale-105 transition-transform duration-300"
        />
      </div>
    </Link>
  );
}
