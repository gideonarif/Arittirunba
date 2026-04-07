import { SERVICES, type TirunbaService } from "@/lib/services-config";

/**
 * Map `/discover` and `/discover?cat=*` to the matching service config (for placeholders).
 */
export function serviceForDiscoverPath(cat: string | undefined): TirunbaService | null {
  for (const s of SERVICES) {
    if (!s.href.startsWith("/discover")) continue;
    if (s.href === "/discover") {
      if (!cat) return s;
      continue;
    }
    const qs = s.href.split("?")[1];
    if (!qs) continue;
    const p = new URLSearchParams(qs);
    if (p.get("cat") === cat) return s;
  }
  return null;
}

export function discoverPlaceholderDescription(s: TirunbaService): string {
  return [s.heroDescriptionBefore, s.heroDescriptionBold, s.heroDescriptionAfter].filter(Boolean).join("");
}
