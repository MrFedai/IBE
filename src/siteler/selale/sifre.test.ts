import { expect, it } from "vitest";
import { sifreGecerli } from "./sifre";

it("kurallar birlikte sağlanabilir (çıkışsız form yok), biri eksikse geçmez", () => {
  for (const s of ["Pilav25!", "ÇORBA12#"]) expect(sifreGecerli(s), s).toBe(true);
  for (const s of ["", "Pi25!", "Pilav2!", "pilav25!", "Pilav25"]) expect(sifreGecerli(s), s).toBe(false);
});
