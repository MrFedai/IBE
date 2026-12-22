import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ilkKur, indirgeKur, type KurDurum } from "../kur/durum";
import type { Aktarim, PaketTuru } from "./aktarim";
import { durumPaketi, durumParcasi, kodCoz, kodYaz, odaKodu, odaPaketi, teslimEkle, teslimleriOku, takimKimligi, type DurumPaketi } from "./paket";
import { ARALIK_MS, NABIZ_MS, Yayinci } from "./yayin";

/** Teslim etmiş bir takım + yeni başlamış ikincisi */
function oynanmis(): KurDurum {
  let d = indirgeKur(ilkKur(), { tip: "basla", yontem: "selale", ihtiyac: "renkkoru" });
  d = indirgeKur(d, { tip: "sec", secim: { durum: "yazi" } });
  for (const e of [{ tip: "devret" }, { tip: "testBaslat", simdi: 0, olculur: true }, { tip: "tik", yanlis: true }, { tip: "testBitir", simdi: 9000, bitti: true, kisi: "goz-1" }, { tip: "takimBitir", karsilastir: false }] as const) d = indirgeKur(d, e);
  return d;
}
const paket = (d: KurDurum, ek: Partial<DurumPaketi> = {}): DurumPaketi => ({
  v: 1, id: takimKimligi(), sira: 1, ...durumParcasi(d, 0), gorunum: { bolum: null, aranan: "" }, pencere: { en: 900, boy: 700 }, kaydirma: 0, bakis: null, tik: null, ...ek,
});

describe("oda kodu", () => {
  it("10 karakter, karışan harf yok, her seferinde farklı", () => {
    const kodlar = new Set(Array.from({ length: 200 }, odaKodu));
    expect(kodlar.size).toBe(200);
    for (const k of kodlar) expect(k).toMatch(/^[A-HJ-NP-Z2-9]{10}$/);
  });
  it("tireli, boşluklu, küçük harfle yazılanı tanır; eksik ya da yanlış harfi reddeder", () => {
    const k = odaKodu();
    expect(kodCoz(kodYaz(k).toLowerCase())).toBe(k);
    expect(kodCoz(` ${k.slice(0, 5)} ${k.slice(5)} `)).toBe(k);
    expect(kodCoz(k.slice(1))).toBeNull();
    expect(kodCoz("ABCDE-FGHJ0")).toBeNull();
  });
});

it("katılımdaki kod yeniden sorulmaz; Ayrıl'dan sonra ve bağlıyken kendiliğinden bağlanılmaz", async () => {
  const { bilinenKod } = await import("./Baglan");
  const kapali = { durum: "kapali", ayrildi: false } as const;
  expect(bilinenKod(kapali, "ABCDEFGHJK")).toBe("ABCDEFGHJK");
  expect(bilinenKod(kapali, null)).toBeNull();
  expect(bilinenKod(kapali, "bozuk")).toBeNull();
  expect(bilinenKod({ ...kapali, ayrildi: true }, "ABCDEFGHJK")).toBeNull();
  expect(bilinenKod({ ...kapali, durum: "kopuk" }, "ABCDEFGHJK")).toBeNull();
});

