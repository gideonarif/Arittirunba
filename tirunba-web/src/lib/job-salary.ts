/**
 * Parse minimum (and maximum) monthly salary from Tirunba job listing strings
 * e.g. "ETB 80,000 – 120,000/mo" → 80000, 120000
 */

export function parseJobSalaryMin(s: string): number {
  const m = s.match(/ETB\s*([\d,]+)/i);
  if (!m) return 0;
  return parseInt(m[1].replace(/,/g, ""), 10) || 0;
}

export function parseJobSalaryMax(s: string): number {
  const parts = s.match(/ETB\s*([\d,]+)\s*[–-]\s*([\d,]+)/i);
  if (!parts) return parseJobSalaryMin(s);
  return parseInt(parts[2].replace(/,/g, ""), 10) || parseJobSalaryMin(s);
}
