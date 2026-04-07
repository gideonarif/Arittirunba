"use client";

import { useMemo } from "react";
import {
  PublicationBookCatalogFeature,
  PublicationBookShowcaseCard,
  PublicationMagazineCompactCard,
  PublicationMagazineFeatureCard,
  PublicationNewspaperFeatureCard,
  PublicationNewspaperRowCard,
  PublicationSectionHeader,
} from "./PublicationCards";
import {
  PUBLICATIONS_MOCK,
  type PublicationSecondaryFilter,
  type PublicationsPrimaryTab,
} from "@/lib/publications-data";

export type { PublicationsPrimaryTab };

type Props = {
  primary: PublicationsPrimaryTab;
  secondary: PublicationSecondaryFilter;
  query: string;
  ethiopicClassName: string;
};

export default function PublicationsBrowseBody({ primary, secondary, query, ethiopicClassName }: Props) {
  const filtered = useMemo(() => {
    let list = PUBLICATIONS_MOCK.filter((p) => p.topics.includes(secondary));
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.source.toLowerCase().includes(q) ||
          (p.author?.toLowerCase().includes(q) ?? false) ||
          (p.excerpt?.toLowerCase().includes(q) ?? false),
      );
    }
    if (primary === "Newspapers") return list.filter((p) => p.primary === "newspaper");
    if (primary === "Magazines") return list.filter((p) => p.primary === "magazine");
    if (primary === "Books") return list.filter((p) => p.primary === "book");
    return list;
  }, [primary, secondary, query]);

  const newspapers = filtered.filter((p) => p.primary === "newspaper");
  const magazines = filtered.filter((p) => p.primary === "magazine");
  const books = filtered.filter((p) => p.primary === "book");

  const npFeature = newspapers[0];
  const npRow = newspapers.slice(1, 4);
  const magMainPair = magazines.slice(0, 2);
  const magCompact = magazines.slice(2);

  const bookPair = books.slice(0, 2);
  const bookMore = books.slice(2);

  return (
    <div className="px-4 pb-12 pt-6 sm:px-8 lg:px-[100px]">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="flex flex-col gap-14">
        {(primary === "All" || primary === "Newspapers") && (
          <section className="space-y-4">
            <PublicationSectionHeader
              title="Newspapers"
              subtitle="Headlines and editions from partner news platforms."
              seeMoreHref="/publications"
            />
            {npFeature ? (
              <div
                className={`flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-6 ${
                  npRow.length > 0
                    ? "lg:h-[min(540px,calc(100svh-16rem))] lg:min-h-[280px] lg:overflow-hidden"
                    : ""
                }`}
              >
                <PublicationNewspaperFeatureCard
                  className="min-w-0 flex-1 lg:min-h-0 lg:overflow-hidden"
                  item={npFeature}
                  href={`/publications/${npFeature.id}`}
                  ethiopicClassName={ethiopicClassName}
                />
                {npRow.length > 0 ? (
                  <div className="flex min-h-0 w-full flex-col gap-2 lg:h-full lg:w-[300px] lg:shrink-0">
                    {npRow.map((item) => (
                      <PublicationNewspaperRowCard
                        key={item.id}
                        className="lg:min-h-0 lg:flex-1"
                        item={item}
                        href={`/publications/${item.id}`}
                        ethiopicClassName={ethiopicClassName}
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            ) : (
              <p className="text-sm text-[#5b7575]">No newspapers match these filters.</p>
            )}
          </section>
        )}

        {(primary === "All" || primary === "Magazines") && (
          <section className="space-y-4">
            <PublicationSectionHeader
              title="Magazines"
              subtitle="Issues and features from digital magazine feeds."
              seeMoreHref="/publications"
            />
            {magMainPair.length > 0 ? (
              <div className="space-y-4">
                <div
                  className={`grid gap-4 ${magMainPair.length === 1 ? "grid-cols-1" : "grid-cols-1 xl:grid-cols-2"}`}
                >
                  {magMainPair.map((item) => (
                    <PublicationMagazineFeatureCard
                      key={item.id}
                      item={item}
                      href={`/publications/${item.id}`}
                    />
                  ))}
                </div>
                {magCompact.length > 0 ? (
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3px] text-[#5b7575]">
                      More issues
                    </p>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                      {magCompact.map((item) => (
                        <PublicationMagazineCompactCard
                          key={item.id}
                          item={item}
                          href={`/publications/${item.id}`}
                        />
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <p className="text-sm text-[#5b7575]">No magazines match these filters.</p>
            )}
          </section>
        )}

        {(primary === "All" || primary === "Books") && (
          <section className="space-y-5">
            <PublicationSectionHeader
              title="Books"
              subtitle="Titles imported from catalogs such as Google Books, Kindle, and Open Library — each with its own layout below."
              seeMoreHref="/publications"
            />
            {bookPair.length > 0 ? (
              <>
                <div
                  className={`grid gap-5 ${bookPair.length === 1 ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2"}`}
                >
                  {bookPair.map((item) => (
                    <PublicationBookCatalogFeature key={item.id} item={item} href={`/publications/${item.id}`} />
                  ))}
                </div>

                {bookMore.length > 0 ? (
                  <div>
                    <p className="mb-3 text-base font-semibold text-[#5b7575]">More Books</p>
                    <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
                      {bookMore.map((item) => (
                        <PublicationBookShowcaseCard key={item.id} item={item} href={`/publications/${item.id}`} />
                      ))}
                    </div>
                  </div>
                ) : null}
              </>
            ) : (
              <p className="text-sm text-[#5b7575]">No books match these filters.</p>
            )}
          </section>
        )}
        </div>
      </div>
    </div>
  );
}
