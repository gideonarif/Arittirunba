"use client";

import { useCallback, useState } from "react";
import Button from "@/design-system/buttons";

type Props = {
  src: string;
  title: string;
  /** Visual theme matches publication type for chrome accents */
  variant?: "newspaper" | "magazine" | "book";
};

const accentBar: Record<NonNullable<Props["variant"]>, string> = {
  newspaper: "bg-[#012730]",
  magazine: "bg-gradient-to-r from-[#d00416] via-[#012730] to-[#50ac40]",
  book: "bg-[#8b6914]",
};

export default function PublicationPdfViewer({ src, title, variant = "book" }: Props) {
  const [expanded, setExpanded] = useState(false);
  const heightClass = expanded ? "min-h-[88vh]" : "h-[min(75vh,720px)] min-h-[420px]";

  const openTab = useCallback(() => {
    window.open(src, "_blank", "noopener,noreferrer");
  }, [src]);

  return (
    <section
      className="overflow-hidden rounded-xl border border-[#e7e7e7] bg-white shadow-[0px_12px_32px_0px_rgba(88,92,95,0.08)]"
      aria-label={`PDF: ${title}`}
    >
      <div className={`h-1 w-full shrink-0 ${accentBar[variant]}`} />
      <div className="flex flex-col gap-3 border-b border-[#f2f2f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-[#012730]">Read the PDF</h2>
          <p className="mt-0.5 text-[12px] text-[#5b7575]">Embedded viewer — use expand or open in a new tab if you prefer.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary" onClick={() => setExpanded((e) => !e)}>
            {expanded ? "Standard height" : "Expand viewer"}
          </Button>
          <Button type="button" variant="text" onClick={openTab}>
            Open in new tab
          </Button>
        </div>
      </div>
      <div className={`bg-[#f4f4f4] p-2 sm:p-3 ${expanded ? "" : ""}`}>
        <iframe
          title={title}
          src={src}
          className={`w-full rounded-lg border border-[#e7e7e7] bg-white ${heightClass}`}
        />
      </div>
    </section>
  );
}
