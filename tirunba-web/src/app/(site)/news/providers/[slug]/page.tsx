import Link from "next/link";
import { notFound } from "next/navigation";
import { NEWS } from "@/lib/mock-data";
import { getNewsProvider, newsProviderDisplayName } from "@/lib/news-providers";
import { NewsCardFull } from "@/design-system/patterns";
import { getNewsPhoto } from "@/lib/news-images";

function photoIdx(article: (typeof NEWS)[number]) {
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

export default async function NewsProviderProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const items = NEWS.filter((a) => a.providerSlug === slug);
  if (items.length === 0) notFound();

  const meta = getNewsProvider(slug);
  const title = newsProviderDisplayName(slug);

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <header className="border-b border-[#e7e7e7] bg-white px-4 py-8 sm:px-8 lg:px-12 xl:px-[100px]">
        <nav className="mb-4 text-[13px] text-[#5b7575]">
          <Link href="/news" className="transition-colors hover:text-[#50ac40]">
            News
          </Link>
          <span className="mx-2 text-[#e7e7e7]">/</span>
          <span className="text-[#012730]">{title}</span>
        </nav>
        <p className="mb-2 text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">Content provider</p>
        <h1 className="text-[32px] font-semibold leading-[40px] text-[#012730]">{title}</h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-[26px] text-[#5b7575]">
          {meta?.description ?? "News from this outlet, aggregated on Tirunba for easy discovery."}
        </p>
        <p className="mt-5 max-w-3xl rounded-[12px] border border-[#e7e7e7] bg-[#f9f9f9] px-4 py-3 text-[13px] leading-[22px] text-[#5b7575]">
          <span className="font-semibold text-[#012730]">Attribution:</span> Stories are credited to{" "}
          <span className="font-medium text-[#012730]">{title}</span>.{" "}
          <span className="font-semibold text-[#50ac40]">Tirunba</span> aggregates feeds from partner and public sources;
          we do not claim ownership of the original reporting.
        </p>
        <Link
          href={`/news?${new URLSearchParams({ tab: "All", provider: slug }).toString()}`}
          className="mt-6 inline-flex text-[14px] font-semibold text-[#50ac40] underline-offset-2 hover:underline"
        >
          View these stories on the News hub →
        </Link>
      </header>

      <section className="px-4 py-10 sm:px-8 lg:px-12 xl:px-[100px]">
        <h2 className="mb-6 text-[20px] font-semibold text-[#012730]">
          Stories from this provider ({items.length})
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <NewsCardFull
              key={a.id}
              size="big"
              type="article"
              hubTab="All"
              slug={a.slug}
              title={a.title}
              excerpt={a.excerpt}
              image={getNewsPhoto(photoIdx(a))}
              source={newsProviderDisplayName(a.providerSlug)}
              timeAgo={timeAgo(a.publishedAt)}
              category={a.category}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
