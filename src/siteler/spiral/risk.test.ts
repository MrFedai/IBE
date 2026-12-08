import { expect, it } from "vitest";
import { OZELLIKLER, gorusUygula, ilkProje, kararUygula, seviye, yuksekRiskler } from "./risk";

it("seviye sınırları: 40 altı düşük, 70 altı orta, üstü yüksek", () => {
  expect([39, 40, 69, 70].map(seviye)).toEqual(["dusuk", "orta", "orta", "yuksek"]);
});

it("her talebi tam kapsamla almak bütçeyi aşar ve yüksek risk doğurur", () => {
  const p = OZELLIKLER.reduce((x, o) => kararUygula(x, o, "tam"), ilkProje());
  expect(p.harcanan).toBeGreaterThan(p.butce);
  expect(yuksekRiskler(p)).toEqual(expect.arrayContaining(["butce", "zaman"]));
});

it("küçük kapsam yüksek risk doğurmaz", () => {
  const p = OZELLIKLER.reduce((x, o) => kararUygula(x, o, "kucuk"), ilkProje());
  expect(yuksekRiskler(p)).toEqual([]);
  expect(p.harcanan).toBeLessThan(p.butce);
});

it("ertelemek bedava değildir: memnuniyet riski yükselir", () => {
  const p = OZELLIKLER.reduce((x, o) => kararUygula(x, o, "ertele"), ilkProje());
  expect(p.harcanan).toBe(0);
  expect(yuksekRiskler(p)).toContain("memnuniyet");
});

it("müşteri görüşü memnuniyet riskini iki yönde değiştirir", () => {
  const p = ilkProje();
  expect(gorusUygula(p, "begendim").riskler.memnuniyet).toBeLessThan(p.riskler.memnuniyet);
  expect(gorusUygula(p, "begenmedim").riskler.memnuniyet).toBeGreaterThan(p.riskler.memnuniyet);
});
