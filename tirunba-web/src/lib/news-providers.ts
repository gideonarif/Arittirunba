/**
 * Registered news providers whose content is aggregated on Tirunba.
 * Display names are shown for credit; slugs power URLs and filters.
 */

export type NewsProviderMeta = {
  slug: string;
  name: string;
  /** Short line for provider profile pages */
  description: string;
};

export const NEWS_PROVIDER_CATALOG: NewsProviderMeta[] = [
  {
    slug: "fana",
    name: "FANA Broadcasting Corporate",
    description: "Ethiopian satellite television and digital news covering national affairs, business, and culture.",
  },
  {
    slug: "ebc",
    name: "Ethiopian Broadcasting Corporation (EBC)",
    description: "Ethiopia’s public service broadcaster — radio, television, and online news.",
  },
  {
    slug: "kana-tv",
    name: "Kana TV",
    description: "Ethiopian television network with news, entertainment, and current affairs programming.",
  },
  {
    slug: "walta",
    name: "Walta Media",
    description: "News and analysis from Walta Information Center.",
  },
  {
    slug: "dw",
    name: "Deutsche Welle (DW)",
    description: "Germany’s international broadcaster — Africa and global perspectives in multiple languages.",
  },
  {
    slug: "bbc-africa",
    name: "BBC News Africa",
    description: "BBC coverage focused on Africa, including the Horn and East Africa.",
  },
];

const bySlug = new Map(NEWS_PROVIDER_CATALOG.map((p) => [p.slug, p]));

export function getNewsProvider(slug: string): NewsProviderMeta | undefined {
  return bySlug.get(slug);
}

/** Human-readable name for UI; falls back from slug if unknown. */
export function newsProviderDisplayName(slug: string): string {
  return getNewsProvider(slug)?.name ?? titleCaseSlug(slug);
}

function titleCaseSlug(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function uniqueProviderFilterOptions(items: { providerSlug: string }[]): { value: string; label: string }[] {
  const slugs = [...new Set(items.map((a) => a.providerSlug))].sort((a, b) =>
    newsProviderDisplayName(a).localeCompare(newsProviderDisplayName(b)),
  );
  return slugs.map((slug) => ({ value: slug, label: newsProviderDisplayName(slug) }));
}
