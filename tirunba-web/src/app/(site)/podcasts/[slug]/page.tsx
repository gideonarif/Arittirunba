import { notFound } from "next/navigation";
import { DetailBackNav } from "@/design-system/top-navigation";
import { youtubeNocookieEmbedSrc } from "@/lib/news-youtube";
import {
  formatPodcastPlayCount,
  getMoreFromPodcastCreator,
  getPodcastCreatorById,
  getPodcastEpisodeBySlug,
  getRelatedPodcastEpisodes,
  podcastHeroSrc,
  podcastPlatformLabel,
} from "@/lib/podcast-aggregator-data";
import PodcastCreatorStickyHeader from "../_components/PodcastCreatorStickyHeader";
import PodcastAuthorMoreCard from "../_components/PodcastAuthorMoreCard";
import PodcastPlatformBadge from "../_components/PodcastPlatformBadge";
import PodcastRelatedCard from "../_components/PodcastRelatedCard";

function formatPublished(date: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(date));
  } catch {
    return date;
  }
}

export default async function PodcastDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const episode = getPodcastEpisodeBySlug(slug);
  if (!episode) notFound();

  const fromCreator = getMoreFromPodcastCreator(episode.authorId, episode.slug, 4);
  const related = getRelatedPodcastEpisodes(
    episode,
    6,
    fromCreator.map((p) => p.slug),
  );
  const bodyParagraphs = episode.body.split(/\n\n+/).map((t) => t.trim()).filter(Boolean);
  const creator = getPodcastCreatorById(episode.authorId);

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <DetailBackNav href="/podcasts" label="Podcasts" />
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-12 xl:px-[100px] lg:py-12">
        {creator ? <PodcastCreatorStickyHeader creator={creator} sticky={false} /> : null}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.65fr_1fr] lg:gap-10">
          <article className="min-w-0">
            <header className="mb-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <PodcastPlatformBadge platform={episode.platform} className="!normal-case !tracking-normal !text-[11px]" />
                <span className="text-[13px] text-[#5b7575]">{formatPodcastPlayCount(episode.playCount)}</span>
                <span className="text-[13px] text-[#5b7575]" aria-hidden>
                  ·
                </span>
                <time className="text-[13px] text-[#5b7575]" dateTime={episode.publishedAt}>
                  {formatPublished(episode.publishedAt)}
                </time>
              </div>
              <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-[#012730] sm:text-[32px] lg:text-[34px]">
                {episode.title}
              </h1>
              <p className="text-[15px] text-[#5b7575]">
                <span className="font-semibold text-[#012730]">{episode.authorName}</span>
                <span className="mx-2 text-[#e7e7e7]" aria-hidden>
                  |
                </span>
                <span>{episode.publicationName}</span>
                <span className="mx-2 text-[#e7e7e7]" aria-hidden>
                  |
                </span>
                <span>Originally on {podcastPlatformLabel(episode.platform)}</span>
              </p>
            </header>

            <div className="mb-8">
              <div
                className="relative w-full overflow-hidden rounded-[16px] border border-[#e7e7e7] bg-[#012730] shadow-[0px_16px_32px_0px_rgba(88,92,95,0.1)]"
                style={{ aspectRatio: "16 / 9" }}
              >
                {episode.mediaType === "video" && episode.youtubeId ? (
                  <iframe
                    title={episode.title}
                    src={youtubeNocookieEmbedSrc(episode.youtubeId)}
                    className="absolute inset-0 size-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 sm:p-6">
                    <p className="mb-3 text-[13px] font-semibold uppercase tracking-widest text-white/85">Audio Episode</p>
                    <audio
                      controls
                      preload="none"
                      className="w-full"
                      src={episode.audioSrc}
                    >
                      Your browser does not support the audio element.
                    </audio>
                  </div>
                )}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-[13px] text-[#5b7575]">
                <span className="rounded-full bg-[#f2f8f2] px-2.5 py-1 text-[11px] font-semibold text-[#50ac40]">
                  {episode.mediaType === "video" ? "Video" : "Audio"}
                </span>
                <span>{episode.durationMinutes} min</span>
                <span className="text-[#e7e7e7]" aria-hidden>
                  ·
                </span>
                <span>{formatPodcastPlayCount(episode.playCount)}</span>
              </div>
            </div>
            <div
              className="max-w-[42rem] text-[17px] font-normal leading-[1.75] text-[#384848] sm:text-[18px]"
              style={{ fontFamily: "var(--font-poppins), system-ui, sans-serif" }}
            >
              <h2 className="mb-4 text-[20px] font-semibold text-[#012730]">Episode notes</h2>
              {bodyParagraphs.map((para, i) => (
                <p key={i} className="mb-6 last:mb-0 text-[#5b7575]">
                  {para}
                </p>
              ))}
            </div>
          </article>
          <aside className="min-w-0 lg:pt-0">
            {fromCreator.length > 0 ? (
              <div className="rounded-[16px] border border-[#e7e7e7] bg-white p-4 sm:p-5">
                <h2 className="text-[15px] font-semibold leading-snug text-[#012730]">More from {episode.authorName}</h2>
                <p className="mt-1 text-[12px] text-[#5b7575]">Other episodes from this creator</p>
                <ul className="mt-4 flex flex-col gap-3" role="list">
                  {fromCreator.map((ep) => (
                    <li key={ep.id}>
                      <PodcastAuthorMoreCard episode={ep} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="rounded-[16px] border border-dashed border-[#e7e7e7] bg-white/80 p-5 text-[14px] text-[#5b7575]">
                No other episodes from this creator in the feed yet.
              </div>
            )}
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-14 border-t border-[#e7e7e7] pt-12">
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-[20px] font-semibold leading-snug text-[#012730]">More to listen</h2>
              <p className="text-[13px] text-[#5b7575]">Related picks from the aggregator</p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((ep) => (
                <PodcastRelatedCard key={ep.id} episode={ep} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
