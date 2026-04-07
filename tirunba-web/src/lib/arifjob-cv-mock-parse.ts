import type { ArifjobCvProfile } from "./arifjob-cv-storage";

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/**
 * Simulates ArifJob resume parsing. Replace with a real API when backend is ready.
 */
export async function mockParseResumeFile(file: File): Promise<Omit<ArifjobCvProfile, "updatedAt">> {
  await new Promise((r) => setTimeout(r, 1650));
  const h = hashString(file.name + file.size);
  const stem = file.name.replace(/\.[^.]+$/i, "").replace(/[_-]+/g, " ").trim() || "Applicant";

  const firstNames = ["Meron", "Yonas", "Hanna", "Daniel", "Selam", "Abebe"];
  const lastNames = ["Tesfaye", "Gebre", "Haile", "Bekele", "Worku"];
  const fn = firstNames[h % firstNames.length];
  const ln = lastNames[(h >> 3) % lastNames.length];

  const fullName = stem.length >= 4 && stem.length < 40 && !/\d/.test(stem) ? stem : `${fn} ${ln}`;
  const emailLocal = fullName
    .toLowerCase()
    .replace(/\s+/g, ".")
    .replace(/[^a-z.]/g, "")
    .slice(0, 24) || "candidate";

  return {
    fullName,
    email: `${emailLocal}${h % 100}@example.com`,
    phone: `+251 9${(h % 90 + 10).toString().padStart(2, "0")} ${(h % 900 + 100).toString().padStart(3, "0")} ${((h >> 2) % 9000 + 1000).toString()}`,
    coverLetter: `I am excited to apply for this role. My background aligns with the requirements outlined in your posting, and I would welcome the opportunity to contribute to your team.\n\n(Parsed from ${file.name} — replace with your own letter.)`,
    additionalLinks: h % 2 === 0 ? "https://linkedin.com/in/your-profile" : "https://github.com/your-username",
    lastFileName: file.name,
  };
}
