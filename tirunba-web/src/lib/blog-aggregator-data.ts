/**
 * Mock aggregated blog posts — external platforms (Medium, X, Telegram, etc.).
 * Replace with API/CMS when available.
 */

export type BlogAggregatorPlatform = "medium" | "telegram" | "x" | "threads" | "substack";

/** Editorial / topic bucket for filtering */
export type BlogAggregatorCategory =
  | "Design & UX"
  | "Product & Strategy"
  | "Ethics & Society"
  | "Local & Culture"
  | "Engineering";

/** Surface type — maps loosely to native platform idioms */
export type BlogContentFormat = "article" | "thread" | "newsletter" | "dispatch";

export interface AggregatedBlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  /** Full body; paragraphs separated by blank lines → rendered as <p> */
  body: string;
  authorId: string;
  authorName: string;
  /** Channel the post was syndicated from */
  platform: BlogAggregatorPlatform;
  /** Blog title, column, or channel name (distinct from writer) */
  publicationName: string;
  category: BlogAggregatorCategory;
  tags: string[];
  contentFormat: BlogContentFormat;
  /** Estimated minutes — used for future “reading length” filters */
  readTimeMinutes: number;
  audienceLevel: "general" | "practitioner" | "technical";
  language: "en" | "am";
  readCount: number;
  thumbnailSeed: string;
  publishedAt: string;
}

export interface BlogCreatorProfile {
  authorId: string;
  authorName: string;
  avatarSrc: string;
  channels: string[];
  jamiUsername: string;
}

