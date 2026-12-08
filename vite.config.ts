import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "./", // dist/ herhangi bir alt klasörden de sunulabilsin
  plugins: [react(), tailwindcss()],
  server: { port: 5180 },
  preview: { port: 5181 },
  test: { include: ["src/**/*.test.ts"] },
});
