import Link from "next/link";
import { JOBS } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { DetailBackNav } from "@/design-system/top-navigation";
import { ShareButton } from "@/design-system/patterns";

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = JOBS.find((j) => j.id === id);
  if (!job) notFound();
  const pct = Math.min(100, Math.round((job.applicants / 150) * 100));

  return (
    <div className="bg-[#f9f9f9]/50">
      <DetailBackNav href="/jobs" label="Jobs" />

      <div className="mx-auto max-w-7xl px-6 py-8 sm:py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="rounded-[20px] border border-[#e7e7e7] bg-white p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div
                  className={`flex size-16 shrink-0 items-center justify-center rounded-2xl sm:size-[72px] ${job.logoColor} ring-1 ring-[#012730]/[0.06]`}
                  aria-hidden
                >
                  <span className="text-lg font-bold text-[#012730]/75">
                    {job.company
                      .split(/\s+/)
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join("")
                      .toUpperCase()
                      .slice(0, 2)}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <h1 className="mb-1 text-[24px] font-bold leading-tight text-[#012730] sm:text-[28px]">
                    {job.title}
                  </h1>
                  <p className="text-[16px] text-[#5b7575]">
                    {job.company} · {job.location}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#e7f5ff] px-3 py-1 text-[13px] font-medium text-[#3fa8be]">
                      {job.type}
                    </span>
                    <span className="rounded-full bg-[#eef7ec] px-3 py-1 text-[13px] font-semibold text-[#50ac40]">
                      {job.salary}
                    </span>
                    <span className="rounded-full bg-[#f9f9f9] px-3 py-1 text-[13px] text-[#5b7575]">
                      {job.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[20px] border border-[#e7e7e7] bg-white p-6 sm:p-8">
              <h2 className="mb-4 text-[20px] font-semibold text-[#012730]">Job Description</h2>
              <p className="text-[15px] leading-[26px] text-[#5b7575]">{job.description}</p>
            </div>

            <div className="rounded-[20px] border border-[#e7e7e7] bg-white p-6 sm:p-8">
              <h2 className="mb-4 text-[20px] font-semibold text-[#012730]">Requirements</h2>
              <ul className="flex flex-col gap-3">
                {job.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <span className="mt-0.5 text-[16px] text-[#50ac40]">✓</span>
                    <span className="text-[15px] text-[#5b7575]">{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] border border-[#e7e7e7] bg-white p-6 sm:p-8">
              <h2 className="mb-4 text-[20px] font-semibold text-[#012730]">Benefits</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {job.benefits.map((b) => (
                  <div key={b} className="flex items-center gap-2 rounded-[10px] bg-[#f9f9f9] px-3 py-2">
                    <span className="text-[#3fa8be]">★</span>
                    <span className="text-[14px] text-[#5b7575]">{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-4 rounded-[20px] border border-[#e7e7e7] bg-white p-6">
              <div className="flex justify-between text-[14px]">
                <span className="text-[#5b7575]">Applicants</span>
                <span className="font-semibold text-[#012730]">{job.applicants}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#e7e7e7]">
                <div className="h-full rounded-full bg-[#50ac40]" style={{ width: `${pct}%` }} />
              </div>
              <div className="flex flex-wrap justify-between gap-2 text-[13px] text-[#5b7575]">
                <span>Deadline: {job.deadline}</span>
                <span>Posted: {job.postedAt}</span>
              </div>
              <Link
                href={`/jobs/${job.id}/apply`}
                className="flex h-12 w-full items-center justify-center rounded-[10px] bg-[#50ac40] text-[16px] font-semibold text-white transition-colors hover:bg-[#408a32]"
              >
                Apply Now
              </Link>
              <ShareButton title={job.title} />
            </div>

            <div className="rounded-[20px] border border-[#e7e7e7] bg-white p-6">
              <h3 className="mb-4 text-[16px] font-semibold text-[#012730]">Job Overview</h3>
              {(
                [
                  ["Category", job.category],
                  ["Job Type", job.type],
                  ["Location", job.location],
                  ["Salary", job.salary],
                ] as const
              ).map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between border-b border-[#e7e7e7] py-2 last:border-0"
                >
                  <span className="text-[13px] text-[#5b7575]">{k}</span>
                  <span className="max-w-[60%] text-right text-[13px] font-medium text-[#012730]">
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
