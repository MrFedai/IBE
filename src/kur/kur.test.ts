import { Fragment, createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ilkKur, indirgeKur, yukleKur, type KurDurum, type KurEylem } from "./durum";
import { ModulerSite, ara, oneCikanlar } from "./ModulerSite";
import { BANT, BOLGELER, KONULAR, METIN, MODULLER, RENKLER, YAZILAR, bolgeleri, kimlikler, type Konu, type Moduller, type Secim } from "./secenekler";

const oynat = (eylemler: KurEylem[], d: KurDurum = ilkKur()) => eylemler.reduce(indirgeKur, d);
const devret: KurEylem[] = [{ tip: "sec", secim: { konu: "yemek", renk: "mor" } }, { tip: "devret" }];

/** Yedi modülün bütün birleşimleri (972) */
const birlesimler = kimlikler(MODULLER).reduce<Partial<Moduller>[]>(
  (liste, m) => liste.flatMap((s) => kimlikler(MODULLER[m].secenekler).map((k) => ({ ...s, [m]: k }))), [{}]) as Moduller[];
const ciz = (secim: Secim) => renderToStaticMarkup(createElement(ModulerSite, { secim }));

describe("modüler site", () => {
  it.each(kimlikler(KONULAR))("%s: her modül birleşimi çizilir ve yalnız kendi bölgelerini taşır", (konu) => {
    expect(birlesimler).toHaveLength(972);
    for (const m of birlesimler) {
      const secim: Secim = { konu, yazi: "duz", renk: "mavi", ...m };
      const html = ciz(secim);
      const beklenen = new Set<string>(BOLGELER);
      if (m.tanitim === "yok") beklenen.delete("tanitim");
      if (m.arama === "yok") beklenen.delete("arama");
      if (m.kampanya === "yok") beklenen.delete("kampanya");
      if (m.kart === "yazi") beklenen.delete("gorsel");
      const ad = JSON.stringify(m);
      expect(new Set([...html.matchAll(/data-bolge="([^"]+)"/g)].map((e) => e[1])), ad).toEqual(beklenen);
      expect(new Set<string>(bolgeleri(secim)), ad).toEqual(beklenen);
      for (const d of ["menu", "tanitim", "duzen", "kart", "dugme"] as const) expect(html).toContain(`data-${d}="${m[d]}"`);
    }
  });

  it("simgeli menüde ve düğmede yazı yoktur, erişilebilir ad vardır", () => {
    const html = ciz({ ...ilkKur().secim, menu: "simge", dugme: "simge" });
    const dugmeler = [...html.matchAll(/<button([^>]*)>(.*?)<\/button>/g)];
    expect(dugmeler).toHaveLength(7);
    for (const [, oz, ic] of dugmeler) {
      expect(oz).toMatch(/aria-label="[^"]+"/);
      expect(ic!.replace(/<[^>]+>/g, "")).toBe("");
    }
  });

  it("arama öğeleri ada göre süzer; büyük harf ve Türkçe harf fark etmez", () => {
    const adlar = (s: string) => ara(KONULAR.eticaret, s).map((o) => o.ad);
    expect(adlar("AYAKKABI")).toEqual(["Koşu ayakkabısı", "Bez ayakkabı"]);
    expect(adlar(" ayakkabi ")).toEqual(adlar("AYAKKABI"));
    expect(adlar("İ")).toContain("Pamuklu tişört");
    expect(adlar("file yüzey")).toEqual([]); // açıklamada geçer, adda geçmez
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

  it("60 öğenin ve 5 tanıtımın kendi çizimi vardır, hiçbiri tekrar etmez ya da tema renginden beslenmez", () => {
    const konular = Object.values(KONULAR) as Konu[];
    const ogeler = konular.flatMap((k) => k.bolumler.flatMap((b) => b.ogeler));
    expect(ogeler).toHaveLength(60);
    const cizimler = [...ogeler.map((o) => o.cizim), ...konular.map((k) => k.resim)].map((c) => renderToStaticMarkup(createElement(Fragment, null, c.ciz)));
    for (const c of cizimler) {
      expect(c).toMatch(/<(path|circle|rect)/);
      expect(c).not.toMatch(/var\(--|currentColor|<image|href=/);
      expect(new Set(c.match(/#[0-9a-f]{3,6}\b/gi)).size, c.slice(0, 80)).toBeGreaterThanOrEqual(3);
    }
    expect(new Set(cizimler).size).toBe(65);
  });

  it("4 yazı tipi, 5 renk; her renk ve kampanya bandı okunur karşıtlıkta", () => {
    expect([YAZILAR, RENKLER].map((s) => Object.keys(s).length)).toEqual([4, 5]);
    const isik = (h: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
    };
    const oran = (a: string, b: string) => { const [x, y] = [isik(a), isik(b)].sort((m, n) => n - m); return (x! + 0.05) / (y! + 0.05); };
    for (const { ana, acik } of Object.values(RENKLER))
      for (const [m, z] of [["#ffffff", ana], [ana, acik], [METIN.ana, acik], [METIN.soluk, acik], [METIN.soluk, "#ffffff"]] as const)
        expect(oran(m, z), `${m} / ${z}`).toBeGreaterThanOrEqual(4.5);
    expect(oran(METIN.ana, BANT)).toBeGreaterThanOrEqual(4.5);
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

describe("saklı eski seçim", () => {
  const depo = new Map<string, string>();
  beforeEach(() => {
    depo.clear();
    vi.stubGlobal("localStorage", { getItem: (a: string) => depo.get(a) ?? null });
  });
  const sakla = (d: object) => depo.set("ibe-kur-v1", JSON.stringify(d));
  const eski = (yerlesim: string) => ({ konu: "haber", yazi: "tirnakli", renk: "mor", yerlesim });

  it("üç eski yerleşim modül karşılığıyla açılır, test sonucu korunur", () => {
    const test = { bitti: true, sureMs: 4200, yanlis: 2, kisi: null };
    sakla({ asama: "duzelt", secim: eski("yan"), ilk: eski("akis"), test, suren: null, yarim: false });
    expect(yukleKur()).toEqual({
      asama: "duzelt", test, suren: null, yarim: false,
      secim: { konu: "haber", yazi: "tirnakli", renk: "mor", menu: "yan", tanitim: "ince", duzen: "liste", kart: "kucuk", dugme: "dolu", arama: "yok", kampanya: "yok" },
      ilk: { konu: "haber", yazi: "tirnakli", renk: "mor", menu: "ust", tanitim: "ince", duzen: "tek", kart: "buyuk", dugme: "dolu", arama: "yok", kampanya: "yok" },
    });
    sakla({ asama: "kur", secim: eski("vitrin"), ilk: null, test: null, suren: null, yarim: false });
    expect(yukleKur().secim).toMatchObject({ menu: "ust", tanitim: "buyuk", duzen: "izgara" });
  });
  it("yeni seçim olduğu gibi, bozuk seçim baştan açılır", () => {
    const d = { ...ilkKur(), secim: { ...ilkKur().secim, menu: "simge", arama: "var" } };
    sakla(d);
    expect(yukleKur()).toEqual(d);
    for (const bozuk of [eski("yok-boyle"), { ...d.secim, kart: "dev" }]) {
      sakla({ ...d, secim: bozuk });
      expect(yukleKur()).toEqual(ilkKur());
    }
  });
});
