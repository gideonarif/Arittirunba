import type { Metadata } from "next";
import StreamingBrowseClient from "@/components/streaming/StreamingBrowseClient";

export const metadata: Metadata = {
  title: "Movies — Tirunba",
  description:
    "Discover films across Netflix, Apple TV+, Disney+, Arts TV, and more. Open titles on the streamer you subscribe to.",
};

export default function MoviesPage() {
  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <StreamingBrowseClient />
    </div>
  );
}
