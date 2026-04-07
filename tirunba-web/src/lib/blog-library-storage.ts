const STORAGE_KEY = "tirunba:blog-library:v1";

function readIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === "string");
  } catch {
    return [];
  }
}

export function loadBlogLibraryIdSet(): Set<string> {
  return new Set(readIds());
}

export function persistBlogLibraryIds(ids: Set<string>): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
}

export function toggleBlogInLibrary(id: string, currentlyIn: boolean): Set<string> {
  const next = loadBlogLibraryIdSet();
  if (currentlyIn) next.delete(id);
  else next.add(id);
  persistBlogLibraryIds(next);
  return next;
}
