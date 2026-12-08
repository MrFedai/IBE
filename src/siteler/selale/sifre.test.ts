import { expect, it } from "vitest";
import { SIFRE_KURALLARI, acikKuralSayisi, sifreGecerli } from "./sifre";

it("kurallar birlikte sağlanabilir (çıkışsız form yok)", () => {
  expect(sifreGecerli("Pilav25!")).toBe(true);
  expect(sifreGecerli("ÇORBA12#")).toBe(true);
});

it("her kural sağlandığında bir yenisi açılır, hepsi birden görünmez", () => {
  expect(acikKuralSayisi("", 1)).toBe(1);
  expect(acikKuralSayisi("abcdef", 1)).toBe(2);
  expect(acikKuralSayisi("abcd12", 2)).toBe(3);
  expect(acikKuralSayisi("Pilav25!", 1)).toBe(SIFRE_KURALLARI.length);
});

it("açılmış kural silinince gizlenmez", () => {
  expect(acikKuralSayisi("", 4)).toBe(4);
});
