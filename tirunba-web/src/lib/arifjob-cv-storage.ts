const STORAGE_KEY = "tirunba:arifjob-cv-profile:v1";

export type ArifjobCvProfile = {
  fullName: string;
  email: string;
  phone: string;
  coverLetter: string;
  additionalLinks: string;
  lastFileName: string | null;
  updatedAt: string;
};

export function loadArifjobCvProfile(): ArifjobCvProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as ArifjobCvProfile;
    if (typeof data.fullName !== "string") return null;
    return data;
  } catch {
    return null;
  }
}

export function saveArifjobCvProfile(profile: Omit<ArifjobCvProfile, "updatedAt"> & { updatedAt?: string }): void {
  if (typeof window === "undefined") return;
  const payload: ArifjobCvProfile = {
    ...profile,
    updatedAt: profile.updatedAt ?? new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}
