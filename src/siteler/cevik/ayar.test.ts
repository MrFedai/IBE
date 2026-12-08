import { expect, it } from "vitest";
import { ILK_AYAR, SECENEKLER, ayniMi } from "./ayar";

it("her geri bildirim ilk tasarımda görünür bir şeyi değiştirir", () => {
  for (const s of SECENEKLER) expect(ayniMi(s.uygula(ILK_AYAR), ILK_AYAR), s.metin).toBe(false);
});

it("yazı en büyük boyutta durur", () => {
  const yazi = SECENEKLER.find((s) => s.id === "yazi")!;
  const uc = yazi.uygula(yazi.uygula(yazi.uygula(ILK_AYAR)));
  expect(uc.yazi).toBe(2);
  expect(ayniMi(yazi.uygula(uc), uc)).toBe(true);
});
