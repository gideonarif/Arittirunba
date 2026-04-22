"use client";

import Image from "next/image";
import Link from "next/link";
import { EVENTS, JOBS, PRODUCTS } from "@/lib/mock-data";
import { PUBLICATIONS_MOCK, publicationCoverUrl } from "@/lib/publications-data";

export const SAVED_JOB_APPLICATIONS = [
  { job: JOBS[0], status: "Under Review", statusColor: "bg-[#fcf8e6] text-[#dfb400]" },
  { job: JOBS[2], status: "Shortlisted", statusColor: "bg-[#eef7ec] text-[#50ac40]" },
  { job: JOBS[4], status: "Rejected", statusColor: "bg-[#fbe6e8] text-[#d00416]" },
].filter((row) => Boolean(row.job));

export const SAVED_CART_ITEMS = [
  { product: PRODUCTS[0], qty: 1 },
  { product: PRODUCTS[3], qty: 2 },
  { product: PRODUCTS[8], qty: 1 },
].filter((row) => Boolean(row.product));

export const SAVED_LIBRARY_ITEMS = PUBLICATIONS_MOCK.slice(0, 8);
export const SAVED_TICKET_ITEMS = EVENTS.slice(0, 6);

function MiniSavedCard({
  title,
  href,
  imageSrc,
  imageClassName = "",
  fallbackColor = "bg-[#ecf7f9]",
}: {
  title: string;
  href: string;
  imageSrc?: string;
  imageClassName?: string;
  fallbackColor?: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-[12px] border border-[#e7e7e7] bg-white p-3 transition-colors hover:border-[#d7e7d9]"
    >
      <div className={`relative size-12 shrink-0 overflow-hidden rounded-[10px] ${fallbackColor}`}>
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt=""
            fill
            sizes="48px"
            className={`object-cover ${imageClassName}`.trim()}
          />
        ) : null}
      </div>
      <p className="line-clamp-2 text-[14px] font-semibold leading-[18px] text-[#012730] transition-colors group-hover:text-[#0b4040]">
        {title}
      </p>
    </Link>
  );
}

export function SavedJobApplicationCard({
  item,
}: {
  item: (typeof SAVED_JOB_APPLICATIONS)[number];
}) {
  const { job } = item;
  return (
    <MiniSavedCard
      title={job.title}
      href={`/jobs/${job.id}`}
      fallbackColor={job.logoColor}
    />
  );
}

export function SavedEventTicketCard({ event }: { event: (typeof SAVED_TICKET_ITEMS)[number] }) {
  return (
    <MiniSavedCard
      title={event.title}
      href={`/events/${event.id}`}
      imageSrc={event.imageSrc}
      fallbackColor={event.imageColor}
    />
  );
}

export function SavedPublicationCard({
  item,
}: {
  item: (typeof SAVED_LIBRARY_ITEMS)[number];
}) {
  return (
    <MiniSavedCard
      title={item.title}
      href={`/publications/${item.id}`}
      imageSrc={publicationCoverUrl(item.imageSeed, 120, 120)}
      fallbackColor="bg-[#ecf7f9]"
    />
  );
}

export function SavedStoreItemCard({
  item,
}: {
  item: (typeof SAVED_CART_ITEMS)[number];
}) {
  return (
    <MiniSavedCard
      title={item.product.name}
      href={`/shop/${item.product.id}`}
      fallbackColor={item.product.imageColor}
    />
  );
}
