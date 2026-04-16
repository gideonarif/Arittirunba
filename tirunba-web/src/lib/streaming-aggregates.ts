/**
 * Mock aggregated titles for Movies & Music hubs — discovery tags, streamers, deep links.
 */

import type { DropdownOption } from "@/design-system/dropdowns";

export type StreamerId =
  | "netflix"
  | "apple-tv"
  | "disney"
  | "prime"
  | "spotify"
  | "apple-music"
  | "youtube-music"
  | "arts-tv"
  | "awtar"
  | "hbo";

export type StreamerMeta = {
  id: StreamerId;
  label: string;
  shortLabel: string;
  /** Brand icon (Simple Icons CDN); omit for bespoke brands */
  iconSrc?: string;
  pillClass: string;
};

export const STREAMER_CATALOG: StreamerMeta[] = [
  {
    id: "netflix",
    label: "Netflix",
    shortLabel: "N",
    iconSrc: "https://cdn.simpleicons.org/netflix/E50914",
    pillClass: "bg-black text-white",
  },
  {
    id: "apple-tv",
    label: "Apple TV+",
    shortLabel: "TV+",
    iconSrc: "https://cdn.simpleicons.org/appletv/000000",
    pillClass: "bg-[#1a1a1a] text-white",
  },
  {
    id: "disney",
    label: "Disney+",
    shortLabel: "D+",
    iconSrc: "https://cdn.simpleicons.org/disneyplus/113CCF",
    pillClass: "bg-[#113ccf] text-white",
  },
  {
    id: "prime",
    label: "Prime Video",
    shortLabel: "Prime",
    iconSrc: "https://cdn.simpleicons.org/primevideo/00A8E1",
    pillClass: "bg-[#00A8E1] text-white",
  },
  {
    id: "spotify",
    label: "Spotify",
    shortLabel: "♪",
    iconSrc: "https://cdn.simpleicons.org/spotify/1DB954",
    pillClass: "bg-[#1DB954] text-black",
  },
  {
    id: "apple-music",
    label: "Apple Music",
    shortLabel: "AM",
    iconSrc: "https://cdn.simpleicons.org/applemusic/FA243C",
    pillClass: "bg-[#FA243C] text-white",
  },
  {
    id: "youtube-music",
    label: "YouTube Music",
    shortLabel: "YT",
    iconSrc: "https://cdn.simpleicons.org/youtubemusic/FF0000",
    pillClass: "bg-[#FF0000] text-white",
  },
  {
    id: "arts-tv",
    label: "Arts Plus",
    shortLabel: "Arts+",
    pillClass: "bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] text-white",
  },
  {
    id: "awtar",
    label: "Awtar",
    shortLabel: "Aw",
    pillClass: "bg-[#0284c7] text-white",
  },
  {
    id: "hbo",
    label: "HBO Max",
    shortLabel: "HBO",
    iconSrc: "https://cdn.simpleicons.org/hbo/000000",
    pillClass: "bg-[#9b59ff] text-white",
  },
];

export function streamerById(id: StreamerId): StreamerMeta {
  return STREAMER_CATALOG.find((s) => s.id === id) ?? STREAMER_CATALOG[0]!;
}

export const STREAMER_DROPDOWN_OPTIONS: DropdownOption[] = STREAMER_CATALOG.map((s) => ({
  value: s.id,
  label: s.label,
}));

const MOVIE_STREAMER_IDS: StreamerId[] = ["arts-tv"];
const MUSIC_STREAMER_IDS: StreamerId[] = ["spotify", "apple-music", "youtube-music", "arts-tv", "awtar"];

export const MOVIE_STREAMER_DROPDOWN_OPTIONS: DropdownOption[] = MOVIE_STREAMER_IDS.map((id) => {
  const s = streamerById(id);
  return { value: s.id, label: s.label };
});

export const MUSIC_STREAMER_DROPDOWN_OPTIONS: DropdownOption[] = MUSIC_STREAMER_IDS.map((id) => {
  const s = streamerById(id);
  return { value: s.id, label: s.label };
});

