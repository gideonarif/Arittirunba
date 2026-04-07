"use client";

import { useCallback, useState } from "react";

export default function ShareButton({
  title,
  className = "",
}: {
  /** Optional title for Web Share API */
  title?: string;
  className?: string;
}) {
  const [hint, setHint] = useState<"idle" | "copied" | "error">("idle");

  const share = useCallback(async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const shareTitle = title ?? (typeof document !== "undefined" ? document.title : "Tirunba");
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title: shareTitle, url });
        setHint("idle");
        return;
      }
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setHint("copied");
        window.setTimeout(() => setHint("idle"), 2000);
        return;
      }
      setHint("error");
      window.setTimeout(() => setHint("idle"), 2000);
    } catch {
      try {
        if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(url);
          setHint("copied");
          window.setTimeout(() => setHint("idle"), 2000);
        } else {
          setHint("error");
          window.setTimeout(() => setHint("idle"), 2000);
        }
      } catch {
        setHint("error");
        window.setTimeout(() => setHint("idle"), 2000);
      }
    }
  }, [title]);

  const label =
    hint === "copied" ? "Link copied" : hint === "error" ? "Could not share" : "Share";

  return (
    <button
      type="button"
      onClick={share}
      className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-[10px] border border-[#e7e7e7] text-[16px] font-semibold text-[#012730] transition-colors hover:border-[#50ac40] hover:text-[#50ac40] ${className}`}
    >
      <svg className="size-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
        />
      </svg>
      {label}
    </button>
  );
}
