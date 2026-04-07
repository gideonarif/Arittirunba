"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import BlogListingCard from "../_components/BlogListingCard";
import SearchInput from "@/design-system/search";
import {
  BLOG_AGGREGATOR_POSTS,
  blogPlatformLabel,
  type BlogAggregatorPlatform,
} from "@/lib/blog-aggregator-data";
import { loadBlogLibraryIdSet, persistBlogLibraryIds } from "@/lib/blog-library-storage";

type PlatformTab = "All" | BlogAggregatorPlatform;

/**
 * Saved blog posts — toolbar matches Publications /global Library (tabs + marketplace search).
 */
export default function BlogsLibraryClient() {
  const [libraryIds, setLibraryIds] = useState<Set<string>>(() => new Set());
  const [primary, setPrimary] = useState<PlatformTab>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    setLibraryIds(loadBlogLibraryIdSet());
  }, []);

  const savedPosts = useMemo(() => {
    return BLOG_AGGREGATOR_POSTS.filter((p) => libraryIds.has(p.id)).sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
  }, [libraryIds]);

  const platformTabs = useMemo((): PlatformTab[] => {
    const set = new Set<BlogAggregatorPlatform>();
    savedPosts.forEach((p) => set.add(p.platform));
    const ordered = [...set].sort((a, b) => blogPlatformLabel(a).localeCompare(blogPlatformLabel(b)));
    return ["All", ...ordered];
  }, [savedPosts]);

  useEffect(() => {
    if (primary !== "All" && !platformTabs.includes(primary)) {
      setPrimary("All");
    }
  }, [primary, platformTabs]);

  const suggestions = useMemo(() => savedPosts.map((p) => p.title), [savedPosts]);

  const filteredByTab = useMemo(() => {
    if (primary === "All") return savedPosts;
    return savedPosts.filter((p) => p.platform === primary);
  }, [savedPosts, primary]);

  const displayed = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return filteredByTab;
    return filteredByTab.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q) ||
        p.publicationName.toLowerCase().includes(q),
    );
  }, [filteredByTab, query]);

  const handleToggleLibrary = useCallback((postId: string) => {
    setLibraryIds((prev) => {
      const next = new Set(prev);
      if (next.has(postId)) next.delete(postId);
      else next.add(postId);
      persistBlogLibraryIds(next);
      return next;
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <div className="w-full bg-white px-4 py-4 sm:px-6 lg:px-12 xl:px-[100px]">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex flex-wrap gap-3 sm:gap-4">
            {platformTabs.map((tab) => {
              const active = primary === tab;
              const label = tab === "All" ? "All" : blogPlatformLabel(tab);
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setPrimary(tab)}
                  className={`flex h-10 w-[min(100%,120px)] min-w-0 shrink-0 items-center justify-center rounded-2xl px-4 text-center text-xs transition-shadow sm:w-[120px] ${
                    active
                      ? "bg-[#50ac40] font-semibold text-white shadow-[0px_16px_32px_0px_rgba(88,92,95,0.1)]"
                      : "border border-[#e7e7e7] bg-[#f9f9f9] font-normal text-[#5b7575]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <SearchInput
            variant="full"
            surface="marketplace"
            placeholder="Search saved posts"
            options={suggestions}
            value={query}
            onChange={setQuery}
            className="min-h-12 min-w-[150px] w-full flex-1 sm:max-w-none"
          />
        </div>
      </div>

      <div className="px-4 pb-12 pt-6 sm:px-8 lg:px-[100px]">
        <div className="mx-auto w-full max-w-[1400px]">
          {savedPosts.length === 0 ? (
            <p className="text-sm text-[#5b7575]">
              Nothing saved yet.{" "}
              <Link href="/blogs" className="font-semibold text-[#50ac40] underline">
                Browse blogs
              </Link>{" "}
              and use Add to Library on any post.
            </p>
          ) : displayed.length === 0 ? (
            <p className="text-sm text-[#5b7575]">No saved posts match your search or filter.</p>
          ) : (
            <ul className="flex list-none flex-col gap-3 p-0">
              {displayed.map((post) => (
                <li key={post.id}>
                  <BlogListingCard
                    post={post}
                    inLibrary={libraryIds.has(post.id)}
                    onToggleLibrary={handleToggleLibrary}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
