"use client";

import Link from "next/link";

function PhoneIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
      />
    </svg>
  );
}

function BellIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
      />
    </svg>
  );
}

/** Figma Arif-Tirunba `489:15256` — gradient marketing bar above Shopping */
export default function ShopMarketingBar() {
  return (
    <div
      className="flex h-28 w-full shrink-0 items-center justify-between gap-4 px-4 md:gap-8 md:px-[100px]"
      style={{
        background: "linear-gradient(90deg, #388638 0%, #2f8380 95.67%)",
      }}
    >
      <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Tirunba home">
        <div
          className="flex h-12 w-[172px] max-w-[40vw] shrink-0 items-center justify-center rounded bg-white/10 ring-1 ring-white/25"
          aria-hidden
        >
          <span className="truncate px-2 text-[22px] font-bold tracking-tight text-white">Tirunba</span>
        </div>
      </Link>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <Link
          href="/notifications"
          className="relative flex size-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
          aria-label="Notifications, 3 unread"
        >
          <BellIcon className="size-5" />
          <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-[#d00416] text-[9px] font-bold leading-none text-white">
            3
          </span>
        </Link>

        <Link
          href="#download-app"
          className="hidden h-12 items-center gap-2 rounded-lg border border-[#e7e7e7] bg-white px-4 text-[14px] text-[#012730] transition-colors hover:bg-white/95 sm:inline-flex"
        >
          <PhoneIcon className="size-4 shrink-0 text-[#012730]" />
          Download App
        </Link>

        <Link
          href="/auth/sign-in"
          className="hidden h-12 items-center justify-center rounded-lg border border-[#e7e7e7] bg-white px-5 text-[16px] text-[#012730] transition-colors hover:bg-white/95 md:inline-flex"
        >
          Sign In
        </Link>

        <Link
          href="/auth/sign-up"
          className="inline-flex h-11 items-center justify-center rounded-lg bg-[#50ac40] px-4 text-[15px] text-white transition-colors hover:bg-[#459636] sm:h-12 sm:px-5 sm:text-[16px]"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
}
