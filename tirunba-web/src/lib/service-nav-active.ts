import type { ReadonlyURLSearchParams } from "next/navigation";
import { normalizeNewsHubTab } from "@/lib/news-hub-tabs";
import { SERVICES, type TirunbaService } from "@/lib/services-config";

type Search = ReadonlyURLSearchParams | URLSearchParams;

/**
 * True when this service’s `href` should render as the selected tab (Figma green pill).
 */
export function isServiceTabActive(href: string, pathname: string, searchParams: Search): boolean {
  const hubTab = normalizeNewsHubTab(searchParams);
  const cat = searchParams.get("cat") ?? "";
  const [basePath, queryString] = href.split("?");
  const hrefParams = new URLSearchParams(queryString ?? "");
  const hrefTab = hrefParams.get("tab") ?? "";
  const hrefType = hrefParams.get("type") ?? "";
  const hrefCat = hrefParams.get("cat") ?? "";

  if (basePath === "/news") {
    const onNewsPath = pathname === "/news" || pathname.startsWith("/news/");
    if (!onNewsPath) return false;

    if (hrefTab === "Articles") return pathname === "/news" && hubTab === "Articles";
    if (hrefTab === "Audio") return pathname === "/news" && hubTab === "Audio";

    if (!hrefTab && !hrefType) {
    if (pathname.startsWith("/news/") && pathname !== "/news") {
      const rest = pathname.slice("/news/".length);
      if (rest.startsWith("providers/")) return true;
      if (rest.length > 0 && !rest.includes("/")) return true;
    }
      if (pathname === "/news") {
        // News service `/news` — active for every hub sub-tab (All, Live, Audio, Articles, Video)
        return true;
      }
      return false;
    }

    return false;
  }

  if (basePath === "/discover") {
    if (pathname !== "/discover" && !pathname.startsWith("/discover/")) return false;
    if (hrefCat) return cat === hrefCat;
    return cat === "";
  }

  if (basePath === "/shop") {
    return pathname === "/shop" || pathname.startsWith("/shop/");
  }

  if (basePath === "/publications") {
    return (
      pathname === "/publications" ||
      pathname.startsWith("/publications/") ||
      pathname === "/library" ||
      pathname.startsWith("/library/")
    );
  }

  return pathname.startsWith(basePath) && basePath !== "/";
}

export function getActiveTirunbaService(pathname: string, searchParams: Search): TirunbaService | null {
  if (pathname === "/news" || pathname.startsWith("/news/")) {
    return SERVICES.find((s) => s.id === "news") ?? null;
  }
  for (const svc of SERVICES) {
    if (isServiceTabActive(svc.href, pathname, searchParams)) return svc;
  }
  return null;
}
