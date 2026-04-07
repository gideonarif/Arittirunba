import type { NewsArticle } from "@/lib/mock-data";

const FALLBACK_IDS = [
  "M7lc1UVf-VE",
  "jNQXAC9IVRw",
  "ysz5S6PUM-U",
  "L3wKzyIN1yk",
  "9No-FiEInLA",
  "YRB3X1nY_iM",
];

export function getNewsYoutubeId(article: NewsArticle, index: number): string {
  const id = article.youtubeId?.trim();
  if (id) return id;
  return FALLBACK_IDS[index % FALLBACK_IDS.length] ?? "M7lc1UVf-VE";
}

/** Privacy-oriented embed (no cookie domain until play). */
export function youtubeNocookieEmbedSrc(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?rel=0`;
}
