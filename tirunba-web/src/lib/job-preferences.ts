import type { Job } from "@/lib/mock-data";
import { parseJobSalaryMin } from "@/lib/job-salary";

/** Persisted shape — synced via API cookie + optional local cache */
export type JobPreferences = {
  currentJobTitle: string;
  /** Normalized list of role phrases the user wants to move toward */
  targetJobTitles: string[];
  /** Minimum acceptable monthly salary lower bound (ETB), inclusive */
  minSalaryEtb: number;
  preferredJobTypes?: string[];
  preferredWorkModes?: ("remote" | "onsite" | "hybrid")[];
  updatedAt: string;
  /**
   * Reserved for when auth stores a stable user id (same cookie key per account on server later).
   */
  accountKey?: string;
};

export const JOB_PREFERENCES_LIMITS = {
  maxTitleLen: 120,
  maxTargets: 12,
  maxTargetPhraseLen: 80,
  minSalaryEtbMax: 10_000_000,
} as const;

export type JobPreferencesValidationError =
  | { field: "targetJobTitles"; message: string }
  | { field: "minSalaryEtb"; message: string }
  | { field: "currentJobTitle"; message: string };

export function parseTargetTitlesInput(raw: string): string[] {
  return raw
    .split(/[\n,;]+/g)
    .map((s) => s.trim())
    .filter(Boolean);
}

function normalizeTitle(s: string): string {
  return s.toLowerCase().replace(/\s+/g, " ").trim();
}

/**
 * True if `jobTitle` matches `target` — substring (either direction) or all significant words of target appear in title.
 */
export function jobTitleMatchesTarget(jobTitle: string, target: string): boolean {
  const j = normalizeTitle(jobTitle);
  const t = normalizeTitle(target);
  if (!t || !j) return false;
  if (j.includes(t) || t.includes(j)) return true;
  const words = t.split(" ").filter((w) => w.length > 2);
  if (words.length === 0) return j.includes(t);
  return words.every((w) => j.includes(w));
}

/** Strict AND: at least one target matches title AND job min salary ≥ threshold. */
export function jobMatchesAllPreferences(job: Job, prefs: JobPreferences): boolean {
  if (prefs.targetJobTitles.length === 0) return false;
  const titleOk = prefs.targetJobTitles.some((target) => jobTitleMatchesTarget(job.title, target));
  if (!titleOk) return false;
  const jobType = String(job.type ?? "").toLowerCase();
  if (prefs.preferredJobTypes && prefs.preferredJobTypes.length > 0) {
    const typeMatch = prefs.preferredJobTypes.some((t) => jobType.includes(t.toLowerCase()));
    if (!typeMatch) return false;
  }
  const location = String(job.location ?? "").toLowerCase();
  const inferredMode: "remote" | "onsite" | "hybrid" =
    location.includes("remote") && (location.includes("hybrid") || location.includes("onsite"))
      ? "hybrid"
      : location.includes("remote")
        ? "remote"
        : location.includes("hybrid")
          ? "hybrid"
          : "onsite";
  if (prefs.preferredWorkModes && prefs.preferredWorkModes.length > 0 && !prefs.preferredWorkModes.includes(inferredMode)) {
    return false;
  }
  const jobMin = parseJobSalaryMin(job.salary);
  return jobMin >= prefs.minSalaryEtb;
}

export function validateMinSalaryEtbInput(raw: string): { ok: true; value: number } | { ok: false; message: string } {
  const t = raw.trim();
  if (t === "") return { ok: true, value: 0 };
  if (!/^\d+$/.test(t)) {
    return { ok: false, message: "Enter a whole number (ETB per month), or leave blank for no minimum." };
  }
  const n = parseInt(t, 10);
  if (n < 0) return { ok: false, message: "Salary cannot be negative." };
  if (n > JOB_PREFERENCES_LIMITS.minSalaryEtbMax) {
    return { ok: false, message: `Enter a value up to ${JOB_PREFERENCES_LIMITS.minSalaryEtbMax.toLocaleString()} ETB.` };
  }
  return { ok: true, value: n };
}

