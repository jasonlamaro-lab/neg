/**
 * Part 21 — Vitest configuration.
 * Pure Node test environment (no DOM needed for these contract/formula tests).
 */
import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
  test: {
    environment: "node",
    globals: false,
    include: ["src/**/*.test.ts"],
    reporters: ["default"],
  },
});
