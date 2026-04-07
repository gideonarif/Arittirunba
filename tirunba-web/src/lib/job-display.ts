/** Present job location like reference: "CITY • COUNTRY" (uppercase-ready). */

export function formatJobLocationLines(location: string): { primary: string; country: string } {
  const t = location.trim();
  const base = t.replace(/\s*\([^)]*\)\s*$/, "").trim() || t;
  const primary = base.toUpperCase();
  return { primary, country: "ETHIOPIA" };
}

/** Compact relative listing age for job cards (client-oriented). */
export function formatJobPostedRelative(isoDate: string, nowMs: number = Date.now()): string {
  const posted = new Date(isoDate).getTime();
  if (Number.isNaN(posted)) return "—";
  const diff = Math.max(0, nowMs - posted);
  const d = Math.floor(diff / 86_400_000);
  if (d <= 0) return "Today";
  if (d === 1) return "1d";
  if (d < 7) return `${d}d`;
  const w = Math.floor(d / 7);
  if (w < 5) return `${w}w`;
  const mo = Math.floor(d / 30);
  return `${mo}mo`;
}

export function formatJobTypeSalaryLine(jobType: string, salary: string): string {
  return `${jobType.toUpperCase()} · ${salary.toUpperCase()}`;
}
