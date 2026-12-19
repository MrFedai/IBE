import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, it } from "vitest";
import { netlifyBasliklari, projeleriListele, yalitilir } from "./projeler";

let kok: string;
const yaz = (yol: string) => { mkdirSync(join(kok, yol, ".."), { recursive: true }); writeFileSync(join(kok, yol), "x"); };
beforeEach(() => { kok = mkdtempSync(join(tmpdir(), "projeler-")); });
afterEach(() => rmSync(kok, { recursive: true }));

it("klasör başına proje; açılacak dosya başta; rehber, gizli ve boş klasör yok", () => {
  ["OKU.md", "zeynep/not.txt", "zeynep/sunum.pdf", "ali/css/stil.css", "ali/index.html", "ali/.gizli", "ali/node_modules/a/b.js"].forEach(yaz);
  mkdirSync(join(kok, "bos"));
  expect(projeleriListele(kok)).toEqual([
    { klasor: "ali", dosyalar: ["index.html", "css/stil.css"] },
    { klasor: "zeynep", dosyalar: ["sunum.pdf", "not.txt"] },
  ]);
});

it("klasör hiç yoksa boş liste", () => expect(projeleriListele(join(kok, "yok"))).toEqual([]));

it("laboratuvarın kendi sayfası ve PDF dışında her adres yalıtılır", () => {
  for (const u of ["/", "/?x=1", "/index.html", "/projeler/ali/sunum.pdf"]) expect(yalitilir(u), u).toBe(false);
  for (const u of ["/projeler/ali/index.html", "/projeler/ali/index.html?.pdf", "/public/projeler/ali/index.html", "/@fs/x/index.html", "//index.html", "/projeler/ali/a.svg"]) expect(yalitilir(u), u).toBe(true);
});

it("Netlify başlıkları: PDF dışındaki her proje dosyası yalıtılır, Türkçe ad iki biçimde", () => {
  const b = netlifyBasliklari([{ klasor: "tasarım", dosyalar: ["index.html", "sunum.pdf"] }]);
  expect(b).toContain("/projeler/tasarım/index.html\n  Content-Security-Policy: sandbox");
  expect(b).toContain("/projeler/tasar%C4%B1m/index.html\n");
  expect(b).not.toContain("sunum.pdf");
  expect(netlifyBasliklari([])).toBe("");
});
