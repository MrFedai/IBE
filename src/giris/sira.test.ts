import { expect, it } from "vitest";
import { siradakiEtkinlik } from "./sira";

const bos = { sunum: false, pusulaBiten: 0, kurBasladi: false };
it("sıradaki etkinlik: sunum → 1 Pusula → 2 Yöntemi sen uygula", () => {
  expect(siradakiEtkinlik(bos)).toBe(0);
  expect(siradakiEtkinlik({ ...bos, sunum: true })).toBe(1);
  expect(siradakiEtkinlik({ ...bos, sunum: true, pusulaBiten: 1 })).toBe(2);
  expect(siradakiEtkinlik({ ...bos, pusulaBiten: 16 })).toBe(2);
  expect(siradakiEtkinlik({ ...bos, kurBasladi: true })).toBe(2);
});