export const BLOG_AGGREGATOR_POSTS: AggregatedBlogPost[] = [
  {
    id: "b1",
    slug: "notes-on-minimal-product-pages",
    title: "Notes on minimal product pages that still convert",
    excerpt:
      "Strip the chrome until the story is unavoidable. When every section fights for attention, nothing wins. I keep returning to a few patterns: one hero claim, scannable proof, and a single path to action.",
    body: `Strip the chrome until the story is unavoidable. When every section fights for attention, nothing wins. I keep returning to a few patterns: one hero claim, scannable proof, and a single path to action.

Typography does more work than most teams admit. Line length, not font pairing, is what makes long reads feel effortless. I aim for roughly sixty to seventy characters per line and generous line-height so eyes can rest between lines.

Finally, defer decoration. If a border, shadow, or illustration does not clarify hierarchy, cut it. The quietest pages are often the most persuasive because they let the idea breathe.`,
    authorId: "helina-m",
    authorName: "Helina M.",
    publicationName: "Sunday Sketch",
    platform: "medium",
    category: "Design & UX",
    tags: ["design", "product", "minimalism"],
    contentFormat: "article",
    readTimeMinutes: 7,
    audienceLevel: "practitioner",
    language: "en",
    readCount: 18420,
    thumbnailSeed: "blog-thumb-helina-1",
    publishedAt: "2026-03-28",
  },
  {
    id: "b2",
    slug: "telegram-dispatch-march-design-systems",
    title: "Dispatch: design systems in small teams",
    excerpt:
      "You do not need a dedicated guild to ship tokens. Start with three colors, two type scales, and naming that matches how engineers already talk.",
    body: `You do not need a dedicated guild to ship tokens. Start with three colors, two type scales, and naming that matches how engineers already talk.

Document decisions where the code lives. A short README next to the theme file beats a Notion graveyard nobody opens.

Review monthly, not weekly. Small teams drown in ceremony. One lightweight audit keeps drift visible without blocking momentum.`,
    authorId: "helina-m",
    authorName: "Helina M.",
    publicationName: "Helina — Telegram",
    platform: "telegram",
    category: "Design & UX",
    tags: ["systems", "design", "tokens"],
    contentFormat: "dispatch",
    readTimeMinutes: 4,
    audienceLevel: "practitioner",
    language: "en",
    readCount: 3200,
    thumbnailSeed: "blog-thumb-helina-2",
    publishedAt: "2026-03-22",
  },
  {
    id: "b3",
    slug: "x-thread-reading-layouts",
    title: "Thread: what makes reading layouts feel calm",
    excerpt:
      "1/ Air. 2/ Predictable rhythm. 3/ Let captions stay small. 4/ Do not center long prose. 5/ If something is optional, hide it behind a quiet link.",
    body: `1/ Air. 2/ Predictable rhythm. 3/ Let captions stay small. 4/ Do not center long prose. 5/ If something is optional, hide it behind a quiet link.

When I audit a page, I squint until only blocks remain. If the blocks do not tell a story without text, the layout is still too noisy.

Whitespace is not waste; it is punctuation for the eyes.`,
    authorId: "jo-sol",
    authorName: "Jo Sol",
    publicationName: "@josol on X",
    platform: "x",
    category: "Design & UX",
    tags: ["typography", "layout", "threads"],
    contentFormat: "thread",
    readTimeMinutes: 3,
    audienceLevel: "general",
    language: "en",
    readCount: 45200,
    thumbnailSeed: "blog-thumb-jo-1",
    publishedAt: "2026-03-19",
  },
  {
    id: "b4",
    slug: "threads-carousels-are-not-stories",
    title: "Carousels are not stories",
    excerpt:
      "A carousel is a filing cabinet pretending to be a narrative. If you need eight panels, you probably need a page — or an edit.",
    body: `A carousel is a filing cabinet pretending to be a narrative. If you need eight panels, you probably need a page — or an edit.

Stories need a beginning you notice, a middle that earns attention, and an end that releases it. Carousels optimize for neither; they optimize for inventory.

When in doubt, stack vertically on mobile and let people scroll at their own pace. It is the oldest interaction pattern for a reason.`,
    authorId: "jo-sol",
    authorName: "Jo Sol",
    publicationName: "Threaded thoughts",
    platform: "threads",
    category: "Product & Strategy",
    tags: ["storytelling", "ux", "carousel"],
    contentFormat: "thread",
    readTimeMinutes: 5,
    audienceLevel: "practitioner",
    language: "en",
    readCount: 12800,
    thumbnailSeed: "blog-thumb-jo-2",
    publishedAt: "2026-03-15",
  },
  {
    id: "b5",
    slug: "substack-letters-from-addis",
    title: "Letter from Addis: craft and internet speed",
    excerpt:
      "The best work I see still ships on slow connections. Designers who prototype with throttled networks build empathy that shows up in real CSS.",
    body: `The best work I see still ships on slow connections. Designers who prototype with throttled networks build empathy that shows up in real CSS.

This week I watched a shop owner publish inventory from a $40 phone with one bar of signal. Every redundant font weight hurt more than on my laptop.

Performance is part of the brand promise. Fast pages read as respectful.`,
    authorId: "mikael-t",
    authorName: "Mikael T.",
    publicationName: "Letters from the Horn",
    platform: "substack",
    category: "Local & Culture",
    tags: ["performance", "craft", "mobile"],
    contentFormat: "newsletter",
    readTimeMinutes: 8,
    audienceLevel: "general",
    language: "am",
    readCount: 9600,
    thumbnailSeed: "blog-thumb-mikael-1",
    publishedAt: "2026-03-10",
  },
  {
    id: "b6",
    slug: "medium-ethics-of-aggregator-ux",
    title: "The ethics of aggregator UX",
    excerpt:
      "When you pull someone else's voice into your shell, label the source clearly. Attribution is not legal boilerplate; it is trust.",
    body: `When you pull someone else's voice into your shell, label the source clearly. Attribution is not legal boilerplate; it is trust.

Readers should always know where a tap will land before they tap. Surprises belong in fiction, not navigation.

We can still curate beautifully — just not at the expense of authorship.`,
    authorId: "mikael-t",
    authorName: "Mikael T.",
    publicationName: "Ethics Desk",
    platform: "medium",
    category: "Ethics & Society",
    tags: ["ethics", "ux", "attribution"],
    contentFormat: "article",
    readTimeMinutes: 9,
    audienceLevel: "practitioner",
    language: "en",
    readCount: 22100,
    thumbnailSeed: "blog-thumb-mikael-2",
    publishedAt: "2026-03-06",
  },
  {
    id: "b7",
    slug: "telegram-quiet-rollouts",
    title: "Quiet rollouts beat loud launches",
    excerpt:
      "Ship to ten people who will complain honestly. Fix what breaks. Then widen. Momentum without scars is rare, but it is possible.",
    body: `Ship to ten people who will complain honestly. Fix what breaks. Then widen. Momentum without scars is rare, but it is possible.

Big-bang launches are theatre. Calm rollouts are craft.

Your changelog can be marketing if it is written for humans.`,
    authorId: "helina-m",
    authorName: "Helina M.",
    publicationName: "Helina — Telegram",
    platform: "telegram",
    category: "Product & Strategy",
    tags: ["launch", "product", "rollout"],
    contentFormat: "dispatch",
    readTimeMinutes: 4,
    audienceLevel: "general",
    language: "en",
    readCount: 4100,
    thumbnailSeed: "blog-thumb-helina-3",
    publishedAt: "2026-03-01",
  },
  {
    id: "b8",
    slug: "x-typography-on-green",
    title: "Typography on green: one rule",
    excerpt:
      "If the background is brand green, lighten the text stack before you add outlines. Contrast first, decoration second.",
    body: `If the background is brand green, lighten the text stack before you add outlines. Contrast first, decoration second.

Test with the accessibility panel and with your eyes at night. Both matter.

Good color pairings feel boring in the inspector and effortless on the page — that is the goal.`,
    authorId: "jo-sol",
    authorName: "Jo Sol",
    publicationName: "@josol on X",
    platform: "x",
    category: "Design & UX",
    tags: ["color", "accessibility", "branding"],
    contentFormat: "thread",
    readTimeMinutes: 2,
    audienceLevel: "technical",
    language: "en",
    readCount: 28800,
    thumbnailSeed: "blog-thumb-jo-3",
    publishedAt: "2026-02-26",
  },
];

