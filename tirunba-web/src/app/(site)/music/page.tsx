import type { Metadata } from "next";
import MusicStreamingClient from "@/components/streaming/MusicStreamingClient";

export const metadata: Metadata = {
  title: "Music — Tirunba",
  description:
    "New releases, playlists, and live sessions from Spotify, Apple Music, YouTube Music, Awtar, and regional partners.",
};

export default function MusicPage() {
  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <MusicStreamingClient />
    </div>
  );
}
