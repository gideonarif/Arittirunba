import Image from "next/image";
import type { Event } from "@/lib/mock-data";

type EventCoverImageProps = {
  event: Event;
  alt?: string;
  /** `fill` parent must be `relative` with explicit size */
  fill: boolean;
  className?: string;
  sizes: string;
  priority?: boolean;
};

/**
 * Shared event cover for cards and detail hero — real photo + `imageColor` as loading backdrop.
 */
export function EventCoverImage({
  event,
  alt,
  fill,
  className = "object-cover",
  sizes,
  priority,
}: EventCoverImageProps) {
  return (
    <Image
      src={event.imageSrc}
      alt={alt ?? `${event.title} — ${event.category} event in ${event.location}`}
      fill
      sizes={sizes}
      className={className}
      priority={priority}
    />
  );
}
