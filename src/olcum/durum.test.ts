import { describe, expect, it } from "vitest";
import { ilkDurum, indirge, onerilenSira, ozetle, sureMs, type Durum, type Eylem } from "./durum";

const oynat = (eylemler: Eylem[], d: Durum = ilkDurum()) => eylemler.reduce(indirge, d);

describe("görev saati", () => {
  it("duraklatılan süreyi saymaz", () => {
    const d = oynat([
      { tip: "gorevBaslat", id: "selale", simdi: 1000 },
      { tip: "duraklat", simdi: 4000 },
      { tip: "etkinlikBaslat", simdi: 60_000 },
    ]);
    expect(sureMs(d.olcumler.selale, 62_000)).toBe(5000);
  });

  it("başka tasarım başlayınca öncekini askıya alır, dönünce kaldığı yerden sürer", () => {
    const d = oynat([
      { tip: "gorevBaslat", id: "selale", simdi: 0 },
      { tip: "gorevBaslat", id: "cevik", simdi: 2000 },
    ]);
    expect(d.olcumler.selale.durum).toBe("askida");
    expect(sureMs(d.olcumler.selale, 9000)).toBe(2000);
    const e = oynat([{ tip: "gorevBaslat", id: "selale", simdi: 9000 }], d);
    expect(e.olcumler.cevik.durum).toBe("askida");
    expect(sureMs(e.olcumler.selale, 10_000)).toBe(3000);
  });

  it("duraklatılmışken başka göreve geçiş bekleme süresini eklemez", () => {
    const d = oynat([
      { tip: "gorevBaslat", id: "selale", simdi: 0 },
      { tip: "duraklat", simdi: 1000 },
      { tip: "gorevBaslat", id: "spiral", simdi: 50_000 },
    ]);
    expect(d.olcumler.selale.birikenMs).toBe(1000);
  });

  it("altıncı adım görevi bitirir; sonrası ölçüme girmez", () => {
    const d = oynat([
      { tip: "gorevBaslat", id: "cevik", simdi: 0 },
      { tip: "tik", id: "cevik", yanlis: true },
      { tip: "adim", id: "cevik", no: 6, simdi: 7000 },
      { tip: "tik", id: "cevik", yanlis: true },
      { tip: "hata", id: "cevik", neden: "geç" },
    ]);
    expect(d.olcumler.cevik).toMatchObject({ durum: "bitti", birikenMs: 7000, yanlisTiklama: 1, hatalar: [] });
    expect(d.aktif).toBeNull();
  });
});

describe("özet", () => {
  it("ölçüm yoksa her değer null, uydurma sıfır yok", () => {
    const o = ozetle([ilkDurum().olcumler.selale]);
    expect(o).toMatchObject({ deneyen: 0, sure: null, hata: null, memnuniyet: null, tamamlamaOrani: null });
  });

  it("bırakılan görev oranı düşürür, süre ortalamasına girmez", () => {
    const biten = oynat([
      { tip: "gorevBaslat", id: "selale", simdi: 0 },
      { tip: "adim", id: "selale", no: 6, simdi: 10_000 },
    ]).olcumler.selale;
    const birakilan = oynat([
      { tip: "gorevBaslat", id: "selale", simdi: 0 },
      { tip: "birak", id: "selale", simdi: 90_000 },
    ]).olcumler.selale;
    expect(ozetle([biten, birakilan])).toMatchObject({ deneyen: 2, tamamlayan: 1, tamamlamaOrani: 0.5, sure: 10_000 });
  });
});

