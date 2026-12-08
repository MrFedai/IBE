import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { projelerEklentisi } from "./arac/projeler.ts";

export default defineConfig({
  base: "./", // dist/ herhangi bir alt klasörden de sunulabilsin
  plugins: [react(), tailwindcss(), projelerEklentisi(fileURLToPath(new URL("./public/projeler", import.meta.url)))],
  server: { port: 5180 },
  preview: { port: 5181 },
  test: { include: ["src/**/*.test.ts", "arac/**/*.test.ts"] },
});
