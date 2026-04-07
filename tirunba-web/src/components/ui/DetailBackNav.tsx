import Link from "next/link";

/** Matches news article detail horizontal padding (`news/[slug]`). */
export const DETAIL_PAGE_PAD = "px-6 sm:px-10 md:px-14 lg:px-[60px] xl:px-[100px]";

export interface DetailBackNavProps {
  href: string;
  /** Shown after “Back to ” — e.g. `Jobs`, `Articles`, `Shop`. */
  label: string;
  /**
   * `nested` — top border only (row under sticky tabs on news).
   * `default` — bottom border (standalone detail pages).
   */
  variant?: "default" | "nested";
  className?: string;
}

/**
 * Blog-style back row: ← arrow + “Back to {label}”.
 * Use at the top of detail views and shop aisle pages.
 */
export default function DetailBackNav({
  href,
  label,
  variant = "default",
  className = "",
}: DetailBackNavProps) {
  const edge =
    variant === "nested"
      ? "relative z-0 border-t border-[#f2f2f2] bg-white"
      : "border-b border-[#e7e7e7] bg-white";

  const padY = variant === "nested" ? "py-2" : "py-2.5";

  return (
    <div className={`${edge} ${className}`}>
      <div className={`${DETAIL_PAGE_PAD} ${padY}`}>
        <Link
          href={href}
          className="group inline-flex items-center gap-2 text-[#5b7575] transition-colors hover:text-[#012730]"
        >
          <svg
            className="size-4 shrink-0 transition-transform group-hover:-translate-x-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="text-[14px] font-medium leading-none whitespace-nowrap sm:text-[15px]">
            Back to {label}
          </span>
        </Link>
      </div>
    </div>
  );
}
