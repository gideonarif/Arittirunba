import { NEWS } from "@/lib/mock-data";
import { redirect } from "next/navigation";

/**
 * Unified News experience:
 * Deep links to `/news/[slug]` redirect back to `/news` with `story=*` so the story opens inline.
 */
export default async function NewsDetailRedirectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ type?: string; tab?: string }>;
}) {
  const { slug } = await params;
  const { type, tab } = await searchParams;

  const exists = NEWS.some((a) => a.slug === slug);
  if (!exists) redirect("/news");

  const p = new URLSearchParams();
  if (tab) p.set("tab", tab);
  else if (type === "audio") p.set("tab", "Audio");
  else if (type === "video") p.set("tab", "Video");
  else if (type === "live") p.set("tab", "Live");
  else p.set("tab", "Articles");

  p.set("story", slug);
  redirect(`/news?${p.toString()}`);
}