/** Movie category / music genre filter keys */
export const MOVIE_CATEGORY_OPTIONS: DropdownOption[] = [
  { value: "all", label: "All categories" },
  { value: "drama", label: "Drama" },
  { value: "comedy", label: "Comedy" },
  { value: "action", label: "Action" },
  { value: "thriller", label: "Thriller" },
  { value: "romance", label: "Romance" },
  { value: "documentary", label: "Documentary" },
  { value: "animation", label: "Animation" },
  { value: "family", label: "Family" },
  { value: "sci-fi", label: "Sci‑Fi" },
  { value: "historical", label: "Historical" },
  { value: "horror", label: "Horror" },
];

export const MUSIC_GENRE_OPTIONS: DropdownOption[] = [
  { value: "all", label: "All genres" },
  { value: "ethio-jazz", label: "Ethio‑Jazz" },
  { value: "pop", label: "Pop" },
  { value: "hip-hop", label: "Hip‑hop" },
  { value: "traditional", label: "Traditional" },
  { value: "gospel", label: "Gospel" },
  { value: "electronic", label: "Electronic" },
  { value: "afrobeats", label: "Afrobeats" },
  { value: "soul", label: "Soul & R&B" },
  { value: "reggae-dub", label: "Reggae / Dub" },
  { value: "brass", label: "Brass & Big Band" },
];

/** Audio / dialogue languages (ISO-style keys for filters) */
export const CONTENT_LANGUAGE_OPTIONS: DropdownOption[] = [
  { value: "all", label: "All languages" },
  { value: "amharic", label: "አማርኛ · Amharic" },
  { value: "english", label: "English" },
  { value: "oromigna", label: "Afaan Oromoo · Oromiffa" },
  { value: "tigrinya", label: "ትግርኛ · Tigrinya" },
  { value: "multilingual", label: "Multilingual" },
];

/** Multi-select language filter (no “all” — empty means every language) */
export const CONTENT_LANGUAGE_MULTI_OPTIONS: DropdownOption[] = CONTENT_LANGUAGE_OPTIONS.filter(
  (o) => o.value !== "all",
);

export interface AggregatedMovie {
  kind: "movie";
  id: string;
  title: string;
  posterSrc: string;
  streamerId: StreamerId;
  releaseDate: string;
  synopsis: string;
  deepLink: string;
  discoveryTags: string[];
  /** `MOVIE_CATEGORY_OPTIONS` value (not `all`) */
  category: string;
  /** Subset of CONTENT_LANGUAGE_OPTIONS keys except `all` / `multilingual` */
  languages: string[];
  runtimeMin?: number;
  ratingLabel?: string;
}

export interface AggregatedMusic {
  kind: "music";
  id: string;
  title: string;
  artist: string;
  subtitle?: string;
  posterSrc: string;
  /** Streaming / catalog provider (Spotify, Awtar, …) — surfaced in UI as “Provider”. */
  streamerId: StreamerId;
  releaseDate: string;
  synopsis: string;
  deepLink: string;
  discoveryTags: string[];
  /** `MUSIC_GENRE_OPTIONS` value (not `all`) */
  genre: string;
  languages: string[];
}

/** Featured artist row on the Music hub — portrait + label + provider. */
export interface MusicArtist {
  id: string;
  name: string;
  /** Role descriptor, e.g. “Artist”, “Band”, “Producer”. */
  artistLabel: string;
  portraitSrc: string;
  streamerId: StreamerId;
}

export type AggregatedTitle = AggregatedMovie | AggregatedMusic;

export const MOVIE_HUB_SECTIONS = [
  { id: "released-this-week", title: "Released This Week" },
  { id: "trending", title: "Trending Movies" },
  { id: "awards", title: "Award Winners" },
  { id: "coming", title: "Coming Soon" },
] as const;

export type MovieHubSectionId = (typeof MOVIE_HUB_SECTIONS)[number]["id"];

export const MUSIC_HUB_SECTIONS = [
  { id: "new-week", title: "New This Week" },
  { id: "trending", title: "Trending Now" },
  { id: "playlists", title: "Curated Playlists" },
  { id: "live", title: "Live & Sessions" },
  { id: "coming", title: "Coming Soon" },
] as const;

export type MusicHubSectionId = (typeof MUSIC_HUB_SECTIONS)[number]["id"];

