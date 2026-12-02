import { defineConfig, devices } from "@playwright/test";

// Browser tests of the generated site (`npm run generate` first): accessibility in every
// theme, the terminal, print layout, no-JS rendering and the machine-readable files.
const CI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "e2e",
  forbidOnly: CI,
  retries: CI ? 1 : 0,
  reporter: CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL: "http://127.0.0.1:4173", trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: { command: "node e2e/serve.ts", url: "http://127.0.0.1:4173", reuseExistingServer: !CI },
});
