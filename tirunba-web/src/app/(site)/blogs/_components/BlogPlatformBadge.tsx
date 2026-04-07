import type { BlogAggregatorPlatform } from "@/lib/blog-aggregator-data";
import { blogPlatformLabel } from "@/lib/blog-aggregator-data";

function PlatformGlyph({ platform }: { platform: BlogAggregatorPlatform }) {
  const common = "size-3.5 shrink-0";
  switch (platform) {
    case "medium":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M13.54 12a6.63 6.63 0 01-6.6 6.59A6.63 6.63 0 01.34 12 6.63 6.63 0 016.94 5.41 6.63 6.63 0 0113.54 12z" />
        </svg>
      );
    case "telegram":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
        </svg>
      );
    case "x":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "threads":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.646.879-6.5 2.522-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.98-8.304-6.02-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.082 7.167 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.778 2.22-2.12 3.514-4.124 3.737v-.002c-1.836.204-3.425-.541-4.432-1.14 1.114-1.08 2.082-2.556 2.82-4.256h.002v-4.25h5.514c.057.567.086 1.147.086 1.729-.034 3.955-.88 7.021-2.535 9.047-1.647 2.03-4.07 3.055-7.2 3.074z" />
        </svg>
      );
    case "substack":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
        </svg>
      );
  }
}

export default function BlogPlatformBadge({
  platform,
  className = "",
}: {
  platform: BlogAggregatorPlatform;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-[#e7e7e7] bg-white px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#5b7575] ${className}`}
    >
      <PlatformGlyph platform={platform} />
      {blogPlatformLabel(platform)}
    </span>
  );
}
