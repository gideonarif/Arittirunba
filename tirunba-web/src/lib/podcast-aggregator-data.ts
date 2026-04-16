export type PodcastAggregatorPlatform = "spotify" | "apple" | "youtube";

export interface AggregatedPodcastEpisode {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  authorId: string;
  authorName: string;
  publicationName: string;
  platform: PodcastAggregatorPlatform;
  category: string;
  tags: string[];
  contentFormat: "episode" | "interview" | "panel";
  language: "EN" | "AM";
  durationMinutes: number;
  playCount: number;
  publishedAt: string;
  thumbnailSeed: string;
  mediaType: "audio" | "video";
  youtubeId?: string;
  audioSrc?: string;
}

export interface PodcastCreatorProfile {
  authorId: string;
  authorName: string;
  avatarSrc: string;
  channels: string[];
  jamiUsername: string;
}

const u = (seed: string, w = 1200, h = 675) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;

const body = (summary: string) =>
  `${summary}

In this episode, we break down practical lessons, examples from local teams, and clear takeaways you can apply this week.

We also discuss audience questions, common mistakes, and what to try next for better outcomes.`;

export const PODCAST_AGGREGATOR_EPISODES: AggregatedPodcastEpisode[] = [
  {
    id: "ep-001",
    slug: "building-teams-in-ethiopia",
    title: "Building Teams in Ethiopia",
    excerpt: "How founders hire and retain strong product teams.",
    body: body("A candid conversation on hiring, onboarding, and leadership habits in fast-growing Ethiopian startups."),
    authorId: "creator-addis-product-talks",
    authorName: "Addis Product Talks",
    publicationName: "APT Weekly",
    platform: "spotify",
    category: "Business",
    tags: ["startup", "leadership", "hiring"],
    contentFormat: "interview",
    language: "EN",
    durationMinutes: 34,
    playCount: 28400,
    publishedAt: "2026-03-20",
    thumbnailSeed: "podcast-building-teams",
    mediaType: "audio",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: "ep-002",
    slug: "founders-and-focus",
    title: "Founders and Focus",
    excerpt: "Staying focused when everything feels urgent.",
    body: body("We explore prioritization frameworks and communication rituals that keep teams focused under pressure."),
    authorId: "creator-addis-product-talks",
    authorName: "Addis Product Talks",
    publicationName: "APT Weekly",
    platform: "spotify",
    category: "Business",
    tags: ["strategy", "execution"],
    contentFormat: "panel",
    language: "EN",
    durationMinutes: 41,
    playCount: 19750,
    publishedAt: "2026-03-12",
    thumbnailSeed: "podcast-founders-focus",
    mediaType: "audio",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: "ep-003",
    slug: "local-stories-worth-sharing",
    title: "Local Stories Worth Sharing",
    excerpt: "Community stories that shaped this month.",
    body: body("An Amharic-first episode highlighting inspiring local stories and voices from across Addis and beyond."),
    authorId: "creator-coffee-culture",
    authorName: "Coffee & Culture",
    publicationName: "Coffee & Culture Live",
    platform: "youtube",
    category: "Culture",
    tags: ["community", "culture"],
    contentFormat: "episode",
    language: "AM",
    durationMinutes: 29,
    playCount: 33210,
    publishedAt: "2026-03-16",
    thumbnailSeed: "podcast-local-stories",
    mediaType: "video",
    youtubeId: "ysz5S6PUM-U",
  },
  {
    id: "ep-004",
    slug: "ai-in-east-africa",
    title: "AI in East Africa",
    excerpt: "What AI adoption looks like on the ground.",
    body: body("From operations to customer support, we map how regional teams are adopting AI today."),
    authorId: "creator-horn-tech-brief",
    authorName: "Horn Tech Brief",
    publicationName: "HTB Daily",
    platform: "apple",
    category: "Technology",
    tags: ["ai", "innovation"],
    contentFormat: "episode",
    language: "EN",
    durationMinutes: 38,
    playCount: 22630,
    publishedAt: "2026-03-18",
    thumbnailSeed: "podcast-ai-east-africa",
    mediaType: "video",
    youtubeId: "jNQXAC9IVRw",
  },
  {
    id: "ep-005",
    slug: "cloud-costs-explained",
    title: "Cloud Costs Explained",
    excerpt: "Simple ways to reduce infrastructure spend.",
    body: body("A practical guide to measuring usage, cutting waste, and setting cost guardrails in growing products."),
    authorId: "creator-horn-tech-brief",
    authorName: "Horn Tech Brief",
    publicationName: "HTB Daily",
    platform: "apple",
    category: "Technology",
    tags: ["cloud", "finops"],
    contentFormat: "interview",
    language: "EN",
    durationMinutes: 31,
    playCount: 14890,
    publishedAt: "2026-03-10",
    thumbnailSeed: "podcast-cloud-costs",
    mediaType: "audio",
    audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    id: "ep-006",
    slug: "designing-for-local-audiences",
    title: "Designing for Local Audiences",
    excerpt: "Design choices that improve trust and clarity.",
    body: body("We discuss local language UX, payment flows, and onboarding patterns that resonate with users."),
    authorId: "creator-horn-tech-brief",
    authorName: "Horn Tech Brief",
    publicationName: "HTB Daily",
    platform: "youtube",
    category: "Technology",
    tags: ["design", "ux"],
    contentFormat: "panel",
    language: "EN",
    durationMinutes: 36,
    playCount: 16400,
    publishedAt: "2026-02-28",
    thumbnailSeed: "podcast-local-ux",
    mediaType: "video",
    youtubeId: "L3wKzyIN1yk",
  },
];

