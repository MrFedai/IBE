import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, it } from "vitest";
import { projeleriListele } from "./projeler";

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
