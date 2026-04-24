"use client";

import { useCallback, useMemo, useState } from "react";
import { LibrarySmallPublicationCard } from "@/app/(site)/publications/_components/LibrarySmallPublicationCard";
import SearchInput from "@/design-system/search";
import {
  PUBLICATIONS_MOCK,
  PUBLICATIONS_PRIMARY_TABS,
  type PublicationRecord,
  type PublicationsPrimaryTab,
} from "@/lib/publications-data";

const GRID_BOOKS =
  "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";
const GRID_MAGAZINES = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
const GRID_NEWSPAPERS = "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

function LibraryItemsGrid({
  items,
  gridClass,
  ethiopicClassName,
  onRemove,
}: {
  items: PublicationRecord[];
  gridClass: string;
  ethiopicClassName: string;
  onRemove: (id: string) => void;
}) {
  return (
    <ul className={`grid list-none gap-4 p-0 ${gridClass}`}>
      {items.map((item) => (
        <li key={item.id}>
          <LibrarySmallPublicationCard
            item={item}
            href={`/publications/${item.id}`}
            ethiopicClassName={ethiopicClassName}
            onRemove={onRemove}
          />
        </li>
      ))}
    </ul>
  );
}

export default function LibraryPageClient({ ethiopicClassName }: { ethiopicClassName: string }) {
  const [primary, setPrimary] = useState<PublicationsPrimaryTab>("All");
  const [query, setQuery] = useState("");
  const [removedIds, setRemovedIds] = useState<Set<string>>(() => new Set());

  const libraryItems = useMemo(
    () => PUBLICATIONS_MOCK.filter((p) => !removedIds.has(p.id)),
    [removedIds],
  );

  const suggestions = useMemo(() => libraryItems.map((p) => p.title), [libraryItems]);

  const searchFiltered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return libraryItems;
    return libraryItems.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.source.toLowerCase().includes(q) ||
        (p.author?.toLowerCase().includes(q) ?? false) ||
        (p.excerpt?.toLowerCase().includes(q) ?? false),
    );
  }, [libraryItems, query]);

  const { books, magazines, newspapers } = useMemo(() => {
    return {
      books: searchFiltered.filter((p) => p.primary === "book"),
      magazines: searchFiltered.filter((p) => p.primary === "magazine"),
      newspapers: searchFiltered.filter((p) => p.primary === "newspaper"),
    };
  }, [searchFiltered]);

  const singleTypeList =
    primary === "Books" ? books : primary === "Magazines" ? magazines : primary === "Newspapers" ? newspapers : null;
  const singleTypeGrid =
    primary === "Books" ? GRID_BOOKS : primary === "Magazines" ? GRID_MAGAZINES : primary === "Newspapers" ? GRID_NEWSPAPERS : null;

  const removeFromLibrary = useCallback((id: string) => {
    setRemovedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <div className="w-full bg-white px-4 py-4 sm:px-6 lg:px-12 xl:px-[100px]">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="relative">
            <div className="flex gap-3 overflow-x-auto whitespace-nowrap pb-1 pe-8 sm:gap-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {PUBLICATIONS_PRIMARY_TABS.map((tab) => {
                const active = primary === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPrimary(tab)}
                    className={`flex h-10 w-[120px] shrink-0 items-center justify-center rounded-2xl px-4 text-center text-xs transition-shadow ${
                      active
                        ? "bg-[#50ac40] font-semibold text-white shadow-[0px_16px_32px_0px_rgba(88,92,95,0.1)]"
                        : "border border-[#e7e7e7] bg-[#f9f9f9] font-normal text-[#5b7575]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
          </div>
          <SearchInput
            variant="full"
            surface="marketplace"
            placeholder="Search library"
            options={suggestions}
            value={query}
            onChange={setQuery}
            className="min-h-12 min-w-[150px] w-full flex-1 sm:max-w-none"
          />
        </div>
      </div>

      <div className="px-4 pb-12 pt-6 sm:px-8 lg:px-[100px]">
        <div className="mx-auto w-full max-w-[1400px]">
          {libraryItems.length === 0 ? (
            <p className="text-sm text-[#5b7575]">Your library is empty. Browse Publications to add items.</p>
          ) : primary === "All" ? (
            searchFiltered.length === 0 ? (
              <p className="text-sm text-[#5b7575]">No items match your search.</p>
            ) : (
              <div className="flex flex-col gap-12">
                {books.length > 0 ? (
                  <section className="space-y-4 border-b border-[#e7e7e7] pb-12 last:border-b-0 last:pb-0">
                    <h2 className="text-lg font-semibold tracking-tight text-[#012730] sm:text-xl">Books</h2>
                    <LibraryItemsGrid
                      items={books}
                      gridClass={GRID_BOOKS}
                      ethiopicClassName={ethiopicClassName}
                      onRemove={removeFromLibrary}
                    />
                  </section>
                ) : null}
                {magazines.length > 0 ? (
                  <section className="space-y-4 border-b border-[#e7e7e7] pb-12 last:border-b-0 last:pb-0">
                    <h2 className="text-lg font-semibold tracking-tight text-[#012730] sm:text-xl">Magazines</h2>
                    <LibraryItemsGrid
                      items={magazines}
                      gridClass={GRID_MAGAZINES}
                      ethiopicClassName={ethiopicClassName}
                      onRemove={removeFromLibrary}
                    />
                  </section>
                ) : null}
                {newspapers.length > 0 ? (
                  <section className="space-y-4">
                    <h2 className="text-lg font-semibold tracking-tight text-[#012730] sm:text-xl">Newspapers</h2>
                    <LibraryItemsGrid
                      items={newspapers}
                      gridClass={GRID_NEWSPAPERS}
                      ethiopicClassName={ethiopicClassName}
                      onRemove={removeFromLibrary}
                    />
                  </section>
                ) : null}
              </div>
            )
          ) : singleTypeList && singleTypeGrid ? (
            singleTypeList.length === 0 ? (
              <p className="text-sm text-[#5b7575]">No items match these filters.</p>
            ) : (
              <LibraryItemsGrid
                items={singleTypeList}
                gridClass={singleTypeGrid}
                ethiopicClassName={ethiopicClassName}
                onRemove={removeFromLibrary}
              />
            )
          ) : null}
        </div>
      </div>
    </div>
  );
}
