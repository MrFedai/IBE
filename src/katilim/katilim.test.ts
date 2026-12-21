import { beforeEach, describe, expect, it, vi } from "vitest";

const depo = new Map<string, string>();
beforeEach(() => {
  depo.clear();
  vi.resetModules();
  vi.stubGlobal("localStorage", { getItem: (a: string) => depo.get(a) ?? null, setItem: (a: string, d: string) => void depo.set(a, d), removeItem: (a: string) => void depo.delete(a) });
});

describe("kimlik", () => {
  it("ad ve soyad denetlenir", async () => {
    const { adHatasi } = await import("./kimlik");
    expect(adHatasi("  ", "Ad")).toBe("Ad boş kalamaz.");
    expect(adHatasi("A", "Ad")).toMatch(/en az iki/);
    expect(adHatasi("Ayşe Nur", "Ad")).toBeNull();
    expect(adHatasi("<script>", "Soyad")).toMatch(/yalnız harf/);
  });
  it("aynı adlı iki giriş ayrı kimlik alır, listede ayırt edilir; çıkış dizini silmez", async () => {
    const { girisYap, cikisYap, gorunenAd, etkinKatilimci } = await import("./kimlik");
    const a = girisYap(" Ali ", "Veli", null);
    cikisYap();
    expect(etkinKatilimci()).toBeNull();
    const b = girisYap("Ali", "Veli", "ABCDEFGHJK");
    expect(a.id).not.toBe(b.id);
    expect(a.ad).toBe("Ali");
    const dizin = JSON.parse(depo.get("ibe-katilimcilar-v1")!);
    expect(dizin).toHaveLength(2);
    expect(gorunenAd(b, dizin)).toBe(`Ali Veli · #${b.id.slice(0, 4)}`);
    expect(JSON.parse(depo.get("ibe-katilimci-v1")!).id).toBe(b.id);
  });
  it("sunumu açmak kişiye yazılır; başka kişi girince baştan", async () => {
    const { girisYap, sunumAcildi, etkinKatilimci } = await import("./kimlik");
    sunumAcildi(); // girişsiz: iz bırakmaz
    expect(depo.size).toBe(0);
    const a = girisYap("Ali", "Veli", null);
    sunumAcildi();
    expect(etkinKatilimci()).toEqual({ ...a, sunum: true });
    expect(JSON.parse(depo.get("ibe-katilimci-v1")!).sunum).toBe(true);
    expect(girisYap("Can", "Er", null).sunum).toBeUndefined();
  });
  it("giriş sonrası dönüş yalnız uygulama içine", async () => {
    const { guvenliGeri } = await import("./Katil");
    expect(guvenliGeri("/sonuclar")).toBe("/sonuclar");
    expect(guvenliGeri("//kotu.example")).toBeNull();
    expect(guvenliGeri("https://kotu.example")).toBeNull();
    expect(guvenliGeri("/katil?oda=X")).toBeNull();
  });
});

describe("Pusula iletisi", () => {
  it("geçerli alanları alır, uymayanları atar", async () => {
    const { pusulaIletisi } = await import("./pusulaKayit");
    const k = pusulaIletisi({ ibe: "pusula", v: 1, answers: { ecommerce: { 0: "B", 1: "X", foo: "A" } }, completedCats: { ecommerce: true, x: "evet" },
      results: [{ id: "ecommerce", category: "E-Ticaret", key: "B", site: "Trendyol" }, { id: "y", category: "Z", key: "D", site: "Q" }] });
    expect(k).toEqual({ yanitlar: { ecommerce: { 0: "B" } }, biten: { ecommerce: true }, sonuclar: [{ id: "ecommerce", kategori: "E-Ticaret", anahtar: "B", site: "Trendyol" }] });
    expect(pusulaIletisi({ ibe: "baska" })).toBeNull();
  });
  it("boş açılış iletisi var olan kaydı silmez", async () => {
    const { pusulaKaydet, pusulaKaydi } = await import("./pusulaKayit");
    pusulaKaydet("kisi", { yanitlar: {}, biten: {}, sonuclar: [] });
    expect(pusulaKaydi("kisi")).toBeNull();
    pusulaKaydet("kisi", { yanitlar: { a: { 0: "A" } }, biten: {}, sonuclar: [] });
    pusulaKaydet("kisi", { yanitlar: {}, biten: {}, sonuclar: [] });
    expect(pusulaKaydi("kisi")?.yanitlar).toEqual({});
  });
});

describe("sunum ekibi", () => {
  it("yanlış parola reddedilir (doğrusu depoda yazmaz; EKIP_PAROLASI verilirse o da denenir)", async () => {
    const { ekipParolasiDogru } = await import("./ekip");
    expect(await ekipParolasiDogru("yanlis")).toBe(false);
    if (process.env.EKIP_PAROLASI) expect(await ekipParolasiDogru(process.env.EKIP_PAROLASI)).toBe(true);
  });
});
