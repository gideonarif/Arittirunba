import { notFound } from "next/navigation";
import Link from "next/link";
import { PublicationDetailByType } from "../_components/PublicationDetailViews";
import { DetailBackNav } from "@/design-system/top-navigation";
import { PUBLICATIONS_MOCK } from "@/lib/publications-data";
import {
  PublicationBookGridCard,
  PublicationMagazineCompactCard,
  PublicationNewspaperRowCard,
} from "../_components/PublicationCards";
import { publicationCoverUrl } from "@/lib/publications-data";

export default async function PublicationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = PUBLICATIONS_MOCK.find((p) => p.id === id);
  if (!item) notFound();

  const moreFromPublisher = PUBLICATIONS_MOCK.filter((p) => p.source === item.source && p.id !== item.id).slice(0, 4);

  const related = PUBLICATIONS_MOCK.filter((p) => p.id !== item.id)
    .map((p) => {
      let score = 0;
      if (p.primary === item.primary) score += 3;
      score += p.topics.filter((t) => item.topics.includes(t)).length;
      return { p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((x) => x.p);

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <DetailBackNav href="/publications" label="Publications" />
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-12 xl:px-[100px] lg:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.65fr_1fr] lg:gap-10">
          <article className="min-w-0">
            <PublicationDetailByType item={item} />
          </article>

          <aside className="min-w-0 lg:pt-0">
            {moreFromPublisher.length > 0 ? (
              <div className="rounded-[16px] border border-[#e7e7e7] bg-white p-4 sm:p-5">
                <h2 className="text-[15px] font-semibold leading-snug text-[#012730]">
                  More from {item.source}
                </h2>
                <p className="mt-1 text-[12px] text-[#5b7575]">Other publications by this publisher</p>
                <ul className="mt-4 flex flex-col gap-3" role="list">
                  {moreFromPublisher.map((pub) => (
                    <li key={pub.id}>
                      <Link
                        href={`/publications/${pub.id}`}
                        className="group flex gap-3 rounded-[14px] border border-[#e7e7e7] bg-white p-3 transition-[border-color,box-shadow] hover:border-[#50ac40]/45 hover:shadow-[0px_8px_20px_-8px_rgba(88,92,95,0.12)]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={publicationCoverUrl(pub.imageSeed, 128, 96)}
                          alt=""
                          className="size-[56px] shrink-0 rounded-[10px] object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#012730] group-hover:text-[#50ac40]">
                            {pub.title}
                          </p>
                          <p className="mt-1 text-[10px] text-[#5b7575]">{pub.dateDisplay}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="rounded-[16px] border border-dashed border-[#e7e7e7] bg-white/80 p-5 text-[14px] text-[#5b7575]">
                No other publications from this publisher yet.
              </div>
            )}
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="mt-14 border-t border-[#e7e7e7] pt-12">
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-[20px] font-semibold leading-snug text-[#012730]">Related publications</h2>
              <p className="text-[13px] text-[#5b7575]">More like this from the publication feed</p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((pub) =>
                pub.primary === "newspaper" ? (
                  <PublicationNewspaperRowCard
                    key={pub.id}
                    item={pub}
                    href={`/publications/${pub.id}`}
                    className="max-w-none"
                  />
                ) : pub.primary === "magazine" ? (
                  <PublicationMagazineCompactCard
                    key={pub.id}
                    item={pub}
                    href={`/publications/${pub.id}`}
                    className="pb-2"
                  />
                ) : (
                  <PublicationBookGridCard
                    key={pub.id}
                    item={pub}
                    href={`/publications/${pub.id}`}
                  />
                ),
              )}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
