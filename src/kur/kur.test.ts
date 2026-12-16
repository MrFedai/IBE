import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ilkKur, indirgeKur, type KurDurum, type KurEylem } from "./durum";
import { ModulerSite, oneCikanlar } from "./ModulerSite";
import { BOLGELER, KONULAR, METIN, RENKLER, YAZILAR, YERLESIMLER, kimlikler, type Konu } from "./secenekler";

const oynat = (eylemler: KurEylem[], d: KurDurum = ilkKur()) => eylemler.reduce(indirgeKur, d);
const devret: KurEylem[] = [{ tip: "sec", secim: { konu: "yemek", renk: "mor" } }, { tip: "devret" }];

describe("modüler site", () => {
  for (const konu of kimlikler(KONULAR))
    for (const yerlesim of kimlikler(YERLESIMLER))
      it(`${konu} · ${yerlesim}: çizilir ve aynı bölgeleri taşır`, () => {
        const html = renderToStaticMarkup(createElement(ModulerSite, { secim: { konu, yerlesim, yazi: "duz", renk: "mavi" } }));
        expect(html).toContain(KONULAR[konu].site);
        expect(html).toContain(`data-yerlesim="${yerlesim}"`);
        expect(new Set([...html.matchAll(/data-bolge="([^"]+)"/g)].map((m) => m[1]))).toEqual(new Set(BOLGELER));
      });

  it("her konuda görevin hedefi tektir, açılışta görünmez ve bölümünün en ucuzudur", () => {
    const tutar = (f: string) => (f === "Ücretsiz" ? 0 : Number(f.replace(/\D/g, "")) || Infinity);
    for (const k of Object.values(KONULAR) as Konu[]) {
      const adlar = k.bolumler.flatMap((b) => b.ogeler.map((o) => o.ad));
      expect(new Set(adlar).size).toBe(adlar.length);
      expect(oneCikanlar(k).map((o) => o.ad)).not.toContain(k.hedef);
      expect(oneCikanlar(k)).toHaveLength(3);
      const bolum = k.bolumler.find((b) => b.ogeler.some((o) => o.ad === k.hedef))!;
      const hedef = tutar(bolum.ogeler.find((o) => o.ad === k.hedef)!.fiyat);
      expect(bolum.ogeler.filter((o) => tutar(o.fiyat) <= hedef)).toHaveLength(1);
    }
  });

  it("en az 3 yazı tipi, 5 renk, 3 yerleşim; her renk okunur karşıtlıkta", () => {
    expect([YAZILAR, RENKLER, YERLESIMLER].map((s) => Object.keys(s).length)).toEqual([4, 5, 3]);
    const isik = (h: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
    };
    const oran = (a: string, b: string) => { const [x, y] = [isik(a), isik(b)].sort((m, n) => n - m); return (x! + 0.05) / (y! + 0.05); };
    for (const { ana, acik } of Object.values(RENKLER))
      for (const [m, z] of [["#ffffff", ana], [ana, acik], [METIN.ana, acik], [METIN.soluk, acik], [METIN.soluk, "#ffffff"]] as const)
        expect(oran(m, z), `${m} / ${z}`).toBeGreaterThanOrEqual(4.5);
  });
});

describe("kur → devret → test → düzelt", () => {
  it("süre ve yanlış tıklama yalnız test sürerken işler", () => {
    const d = oynat([{ tip: "tik", yanlis: true }, ...devret, { tip: "testBaslat", simdi: 1000, olculur: true }, { tip: "tik", yanlis: true }, { tip: "tik", yanlis: false }, { tip: "testBitir", simdi: 8000, bitti: true }, { tip: "tik", yanlis: true }]);
    expect(d).toMatchObject({ asama: "sonuc", suren: null, test: { bitti: true, sureMs: 7000, yanlis: 1 } });
  });

  it("düzeltme önceki seçimi saklar, konuyu değiştirmez ve bir kezdir", () => {
    const d = oynat([...devret, { tip: "testBaslat", simdi: 0, olculur: true }, { tip: "testBitir", simdi: 10, bitti: true }, { tip: "duzelt" }, { tip: "sec", secim: { konu: "haber", renk: "yesil" } }, { tip: "duzeltmeBitir" }, { tip: "duzelt" }, { tip: "sec", secim: { renk: "kirmizi" } }]);
    expect(d.asama).toBe("karsilastir");
    expect(d.ilk).toMatchObject({ konu: "yemek", renk: "mor" });
    expect(d.secim).toMatchObject({ konu: "yemek", renk: "yesil" });
  });

  it("telefonda ölçüm uydurulmaz", () => {
    const d = oynat([...devret, { tip: "testBaslat", simdi: 0, olculur: false }, { tip: "tik", yanlis: true }, { tip: "testBitir", simdi: 10, bitti: true }]);
    expect(d.test).toEqual({ bitti: true, sureMs: null, yanlis: null });
  });

  it("yarıda kalan test sayılmaz, devretme adımına döner", () => {
    expect(oynat([...devret, { tip: "testBaslat", simdi: 0, olculur: true }, { tip: "testIptal" }])).toMatchObject({ asama: "devret", test: null, suren: null, yarim: true });
  });
});
