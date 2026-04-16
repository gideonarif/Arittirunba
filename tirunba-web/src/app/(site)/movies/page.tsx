import type { Metadata } from "next";
import StreamingBrowseClient from "@/components/streaming/StreamingBrowseClient";

export const metadata: Metadata = {
  title: "Movies — Tirunba",
  description:
    "Discover films streaming exclusively on Arts Plus.",
};

export default function MoviesPage() {
  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <StreamingBrowseClient />
    </div>
  );
}
