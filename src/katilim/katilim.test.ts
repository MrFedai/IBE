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
  it("aynı adla giren aynı kimliğe döner (boşluk ve büyük / küçük harf fark etmez), farklı ad yeni kimliktir; çıkış dizini silmez", async () => {
    const { girisYap, cikisYap, etkinKatilimci } = await import("./kimlik");
    const a = girisYap(" Işıl  Su ", "İnci", null);
    expect(a.ad).toBe("Işıl Su");
    cikisYap();
    expect(etkinKatilimci()).toBeNull();
    const b = girisYap("ışıl su", " İNCİ", "ABCDEFGHJK");
    expect(b).toEqual({ ...a, oda: "ABCDEFGHJK", giris: expect.any(Number) });
    expect(b.giris).toBeGreaterThanOrEqual(a.giris);
    expect(JSON.parse(depo.get("ibe-katilimcilar-v1")!)).toEqual([b]);
    expect(JSON.parse(depo.get("ibe-katilimci-v1")!)).toEqual(b);
    expect(girisYap("Isıl Su", "İnci", null).id).not.toBe(a.id);
    expect(JSON.parse(depo.get("ibe-katilimcilar-v1")!)).toHaveLength(2);
  });
  it("eski sürümden kalan aynı adlı iki kimlik listede ayırt edilir; giriş en sonuncusuna döner", async () => {
    const eski = ["aaaa-0001", "bbbb-0002"].map((id, giris) => ({ id, ad: "Ali", soyad: "Veli", oda: null, giris }));
    depo.set("ibe-katilimcilar-v1", JSON.stringify(eski));
    const { girisYap, gorunenAd } = await import("./kimlik");
    expect(gorunenAd(eski[0]!, eski)).toBe("Ali Veli · #aaaa");
    expect(girisYap("Ali", "Veli", null).id).toBe("bbbb-0002");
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
