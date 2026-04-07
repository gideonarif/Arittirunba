import { describe, expect, it } from "vitest";
import { isNewsHubTabId, NEWS_HUB_TAB_IDS, normalizeNewsHubTab } from "@/lib/news-hub-tabs";

describe("NEWS_HUB_TAB_IDS", () => {
  it("includes expected ids", () => {
    expect(NEWS_HUB_TAB_IDS).toContain("All");
    expect(NEWS_HUB_TAB_IDS).toContain("Video");
  });
});

describe("isNewsHubTabId", () => {
  it("narrows type for valid tabs", () => {
    expect(isNewsHubTabId("Articles")).toBe(true);
    expect(isNewsHubTabId("nope")).toBe(false);
    expect(isNewsHubTabId(null)).toBe(false);
    expect(isNewsHubTabId(undefined)).toBe(false);
  });
});

describe("normalizeNewsHubTab", () => {
  it("returns All when missing or invalid", () => {
    expect(normalizeNewsHubTab(new URLSearchParams())).toBe("All");
    expect(normalizeNewsHubTab(new URLSearchParams("tab=bad"))).toBe("All");
  });

  it("returns valid tab param", () => {
    expect(normalizeNewsHubTab(new URLSearchParams("tab=Live"))).toBe("Live");
  });
});
