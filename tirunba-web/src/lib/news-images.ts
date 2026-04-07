/**
 * Reliable news photo URLs using Picsum Photos (always available).
 * Each seed produces a consistent image across page reloads.
 */
export const NEWS_PHOTOS = [
  "https://picsum.photos/seed/tirunba1/800/500",
  "https://picsum.photos/seed/tirunba2/800/500",
  "https://picsum.photos/seed/tirunba3/800/500",
  "https://picsum.photos/seed/tirunba4/800/500",
  "https://picsum.photos/seed/tirunba5/800/500",
  "https://picsum.photos/seed/tirunba6/800/500",
  "https://picsum.photos/seed/tirunba7/800/500",
  "https://picsum.photos/seed/tirunba8/800/500",
  "https://picsum.photos/seed/tirunba9/800/500",
  "https://picsum.photos/seed/tirunba10/800/500",
  "https://picsum.photos/seed/tirunba11/800/500",
  "https://picsum.photos/seed/tirunba12/800/500",
];

export function getNewsPhoto(index: number): string {
  return NEWS_PHOTOS[index % NEWS_PHOTOS.length];
}

/** Small thumbnail variant */
export function getNewsThumbnail(index: number): string {
  const seed = `tirunba${(index % 12) + 1}`;
  return `https://picsum.photos/seed/${seed}/200/200`;
}

export const SOURCE_AVATAR = "https://picsum.photos/seed/fana/40/40";
