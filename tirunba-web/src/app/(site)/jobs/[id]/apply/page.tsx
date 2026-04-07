"use client";

import { JOBS } from "@/lib/mock-data";
import { notFound, useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import ArifJobCvScanPanel, { type ArifJobCvScanPanelHandle } from "../../_components/ArifJobCvScanPanel";
import Button from "@/design-system/buttons";
import { DetailBackNav } from "@/design-system/top-navigation";
import Dropdown from "@/design-system/dropdowns";
import Input, { Textarea } from "@/design-system/input-fields";
import { loadArifjobCvProfile, type ArifjobCvProfile } from "@/lib/arifjob-cv-storage";

const YEARS_OPTIONS = ["0–1 years", "1–3 years", "3–5 years", "5–10 years", "10+ years"].map((o) => ({
  value: o,
  label: o,
}));

function PlusIcon({ className = "size-6 shrink-0 text-[#012730]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}

export default function JobApplyPage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : params.id?.[0] ?? "";
  const job = JOBS.find((j) => j.id === id);

  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [additionalLinks, setAdditionalLinks] = useState("");
  const [yearsExperience, setYearsExperience] = useState("");
  const [savedCvHint, setSavedCvHint] = useState<string | null>(null);
  const [cvBusy, setCvBusy] = useState(false);

  const scanRef = useRef<ArifJobCvScanPanelHandle>(null);

  const applyParsed = useCallback((data: Omit<ArifjobCvProfile, "updatedAt">) => {
    setFullName(data.fullName);
    setEmail(data.email);
    setPhone(data.phone);
    setCoverLetter(data.coverLetter);
    setAdditionalLinks(data.additionalLinks);
    if (data.lastFileName) setSavedCvHint(data.lastFileName);
  }, []);

  useEffect(() => {
    const saved = loadArifjobCvProfile();
    if (!saved) return;
    setFullName(saved.fullName);
    setEmail(saved.email);
    setPhone(saved.phone);
    setCoverLetter(saved.coverLetter);
    setAdditionalLinks(saved.additionalLinks);
    if (saved.lastFileName) setSavedCvHint(saved.lastFileName);
  }, []);

  if (!job) notFound();

  const signUpNext = `/jobs/${job.id}/apply`;

  if (submitted) {
    return (
      <div className="bg-[#f9f9f9]/50 min-h-screen">
        <DetailBackNav href="/jobs" label="Jobs" />
        <div className="mx-auto max-w-2xl px-6 py-20 text-center">
          <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-[#eef7ec]">
            <span className="text-[40px]">✓</span>
          </div>
          <h1 className="mb-3 text-[28px] font-bold text-[#012730]">Application Submitted!</h1>
          <p className="mb-8 text-[16px] text-[#5b7575]">
            Your application for <strong>{job.title}</strong> at <strong>{job.company}</strong> has been submitted.
            You&apos;ll receive a confirmation email shortly.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/jobs" variant="primary">
              Browse More Jobs
            </Button>
            <Button href="/profile" variant="secondary">
              My Applications
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f9f9]/50 min-h-screen">
      <DetailBackNav href={`/jobs/${job.id}`} label="Job" />

      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="mb-6 flex items-center gap-4 rounded-[20px] border border-[#e7e7e7] bg-white p-6">
          <div className={`${job.logoColor} size-14 shrink-0 rounded-[12px]`} aria-hidden />
          <div>
            <h1 className="text-[20px] font-bold leading-tight text-[#012730] sm:text-[22px]">Apply for {job.title}</h1>
            <p className="mt-1 text-[15px] text-[#5b7575]">
              {job.company} · {job.location}
            </p>
          </div>
        </div>

        <div className="mb-5 flex flex-col gap-4">
          <ArifJobCvScanPanel ref={scanRef} onParsed={applyParsed} onBusyChange={setCvBusy} />

          <div className="flex flex-col gap-3 rounded-2xl border border-[#d7e7d9] bg-[#f6fbf6] p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <p className="text-[14px] leading-relaxed text-[#012730]">
              <span className="font-semibold">Create an account</span> to make job applications smoother — save your
              profile, track submissions, and reuse your CV everywhere.
            </p>
            <Button
              href={`/auth/sign-up?next=${encodeURIComponent(signUpNext)}`}
              variant="primary"
              className="w-full shrink-0 sm:w-auto"
            >
              Create account
            </Button>
          </div>
        </div>

        {savedCvHint ? (
          <p className="mb-4 text-[13px] text-[#5b7575]">
            Saved on this device from <span className="font-medium text-[#012730]">{savedCvHint}</span>. Scan again to
            replace.
          </p>
        ) : null}

        <form
          className="flex flex-col gap-6"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="flex flex-col gap-4 rounded-2xl border border-[#e7e7e7] bg-white p-4 sm:gap-5 sm:p-6">
            <Input
              id="apply-full-name"
              label="Full Name"
              name="fullName"
              placeholder="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              autoComplete="name"
            />
            <Input
              id="apply-email"
              label="Your email"
              name="email"
              type="email"
              placeholder="email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
            <Input
              id="apply-phone"
              label="Phone Number"
              name="phone"
              type="tel"
              placeholder="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              autoComplete="tel"
            />
            <Textarea
              id="apply-cover-letter"
              label="Cover letter"
              name="coverLetter"
              placeholder="Cover letter…"
              rows={10}
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              required
            />
            <Input
              id="apply-additional-links"
              label="Additional links"
              name="additionalLinks"
              type="text"
              inputMode="url"
              placeholder="Paste your link"
              value={additionalLinks}
              onChange={(e) => setAdditionalLinks(e.target.value)}
            />

            <div className="pt-1">
              <Dropdown
                label="Years of Experience"
                placeholder="Select range (optional)"
                options={YEARS_OPTIONS}
                value={yearsExperience}
                onChange={setYearsExperience}
                className="max-w-full"
              />
            </div>

            <Button
              type="button"
              variant="secondary"
              disabled={cvBusy}
              className="w-full min-w-[150px]"
              icon={<PlusIcon className="size-4 shrink-0 text-[#012730]" />}
              onClick={() => scanRef.current?.openFilePicker()}
            >
              Upload your CV
            </Button>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button type="submit" variant="primary" className="min-w-[150px] flex-1 sm:flex-1">
              Apply
            </Button>
            <Button href={`/jobs/${job.id}`} variant="secondary" className="w-full shrink-0 sm:w-auto">
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