describe("katılımcılar", () => {
  it("yeni katılımcı ölçümleri geçmişe taşır ve siteleri baştan kurar", () => {
    const d = oynat([
      { tip: "gorevBaslat", id: "cevik", simdi: 0 },
      { tip: "adim", id: "cevik", no: 6, simdi: 1000 },
      { tip: "yeniKatilimci", simdi: 2000 },
    ]);
    expect(d.gecmis).toHaveLength(1);
    expect(d.katilimciNo).toBe(2);
    expect(d.olcumler.cevik.durum).toBe("hazir");
    expect(d.kurulum.cevik).toBe(1);
  });

  it("proje boyutu yanıtı katılımcıyla geçmişe geçer, yenisine kalmaz", () => {
    const yanit = { kucuk: { yontem: "selale", gerekce: "" }, orta: { yontem: "spiral", gerekce: "" }, buyuk: { yontem: "cevik", gerekce: "değişir" } } as const;
    const d = oynat([
      { tip: "gorevBaslat", id: "cevik", simdi: 0 },
      { tip: "adim", id: "cevik", no: 6, simdi: 1000 },
      { tip: "boyut", yanit },
      { tip: "yeniKatilimci", simdi: 2000 },
    ]);
    expect(d.gecmis[0]!.boyut).toEqual(yanit);
    expect(d.boyut).toBeNull();
  });

  it("örnek siteleri ölçmeden yanıtlanan boyut sorusu da geçmişe geçer; Sıfırla yanıtı silmez", () => {
    const yanit = { kucuk: { yontem: "cevik", gerekce: "" }, orta: { yontem: "spiral", gerekce: "" }, buyuk: { yontem: "selale", gerekce: "" } } as const;
    expect(oynat([{ tip: "boyut", yanit }, { tip: "sifirla" }]).boyut).toEqual(yanit);
    const d = oynat([{ tip: "boyut", yanit }, { tip: "yeniKatilimci", simdi: 0 }]);
    expect(d.gecmis[0]!.boyut).toEqual(yanit);
    expect(d.boyut).toBeNull();
  });

  it("yeni katılımcıda yarım kalan görev bırakılmış sayılır, kaybolmaz", () => {
    const d = oynat([
      { tip: "gorevBaslat", id: "selale", simdi: 0 },
      { tip: "gorevBaslat", id: "cevik", simdi: 3000 },
      { tip: "adim", id: "cevik", no: 6, simdi: 4000 },
      { tip: "gorevBaslat", id: "spiral", simdi: 5000 },
      { tip: "yeniKatilimci", simdi: 7000 },
    ]);
    const { selale, spiral } = d.gecmis[0]!.olcumler;
    expect(selale.durum).toBe("birakildi");
    expect(selale.birikenMs).toBe(3000);
    expect(spiral.durum).toBe("birakildi");
    expect(spiral.birikenMs).toBe(2000);
  });

  it("sıra üç katılımcıda her tasarımı her konuma bir kez getirir", () => {
    const ilkler = [1, 2, 3].map((n) => onerilenSira(n)[0]);
    expect(new Set(ilkler).size).toBe(3);
    expect(onerilenSira(4)).toEqual(onerilenSira(1));
  });
});

describe("katılımcı kimliği", () => {
  const ada = { id: "ada-0000-1111", ad: "Ada Yıldız" };
  const ece = { id: "ece-0000-2222", ad: "Ece Kaya" };
  const bitir = (simdi: number): Eylem[] => [{ tip: "gorevBaslat", id: "selale", simdi }, { tip: "birak", id: "selale", simdi: simdi + 1000 }];

  it("ilk giriş ölçümsüz durumu yalnız adlandırır", () => {
    const d = oynat([{ tip: "kimlik", kimlik: ada, simdi: 0 }]);
    expect(d.kimlik).toEqual(ada);
    expect(d.katilimciNo).toBe(1);
    expect(d.gecmis).toEqual([]);
  });
  it("başka kişi girince öncekinin ölçümleri kendi adıyla geçmişe geçer; aynı kişi tekrar girince değişmez", () => {
    const d = oynat([{ tip: "kimlik", kimlik: ada, simdi: 0 }, ...bitir(10), { tip: "kimlik", kimlik: ada, simdi: 5000 }]);
    expect(d.gecmis).toEqual([]);
    const e = oynat([{ tip: "kimlik", kimlik: null, simdi: 6000 }, { tip: "kimlik", kimlik: ece, simdi: 7000 }], d);
    expect(e.gecmis).toHaveLength(1);
    expect(e.gecmis[0]!.kimlik).toEqual(ada);
    expect(e.gecmis[0]!.olcumler.selale.durum).toBe("birakildi");
    expect(e.kimlik).toEqual(ece);
    expect(e.olcumler.selale.durum).toBe("hazir");
  });
  it("geri dönen kişi kaldığı yerden sürer: kaydı bir kez sayılır, numaralar çakışmaz", () => {
    const boyut = { kucuk: { yontem: "selale", gerekce: "" }, orta: { yontem: "spiral", gerekce: "" }, buyuk: { yontem: "cevik", gerekce: "" } } as const;
    const d = oynat([{ tip: "kimlik", kimlik: ada, simdi: 0 }, ...bitir(10), { tip: "boyut", yanit: boyut }, { tip: "kimlik", kimlik: ece, simdi: 5000 }, ...bitir(6000), { tip: "kimlik", kimlik: ada, simdi: 9000 }]);
    expect(d).toMatchObject({ kimlik: ada, katilimciNo: 1, boyut, olcumler: { selale: { durum: "birakildi" } } });
    expect(d.gecmis.map((g) => [g.no, g.kimlik?.id])).toEqual([[2, ece.id]]);
    const e = oynat([{ tip: "kimlik", kimlik: { id: "can-0000-3333", ad: "Can Er" }, simdi: 9500 }], d);
    expect(e.katilimciNo).toBe(3);
    expect(e.gecmis.map((g) => g.no)).toEqual([2, 1]);
  });
  it("kişiyi silmek yalnız onun kayıtlarını siler", () => {
    const d = oynat([{ tip: "kimlik", kimlik: ada, simdi: 0 }, ...bitir(10), { tip: "kimlik", kimlik: ece, simdi: 5000 }, ...bitir(6000), { tip: "kisiSil", id: ada.id }]);
    expect(d.gecmis).toEqual([]);
    expect(d.kimlik).toEqual(ece);
    expect(d.olcumler.selale.durum).toBe("birakildi");
  });
});
