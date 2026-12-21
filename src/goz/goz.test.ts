import { beforeEach, describe, expect, it, vi } from "vitest";
import { DOGRULAMA, KALIBRASYON, TUM_BOLGELER, payHesapla, payOrtala, sapmaBuyuk, sapmaHesapla, yogunluk, type Bolge } from "./hesap";
import { BOLGELER } from "../kur/secenekler";

const pay = (p: Partial<Record<Bolge, number>>, sitede: readonly Bolge[] = BOLGELER) => payHesapla(p, sitede)!;

describe("bölge payı", () => {
  it("sitenin bütün bölgelerini ve bölge dışını kapsar, toplamı 1'dir", () => {
    expect(new Set(TUM_BOLGELER)).toEqual(new Set([...BOLGELER, "dis"]));
    const p = pay({ menu: 3000, fiyat: 1000, dis: 1000 });
    expect(p).toMatchObject({ menu: 0.6, fiyat: 0.2, dis: 0.2, logo: 0 });
    expect(Object.values(p).reduce<number>((a, b) => a + b!, 0)).toBeCloseTo(1);
  });
  it("bakış yoksa uydurulmaz", () => {
    expect(payHesapla({}, BOLGELER)).toBeNull();
    expect(payOrtala([])).toBeNull();
  });
  it("ortalamada her kişi eşit ağırlıktadır, testi uzun süren baskın çıkmaz", () => {
    const uzun = pay({ menu: 90_000, logo: 10_000 }), kisa = pay({ menu: 100, logo: 900 });
    expect(payOrtala([uzun, kisa])!.paylar).toMatchObject({ menu: 0.5, logo: 0.5 });
  });
  it("sitede olmayan bölge 0 değil null'dur; ortalamaya yalnız onu gören kişiler girer", () => {
    const aramasiz = BOLGELER.filter((b) => b !== "arama" && b !== "kampanya"), bantsiz = BOLGELER.filter((b) => b !== "kampanya");
    const a = pay({ menu: 1000 }, aramasiz), b = pay({ menu: 600, arama: 400 }, bantsiz), c = pay({ menu: 800, dis: 200 }, bantsiz);
    expect(a).toMatchObject({ menu: 1, logo: 0, arama: null, kampanya: null });
    const o = payOrtala([a, b, c])!;
    expect(o.paylar.arama).toBeCloseTo(0.2); // 0,4 ve 0; a'nın sitesinde arama yok
    expect(o.paylar.menu).toBeCloseTo(0.8);
    expect(o.paylar.kampanya).toBeNull();
    expect(o.kisi).toMatchObject({ menu: 3, arama: 2, kampanya: 0, dis: 3 });
  });
});

describe("kalibrasyon", () => {
  it("9 nokta öğretir, başka noktalarda doğrular", () => {
    expect(KALIBRASYON).toHaveLength(9);
    for (const d of DOGRULAMA) expect(KALIBRASYON).not.toContainEqual(d);
  });
  it("sapma hedefe ortalama uzaklıktır, noktalar eşit ağırlıktadır", () => {
    expect(sapmaHesapla([
      { hedef: { x: 0, y: 0 }, tahminler: [{ x: 30, y: 40 }, { x: 30, y: 40 }, { x: 30, y: 40 }] },
      { hedef: { x: 100, y: 100 }, tahminler: [{ x: 100, y: 250 }] },
      { hedef: { x: 5, y: 5 }, tahminler: [] },
    ])).toBe(100);
    expect(sapmaHesapla([{ hedef: { x: 5, y: 5 }, tahminler: [] }])).toBeNull();
  });
  it("büyüklük ekrana göredir; ölçülemeyen sapma iyi sayılmaz", () => {
    expect([sapmaBuyuk(200, 1920), sapmaBuyuk(200, 1366), sapmaBuyuk(null, 1920)]).toEqual([false, true, true]);
  });
});

it("ısı haritası en uzun bakılan yerde en koyudur, uzakta boştur", () => {
  const { g, y, izgara } = yogunluk([{ x: 100, y: 100, ms: 900 }, { x: 700, y: 300, ms: 100 }], 800, 400, 60);
  const de = (px: number, py: number) => izgara[Math.floor(py / 8) * g + Math.floor(px / 8)]!;
  expect(izgara).toHaveLength(g * y);
  expect(de(100, 100)).toBeGreaterThan(0.95);
  expect(de(700, 300)).toBeCloseTo(0.11, 1);
  expect(de(400, 200)).toBe(0);
  expect(yogunluk([], 800, 400, 60).izgara.every((v) => v === 0)).toBe(true);
});

