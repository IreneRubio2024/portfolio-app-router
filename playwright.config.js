import { defineConfig, devices } from "@playwright/test";

// Overridable so a port squatted by another project's leftover dev server
// doesn't block a local test run.
const PORT = process.env.PLAYWRIGHT_PORT || 3000;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: "html",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile-chromium",
      use: { ...devices["Pixel 7"] },
    },
  ],
  webServer: {
    // Not "npm run dev": that script also opens a Chrome window, which we
    // don't want when Playwright is spinning the server up/down for tests.
    // Calling the local binary directly (not via npx) avoids an npx/node
    // version-resolution quirk seen in this environment.
    command: `node_modules/.bin/next dev --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60 * 1000,
  },
});
