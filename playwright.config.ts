import { defineConfig } from "@playwright/test";

// Sistemde kurulu Chrome kullanılır; ayrıca tarayıcı indirmek gerekmez.
export default defineConfig({
  testDir: "e2e",
  timeout: 45_000,
  fullyParallel: true,
  reporter: "list",
  use: { channel: "chrome", baseURL: "http://localhost:5180", viewport: { width: 1920, height: 1080 } },
  webServer: { command: "npm run dev", url: "http://localhost:5180", reuseExistingServer: true },
});
