import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { modellerEklentisi } from "./arac/modeller.ts";
import { projelerEklentisi } from "./arac/projeler.ts";

export default defineConfig({
  base: "./", // dist/ herhangi bir alt klasörden de sunulabilsin
  plugins: [
    react(),
    tailwindcss(),
    projelerEklentisi(fileURLToPath(new URL("./public/projeler", import.meta.url))),
    modellerEklentisi(fileURLToPath(new URL("./node_modules/webgazer/dist/mediapipe/face_mesh", import.meta.url))),
  ],
  optimizeDeps: { include: ["webgazer/dist/webgazer.commonjs2.js"] }, // ilk kullanımda hazırlanırsa sayfa yenilenir, test yarıda kalır
  build: { chunkSizeWarningLimit: 2000 }, // göz takibi ~1,9 MB; ayrı parça, yalnız izin verilince yüklenir
  server: { port: 5180 },
  preview: { port: 5181 },
  test: { include: ["src/**/*.test.ts", "arac/**/*.test.ts"] },
});
