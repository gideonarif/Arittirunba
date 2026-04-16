import { notFound } from "next/navigation";
import { DetailBackNav } from "@/design-system/top-navigation";
import {
  getBlogCreatorById,
  getPostsByAuthor,
} from "@/lib/blog-aggregator-data";
import BlogCreatorStickyHeader from "../../_components/BlogCreatorStickyHeader";
import BlogRelatedCard from "../../_components/BlogRelatedCard";

export default async function BlogCreatorPage({
  params,
}: {
  params: Promise<{ authorId: string }>;
}) {
  const { authorId } = await params;
  const creator = getBlogCreatorById(authorId);
  if (!creator) notFound();

  const posts = getPostsByAuthor(authorId);
  const latestBlogs = posts.slice(0, 3);
  const recentArticles = posts.slice(3);

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <DetailBackNav href="/blogs" label="Blogs" />
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-12 xl:px-[100px] lg:py-10">
        <BlogCreatorStickyHeader creator={creator} />

        <section>
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-[20px] font-semibold text-[#012730]">Latest Blogs</h2>
            <span className="text-[12px] text-[#5b7575]">{latestBlogs.length} posts</span>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latestBlogs.map((post) => (
              <BlogRelatedCard key={post.id} post={post} />
            ))}
          </div>
        </section>

        <section className="mt-10 border-t border-[#e7e7e7] pt-8">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-[20px] font-semibold text-[#012730]">Recent Articles</h2>
            <span className="text-[12px] text-[#5b7575]">{recentArticles.length} posts</span>
          </div>
          {recentArticles.length === 0 ? (
            <p className="rounded-[12px] border border-[#e7e7e7] bg-white px-4 py-6 text-[14px] text-[#5b7575]">
              No older articles yet for this creator.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {recentArticles.map((post) => (
                <BlogRelatedCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