/** Highlights filter — “All” shows every section row; otherwise one list updates in place. */
export const MOVIE_BROWSE_FILTER_OPTIONS: DropdownOption[] = [
  { value: "all", label: "All" },
  { value: "released-this-week", label: "Released this week" },
  { value: "trending", label: "Trending" },
  { value: "awards", label: "Award winning" },
  { value: "coming", label: "Coming soon" },
];

export const MUSIC_BROWSE_FILTER_OPTIONS: DropdownOption[] = [
  { value: "all", label: "All" },
  { value: "new-week", label: "New this week" },
  { value: "trending", label: "Trending" },
  { value: "playlists", label: "Curated playlists" },
  { value: "live", label: "Live & sessions" },
  { value: "coming", label: "Coming soon" },
];

const TAG = {
  movie: {
    thisWeek: "movie-this-week",
    trending: "movie-trending",
    award: "movie-award",
    coming: "movie-coming",
  },
  music: {
    newWeek: "music-new-week",
    trending: "music-trending",
    playlist: "music-playlist",
    live: "music-live",
    coming: "music-coming",
  },
} as const;

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x.getTime();
}

export function isReleased(releaseDateISO: string): boolean {
  return startOfDay(new Date(`${releaseDateISO}T12:00:00`)) <= startOfDay(new Date());
}

export function isUpcoming(releaseDateISO: string): boolean {
  return startOfDay(new Date(`${releaseDateISO}T12:00:00`)) > startOfDay(new Date());
}

export function releasedThisWeek(releaseDateISO: string): boolean {
  if (!isReleased(releaseDateISO)) return false;
  const d = startOfDay(new Date(`${releaseDateISO}T12:00:00`));
  const today = startOfDay(new Date());
  const weekAgo = today - 7 * 86400000;
  return d >= weekAgo && d <= today;
}

export function releasingWithinMonths(releaseDateISO: string, months: number): boolean {
  if (!isUpcoming(releaseDateISO)) return false;
  const rel = new Date(`${releaseDateISO}T12:00:00`);
  const limit = new Date();
  limit.setMonth(limit.getMonth() + months);
  return rel.getTime() <= limit.getTime();
}

/** Empty `selected` → no language filter. Otherwise OR: any chosen language matches, or Multilingual → 2+ langs. */
export function matchesLanguagesMulti(languages: string[], selected: string[]): boolean {
  if (selected.length === 0) return true;
  return selected.some((key) =>
    key === "multilingual" ? languages.length >= 2 : languages.includes(key),
  );
}

