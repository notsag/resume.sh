import { defineConfig } from "vitest/config";

// Unit tests of the pure helpers in shared/ (dates, rich text, resume exports).
export default defineConfig({
  test: { include: ["test/**/*.test.ts"], environment: "node" },
});
