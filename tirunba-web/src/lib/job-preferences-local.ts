import { parseStoredJobPreferences, type JobPreferences } from "@/lib/job-preferences";

export const JOB_PREFS_LOCAL_KEY = "tirunba:job-preferences:v1";

export function loadJobPreferencesFromLocal(): JobPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(JOB_PREFS_LOCAL_KEY);
    if (!raw) return null;
    return parseStoredJobPreferences(JSON.parse(raw) as unknown);
  } catch {
    return null;
  }
}

export function saveJobPreferencesToLocal(p: JobPreferences): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(JOB_PREFS_LOCAL_KEY, JSON.stringify(p));
}

export function clearJobPreferencesLocal(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(JOB_PREFS_LOCAL_KEY);
}