export const AGGREGATED_MOVIES: AggregatedMovie[] = [
  {
    kind: "movie",
    id: "m1",
    title: "Midnight in Addis",
    posterSrc:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80",
    streamerId: "arts-tv",
    releaseDate: "2026-03-28",
    synopsis:
      "A jazz pianist returns to Addis Ababa and confronts the choices that split her family — a lyrical drama about home, sound, and second chances.",
    deepLink: "https://artsplus.et/watch/m1",
    discoveryTags: [TAG.movie.trending, TAG.movie.thisWeek],
    category: "drama",
    languages: ["amharic", "english"],
    runtimeMin: 118,
    ratingLabel: "PG-13",
  },
  {
    kind: "movie",
    id: "m2",
    title: "The Highlands Run",
    posterSrc:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80",
    streamerId: "arts-tv",
    releaseDate: "2026-04-02",
    synopsis:
      "Two runners chase an impossible record across the Simien foothills. Shot on location with an intimate, documentary-style lens.",
    deepLink: "https://artsplus.et/watch/m2",
    discoveryTags: [TAG.movie.thisWeek],
    category: "documentary",
    languages: ["english"],
    runtimeMin: 104,
    ratingLabel: "PG",
  },
  {
    kind: "movie",
    id: "m3",
    title: "Blue Nile Sonata",
    posterSrc:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=80",
    streamerId: "arts-tv",
    releaseDate: "2025-11-10",
    synopsis:
      "Animated musical woven from Ethiopian folk tales — a young cellist dreams the river to life.",
    deepLink: "https://artsplus.et/watch/m3",
    discoveryTags: [TAG.movie.award, TAG.movie.trending],
    category: "animation",
    languages: ["english", "amharic"],
    runtimeMin: 96,
    ratingLabel: "G",
  },
  {
    kind: "movie",
    id: "m4",
    title: "Cargo 14",
    posterSrc:
      "https://images.unsplash.com/photo-1596727147705-61a532a659bd?auto=format&fit=crop&w=800&q=80",
    streamerId: "arts-tv",
    releaseDate: "2026-03-30",
    synopsis:
      "Sci-fi thriller: a stranded crew debates a signal from the Ogaden basin. Tight, claustrophobic, morally grey.",
    deepLink: "https://artsplus.et/watch/m4",
    discoveryTags: [TAG.movie.trending],
    category: "sci-fi",
    languages: ["english"],
    runtimeMin: 122,
    ratingLabel: "R",
  },
  {
    kind: "movie",
    id: "m5",
    title: "Lalibela Lights",
    posterSrc:
      "https://images.unsplash.com/photo-1517604933192-0ab0673ae5f4?auto=format&fit=crop&w=800&q=80",
    streamerId: "arts-tv",
    releaseDate: "2026-05-20",
    synopsis:
      "Premiere Ethiopian historical epic — rock churches, candlelit processions, and a forbidden love story (releases wide on Arts TV).",
    deepLink: "https://artsplus.et/watch/m5",
    discoveryTags: [TAG.movie.coming],
    category: "historical",
    languages: ["amharic", "english"],
    runtimeMin: 142,
    ratingLabel: "PG-13",
  },
  {
    kind: "movie",
    id: "m6",
    title: "Mercato Hours",
    posterSrc:
      "https://images.unsplash.com/photo-1504607934252-971b0b3e6933?auto=format&fit=crop&w=800&q=80",
    streamerId: "arts-tv",
    releaseDate: "2026-02-01",
    synopsis:
      "Ensemble slice-of-life through one day at Addis Mercato — vendors, musicians, and a lost wedding ring.",
    deepLink: "https://artsplus.et/watch/m6",
    discoveryTags: [TAG.movie.award],
    category: "comedy",
    languages: ["amharic"],
    runtimeMin: 99,
    ratingLabel: "PG",
  },
  {
    kind: "movie",
    id: "m7",
    title: "Ashlands",
    posterSrc:
      "https://images.unsplash.com/photo-1509347528160-022a6e8ae7a7?auto=format&fit=crop&w=800&q=80",
    streamerId: "arts-tv",
    releaseDate: "2026-06-01",
    synopsis:
      "Limited series pilot cut as a feature: investigators trace ash storms to an abandoned research station.",
    deepLink: "https://artsplus.et/watch/m7",
    discoveryTags: [TAG.movie.coming, TAG.movie.trending],
    category: "thriller",
    languages: ["english"],
    runtimeMin: 110,
    ratingLabel: "TV-MA",
  },
  {
    kind: "movie",
    id: "m8",
    title: "Tej After Dark",
    posterSrc:
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=800&q=80",
    streamerId: "arts-tv",
    releaseDate: "2026-03-25",
    synopsis:
      "Romantic comedy set in a family tej bet — mistaken identities, live bands, and honey wine.",
    deepLink: "https://artsplus.et/watch/m8",
    discoveryTags: [TAG.movie.thisWeek, TAG.movie.trending],
    category: "comedy",
    languages: ["amharic", "english"],
    runtimeMin: 101,
    ratingLabel: "PG-13",
  },
  {
    kind: "movie",
    id: "m9",
    title: "Red Earth Rising",
    posterSrc:
      "https://images.unsplash.com/photo-1440404653321-ab686d669b08?auto=format&fit=crop&w=800&q=80",
    streamerId: "arts-tv",
    releaseDate: "2026-04-15",
    synopsis:
      "Young geologist discovers anomalous readings near the Rift — family adventure with a climate-positive message.",
    deepLink: "https://artsplus.et/watch/m9",
    discoveryTags: [TAG.movie.coming],
    category: "family",
    languages: ["english", "oromigna"],
    runtimeMin: 108,
    ratingLabel: "PG",
  },
  {
    kind: "movie",
    id: "m10",
    title: "Night Shift FM",
    posterSrc:
      "https://images.unsplash.com/photo-1470225620780-dba8b36e745d?auto=format&fit=crop&w=800&q=80",
    streamerId: "arts-tv",
    releaseDate: "2026-03-22",
    synopsis:
      "A late-night radio host fields cryptic callers during a citywide blackout. Neo-noir in Amharic and English.",
    deepLink: "https://artsplus.et/watch/m10",
    discoveryTags: [TAG.movie.thisWeek],
    category: "thriller",
    languages: ["amharic", "english"],
    runtimeMin: 94,
    ratingLabel: "R",
  },
];