export function validateJobPreferencesDraft(input: {
  currentJobTitle: string;
  targetJobTitlesRaw: string;
  minSalaryEtbRaw: string;
  preferredJobTypes?: string[];
  preferredWorkModes?: ("remote" | "onsite" | "hybrid")[];
}): { ok: true; preferences: Omit<JobPreferences, "updatedAt"> } | { ok: false; errors: JobPreferencesValidationError[] } {
  const errors: JobPreferencesValidationError[] = [];

  const cur = input.currentJobTitle.trim();
  if (cur.length > JOB_PREFERENCES_LIMITS.maxTitleLen) {
    errors.push({
      field: "currentJobTitle",
      message: `Current title must be at most ${JOB_PREFERENCES_LIMITS.maxTitleLen} characters.`,
    });
  }

  const targets = parseTargetTitlesInput(input.targetJobTitlesRaw);
  if (targets.length === 0) {
    errors.push({ field: "targetJobTitles", message: "Add at least one target job title." });
  }
  if (targets.length > JOB_PREFERENCES_LIMITS.maxTargets) {
    errors.push({
      field: "targetJobTitles",
      message: `At most ${JOB_PREFERENCES_LIMITS.maxTargets} target titles.`,
    });
  }
  for (const t of targets) {
    if (t.length > JOB_PREFERENCES_LIMITS.maxTargetPhraseLen) {
      errors.push({
        field: "targetJobTitles",
        message: `Each target must be at most ${JOB_PREFERENCES_LIMITS.maxTargetPhraseLen} characters.`,
      });
      break;
    }
  }

  const sal = validateMinSalaryEtbInput(input.minSalaryEtbRaw);
  if (!sal.ok) {
    errors.push({ field: "minSalaryEtb", message: sal.message });
  }

  if (errors.length > 0) return { ok: false, errors };
  if (!sal.ok) return { ok: false, errors: [{ field: "minSalaryEtb", message: sal.message }] };

  return {
    ok: true,
    preferences: {
      currentJobTitle: cur,
      targetJobTitles: targets,
      minSalaryEtb: sal.value,
      preferredJobTypes: (input.preferredJobTypes ?? []).filter(Boolean),
      preferredWorkModes: (input.preferredWorkModes ?? []).filter(Boolean),
    },
  };
}

export function parseStoredJobPreferences(raw: unknown): JobPreferences | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  const currentJobTitle = typeof o.currentJobTitle === "string" ? o.currentJobTitle : "";
  const targetJobTitles = Array.isArray(o.targetJobTitles)
    ? o.targetJobTitles.filter((x): x is string => typeof x === "string").map((s) => s.trim()).filter(Boolean)
    : [];
  const minSalaryEtb = typeof o.minSalaryEtb === "number" && Number.isFinite(o.minSalaryEtb) ? Math.max(0, Math.floor(o.minSalaryEtb)) : 0;
  const preferredJobTypes = Array.isArray(o.preferredJobTypes)
    ? o.preferredJobTypes.filter((x): x is string => typeof x === "string")
    : [];
  const preferredWorkModes = Array.isArray(o.preferredWorkModes)
    ? o.preferredWorkModes.filter((x): x is "remote" | "onsite" | "hybrid" => x === "remote" || x === "onsite" || x === "hybrid")
    : [];
  const updatedAt = typeof o.updatedAt === "string" ? o.updatedAt : new Date().toISOString();
  const accountKey = typeof o.accountKey === "string" ? o.accountKey : undefined;
  if (targetJobTitles.length === 0) return null;
  if (minSalaryEtb > JOB_PREFERENCES_LIMITS.minSalaryEtbMax) return null;
  return { currentJobTitle, targetJobTitles, minSalaryEtb, preferredJobTypes, preferredWorkModes, updatedAt, accountKey };
}
