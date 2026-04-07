import Link from "next/link";
import type { AggregatedBlogPost } from "@/lib/blog-aggregator-data";
import { blogThumbnailSrc, formatBlogReadCount } from "@/lib/blog-aggregator-data";
import Button from "@/design-system/buttons";
import BlogPlatformBadge from "./BlogPlatformBadge";

type Props = {
  post: AggregatedBlogPost;
  /** Saved to local blog library */
  inLibrary: boolean;
  onToggleLibrary: (postId: string) => void;
};

/**
 * Compact horizontal card — image left, copy right, library CTA on the rail.
 * Sized so ~3 cards fit in a typical viewport with hero + sticky bar.
 */
export default function BlogListingCard({ post, inLibrary, onToggleLibrary }: Props) {
  return (
    <article
      className="flex min-h-0 overflow-hidden rounded-[12px] border border-[var(--color-stroke)] bg-[var(--background)] transition-[border-color,box-shadow] hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-e1)]"
      data-name="BlogListingCard"
    >
      <Link
        href={`/blogs/${post.slug}`}
        className="group flex min-w-0 flex-1 gap-3 p-3 sm:gap-3.5 sm:p-3.5"
      >
        <div className="relative h-[4.5rem] w-[5.5rem] shrink-0 overflow-hidden rounded-[10px] sm:h-[5rem] sm:w-[6.25rem]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={blogThumbnailSrc(post)}
            alt=""
            className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-col gap-0.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span className="text-[12px] font-semibold text-[var(--color-text-bold)] sm:text-[13px]">
                {post.authorName}
              </span>
              <BlogPlatformBadge platform={post.platform} className="!normal-case !tracking-normal !text-[10px]" />
              <span className="text-[11px] text-[var(--color-text-sub)]">{formatBlogReadCount(post.readCount)}</span>
            </div>
            <span className="text-[10px] text-[var(--color-text-sub)]/90 sm:text-[11px]">{post.publicationName}</span>
          </div>
          <h2 className="line-clamp-2 text-[14px] font-semibold leading-snug text-[var(--color-text-bold)] transition-colors group-hover:text-[var(--color-primary)] sm:text-[15px]">
            {post.title}
          </h2>
          <p className="line-clamp-2 text-[12px] leading-relaxed text-[var(--color-text-sub)] sm:text-[13px] sm:leading-snug">
            {post.excerpt}
          </p>
        </div>
      </Link>

      <div className="flex w-[min(7.5rem,28%)] shrink-0 flex-col justify-center border-l border-[var(--color-stroke)] bg-[var(--color-bg-2)]/40 px-2 py-2 sm:w-32 sm:px-2.5">
        <Button
          type="button"
          variant={inLibrary ? "secondary" : "primary"}
          className="!h-9 w-full !px-2 !text-[11px] !leading-tight sm:!text-[12px]"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleLibrary(post.id);
          }}
        >
          {inLibrary ? "Saved" : "Add to Library"}
        </Button>
      </div>
    </article>
  );
}