export const AGGREGATED_MUSIC: AggregatedMusic[] = [
  {
    kind: "music",
    id: "u1",
    title: "Azmari Frequencies",
    artist: "Selam Sounds",
    subtitle: "LP",
    posterSrc:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80",
    streamerId: "spotify",
    releaseDate: "2026-03-29",
    synopsis:
      "Vibrant blend of krar, synth bass, and club kicks — the sound of Addis after midnight.",
    deepLink: "https://open.spotify.com",
    discoveryTags: [TAG.music.newWeek, TAG.music.trending],
    genre: "electronic",
    languages: ["amharic", "english"],
  },
  {
    kind: "music",
    id: "u2",
    title: "Entoto Echoes",
    artist: "Yared Tesfaye",
    subtitle: "Single",
    posterSrc:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80",
    streamerId: "apple-music",
    releaseDate: "2026-03-20",
    synopsis:
      "Sparse piano and field recordings from the eucalyptus line — intimate and cinematic.",
    deepLink: "https://music.apple.com",
    discoveryTags: [TAG.music.trending],
    genre: "traditional",
    languages: ["amharic"],
  },
  {
    kind: "music",
    id: "u3",
    title: "Hager Sessions: Live",
    artist: "Various Artists",
    subtitle: "Compilation",
    posterSrc:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80",
    streamerId: "youtube-music",
    releaseDate: "2025-12-05",
    synopsis:
      "Curated live cuts from stadium shows and underground rooms — one playlist, many cities.",
    deepLink: "https://music.youtube.com",
    discoveryTags: [TAG.music.playlist, TAG.music.live],
    genre: "afrobeats",
    languages: ["english", "amharic"],
  },
  {
    kind: "music",
    id: "u4",
    title: "Teqem: Chapter II",
    artist: "NOR",
    subtitle: "EP",
    posterSrc:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
    streamerId: "spotify",
    releaseDate: "2026-05-10",
    synopsis:
      "Afro-electronic EP built around reworked traditional rhythms — drops May 10 on all DSPs.",
    deepLink: "https://open.spotify.com",
    discoveryTags: [TAG.music.coming, TAG.music.trending],
    genre: "electronic",
    languages: ["english"],
  },
  {
    kind: "music",
    id: "u5",
    title: "Sheger Soultape",
    artist: "Mimi & Hiwot",
    subtitle: "Album",
    posterSrc:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80",
    streamerId: "awtar",
    releaseDate: "2026-02-14",
    synopsis:
      "Neo-soul duo charts friendship and ambition across twelve warm, hook-heavy tracks.",
    deepLink: "https://awtar.example.com",
    discoveryTags: [TAG.music.playlist],
    genre: "soul",
    languages: ["english", "amharic"],
  },
  {
    kind: "music",
    id: "u6",
    title: "Rift Valley Dub",
    artist: "DJ Selam",
    subtitle: "Mixtape",
    posterSrc:
      "https://images.unsplash.com/photo-1571330735066-03abc242ab8d?auto=format&fit=crop&w=800&q=80",
    streamerId: "spotify",
    releaseDate: "2026-03-27",
    synopsis:
      "Heavy low-end and horn stabs — a DJ mix built for sound systems, not algorithms.",
    deepLink: "https://open.spotify.com",
    discoveryTags: [TAG.music.trending, TAG.music.live],
    genre: "reggae-dub",
    languages: ["english"],
  },
  {
    kind: "music",
    id: "u7",
    title: "Acoustic Unity Hall",
    artist: "Unity Sessions",
    subtitle: "Live album",
    posterSrc:
      "https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=800&q=80",
    streamerId: "youtube-music",
    releaseDate: "2026-04-28",
    synopsis:
      "Recorded front-to-back in one night — strings, masenqo, and a choir. Pre-save now.",
    deepLink: "https://music.youtube.com",
    discoveryTags: [TAG.music.live, TAG.music.coming],
    genre: "traditional",
    languages: ["tigrinya", "amharic"],
  },
  {
    kind: "music",
    id: "u8",
    title: "Green Season",
    artist: "Makeda",
    subtitle: "Single",
    posterSrc:
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=800&q=80",
    streamerId: "arts-tv",
    releaseDate: "2026-03-31",
    synopsis:
      "Seasonal anthem tying hip-hop bounce to traditional call-and-response — Arts TV exclusive week one.",
    deepLink: "https://example.com/arts-tv",
    discoveryTags: [TAG.music.newWeek],
    genre: "hip-hop",
    languages: ["oromigna", "amharic"],
  },
  {
    kind: "music",
    id: "u9",
    title: "Playlist: East Africa Now",
    artist: "Editorial",
    subtitle: "Playlist",
    posterSrc:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    streamerId: "apple-music",
    releaseDate: "2026-01-01",
    synopsis:
      "Our rotating editorial mix — Afro-pop, gengetone adjacent, and Ethiopian indie in one flow.",
    deepLink: "https://music.apple.com",
    discoveryTags: [TAG.music.playlist, TAG.music.trending],
    genre: "pop",
    languages: ["english", "amharic"],
  },
  {
    kind: "music",
    id: "u10",
    title: "Brass & Tibs",
    artist: "Horns of 22",
    subtitle: "EP",
    posterSrc:
      "https://images.unsplash.com/photo-1415201365744-73dd53a26cd2?auto=format&fit=crop&w=800&q=80",
    streamerId: "spotify",
    releaseDate: "2026-06-22",
    synopsis:
      "Big-band energy meets Ethio-jazz lineage — summer EP announcement.",
    deepLink: "https://open.spotify.com",
    discoveryTags: [TAG.music.coming],
    genre: "brass",
    languages: ["amharic", "english"],
  },
];

