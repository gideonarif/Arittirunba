"use client";

import {
  PublicationBookGridCard,
  PublicationMagazineCompactCard,
  PublicationNewspaperRowCard,
} from "./PublicationCards";
import type { PublicationRecord } from "@/lib/publications-data";

/** Flatten inner link chrome when nested inside the library card shell. */
const innerShell = "rounded-none border-0 shadow-none hover:translate-y-0 hover:shadow-none";

export function LibrarySmallPublicationCard({
  item,
  href,
  ethiopicClassName,
  onRemove,
}: {
  item: PublicationRecord;
  href: string;
  ethiopicClassName: string;
  onRemove: (id: string) => void;
}) {
  const card =
    item.primary === "newspaper" ? (
      <PublicationNewspaperRowCard
        item={item}
        href={href}
        ethiopicClassName={ethiopicClassName}
        className={`max-w-none ${innerShell}`}
      />
    ) : item.primary === "magazine" ? (
      <PublicationMagazineCompactCard item={item} href={href} className={`${innerShell} pb-2`} />
    ) : (
      <PublicationBookGridCard item={item} href={href} className={innerShell} />
    );

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[#e7e7e7] bg-white shadow-[0px_10px_24px_rgba(1,39,48,0.06)] transition-shadow hover:shadow-[0px_12px_28px_rgba(1,39,48,0.08)]">
      <div className="min-w-0 flex-1">{card}</div>
      <div className="border-t border-[#f2f2f2] bg-[#fafafa] px-3 py-2">
        <button
          type="button"
          className="text-xs font-medium text-[#5b7575] transition-colors hover:text-[#b04040] hover:underline"
          onClick={() => onRemove(item.id)}
        >
          Remove from library
        </button>
      </div>
    </div>
  );
}