export function blogThumbnailSrc(post: AggregatedBlogPost): string {
  return `https://picsum.photos/seed/${encodeURIComponent(post.thumbnailSeed)}/176/120`;
}

export function blogHeroSrc(post: AggregatedBlogPost): string {
  return `https://picsum.photos/seed/${encodeURIComponent(post.thumbnailSeed)}/960/420`;
}

export function blogCreatorAvatarSrc(authorId: string): string {
  return `https://picsum.photos/seed/${encodeURIComponent(`creator-${authorId}`)}/160/160`;
}

function jamiUsernameFromAuthorId(authorId: string): string {
  return authorId
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getBlogPostBySlug(slug: string): AggregatedBlogPost | undefined {
  return BLOG_AGGREGATOR_POSTS.find((p) => p.slug === slug);
}

export function getMoreFromAuthor(authorId: string, excludeSlug: string, limit = 4): AggregatedBlogPost[] {
  return BLOG_AGGREGATOR_POSTS.filter((p) => p.authorId === authorId && p.slug !== excludeSlug).slice(0, limit);
}

export function getPostsByAuthor(authorId: string): AggregatedBlogPost[] {
  return BLOG_AGGREGATOR_POSTS
    .filter((p) => p.authorId === authorId)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getBlogCreators(): BlogCreatorProfile[] {
  const byAuthor = new Map<string, AggregatedBlogPost[]>();
  for (const post of BLOG_AGGREGATOR_POSTS) {
    byAuthor.set(post.authorId, [...(byAuthor.get(post.authorId) ?? []), post]);
  }
  return [...byAuthor.entries()].map(([authorId, posts]) => {
    const channels = [...new Set(posts.map((p) => blogPlatformLabel(p.platform)))];
    const head = posts[0]!;
    return {
      authorId,
      authorName: head.authorName,
      avatarSrc: blogCreatorAvatarSrc(authorId),
      channels,
      jamiUsername: jamiUsernameFromAuthorId(authorId),
    };
  });
}

export function getBlogCreatorById(authorId: string): BlogCreatorProfile | undefined {
  return getBlogCreators().find((c) => c.authorId === authorId);
}

export function getRelatedPosts(
  current: AggregatedBlogPost,
  limit = 6,
  excludeSlugs: string[] = [],
): AggregatedBlogPost[] {
  const exclude = new Set([current.slug, ...excludeSlugs]);
  const samePlatform = BLOG_AGGREGATOR_POSTS.filter(
    (p) => !exclude.has(p.slug) && p.platform === current.platform,
  );
  const rest = BLOG_AGGREGATOR_POSTS.filter((p) => !exclude.has(p.slug) && p.platform !== current.platform);
  const merged = [...samePlatform, ...rest];
  const seen = new Set<string>();
  const out: AggregatedBlogPost[] = [];
  for (const p of merged) {
    if (seen.has(p.slug)) continue;
    seen.add(p.slug);
    out.push(p);
    if (out.length >= limit) break;
  }
  return out;
}

export function formatBlogReadCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M reads`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}k reads`;
  return `${n} reads`;
}

export function blogPlatformLabel(platform: BlogAggregatorPlatform): string {
  switch (platform) {
    case "medium":
      return "Medium";
    case "telegram":
      return "Telegram";
    case "x":
      return "X";
    case "threads":
      return "Threads";
    case "substack":
      return "Substack";
  }
}