export function podcastPlatformLabel(platform: PodcastAggregatorPlatform): string {
  if (platform === "spotify") return "Spotify";
  if (platform === "apple") return "Apple Podcasts";
  return "YouTube";
}

export function formatPodcastPlayCount(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M plays`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K plays`;
  return `${count} plays`;
}

export function podcastThumbnailSrc(ep: AggregatedPodcastEpisode): string {
  return u(ep.thumbnailSeed, 800, 500);
}

export function podcastHeroSrc(ep: AggregatedPodcastEpisode): string {
  return u(`hero-${ep.thumbnailSeed}`, 1600, 900);
}

export function getPodcastEpisodeBySlug(slug: string): AggregatedPodcastEpisode | undefined {
  return PODCAST_AGGREGATOR_EPISODES.find((p) => p.slug === slug);
}

export function getEpisodesByCreator(authorId: string): AggregatedPodcastEpisode[] {
  return [...PODCAST_AGGREGATOR_EPISODES]
    .filter((p) => p.authorId === authorId)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getPodcastCreatorById(authorId: string): PodcastCreatorProfile | undefined {
  const posts = getEpisodesByCreator(authorId);
  if (!posts.length) return undefined;
  const first = posts[0];
  const channels = [...new Set(posts.map((p) => podcastPlatformLabel(p.platform)))];
  return {
    authorId,
    authorName: first.authorName,
    avatarSrc: u(`avatar-${authorId}`, 160, 160),
    channels,
    jamiUsername: first.authorName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
  };
}

export function getMoreFromPodcastCreator(authorId: string, excludeSlug: string, limit = 4): AggregatedPodcastEpisode[] {
  return getEpisodesByCreator(authorId).filter((p) => p.slug !== excludeSlug).slice(0, limit);
}

export function getRelatedPodcastEpisodes(
  current: AggregatedPodcastEpisode,
  limit = 6,
  excludeSlugs: string[] = [],
): AggregatedPodcastEpisode[] {
  const excluded = new Set([current.slug, ...excludeSlugs]);
  const scored = PODCAST_AGGREGATOR_EPISODES.filter((p) => !excluded.has(p.slug)).map((p) => {
    let score = 0;
    if (p.category === current.category) score += 3;
    if (p.platform === current.platform) score += 2;
    if (p.authorId === current.authorId) score += 4;
    score += p.tags.filter((t) => current.tags.includes(t)).length;
    return { p, score };
  });
  return scored
    .sort((a, b) => b.score - a.score || new Date(b.p.publishedAt).getTime() - new Date(a.p.publishedAt).getTime())
    .slice(0, limit)
    .map((x) => x.p);
}
