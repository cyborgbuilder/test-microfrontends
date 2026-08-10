import { defineConfig, devices } from "@playwright/test";

const packageManagerCommand =
  process.platform === "win32" ? "pnpm.cmd dev" : "pnpm dev";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://localhost:3024",
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    }
  ],
  webServer: {
    command: packageManagerCommand,
    env: {
      MFE_DEBUG: "1",
      NEXT_TELEMETRY_DISABLED: "1"
    },
    url: "http://localhost:3024",
    reuseExistingServer: !process.env.CI,
    timeout: 180_000
  }
});
