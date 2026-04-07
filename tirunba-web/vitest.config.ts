import path from "node:path";
import { defineConfig } from "vitest/config";

/**
 * Coverage gate applies only to these modules — pure logic, easy to keep ≥80%.
 * Expand this list as more areas get unit tests.
 */
const COVERED_LIB_FILES = [
  "src/lib/blog-filter-utils.ts",
  "src/lib/shop-product-utils.ts",
  "src/lib/news-filter-utils.ts",
  "src/lib/news-hub-tabs.ts",
  "src/lib/service-nav-active.ts",
];

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary", "html"],
      include: COVERED_LIB_FILES,
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 75,
        statements: 80,
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