export const MUSIC_ARTISTS: MusicArtist[] = [
  {
    id: "ma1",
    name: "Yohana",
    artistLabel: "Artist",
    portraitSrc:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    streamerId: "spotify",
  },
  {
    id: "ma2",
    name: "Eyob Mekonen",
    artistLabel: "Artist",
    portraitSrc:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    streamerId: "awtar",
  },
  {
    id: "ma3",
    name: "Selam Sounds",
    artistLabel: "Band",
    portraitSrc:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80",
    streamerId: "spotify",
  },
  {
    id: "ma4",
    name: "Hiwot K.",
    artistLabel: "Artist",
    portraitSrc:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    streamerId: "apple-music",
  },
  {
    id: "ma5",
    name: "DJ Selam",
    artistLabel: "Producer",
    portraitSrc:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    streamerId: "youtube-music",
  },
  {
    id: "ma6",
    name: "Makeda",
    artistLabel: "Artist",
    portraitSrc:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
    streamerId: "arts-tv",
  },
  {
    id: "ma7",
    name: "Yared Tesfaye",
    artistLabel: "Artist",
    portraitSrc:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    streamerId: "apple-music",
  },
  {
    id: "ma8",
    name: "NOR",
    artistLabel: "Band",
    portraitSrc:
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=400&q=80",
    streamerId: "spotify",
  },
];

export function releaseYearLabel(iso: string): string {
  try {
    return String(new Date(`${iso}T12:00:00`).getFullYear());
  } catch {
    return iso.slice(0, 4);
  }
}

export function filterMusicArtists(artists: MusicArtist[], streamerIds: string[]): MusicArtist[] {
  if (streamerIds.length === 0) return artists;
  return artists.filter((a) => streamerIds.includes(a.streamerId));
}

/** Prefer album-like releases; newest first among released titles. */
export function pickMusicNewRelease(pool: AggregatedMusic[]): AggregatedMusic | null {
  if (pool.length === 0) return null;
  const released = pool.filter((m) => isReleased(m.releaseDate));
  const base = released.length > 0 ? released : pool;
  const albumish = base.filter((m) => {
    const s = (m.subtitle ?? "").toLowerCase();
    if (s.includes("playlist") || s.includes("mixtape")) return false;
    return (
      s.includes("album") ||
      s.includes("lp") ||
      s.includes("ep") ||
      s.includes("live album") ||
      (!s.includes("single") && !s.includes("compilation"))
    );
  });
  const use = albumish.length > 0 ? albumish : base;
  return [...use].sort(
    (a, b) =>
      new Date(`${b.releaseDate}T12:00:00`).getTime() - new Date(`${a.releaseDate}T12:00:00`).getTime(),
  )[0]!;
}

