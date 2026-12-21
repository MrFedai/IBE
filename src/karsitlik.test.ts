import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/** Kabuk tokenları (index.css) iki temada okunur karşıtlıkta. Saydam zeminler üstünde durdukları yüzeyle karıştırılır. */
const css = readFileSync(new URL("./index.css", import.meta.url), "utf8");
const oku = (secici: string) => {
  const govde = css.split(`${secici} {`)[1]!.split("}")[0]!;
  return Object.fromEntries([...govde.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1]!, m[2]!])) as Record<string, string>;
};
type Rgb = number[];
const rgb = (h: string): Rgb => { expect(h).toMatch(/^#[0-9a-f]{6}$/); return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const kar = (a: Rgb, b: Rgb, oran: number) => a.map((x, i) => x * oran + b[i]! * (1 - oran));
const isik = (c: Rgb) => { const [r, g, b] = c.map((x) => x / 255).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!; };
const oran = (a: Rgb, b: Rgb) => { const [x, y] = [isik(a), isik(b)].sort((m, n) => n - m); return (x! + 0.05) / (y! + 0.05); };

describe.each([["koyu", ":root"], ["açık", ':root[data-theme="light"]']])("%s tema", (_, secici) => {
  const t = oku(secici);
  const c = (ad: string) => rgb(t[ad]!);
  const yuzeyler = ["bg", "surface", "surface2"] as const;
  const yuzde = (ad: string) => parseFloat(t[ad]!.match(/([\d.]+)%/)![1]!) / 100;

  it.each(["text", "muted", "primary-ink", "pos", "neg", "warn"])("%s üç yüzeyde ≥ 4.5", (m) => {
    for (const y of yuzeyler) expect(oran(c(m), c(y)), y).toBeGreaterThanOrEqual(4.5);
  });
  it("dolu düğme (üstüne gelinince de) ve seçili zeminin yazısı ≥ 4.5", () => {
    expect(oran(c("primary-ust"), c("primary"))).toBeGreaterThanOrEqual(4.5);
    expect(oran(c("primary-ust"), kar(c("primary"), c("bg"), 0.86))).toBeGreaterThanOrEqual(4.5);
    for (const y of yuzeyler) for (const m of ["text", "primary-ink"]) expect(oran(c(m), kar(c("vurgu"), c(y), yuzde("primary-soft"))), `${m} / ${y}`).toBeGreaterThanOrEqual(4.5);
  });
  it("yöntem zemininde yazı ≥ 4.5, simge ≥ 3", () => {
    for (const y of ["selale", "spiral", "cevik"]) {
      for (const m of ["text", "muted"]) expect(oran(c(m), kar(c(y), c("surface"), yuzde("yontem-oran"))), `${m} / ${y}`).toBeGreaterThanOrEqual(4.5);
      expect(oran([255, 255, 255], c(y)), y).toBeGreaterThanOrEqual(3);
    }
  });
  it("odak halkası sayfa ve kart zemininde ≥ 3", () => {
    for (const y of ["bg", "surface"]) expect(oran(c("odak"), c(y)), y).toBeGreaterThanOrEqual(3);
  });
});
