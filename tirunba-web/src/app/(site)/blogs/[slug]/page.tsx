import { notFound } from "next/navigation";
import { DetailBackNav } from "@/design-system/top-navigation";
import {
  blogHeroSrc,
  blogPlatformLabel,
  formatBlogReadCount,
  getBlogCreatorById,
  getBlogPostBySlug,
  getMoreFromAuthor,
  getRelatedPosts,
} from "@/lib/blog-aggregator-data";
import BlogCreatorStickyHeader from "../_components/BlogCreatorStickyHeader";
import BlogAuthorMoreCard from "../_components/BlogAuthorMoreCard";
import BlogPlatformBadge from "../_components/BlogPlatformBadge";
import BlogRelatedCard from "../_components/BlogRelatedCard";

function formatPublished(date: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(date));
  } catch {
    return date;
  }
}

export default async function BlogReadingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const fromAuthor = getMoreFromAuthor(post.authorId, post.slug, 4);
  const related = getRelatedPosts(
    post,
    6,
    fromAuthor.map((p) => p.slug),
  );
  const bodyParagraphs = post.body.split(/\n\n+/).map((t) => t.trim()).filter(Boolean);
  const creator = getBlogCreatorById(post.authorId);

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <DetailBackNav href="/blogs" label="Blogs" />

      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-12 xl:px-[100px] lg:py-12">
        {creator ? <BlogCreatorStickyHeader creator={creator} sticky={false} /> : null}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.65fr_1fr] lg:gap-10">
          <article className="min-w-0">
            <header className="mb-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <BlogPlatformBadge platform={post.platform} className="!normal-case !tracking-normal !text-[11px]" />
                <span className="text-[13px] text-[#5b7575]">{formatBlogReadCount(post.readCount)}</span>
                <span className="text-[13px] text-[#5b7575]" aria-hidden>
                  ·
                </span>
                <time className="text-[13px] text-[#5b7575]" dateTime={post.publishedAt}>
                  {formatPublished(post.publishedAt)}
                </time>
              </div>
              <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-[#012730] sm:text-[32px] lg:text-[34px]">
                {post.title}
              </h1>
              <p className="text-[15px] text-[#5b7575]">
                <span className="font-semibold text-[#012730]">{post.authorName}</span>
                <span className="mx-2 text-[#e7e7e7]" aria-hidden>
                  |
                </span>
                <span>{post.publicationName}</span>
                <span className="mx-2 text-[#e7e7e7]" aria-hidden>
                  |
                </span>
                <span>Originally on {blogPlatformLabel(post.platform)}</span>
              </p>
            </header>

            <div className="relative mb-8 max-w-full overflow-hidden rounded-[16px] border border-[#e7e7e7] bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={blogHeroSrc(post)} alt="" className="block w-full object-cover" />
            </div>

            <div
              className="prose-blog max-w-[42rem] text-[17px] font-normal leading-[1.75] text-[#384848] sm:text-[18px]"
              style={{ fontFamily: "var(--font-poppins), system-ui, sans-serif" }}
            >
              {bodyParagraphs.map((para, i) => (
                <p key={i} className="mb-6 last:mb-0 text-[#5b7575]">
                  {para}
                </p>
              ))}
            </div>
          </article>

          <aside className="min-w-0 lg:pt-0">
            {fromAuthor.length > 0 ? (
              <div className="rounded-[16px] border border-[#e7e7e7] bg-white p-4 sm:p-5">
                <h2 className="text-[15px] font-semibold leading-snug text-[#012730]">
                  More from {post.authorName}
                </h2>
                <p className="mt-1 text-[12px] text-[#5b7575]">Other posts by this writer</p>
                <ul className="mt-4 flex flex-col gap-3" role="list">
                  {fromAuthor.map((p) => (
                    <li key={p.id}>
                      <BlogAuthorMoreCard post={p} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="rounded-[16px] border border-dashed border-[#e7e7e7] bg-white/80 p-5 text-[14px] text-[#5b7575]">
                No other posts from this author in the feed yet.
              </div>
            )}
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-14 border-t border-[#e7e7e7] pt-12">
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-[20px] font-semibold leading-snug text-[#012730]">More to read</h2>
              <p className="text-[13px] text-[#5b7575]">Related picks from the aggregator</p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <BlogRelatedCard key={p.id} post={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