export function filterMoviesHub(
  items: AggregatedMovie[],
  streamerIds: string[],
  query: string,
  categoryKey: string,
  languageKeys: string[],
): AggregatedMovie[] {
  const q = query.trim().toLowerCase();
  return items.filter((m) => {
    if (streamerIds.length > 0 && !streamerIds.includes(m.streamerId)) return false;
    if (q && !m.title.toLowerCase().includes(q)) return false;
    if (categoryKey !== "all" && m.category !== categoryKey) return false;
    if (!matchesLanguagesMulti(m.languages, languageKeys)) return false;
    return true;
  });
}

export function filterMusicHub(
  items: AggregatedMusic[],
  streamerIds: string[],
  query: string,
  genreKey: string,
  languageKeys: string[],
): AggregatedMusic[] {
  const q = query.trim().toLowerCase();
  return items.filter((m) => {
    if (streamerIds.length > 0 && !streamerIds.includes(m.streamerId)) return false;
    const hay = `${m.title} ${m.artist}`.toLowerCase();
    if (q && !hay.includes(q)) return false;
    if (genreKey !== "all" && m.genre !== genreKey) return false;
    if (!matchesLanguagesMulti(m.languages, languageKeys)) return false;
    return true;
  });
}

export function moviesForHubSection(
  items: AggregatedMovie[],
  sectionId: MovieHubSectionId,
): AggregatedMovie[] {
  switch (sectionId) {
    case "released-this-week":
      return items.filter((m) => releasedThisWeek(m.releaseDate));
    case "trending":
      return items.filter((m) => m.discoveryTags.includes(TAG.movie.trending));
    case "awards":
      return items.filter((m) => m.discoveryTags.includes(TAG.movie.award));
    case "coming":
      return items.filter((m) => isUpcoming(m.releaseDate));
    default: {
      const _x: never = sectionId;
      return _x;
    }
  }
}

export function musicForHubSection(
  items: AggregatedMusic[],
  sectionId: MusicHubSectionId,
): AggregatedMusic[] {
  switch (sectionId) {
    case "new-week":
      return items.filter((m) => releasedThisWeek(m.releaseDate));
    case "trending":
      return items.filter((m) => m.discoveryTags.includes(TAG.music.trending));
    case "playlists":
      return items.filter((m) => m.discoveryTags.includes(TAG.music.playlist));
    case "live":
      return items.filter((m) => m.discoveryTags.includes(TAG.music.live));
    case "coming":
      return items.filter(
        (m) => m.discoveryTags.includes(TAG.music.coming) || isUpcoming(m.releaseDate),
      );
    default: {
      const _x: never = sectionId;
      return _x;
    }
  }
}

/** Pool items not featured in any current highlight tray (deduped). */
export function remainingMovies(
  pool: AggregatedMovie[],
  highlight: "all" | MovieHubSectionId,
): AggregatedMovie[] {
  const sectionIds: MovieHubSectionId[] =
    highlight === "all" ? MOVIE_HUB_SECTIONS.map((s) => s.id) : [highlight];
  const featured = new Set<string>();
  for (const sid of sectionIds) {
    for (const m of moviesForHubSection(pool, sid)) {
      featured.add(m.id);
    }
  }
  return pool.filter((m) => !featured.has(m.id));
}

export function remainingMusic(
  pool: AggregatedMusic[],
  highlight: "all" | MusicHubSectionId,
): AggregatedMusic[] {
  const sectionIds: MusicHubSectionId[] =
    highlight === "all" ? MUSIC_HUB_SECTIONS.map((s) => s.id) : [highlight];
  const featured = new Set<string>();
  for (const sid of sectionIds) {
    for (const m of musicForHubSection(pool, sid)) {
      featured.add(m.id);
    }
  }
  return pool.filter((m) => !featured.has(m.id));
}