describe("paket", () => {
  it("bakış kaydı kimliği ve bilinmeyen alan gitmez; teslim eden takım gider", () => {
    const p = paket(oynanmis());
    expect(p.takimlar).toHaveLength(1);
    expect(JSON.stringify(p)).not.toContain("goz-1");
    const gelen = durumPaketi(JSON.parse(JSON.stringify({ ...p, ad: "Ayşe", takimlar: [{ ...p.takimlar[0], ad: "Ayşe" }] })));
    expect(gelen).not.toBeNull();
    expect(JSON.stringify(gelen)).not.toContain("Ayşe");
  });
  it("1 saatten uzun süren test de geçerli paket olur (süre 1 saatte kesilir), cihaz izleyiciden kopmaz", () => {
    let d = indirgeKur(ilkKur(), { tip: "basla", yontem: "selale", ihtiyac: "renkkoru" });
    for (const e of [{ tip: "devret" }, { tip: "testBaslat", simdi: 0, olculur: true }, { tip: "testBitir", simdi: 2 * 36e5, bitti: true }, { tip: "takimBitir", karsilastir: false }] as const) d = indirgeKur(d, e);
    const gelen = durumPaketi(JSON.parse(JSON.stringify(paket(d))));
    expect(gelen?.takimlar[0]?.teslim.sureMs).toBe(36e5);
  });
  it("bağlanmadan önce teslim edenler gönderilmez", () => {
    expect(durumParcasi(oynanmis(), 1).takimlar).toEqual([]);
  });
  it("şemaya uymayan paket atılır", () => {
    const p = paket(oynanmis());
    const bozuk: unknown[] = [
      null, "metin", { ...p, v: 2 }, { ...p, id: "Ayşe" }, { ...p, asama: "constructor" }, { ...p, yontem: "toString" },
      { ...p, secim: { ...p.secim, konu: "constructor" } }, { ...p, secim: { ...p.secim, fazla: 1 } }, { ...p, ihtiyac: "__proto__" },
      { ...p, gorunum: { bolum: "<img src=x onerror=alert(1)>", aranan: "" } }, { ...p, gorunum: { bolum: null, aranan: "x".repeat(41) } },
      { ...p, pencere: { en: 1e9, boy: 700 } }, { ...p, kaydirma: 2 }, { ...p, bakis: { i: 0, x: 0.5, y: Number.NaN } },
      { ...p, takimlar: Array(11).fill(p.takimlar[0]) }, { ...p, takimlar: [{ ...p.takimlar[0], turlar: [{ secim: p.secim, test: p.takimlar[0]!.teslim, geri: "<b>serbest</b>" }] }] },
    ];
    for (const b of bozuk) expect(durumPaketi(b), JSON.stringify(b)?.slice(0, 80)).toBeNull();
  });
  it("Dokunma alanı olmayan eski paket ve saklı teslim Sıkı sayılır; yeniden gelen aynı teslim çiftlenmez; açık menü geçer", () => {
    const p = paket(oynanmis());
    const eski = JSON.parse(JSON.stringify(p, (ad, x) => (ad === "dokunma" ? undefined : x)));
    const gelen = durumPaketi(eski)!;
    expect(gelen.secim).toEqual(p.secim);
    expect(gelen.takimlar).toEqual(p.takimlar);
    expect(durumPaketi({ ...eski, secim: { ...eski.secim, dokunma: "dev" } })).toBeNull();
    const sakli = teslimleriOku([{ anahtar: `${p.id}:${JSON.stringify(eski.takimlar[0])}`, ihtiyac: p.ihtiyac, takim: eski.takimlar[0] }]);
    expect(sakli).toHaveLength(1);
    expect(teslimEkle(sakli, gelen)).toBe(sakli);
    expect(teslimEkle(sakli, durumPaketi(JSON.parse(JSON.stringify(p)))!)).toBe(sakli);
    expect(gelen.gorunum).toEqual({ bolum: null, aranan: "" });
    expect(durumPaketi({ ...p, gorunum: { ...p.gorunum, menuAcik: true } })!.gorunum.menuAcik).toBe(true);
    expect(durumPaketi({ ...p, gorunum: { ...p.gorunum, menuAcik: "evet" } })).toBeNull();
  });
  it("oda paketi yalnız bilinen konu ve ihtiyaç", () => {
    expect(odaPaketi({ v: 1, konu: "yemek", ihtiyac: "acele" })).toEqual({ v: 1, konu: "yemek", ihtiyac: "acele" });
    expect(odaPaketi({ v: 1, konu: "hasOwnProperty", ihtiyac: "acele" })).toBeNull();
  });
  it("aynı teslim ikinci kez eklenmez; başka cihazınki eklenir; saklanan kayıt geri okunur", () => {
    const p = paket(oynanmis());
    let l = teslimEkle([], p);
    expect(teslimEkle(l, p)).toBe(l);
    l = teslimEkle(l, { ...p, id: takimKimligi() });
    expect(l).toHaveLength(2);
    expect(teslimleriOku(JSON.parse(JSON.stringify([...l, { anahtar: "x", ihtiyac: null, takim: { yontem: "valueOf" } }])))).toEqual(l);
  });
});

describe("yayıncı", () => {
  // Birim testi tarayıcısız: yayıncının okuduğu sayfa boş (yansıtılan alan yok)
  beforeEach(() => { vi.stubGlobal("window", globalThis); vi.stubGlobal("addEventListener", () => {}); vi.stubGlobal("innerWidth", 1280); vi.stubGlobal("innerHeight", 720); vi.stubGlobal("document", { addEventListener: () => {}, querySelector: () => null }); });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });
  /** Bellek içi aktarım: giden paketlerin zamanı */
  function sahte() {
    const giden: { t: number; tur: PaketTuru }[] = [];
    let durum: (b: boolean) => void = () => {};
    const aktarim: Aktarim = (_kod, _dinle, d) => { durum = d; return { gonder: (tur) => giden.push({ t: Date.now(), tur }), kapat: () => {} }; };
    return { giden, aktarim, bagla: (b: boolean) => durum(b) };
  }

  it("ne kadar değişirse değişsin saniyede en çok 5 paket; değişiklik yoksa 5 sn'de bir tam durum", () => {
    vi.useFakeTimers();
    const s = sahte();
    let d = ilkKur();
    const y = new Yayinci(s.aktarim, "ABCDEFGHJK", takimKimligi(), d, () => {}, () => {});
    s.bagla(true);
    for (let i = 0; i < 300; i++) { d = { ...d }; y.durum(d); y.bakis({ x: i, y: i }); vi.advanceTimersByTime(10); }
    for (const a of s.giden) expect(s.giden.filter((b) => b.t >= a.t && b.t < a.t + 1000).length).toBeLessThanOrEqual(5);
    const n = s.giden.length;
    expect(n).toBeGreaterThanOrEqual(3000 / ARALIK_MS - 1);
    vi.advanceTimersByTime(NABIZ_MS * 2);
    expect(s.giden.length - n).toBe(2);
    y.kapat();
  });

  it("bağlı değilken göndermez, bağlantı dönünce hemen tam durum; Ayrıl'dan sonra hiçbir şey gitmez", () => {
    vi.useFakeTimers();
    const s = sahte();
    const y = new Yayinci(s.aktarim, "ABCDEFGHJK", takimKimligi(), ilkKur(), () => {}, () => {});
    y.durum(ilkKur());
    expect(s.giden).toEqual([]);
    s.bagla(true);
    expect(s.giden.map((g) => g.tur)).toEqual(["durum"]);
    vi.advanceTimersByTime(1000);
    y.ayril();
    const n = s.giden.length;
    expect(s.giden.at(-1)!.tur).toBe("ayril");
    y.durum({ ...ilkKur() });
    vi.advanceTimersByTime(NABIZ_MS * 3);
    expect(s.giden.length).toBe(n);
  });
});