describe("kişi başına bir kez", () => {
  const ayar = { model: {}, en: 1920, boy: 1080 };
  it("izin ve ayar aynı adda hatırlanır, başka adda ve adsızda yok; vazgeçen ve kaydını silen unutulur", async () => {
    vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => {}, removeItem: () => {} });
    const { ayarSakla, izinVerdi, kisiOku, kisiUnut } = await import("./kisi");
    const { hepsiniSil } = await import("./kayit");
    ayarSakla("Işıl Ak", ayar); // izin yoksa ayar da tutulmaz
    expect(kisiOku("Işıl Ak")).toBeNull();
    izinVerdi("Işıl Ak", true);
    ayarSakla("Işıl Ak", ayar);
    expect(kisiOku("  ışıl  AK ")).toEqual({ ekran: true, ayar });
    izinVerdi("Işıl Ak", false); // son karar geçerli, ayar durur
    expect(kisiOku("Işıl Ak")).toEqual({ ekran: false, ayar });
    expect(kisiOku("Ada")).toBeNull();
    izinVerdi("  ", true);
    expect(kisiOku("")).toBeNull();
    kisiUnut("Işıl Ak");
    expect(kisiOku("Işıl Ak")).toBeNull();
    izinVerdi("Ada", true);
    hepsiniSil();
    expect(kisiOku("Ada")).toBeNull();
  });
});

describe("kayıt", () => {
  const depo = new Map<string, string>();
  beforeEach(() => {
    depo.clear();
    vi.resetModules();
    vi.stubGlobal("localStorage", { getItem: (a: string) => depo.get(a) ?? null, setItem: (a: string, d: string) => void depo.set(a, d) });
  });
  const ornek = { ad: "Ada", konu: "haber" as const, paylar: pay({ menu: 1 }), sapma: 80, yakalanan: 0.9, pencereDegisti: false };
  const saklanan = () => JSON.parse(depo.get("ibe-goz-v1")!) as { ad: string }[];

  it("yalnız payları saklar: kare ve bakış noktası depoya yazılmaz, silince ikisi de gider", async () => {
    const { kayitEkle, kayitSil, sahneleri } = await import("./kayit");
    const id = kayitEkle(ornek, [{ ad: "Öne çıkanlar", kaydirma: 0, en: 1, boy: 1, kare: {} as HTMLCanvasElement, noktalar: [{ x: 12345, y: 1, ms: 1 }] }]);
    expect(sahneleri(id)).toHaveLength(1);
    expect(depo.get("ibe-goz-v1")).not.toMatch(/12345|noktalar|kare/);
    kayitSil(id);
    expect(saklanan()).toEqual([]);
    expect(sahneleri(id)).toEqual([]);
  });
  it("aynı takma ad ayırt edilir, boş ad numara alır", async () => {
    const { kayitEkle } = await import("./kayit");
    for (const ad of ["Ada", " Ada ", "", "  "]) kayitEkle({ ...ornek, ad }, []);
    expect(saklanan().map((k) => k.ad)).toEqual(["Ada", "Ada 2", "Deneyen 3", "Deneyen 4"]);
  });
  it("arama ve kampanyadan önce saklanan kayıt açılır; iki bölge yok sayılır, 0 sayılmaz", async () => {
    const { arama: _a, kampanya: _k, ...paylar } = ornek.paylar;
    depo.set("ibe-goz-v1", JSON.stringify([{ ...ornek, id: "eski", zaman: 1, paylar }]));
    const { kayitEkle } = await import("./kayit");
    kayitEkle({ ...ornek, ad: "Ece" }, []);
    expect(JSON.parse(depo.get("ibe-goz-v1")!)).toMatchObject([{ id: "eski", ad: "Ada", paylar: { menu: 1, logo: 0, arama: null, kampanya: null } }, { ad: "Ece" }]);
  });
  it("başka sekmede silinen kayıt yeni kayıtla geri gelmez, bozuk kayıt atlanır", async () => {
    const { kayitEkle } = await import("./kayit");
    kayitEkle(ornek, []);
    depo.set("ibe-goz-v1", JSON.stringify([{ ad: "bozuk" }, null]));
    kayitEkle({ ...ornek, ad: "Ece" }, []);
    expect(saklanan().map((k) => k.ad)).toEqual(["Ece"]);
  });
});
