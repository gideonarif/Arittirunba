import { notFound } from "next/navigation";
import { DetailBackNav } from "@/design-system/top-navigation";
import { getEpisodesByCreator, getPodcastCreatorById } from "@/lib/podcast-aggregator-data";
import PodcastCreatorStickyHeader from "../../_components/PodcastCreatorStickyHeader";
import PodcastRelatedCard from "../../_components/PodcastRelatedCard";

export default async function PodcastCreatorPage({
  params,
}: {
  params: Promise<{ authorId: string }>;
}) {
  const { authorId } = await params;
  const creator = getPodcastCreatorById(authorId);
  if (!creator) notFound();

  const episodes = getEpisodesByCreator(authorId);
  const latestEpisodes = episodes.slice(0, 3);
  const recentEpisodes = episodes.slice(3);

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <DetailBackNav href="/podcasts" label="Podcasts" />
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-12 xl:px-[100px] lg:py-10">
        <PodcastCreatorStickyHeader creator={creator} />
        <section>
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-[20px] font-semibold text-[#012730]">Latest Episodes</h2>
            <span className="text-[12px] text-[#5b7575]">{latestEpisodes.length} episodes</span>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latestEpisodes.map((episode) => (
              <PodcastRelatedCard key={episode.id} episode={episode} />
            ))}
          </div>
        </section>

        <section className="mt-10 border-t border-[#e7e7e7] pt-8">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-[20px] font-semibold text-[#012730]">Recent Episodes</h2>
            <span className="text-[12px] text-[#5b7575]">{recentEpisodes.length} episodes</span>
          </div>
          {recentEpisodes.length === 0 ? (
            <p className="rounded-[12px] border border-[#e7e7e7] bg-white px-4 py-6 text-[14px] text-[#5b7575]">
              No older episodes yet for this creator.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {recentEpisodes.map((episode) => (
                <PodcastRelatedCard key={episode.id} episode={episode} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
