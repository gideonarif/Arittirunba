import Link from "next/link";
import type { AggregatedBlogPost } from "@/lib/blog-aggregator-data";
import { blogThumbnailSrc, formatBlogReadCount } from "@/lib/blog-aggregator-data";
import BlogPlatformBadge from "./BlogPlatformBadge";

export default function BlogRelatedCard({ post }: { post: AggregatedBlogPost }) {
  return (
    <Link
      href={`/blogs/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-[16px] border border-[#e7e7e7] bg-white transition-[border-color,box-shadow] hover:border-[#50ac40]/40 hover:shadow-[0px_8px_24px_-10px_rgba(88,92,95,0.12)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={blogThumbnailSrc(post)}
          alt=""
          className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-semibold text-[#012730]">{post.authorName}</span>
          <BlogPlatformBadge platform={post.platform} className="!normal-case !tracking-normal !text-[9px]" />
        </div>
        <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-[#012730] group-hover:text-[#50ac40]">{post.title}</h3>
        <p className="line-clamp-2 text-[13px] leading-relaxed text-[#5b7575]">{post.excerpt}</p>
        <p className="text-[11px] text-[#5b7575]">{formatBlogReadCount(post.readCount)}</p>
      </div>
    </Link>
  );
}
