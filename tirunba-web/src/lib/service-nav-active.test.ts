import { describe, expect, it } from "vitest";
import { SERVICES } from "@/lib/services-config";
import { getActiveTirunbaService, isServiceTabActive } from "@/lib/service-nav-active";

function q(init?: Record<string, string>): URLSearchParams {
  const p = new URLSearchParams(init);
  return p;
}

describe("isServiceTabActive", () => {
  it("matches /shop subtree", () => {
    expect(isServiceTabActive("/shop", "/shop/browse", q())).toBe(true);
    expect(isServiceTabActive("/shop", "/jobs", q())).toBe(false);
  });

  it("matches /publications and /library", () => {
    expect(isServiceTabActive("/publications", "/publications/x", q())).toBe(true);
    expect(isServiceTabActive("/publications", "/library", q())).toBe(true);
    expect(isServiceTabActive("/publications", "/events", q())).toBe(false);
  });

  it("matches /discover with optional cat query", () => {
    expect(isServiceTabActive("/discover?cat=travel", "/discover", q({ cat: "travel" }))).toBe(true);
    expect(isServiceTabActive("/discover?cat=travel", "/discover", q())).toBe(false);
    expect(isServiceTabActive("/discover", "/discover", q())).toBe(true);
    expect(isServiceTabActive("/discover", "/discover", q({ cat: "travel" }))).toBe(false);
  });

  it("matches generic routes by prefix", () => {
    expect(isServiceTabActive("/blogs", "/blogs/hello", q())).toBe(true);
    expect(isServiceTabActive("/blogs", "/", q())).toBe(false);
  });

  it("news hub: base /news is active on /news", () => {
    expect(isServiceTabActive("/news", "/news", q())).toBe(true);
    expect(isServiceTabActive("/news", "/news", q({ tab: "Live" }))).toBe(true);
  });

  it("news hub: tab-specific hrefs", () => {
    expect(isServiceTabActive("/news?tab=Articles", "/news", q({ tab: "Articles" }))).toBe(true);
    expect(isServiceTabActive("/news?tab=Articles", "/news", q({ tab: "Live" }))).toBe(false);
    expect(isServiceTabActive("/news?tab=Audio", "/news", q({ tab: "Audio" }))).toBe(true);
  });

  it("news hub: article slug path", () => {
    expect(isServiceTabActive("/news", "/news/my-slug", q())).toBe(true);
    expect(isServiceTabActive("/news", "/news/providers/fana", q())).toBe(true);
    expect(isServiceTabActive("/news", "/news/foo/bar", q())).toBe(false);
  });

  it("news href does not match non-news path", () => {
    expect(isServiceTabActive("/news", "/blogs", q())).toBe(false);
  });
});

describe("getActiveTirunbaService", () => {
  it("returns news for any /news path first", () => {
    const svc = getActiveTirunbaService("/news/providers/x", q());
    expect(svc?.id).toBe("news");
  });

  it("returns first matching service for other paths", () => {
    expect(getActiveTirunbaService("/shop", q())?.id).toBe("shopping");
    expect(getActiveTirunbaService("/blogs", q())?.id).toBe("blogs");
    expect(getActiveTirunbaService("/nope", q())).toBeNull();
  });

  it("aligns with every SERVICES href on a synthetic pathname", () => {
    for (const s of SERVICES) {
      const [pathOnly] = s.href.split("?");
      const pathname = pathOnly === "/discover" ? "/discover" : pathOnly;
      const sp = new URLSearchParams(s.href.includes("?") ? s.href.split("?")[1] : "");
      expect(isServiceTabActive(s.href, pathname, sp)).toBe(true);
    }
  });
});
