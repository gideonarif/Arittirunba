import Link from "next/link";

/**
 * Standalone Podcasts product — separate from News → Audio News.
 * Replace this placeholder when podcast content and layout are ready.
 */

export default function PodcastsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-[12px] font-semibold uppercase tracking-widest text-[#50ac40]">Podcasts</p>
      <h1 className="mt-2 text-[28px] font-semibold leading-tight text-[#012730] sm:text-[32px]">
        Podcasts
      </h1>
      <p className="mt-4 text-[16px] leading-relaxed text-[#5b7575]">
        Shows and feeds will live here. Audio news clips stay under{" "}
        <Link href="/news?tab=Audio" className="font-semibold text-[#50ac40] underline-offset-2 hover:underline">
          News → Audio News
        </Link>
        .
      </p>
    </div>
  );
}
