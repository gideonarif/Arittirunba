"use client";

import Image from "next/image";
import Link from "next/link";
import type { Job } from "@/lib/mock-data";
import { dsTypo } from "@/design-system/typography";
import {
  formatJobLocationLines,
  formatJobPostedRelative,
  formatJobTypeSalaryLine,
} from "@/lib/job-display";

const LOGO_PX = 40;

type Props = {
  job: Job;
  preferenceMatch?: boolean;
};

export function JobListingRow({ job, preferenceMatch }: Props) {
  const seed = encodeURIComponent(job.logoSeed ?? `job-${job.id}`);
  const logoSrc = `https://picsum.photos/seed/${seed}/${LOGO_PX * 2}/${LOGO_PX * 2}`;
  const { primary, country } = formatJobLocationLines(job.location);
  const listedAgo = formatJobPostedRelative(job.postedAt);
  const typeSalary = formatJobTypeSalaryLine(job.type, job.salary);

  return (
    <Link
      href={`/jobs/${job.id}`}
      className="group relative flex gap-3 rounded-[12px] border border-[var(--color-stroke)] bg-[var(--background)] p-3 pr-3 transition-[border-color,box-shadow] hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-e1)] sm:gap-4 sm:p-4 sm:pr-5"
    >
      {preferenceMatch ? (
        <span className="absolute right-2 top-2 z-[1] rounded-full bg-[var(--color-primary-light)] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[var(--color-primary-dark)] sm:right-3 sm:top-3 sm:text-[10px]">
          Matches your preferences
        </span>
      ) : null}

      <div
        className="relative size-9 shrink-0 overflow-hidden rounded-lg bg-[var(--color-bg-2)] ring-1 ring-[var(--color-stroke)] sm:size-10"
        aria-hidden
      >
        <Image
          src={logoSrc}
          alt=""
          width={80}
          height={80}
          className="size-full object-cover"
          sizes="40px"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className={`leading-tight ${dsTypo.p2}`}>
          <span className="font-semibold text-[var(--color-text-bold)]">{job.company}</span>
          <span className="text-[var(--color-text-sub)]"> is hiring</span>
        </p>
        <h2
          className={`mt-1 ${dsTypo.h2} font-semibold text-[var(--color-secondary)] group-hover:underline sm:mt-1.5`}
        >
          {job.title}
        </h2>
        <p className="mt-1 text-[11px] font-medium uppercase leading-4 tracking-wide text-[var(--color-text-sub)] sm:text-[length:var(--text-label-sm-size)] sm:leading-4">
          {typeSalary}
        </p>

        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 sm:hidden">
          <p className="text-[11px] font-medium uppercase tracking-wide text-[var(--color-text-sub)]">
            {primary} <span aria-hidden>•</span> {country}
          </p>
          <p className={`${dsTypo.labelSm} shrink-0 text-[var(--color-text-sub)]`}>{listedAgo}</p>
        </div>
      </div>

      <div className="hidden w-[min(38%,11rem)] shrink-0 flex-col items-end justify-center gap-1 text-right sm:flex">
        <p className="text-[11px] font-medium uppercase leading-4 tracking-wide text-[var(--color-text-sub)]">
          {primary} <span aria-hidden>•</span> {country}
        </p>
        <p className={`${dsTypo.labelSm} text-[var(--color-text-sub)]`}>{listedAgo}</p>
      </div>
    </Link>
  );
}
