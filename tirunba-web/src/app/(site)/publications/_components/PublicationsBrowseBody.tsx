"use client";

import { useMemo } from "react";
import {
  PublicationMagazineCompactCard,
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
  onRequestPrimaryTab: (tab: PublicationsPrimaryTab) => void;
};

const PREVIEW_PER_CATEGORY = 6;
const PRIMARY_TAB_BY_KIND: Record<"newspaper" | "magazine" | "book", PublicationsPrimaryTab> = {
  newspaper: "Newspapers",
  magazine: "Magazines",
  book: "Books",
};

export default function PublicationsBrowseBody({
  primary,
  secondary,
  query,
  ethiopicClassName,
  onRequestPrimaryTab,
}: Props) {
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

  function renderSection({
    title,
    subtitle,
    items,
    showSeeMore,
    targetTab,
  }: {
    title: string;
    subtitle: string;
    items: typeof filtered;
    showSeeMore: boolean;
    targetTab: PublicationsPrimaryTab;
  }) {
    const preview = items.slice(0, PREVIEW_PER_CATEGORY);
    return (
      <section className="space-y-4">
        <PublicationSectionHeader
          title={title}
          subtitle={subtitle}
          onSeeMore={showSeeMore ? () => onRequestPrimaryTab(targetTab) : undefined}
        />
        {preview.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {preview.map((item) => (
                <PublicationMagazineCompactCard
                  key={item.id}
                  item={item}
                  href={`/publications/${item.id}`}
                  className={item.primary === "newspaper" ? ethiopicClassName : undefined}
                />
              ))}
            </div>
            {showSeeMore ? (
              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={() => onRequestPrimaryTab(targetTab)}
                  className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#e7e7e7] bg-white px-5 text-sm font-semibold text-[#012730] transition-colors hover:border-[#50ac40] hover:text-[#50ac40]"
                >
                  See more
                </button>
              </div>
            ) : null}
          </>
        ) : (
          <p className="text-sm text-[#5b7575]">No items match these filters.</p>
        )}
      </section>
    );
  }

  function renderStructuredCategory(items: typeof filtered, emptyLabel: string) {
    const sorted = [...items].sort((a, b) => Number(b.id) - Number(a.id));
    const newItems = sorted.slice(0, 6);
    const thisWeekItems = sorted.filter((p) => p.topics.includes("This week"));
    return (
      <div className="space-y-10">
        <section className="space-y-4">
          <PublicationSectionHeader title="New" subtitle="Freshly added publications in this category." />
          {newItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {newItems.map((item) => (
                <PublicationMagazineCompactCard
                  key={`new-${item.id}`}
                  item={item}
                  href={`/publications/${item.id}`}
                  className={item.primary === "newspaper" ? ethiopicClassName : undefined}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#5b7575]">{emptyLabel}</p>
          )}
        </section>

        <section className="space-y-4">
          <PublicationSectionHeader title="This Week" subtitle="Publications tagged for this week." />
          {thisWeekItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {thisWeekItems.map((item) => (
                <PublicationMagazineCompactCard
                  key={`week-${item.id}`}
                  item={item}
                  href={`/publications/${item.id}`}
                  className={item.primary === "newspaper" ? ethiopicClassName : undefined}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#5b7575]">No “This Week” publications in this category.</p>
          )}
        </section>

        <section className="space-y-4">
          <PublicationSectionHeader title="All" subtitle="Full catalog for this selected category." />
          {sorted.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {sorted.map((item) => (
                <PublicationMagazineCompactCard
                  key={`all-${item.id}`}
                  item={item}
                  href={`/publications/${item.id}`}
                  className={item.primary === "newspaper" ? ethiopicClassName : undefined}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#5b7575]">{emptyLabel}</p>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="px-4 pb-12 pt-6 sm:px-8 lg:px-[100px]">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="flex flex-col gap-14">
        {primary === "All" &&
          renderSection({
            title: "Newspapers",
            subtitle: "Headlines and editions from partner news platforms.",
            items: newspapers,
            showSeeMore: true,
            targetTab: PRIMARY_TAB_BY_KIND.newspaper,
          })}

        {primary === "All" &&
          renderSection({
            title: "Magazines",
            subtitle: "Issues and features from digital magazine feeds.",
            items: magazines,
            showSeeMore: true,
            targetTab: PRIMARY_TAB_BY_KIND.magazine,
          })}

        {primary === "All" &&
          renderSection({
            title: "Books",
            subtitle: "Titles imported from catalogs such as Google Books, Kindle, and Open Library.",
            items: books,
            showSeeMore: true,
            targetTab: PRIMARY_TAB_BY_KIND.book,
          })}

        {primary === "Newspapers" && renderStructuredCategory(newspapers, "No newspapers match these filters.")}
        {primary === "Magazines" && renderStructuredCategory(magazines, "No magazines match these filters.")}
        {primary === "Books" && renderStructuredCategory(books, "No books match these filters.")}
        </div>
      </div>
    </div>
  );
}
