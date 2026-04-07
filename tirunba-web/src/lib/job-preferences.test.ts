import { describe, expect, it } from "vitest";
import type { Job } from "@/lib/mock-data";
import {
  jobMatchesAllPreferences,
  jobTitleMatchesTarget,
  validateJobPreferencesDraft,
  validateMinSalaryEtbInput,
} from "@/lib/job-preferences";

const sampleJob = (over: Partial<Job>): Job => ({
  id: "x",
  title: "Senior Frontend Engineer",
  company: "Acme",
  location: "Addis Ababa",
  type: "Full-time",
  salary: "ETB 80,000 – 120,000/mo",
  description: "d",
  requirements: [],
  benefits: [],
  category: "Technology",
  postedAt: "2026-01-01",
  deadline: "2026-02-01",
  applicants: 1,
  logoColor: "bg-white",
  ...over,
});

describe("validateMinSalaryEtbInput", () => {
  it("accepts blank as 0", () => {
    expect(validateMinSalaryEtbInput("")).toEqual({ ok: true, value: 0 });
    expect(validateMinSalaryEtbInput("   ")).toEqual({ ok: true, value: 0 });
  });
  it("rejects non-integers", () => {
    expect(validateMinSalaryEtbInput("12.5").ok).toBe(false);
    expect(validateMinSalaryEtbInput("abc").ok).toBe(false);
  });
  it("rejects negative", () => {
    expect(validateMinSalaryEtbInput("-1").ok).toBe(false);
  });
});

describe("jobTitleMatchesTarget", () => {
  it("matches substring", () => {
    expect(jobTitleMatchesTarget("Senior Frontend Engineer", "Engineer")).toBe(true);
    expect(jobTitleMatchesTarget("UX/UI Designer", "UX Manager")).toBe(false);
  });
});

describe("jobMatchesAllPreferences", () => {
  const prefs = {
    currentJobTitle: "Dev",
    targetJobTitles: ["Engineer"],
    minSalaryEtb: 80_000,
    updatedAt: "2026-01-01",
  };

  it("requires title AND salary floor", () => {
    expect(jobMatchesAllPreferences(sampleJob({ title: "Senior Frontend Engineer", salary: "ETB 80,000 – 120,000/mo" }), prefs)).toBe(true);
    expect(jobMatchesAllPreferences(sampleJob({ title: "Senior Frontend Engineer", salary: "ETB 40,000 – 55,000/mo" }), prefs)).toBe(false);
    expect(jobMatchesAllPreferences(sampleJob({ title: "Janitor", salary: "ETB 90,000 – 100,000/mo" }), prefs)).toBe(false);
  });
});

describe("validateJobPreferencesDraft", () => {
  it("requires targets", () => {
    const r = validateJobPreferencesDraft({
      currentJobTitle: "",
      targetJobTitlesRaw: "",
      minSalaryEtbRaw: "",
    });
    expect(r.ok).toBe(false);
  });
});
