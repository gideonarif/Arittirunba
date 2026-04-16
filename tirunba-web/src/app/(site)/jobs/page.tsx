"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { JOBS, type Job } from "@/lib/mock-data";
import Checkbox from "@/design-system/checkboxes";
import Dropdown from "@/design-system/dropdowns";
import { FilterAccordion } from "@/design-system/patterns";
import { ShopHeroSearch } from "@/design-system/search";
import Button from "@/design-system/buttons";
import { parseJobSalaryMin } from "@/lib/job-salary";
import { jobMatchesAllPreferences, type JobPreferences } from "@/lib/job-preferences";
import { loadJobPreferencesFromLocal, saveJobPreferencesToLocal } from "@/lib/job-preferences-local";
import { JobPreferencesModal } from "./_components/JobPreferencesModal";
import { JobListingRow } from "./_components/JobListingRow";

const CATEGORIES = ["All", "Technology", "Product", "Finance", "Marketing", "Agriculture", "Design"] as const;
const JOB_TYPES = ["Full-time", "Part-time", "Government", "Contract", "Remote", "Onsite", "Hybrid"] as const;
const WORK_MODES = ["Remote", "Onsite", "Hybrid"] as const;

const SORT_OPTIONS = [
  { value: "recent", label: "Most Recent" },
  { value: "salary", label: "Salary: High to Low" },
  { value: "applicants", label: "Most Applicants" },
];

/** Figma `506:9113` — quick category chips (maps to `Job.category` where applicable). */
const QUICK_FILTERS: { id: string; label: string; category: string | null }[] = [
  { id: "all", label: "All", category: null },
  { id: "marketing", label: "Marketing", category: "Marketing" },
  { id: "design", label: "Design", category: "Design" },
  { id: "sales", label: "Sales", category: "__none__" },
  { id: "hr", label: "Human Resources", category: "__none__" },
  { id: "finance", label: "Finance", category: "Finance" },
  { id: "support", label: "Customer Support", category: "__none__" },
];

const HERO_GRADIENT =
  "linear-gradient(162.08deg, rgb(56, 134, 56) 8.49%, rgb(47, 131, 128) 54.15%, rgb(63, 168, 190) 91.51%)";

