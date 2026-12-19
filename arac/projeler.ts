import { existsSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import type { Connect, Plugin } from "vite";

export interface Proje {
  /** Klasör adı; kişinin ya da grubun adı */
  klasor: string;
  /** Klasöre göre yollar; açılışta gösterilecek dosya başta */
  dosyalar: string[];
}

const ONCELIK = [/^index\.html$/i, /\.pdf$/i, /\.html?$/i, /\.(png|jpe?g|webp|gif|svg|mp4|webm)$/i];
const puan = (d: string) => { const i = ONCELIK.findIndex((k) => k.test(d)); return i < 0 ? ONCELIK.length : i; };

/** `projeler/<klasör>/…` ağacını okur. Kökteki dosyalar (rehber), gizli dosyalar ve node_modules atlanır. */
export function projeleriListele(kok: string): Proje[] {
  if (!existsSync(kok)) return [];
  const gez = (d: string): string[] =>
    readdirSync(d, { withFileTypes: true }).flatMap((g) => {
      if (g.name.startsWith(".") || g.name === "node_modules") return [];
      const yol = join(d, g.name);
      return g.isDirectory() ? gez(yol) : g.isFile() ? [yol] : []; // sembolik bağlar izlenmez
    });
  return readdirSync(kok, { withFileTypes: true })
    .filter((g) => g.isDirectory() && !g.name.startsWith("."))
    .map((g) => ({
      klasor: g.name,
      dosyalar: gez(join(kok, g.name))
        .map((y) => relative(join(kok, g.name), y).split(sep).join("/"))
        .sort((a, b) => puan(a) - puan(b) || a.localeCompare(b, "tr")),
    }))
    .filter((p) => p.dosyalar.length > 0)
    .sort((a, b) => a.klasor.localeCompare(b.klasor, "tr"));
}

/** Eklenen proje yeni sekmede de laboratuvarın ölçümlerine erişemesin diye sunucunun verdiği başlık. */
export const YALITIM = "sandbox allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox";

/** Laboratuvarın kendi sayfası dışındaki her adres yalıtılır (aynı dosyaya /public ve /@fs ile de ulaşılır). PDF hariç: tarayıcının görüntüleyicisi yalıtımda açılmaz. */
export const yalitilir = (url: string) => !/^\/(index\.html)?$|\.pdf$/i.test(url.split(/[?#]/)[0]!);

const yalit: Connect.NextHandleFunction = (istek, yanit, sonraki) => {
  if (yalitilir(istek.url ?? "")) yanit.setHeader("Content-Security-Policy", YALITIM);
  sonraki();
};

/** Statik barındırmada (Netlify `_headers`) aynı yalıtım: projelerdeki her dosya, PDF hariç. Ad Türkçe harf içerirse kodlanmış yol da yazılır. */
export function netlifyBasliklari(projeler: Proje[]): string {
  const yollar = projeler.flatMap((p) => p.dosyalar.map((d) => `/projeler/${p.klasor}/${d}`)).filter(yalitilir);
  return yollar
    .flatMap((y) => [...new Set([y, encodeURI(y)])])
    .map((y) => `${y}\n  Content-Security-Policy: ${YALITIM}\n`)
    .join("");
}

/** Listeyi `virtual:projeler` modülü olarak verir; klasör değişince sayfa tazelenir. */
export function projelerEklentisi(kok: string): Plugin {
  const AD = "virtual:projeler";
  return {
    name: "projeler",
    resolveId: (id) => (id === AD ? `\0${AD}` : undefined),
    load: (id) => (id === `\0${AD}` ? `export default ${JSON.stringify(projeleriListele(kok))}` : undefined),
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "_headers", source: netlifyBasliklari(projeleriListele(kok)) });
    },
    configurePreviewServer(s) { s.middlewares.use(yalit); },
    configureServer(s) {
      s.middlewares.use(yalit);
      s.watcher.on("all", (olay, yol) => {
        if (!yol.startsWith(kok + sep) || olay === "change") return;
        const m = s.moduleGraph.getModuleById(`\0${AD}`);
        if (m) s.moduleGraph.invalidateModule(m);
        s.ws.send({ type: "full-reload" });
      });
    },
  };
}
