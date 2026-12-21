import { defineConfig } from "@playwright/test";

/** Katılım bir kez: testler girişli başlar (giriş ekranının kendi testi bunu boşaltır, e2e/katilim.spec.ts). */
const KATILIMCI = { id: "e2e-katilimci-0001", ad: "Ayla", soyad: "Örnek", oda: null, giris: 1 };
export const GIRISLI = {
  cookies: [],
  origins: [{ origin: "http://localhost:5180", localStorage: [
    { name: "ibe-katilimci-v1", value: JSON.stringify(KATILIMCI) },
    { name: "ibe-katilimcilar-v1", value: JSON.stringify([KATILIMCI]) },
  ] }],
};

// Sistemde kurulu Chrome kullanılır; ayrıca tarayıcı indirmek gerekmez.
export default defineConfig({
  testDir: "e2e",
  timeout: 45_000,
  fullyParallel: true,
  reporter: "list",
  use: { channel: "chrome", baseURL: "http://localhost:5180", viewport: { width: 1920, height: 1080 }, storageState: GIRISLI },
  webServer: { command: "npm run dev", url: "http://localhost:5180", reuseExistingServer: true },
});