export default function JobsPage() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [locationQ, setLocationQ] = useState("");
  const [sort, setSort] = useState("recent");
  const [quickId, setQuickId] = useState("all");
  const [categories, setCategories] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(CATEGORIES.map((c, i) => [c, i === 0])),
  );
  const [jobTypes, setJobTypes] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(JOB_TYPES.map((t) => [t, false])),
  );
  const [workModes, setWorkModes] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(WORK_MODES.map((w) => [w, false])),
  );

  const [jobPrefs, setJobPrefs] = useState<JobPreferences | null>(null);
  const [prefsReady, setPrefsReady] = useState(false);
  const [prefsModalOpen, setPrefsModalOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const local = loadJobPreferencesFromLocal();
      try {
        const r = await fetch("/api/jobs/preferences", { credentials: "include" });
        const j = (await r.json()) as { preferences: JobPreferences | null };
        if (cancelled) return;
        if (j.preferences) {
          setJobPrefs(j.preferences);
          saveJobPreferencesToLocal(j.preferences);
        } else if (local) {
          setJobPrefs(local);
        } else {
          setJobPrefs(null);
        }
      } catch {
        if (!cancelled) setJobPrefs(local);
      } finally {
        if (!cancelled) setPrefsReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const onPrefsSaved = useCallback((p: JobPreferences) => {
    setJobPrefs(p);
  }, []);

  const onPrefsCleared = useCallback(() => {
    setJobPrefs(null);
  }, []);

  const titleSuggestions = useMemo(() => JOBS.map((j) => j.title), []);
  const locationOptions = useMemo(() => {
    const locs = [...new Set(JOBS.map((j) => j.location))].sort();
    return [{ value: "__all__", label: "All locations" }, ...locs.map((l) => ({ value: l, label: l }))];
  }, []);

  const quickCategory = QUICK_FILTERS.find((q) => q.id === quickId)?.category ?? null;

  const filtered = useMemo(() => {
    let list: Job[] = [...JOBS];

    if (quickCategory === "__none__") {
      list = [];
    } else if (quickCategory) {
      list = list.filter((j) => j.category === quickCategory);
    }

    const catFilter = categories["All"]
      ? null
      : CATEGORIES.filter((c) => c !== "All" && categories[c]).filter(Boolean);
    if (catFilter && catFilter.length > 0) {
      list = list.filter((j) => catFilter.includes(j.category as (typeof CATEGORIES)[number]));
    }

    const typePick = JOB_TYPES.filter((t) => jobTypes[t]);
    if (typePick.length > 0) {
      list = list.filter((j) => typePick.includes(j.type as (typeof JOB_TYPES)[number]));
    }
    const workModePick = WORK_MODES.filter((w) => workModes[w]);
    if (workModePick.length > 0) {
      list = list.filter((j) => {
        const location = j.location.toLowerCase();
        const inferred =
          location.includes("remote") && (location.includes("hybrid") || location.includes("onsite"))
            ? "Hybrid"
            : location.includes("remote")
              ? "Remote"
              : location.includes("hybrid")
                ? "Hybrid"
                : "Onsite";
        return workModePick.includes(inferred as (typeof WORK_MODES)[number]);
      });
    }

    const kw = keyword.trim().toLowerCase();
    if (kw) {
      list = list.filter(
        (j) =>
          j.title.toLowerCase().includes(kw) ||
          j.company.toLowerCase().includes(kw) ||
          j.description.toLowerCase().includes(kw),
      );
    }

    if (locationQ && locationQ !== "__all__") {
      const loc = locationQ.trim().toLowerCase();
      list = list.filter((j) => j.location.toLowerCase().includes(loc));
    }

    if (sort === "salary") {
      list.sort((a, b) => parseJobSalaryMin(b.salary) - parseJobSalaryMin(a.salary));
    } else if (sort === "applicants") {
      list.sort((a, b) => b.applicants - a.applicants);
    } else {
      list.sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());
    }

    return list;
  }, [categories, jobTypes, keyword, locationQ, quickCategory, sort, workModes]);

  const recommendedInFilter = useMemo(() => {
    if (!jobPrefs) return [] as Job[];
    return filtered.filter((j) => jobMatchesAllPreferences(j, jobPrefs));
  }, [filtered, jobPrefs]);

  const recommendedIds = useMemo(() => new Set(recommendedInFilter.map((j) => j.id)), [recommendedInFilter]);

  const otherListings = useMemo(
    () => filtered.filter((j) => !recommendedIds.has(j.id)),
    [filtered, recommendedIds],
  );

  function setCategory(cat: string, checked: boolean) {
    setCategories((prev) => {
      if (cat === "All") {
        const next: Record<string, boolean> = {};
        CATEGORIES.forEach((c) => {
          next[c] = c === "All" ? checked : false;
        });
        return next;
      }
      const next = { ...prev, [cat]: checked, All: false };
      const anyOther = CATEGORIES.some((c) => c !== "All" && next[c]);
      if (!anyOther) next.All = true;
      return next;
    });
  }

  function setJobType(type: string, checked: boolean) {
    setJobTypes((prev) => ({ ...prev, [type]: checked }));
  }

  function resetListingFilters() {
    setKeyword("");
    setLocationQ("");
    setQuickId("all");
    setCategories(Object.fromEntries(CATEGORIES.map((c, i) => [c, i === 0])));
    setJobTypes(Object.fromEntries(JOB_TYPES.map((t) => [t, false])));
    setWorkModes(Object.fromEntries(WORK_MODES.map((w) => [w, false])));
    setSort("recent");
  }

  return (
    <div className="bg-white">
      <JobPreferencesModal
        open={prefsModalOpen}
        onClose={() => setPrefsModalOpen(false)}
        initial={jobPrefs}
        onSaved={onPrefsSaved}
        onCleared={onPrefsCleared}
      />

      {/* Hero — Figma `506:9086` */}
      <section className="px-4 pb-6 pt-7 sm:px-6 lg:px-12 xl:px-[100px]">
        <div
          className="mx-auto max-w-[1320px] overflow-hidden rounded-[20px] px-4 pb-6 pt-8 shadow-[0px_16px_32px_-12px_rgba(88,92,95,0.1)] sm:px-8"
          style={{ backgroundImage: HERO_GRADIENT }}
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-4">
            <div className="flex min-w-0 flex-1 flex-col gap-2 lg:max-w-xl">
              <p className="text-[12px] font-bold uppercase leading-[18px] tracking-[1.2px] text-white/80">
                Job Board
              </p>
              <h1 className="text-[26px] font-bold leading-tight text-white sm:text-[28px] sm:leading-[38.5px]">
                Find your next career opportunity
              </h1>
              <p className="max-w-[530px] text-[15px] font-normal leading-relaxed text-white/85">
                CV Review · Interview Prep · Career Counseling
              </p>
            </div>
            <div className="w-full min-w-0 flex-1 lg:max-w-xl">
              <ShopHeroSearch
                variant="marketplace"
                showImageSearch={false}
                searchButtonLabel="Find a Job"
                inputAriaLabel="Job title or keyword"
                placeholder="Software Engineer..."
                options={titleSuggestions}
                value={keyword}
                onChange={setKeyword}
                onSearch={() => {}}
                onSelect={(title) => {
                  const j = JOBS.find((x) => x.title === title);
                  if (j) router.push(`/jobs/${j.id}`);
                }}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick filters — full-bleed white category strip (aligned with shop / hub toolbars) */}
      <section className="w-full bg-white px-4 py-4 sm:px-6 lg:px-12 xl:px-[100px]" aria-label="Job categories">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {QUICK_FILTERS.map((q) => {
              const active = quickId === q.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setQuickId(q.id)}
                  className={[
                    "shrink-0 rounded-2xl px-4 py-2 text-center text-[12px] shadow-[0px_16px_32px_0px_rgba(88,92,95,0.1)] transition-colors",
                    active
                      ? "border border-[#50ac40] border-t-4 bg-[#50ac40] font-semibold text-white"
                      : "border border-[#e7e7e7] bg-[#f9f9f9] font-normal text-[#5b7575]",
                  ].join(" ")}
                >
                  {q.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="flex flex-col gap-8 px-4 pb-12 pt-2 sm:px-6 lg:flex-row lg:items-start lg:px-12 lg:pb-16 xl:px-[100px]">
        <aside
          className="flex w-full shrink-0 flex-col gap-6 lg:sticky lg:top-[calc(var(--site-service-sticky-stack-height)+12px)] lg:z-[5] lg:max-h-[calc(100dvh-var(--site-service-sticky-stack-height)-24px)] lg:w-72 lg:self-start lg:overflow-y-auto lg:overscroll-contain lg:pr-1"
          aria-label="Job filters"
        >
          <FilterAccordion title="Category" defaultOpen>
            <div className="flex flex-col gap-0.5 pt-2">
              {CATEGORIES.map((cat) => (
                <div key={cat} className="flex items-center gap-3 py-2">
                  <Checkbox
                    id={`job-cat-${cat}`}
                    checked={categories[cat] ?? false}
                    onChange={(v) => setCategory(cat, v)}
                  />
                  <button
                    type="button"
                    className="min-w-0 flex-1 text-left text-[16px] font-normal leading-6 text-[#5b7575] hover:text-[#012730]"
                    onClick={() => setCategory(cat, !(categories[cat] ?? false))}
                  >
                    {cat}
                  </button>
                </div>
              ))}
            </div>
          </FilterAccordion>

          <FilterAccordion title="Job Type" defaultOpen>
            <div className="flex flex-col gap-0.5 pt-2">
              {JOB_TYPES.map((type) => (
                <div key={type} className="flex items-center gap-3 py-2">
                  <Checkbox
                    id={`job-type-${type}`}
                    checked={jobTypes[type] ?? false}
                    onChange={(v) => setJobType(type, v)}
                  />
                  <button
                    type="button"
                    className="min-w-0 flex-1 text-left text-[16px] font-normal leading-6 text-[#5b7575] hover:text-[#012730]"
                    onClick={() => setJobType(type, !(jobTypes[type] ?? false))}
                  >
                    {type}
                  </button>
                </div>
              ))}
            </div>
          </FilterAccordion>

          <FilterAccordion title="Location Preference" defaultOpen>
            <div className="flex flex-col gap-0.5 pt-2">
              {WORK_MODES.map((mode) => (
                <div key={mode} className="flex items-center gap-3 py-2">
                  <Checkbox
                    id={`job-workmode-${mode}`}
                    checked={workModes[mode] ?? false}
                    onChange={(v) => setWorkModes((prev) => ({ ...prev, [mode]: v }))}
                  />
                  <button
                    type="button"
                    className="min-w-0 flex-1 text-left text-[16px] font-normal leading-6 text-[#5b7575] hover:text-[#012730]"
                    onClick={() => setWorkModes((prev) => ({ ...prev, [mode]: !prev[mode] }))}
                  >
                    {mode}
                  </button>
                </div>
              ))}
            </div>
          </FilterAccordion>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-6">
          {/* Toolbar — Figma `506:8679` */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-2">
            <p className="flex-1 text-[16px] font-normal leading-6 text-[#5b7575]">
              {filtered.length} jobs found
              {prefsReady && jobPrefs ? (
                <span className="mt-1 block text-[13px] text-[#3fa8be]">
                  Personalized recommendations active — titles must match your targets and meet your minimum salary.
                </span>
              ) : null}
            </p>
            <div className="flex flex-col gap-2 sm:max-w-md sm:flex-row sm:items-center sm:gap-2">
              <Button type="button" variant="secondary" className="w-full shrink-0 sm:w-auto" onClick={() => setPrefsModalOpen(true)}>
                {jobPrefs ? "Edit job preferences" : "Set job preferences"}
              </Button>
              <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-2">
                <Dropdown
                  label="Location"
                  placeholder="All locations"
                  options={locationOptions}
                  value={locationQ || "__all__"}
                  onChange={(v) => setLocationQ(v === "__all__" ? "" : v)}
                  className="w-full min-w-0"
                />
                <Dropdown
                  label="Sort by"
                  placeholder="Most Recent"
                  options={SORT_OPTIONS}
                  value={sort}
                  onChange={setSort}
                  className="w-full min-w-0"
                />
              </div>
            </div>
          </div>

          {prefsReady && jobPrefs && recommendedInFilter.length === 0 && filtered.length > 0 ? (
            <div className="rounded-[16px] border border-dashed border-[var(--color-secondary)] bg-[var(--color-secondary-light)] px-4 py-3 text-[14px] leading-5 text-[var(--color-text-bold)]">
              No roles in this list match <strong className="font-semibold">all</strong> of your saved criteria (target title + minimum salary).{" "}
              <button type="button" className="font-semibold text-[var(--color-primary)] underline-offset-2 hover:underline" onClick={() => setPrefsModalOpen(true)}>
                Adjust preferences
              </button>
              .
            </div>
          ) : null}

          {prefsReady && jobPrefs && recommendedInFilter.length > 0 ? (
            <section aria-labelledby="job-recs-heading" className="flex flex-col gap-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 id="job-recs-heading" className="text-[18px] font-semibold text-[var(--color-text-bold)]">
                  Recommended for you
                </h2>
                <p className="text-[13px] text-[var(--color-text-sub)]">
                  Matches your targets &amp; salary floor ({recommendedInFilter.length})
                </p>
              </div>
              <div className="flex flex-col gap-4">
                {recommendedInFilter.map((job) => (
                  <JobListingRow key={job.id} job={job} preferenceMatch />
                ))}
              </div>
            </section>
          ) : null}

          <section aria-labelledby="job-all-heading" className="flex flex-col gap-3">
            <h2 id="job-all-heading" className="text-[16px] font-semibold text-[var(--color-text-bold)]">
              {jobPrefs && recommendedInFilter.length > 0 ? "More openings" : "All listings"}
            </h2>
            <div className="flex flex-col gap-4">
              {otherListings.length > 0 ? (
                otherListings.map((job) => <JobListingRow key={job.id} job={job} />)
              ) : recommendedInFilter.length > 0 ? (
                <p className="rounded-[16px] border border-[var(--color-stroke)] bg-[var(--color-bg-2)] px-4 py-6 text-center text-[14px] text-[var(--color-text-sub)]">
                  Every job in this view is already shown under <strong className="font-semibold text-[var(--color-text-bold)]">Recommended for you</strong>. Broaden category or location filters to see additional roles.
                </p>
              ) : filtered.length === 0 ? (
                <p className="rounded-[16px] border border-[var(--color-stroke)] bg-[var(--color-bg-2)] px-4 py-8 text-center text-[15px] text-[var(--color-text-sub)]">
                  No jobs match your filters.{" "}
                  <button
                    type="button"
                    className="font-semibold text-[var(--color-primary)] underline-offset-2 hover:underline"
                    onClick={resetListingFilters}
                  >
                    Clear filters
                  </button>{" "}
                  from the sidebar or try another keyword.
                </p>
              ) : null}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
