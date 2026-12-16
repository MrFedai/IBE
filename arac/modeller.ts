import { createReadStream, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";

const TURLER: Record<string, string> = { js: "text/javascript", wasm: "application/wasm", data: "application/octet-stream", binarypb: "application/octet-stream" };
const tur = (d: string) => TURLER[d.split(".").pop()!];

/** Göz takibinin model dosyalarını kendi adresimizden sunar (`mediapipe/face_mesh/`); depoya 16 MB kopyalanmaz. */
export function modellerEklentisi(klasor: string): Plugin {
  const YOL = "mediapipe/face_mesh";
  const dosyalar = () => readdirSync(klasor).filter(tur);
  return {
    name: "modeller",
    configureServer(s) {
      s.middlewares.use(`/${YOL}`, (istek, yanit, sonraki) => {
        const d = dosyalar().find((f) => `/${f}` === istek.url?.split("?")[0]);
        if (!d) return sonraki();
        yanit.setHeader("Content-Type", tur(d)!);
        createReadStream(join(klasor, d)).pipe(yanit);
      });
    },
    generateBundle() {
      for (const d of dosyalar()) this.emitFile({ type: "asset", fileName: `${YOL}/${d}`, source: readFileSync(join(klasor, d)) });
    },
  };
}
