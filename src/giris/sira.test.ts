import { expect, it } from "vitest";
import { siradakiEtkinlik } from "./sira";

const bos = { sunum: false, olculen: 0, pusulaBiten: 0, kurBasladi: false };
it("sıradaki etkinlik: sunum → 1 → 2 → 3; Pusula önce açılsa da Etkinlik 1 atlanmaz", () => {
  expect(siradakiEtkinlik(bos)).toBe(0);
  expect(siradakiEtkinlik({ ...bos, sunum: true })).toBe(1);
  expect(siradakiEtkinlik({ ...bos, pusulaBiten: 1 })).toBe(1);
  expect(siradakiEtkinlik({ ...bos, sunum: true, olculen: 2, pusulaBiten: 16 })).toBe(1);
  expect(siradakiEtkinlik({ ...bos, olculen: 3 })).toBe(2);
  expect(siradakiEtkinlik({ ...bos, olculen: 3, pusulaBiten: 1 })).toBe(3);
  expect(siradakiEtkinlik({ ...bos, kurBasladi: true })).toBe(3);
});
