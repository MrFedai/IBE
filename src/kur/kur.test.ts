import { Fragment, createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { gorevi, ilkKur, indirgeKur, karsilananTur, kaydetKur, yukleKur, type KurDurum, type KurEylem } from "./durum";
import { Filtre } from "./Filtre";
import { gecmisiAc, kisininTeslimleriniSil, teslimiKaydet, teslimleriSil } from "./gecmis";
import type { Gorunum } from "../canli/paket";
import { FILTRE, IHTIYACLAR, IHTIYAC_LISTESI, RISKLER, kura, type Ihtiyac } from "./oyun";
import { ModulerSite, ara, oneCikanlar } from "./ModulerSite";
import { BANT, BASLANGIC, BOLGELER, DURUM_RENGI, KONULAR, METIN, MODULLER, PARCALAR, RENKLER, YAZILAR, bolgeleri, kimlikler, type Konu, type Moduller, type Secim } from "./secenekler";

const oynat = (eylemler: KurEylem[], d: KurDurum = ilkKur()) => eylemler.reduce(indirgeKur, d);

/** Dokunma alanı dışındaki dokuz modülün bütün birleşimleri (6480); dokunma işaretlemeyi değiştirmez, birleşimlere sırayla dağıtılır */
const birlesimler = kimlikler(MODULLER).filter((m) => m !== "dokunma").reduce<Partial<Moduller>[]>(
  (liste, m) => liste.flatMap((s) => kimlikler(MODULLER[m].secenekler).map((k) => ({ ...s, [m]: k }))), [{}]).map((s, i) => ({ ...s, dokunma: i % 2 ? "genis" : "siki" })) as Moduller[];
const ilk = ilkKur().secim;
const ciz = (secim: Secim) => renderToStaticMarkup(createElement(ModulerSite, { secim }));

describe("modüler site", () => {
  it.each(kimlikler(KONULAR))("%s: her modül birleşimi çizilir ve yalnız kendi bölgelerini taşır", (konu) => {
    expect(birlesimler).toHaveLength(6480);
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
      for (const d of ["boyut", "durum", "menu", "tanitim", "duzen", "dokunma", "kart", "dugme"] as const) expect(html).toContain(`data-${d}="${m[d]}"`);
    }
  }, 20_000); // ~3 sn; makine yüklüyken 5 sn sınırını aşmasın

  it("simgeli menüde ve düğmede yazı yoktur, erişilebilir ad vardır", () => {
    const html = ciz({ ...ilk, menu: "simge", dugme: "simge" });
    const dugmeler = [...html.matchAll(/<button([^>]*)>(.*?)<\/button>/g)];
    expect(dugmeler).toHaveLength(7);
    for (const [, oz, ic] of dugmeler) {
      expect(oz).toMatch(/aria-label="[^"]+"/);
      expect(ic!.replace(/<[^>]+>/g, "")).toBe("");
    }
  });

  it("Altta her bölümü adıyla gösterir; Hamburger'de bölümler ancak liste açıkken vardır, menü bölgesi hep durur", () => {
    const bolumler = (gorunum: Gorunum, menu: "alt" | "hamburger") => {
      const nav = renderToStaticMarkup(createElement(ModulerSite, { secim: { ...ilk, menu }, gorunum })).match(/<nav[^>]*data-bolge="menu".*?<\/nav>/)![0];
      return [...nav.matchAll(/<button[^>]*aria-label="([^"]+)"[^>]*>(.*?)<\/button>/g)].map(([, ad, ic]) => [ad, ic!.replace(/<[^>]+>/g, "")]);
    };
    const adlar = KONULAR.eticaret.bolumler.map((b) => [b.ad, b.ad]);
    const kapali: Gorunum = { bolum: null, aranan: "" };
    expect(bolumler(kapali, "alt")).toEqual(adlar);
    expect(bolumler(kapali, "hamburger")).toEqual([["Menü", ""]]);
    expect(bolumler({ ...kapali, menuAcik: true }, "hamburger")).toEqual([["Menü", ""], ...adlar]);
  });

  it("arama öğe ve bölüm adına göre süzer; büyük harf ve Türkçe harf fark etmez", () => {
    const adlar = (s: string) => ara(KONULAR.eticaret, s).map((o) => o.ad);
    expect(adlar("AYAKKABI")).toEqual(["Koşu ayakkabısı", "Bez ayakkabı", "Yürüyüş botu"]);
    expect(adlar(" ayakkabi ")).toEqual(adlar("AYAKKABI"));
    expect(adlar("İ")).toContain("Pamuklu tişört");
    expect(adlar("file yüzey")).toEqual([]); // açıklamada geçer, adda geçmez
  });

  it("her konunun üç görevinde hedef tektir, açılışta görünmez; ancak durumuna bakan bulur", () => {
    const tutar = (f: string) => (f === "Ücretsiz" ? 0 : Number(f.replace(/\D/g, "")) || Infinity);
    for (const k of Object.values(KONULAR) as Konu[]) {
      const adlar = k.bolumler.flatMap((b) => b.ogeler.map((o) => o.ad));
      expect(new Set(adlar).size).toBe(adlar.length);
      expect(oneCikanlar(k)).toHaveLength(3);
      expect(new Set(oneCikanlar(k).slice(0, 2).map((o) => !!o.yok)).size, k.ad).toBe(2); // önizlemede iki durum rengi yan yana: renk körlüğü filtresi görülsün
      const bolumler = k.gorevler.map((g) => k.bolumler.find((b) => b.ogeler.some((o) => o.ad === g.hedef))!);
      expect(new Set(bolumler).size, k.ad).toBe(3);
      k.gorevler.forEach((g, i) => {
        const bolum = bolumler[i]!, hedef = bolum.ogeler.find((o) => o.ad === g.hedef)!;
        expect(oneCikanlar(k).map((o) => o.ad)).not.toContain(g.hedef);
        expect(hedef.yok, g.metin).toBeUndefined();
        const ucuz = bolum.ogeler.filter((o) => tutar(o.fiyat) <= tutar(hedef.fiyat));
        expect(ucuz.filter((o) => !o.yok), g.metin).toEqual([hedef]); // durumu uygun olanların en ucuzu
        expect(ucuz.length, g.metin).toBeGreaterThanOrEqual(2); // durumu görmeyen yanlış öğeyi de seçebilir
        expect(ucuz.length, g.metin).toBeLessThan(bolum.ogeler.length); // pahalı / ücretli olan da var: fiyat da okunur
        // Görevdeki bölüm sözcüğü hedefi bulur ("Acelesi var"ın çözümü aramadır)
        expect(g.metin).toContain(bolum.ad);
        expect(ara(k, bolum.ad)).toContain(hedef);
      });
    }
    expect((Object.values(KONULAR) as Konu[]).map((k) => k.gorevler[2].hedef)).toEqual(["Bez ayakkabı", "Fırın sütlaç", "Voleybolda final heyecanı", "Web'e giriş", "Göz tansiyonu ölçümü"]);
  });

  it("geçerli görevin hedefi yanlış tıklama sayılmaz, ötekiler sayılır; görev verilmezse teslim görevidir", () => {
    const dogruBolum = (hedef?: string) => [...renderToStaticMarkup(createElement(ModulerSite, { secim: ilk, hedef })).matchAll(/<button type="button" aria-label="([^"]+)" aria-pressed="false">/g)].map((e) => e[1]);
    expect(dogruBolum("Klavye")).toEqual(["Elektronik"]);
    expect(dogruBolum()).toEqual(["Ayakkabı"]);
  });

  it("durum yalnız renkte ya da renk + yazıda; uygun olmayan öğe görevi bitirmez", () => {
    const yazili = ciz({ ...ilk, konu: "eticaret", durum: "yazi" }), renkli = ciz({ ...ilk, konu: "eticaret", durum: "renk" });
    const haller = (h: string) => [...h.matchAll(/<span class="ms-hal"( data-yok="")?><i aria-hidden="true"><\/i>([^<]*)<\/span>/g)].map((e) => [!!e[1], e[2]]);
    expect(haller(yazili)).toEqual([[false, "Stokta"], [true, "Tükendi"], [true, "Tükendi"]]); // tişört, kulaklık, lamba
    expect(haller(renkli)).toEqual([[false, ""], [true, ""], [true, ""]]);
    expect(renkli).not.toMatch(/Stokta|Tükendi/);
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

  it("iki durum rengi beyazda okunur; döteranopide birbirine karışır", () => {
    const dogrusal = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    const isik = (h: string) => { const [r, g, b] = dogrusal(h); return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!; };
    for (const r of Object.values(DURUM_RENGI)) expect(1.05 / (isik(r) + 0.05)).toBeGreaterThanOrEqual(4.5);
    const gor = (h: string) => FILTRE.doteranopi.map((satir) => satir.reduce((t, k, i) => t + k * dogrusal(h)[i]!, 0));
    const fark = (a: number[], b: number[]) => Math.max(...a.map((x, i) => Math.abs(x - b[i]!)));
    expect(fark(dogrusal(DURUM_RENGI.var), dogrusal(DURUM_RENGI.yok))).toBeGreaterThan(0.4);
    expect(fark(gor(DURUM_RENGI.var), gor(DURUM_RENGI.yok))).toBeLessThan(0.05); // normal görüşteki farkın onda biri
  });
});

describe("gizli ihtiyaç", () => {
  const filtre = (i: Ihtiyac) => renderToStaticMarkup(createElement(Filtre, { ihtiyac: i, children: "site" }));

  it("dört filtre sabittir: bulanık, döteranopi matrisi, 390 piksel çerçeve; acelede görüntü değişmez", () => {
    expect(filtre("gozluk")).toContain(`filter:${FILTRE.bulaniklik}`);
    expect(FILTRE.bulaniklik).toMatch(/^blur\(1(\.\d)?px\)$/);
    const matris = filtre("renkkoru").match(/<feColorMatrix type="matrix" values="([^"]+)"/)![1]!.split(" ").map(Number);
    expect(matris).toHaveLength(20);
    expect(matris.slice(15)).toEqual([0, 0, 0, 1, 0]);
    expect(filtre("renkkoru").match(/filter:url\(#([^)]+)\)/)![1]).toBe(filtre("renkkoru").match(/<filter id="([^"]+)"/)![1]);
    expect(filtre("telefon")).toContain("max-width:390px");
    expect(filtre("acele")).not.toMatch(/filter:|max-width/);
    for (const i of IHTIYAC_LISTESI) {
      expect(filtre(i)).toContain(`data-filtre="${i}"`);
      expect(filtre(i)).not.toMatch(/animat|transition|<animate/);
    }
  });

  it("kura dört ihtiyaçtan birini seçer", () => {
    expect([0, 0.25, 0.5, 0.75].map(kura)).toEqual(IHTIYAC_LISTESI);
    expect(kura(0.999999)).toBe("acele");
  });

  it("her parça tek bir riskin başlığı altındadır (şartname paneli bu listeden dizilir)", () => {
    expect(Object.values(RISKLER).flatMap((r) => r.parcalar).sort()).toEqual([...PARCALAR].sort());
  });

  it("başlangıç sitesi hiçbirini karşılamaz; tablodaki çözüm karşılar, yarım çözüm karşılamaz", () => {
    const s = (p: Partial<Secim>): Secim => ({ ...ilk, ...p });
    for (const i of IHTIYAC_LISTESI) expect(IHTIYACLAR[i].karsilar(s({})), i).toBe(false);
    const tablo: [Ihtiyac, Partial<Secim>, boolean][] = [
      ["gozluk", { boyut: "buyuk" }, true], ["gozluk", { boyut: "buyuk", dugme: "cerceve" }, true], ["gozluk", { boyut: "buyuk", dugme: "simge" }, false], ["gozluk", { dugme: "cerceve" }, false],
      ["renkkoru", { durum: "yazi" }, true], ["renkkoru", { renk: "yesil" }, false],
      ["telefon", { duzen: "tek", dokunma: "genis" }, true], ...(["simge", "alt", "hamburger"] as const).map((menu): [Ihtiyac, Partial<Secim>, boolean] => ["telefon", { duzen: "tek", dokunma: "genis", menu }, true]),
      ["telefon", { duzen: "tek", dokunma: "genis", menu: "yan" }, false], ["telefon", { duzen: "tek", menu: "alt" }, false], ["telefon", { duzen: "liste", dokunma: "genis" }, false],
      ["acele", { arama: "var", tanitim: "ince" }, true], ["acele", { arama: "var", tanitim: "yok" }, true], ["acele", { arama: "var", tanitim: "ince", kampanya: "var" }, false], ["acele", { tanitim: "yok" }, false],
    ];
    for (const [i, p, beklenen] of tablo) expect(IHTIYACLAR[i].karsilar(s(p)), `${i} ${JSON.stringify(p)}`).toBe(beklenen);
  });
});

const test = (simdi: number, bitti = true, doldu = false): KurEylem[] => [{ tip: "testBaslat", simdi: 0, olculur: true }, { tip: "tik", yanlis: true }, { tip: "testBitir", simdi, bitti, doldu }];
const basla = (yontem: "selale" | "spiral" | "cevik", ihtiyac: Ihtiyac = "telefon"): KurEylem[] => [{ tip: "sec", secim: { konu: "yemek" } }, { tip: "basla", yontem, ihtiyac }];

describe("yöntem kuralları", () => {
  it("her testin görevi ayrıdır, sırası bütün takımlarda aynı; teslim testi hep üçüncü görevi sorar", () => {
    const g = KONULAR.yemek.gorevler;
    const selale = oynat(basla("selale"));
    expect([ilkKur(), selale, oynat([{ tip: "devret" }], selale)].map((d) => gorevi(d).hedef)).toEqual(["Bez ayakkabı", g[2].hedef, g[2].hedef]);
    for (const y of ["spiral", "cevik"] as const) {
      const kur: KurEylem[] = y === "spiral" ? [{ tip: "riskSec", risk: "renk" }] : [];
      const ara: KurEylem[] = [{ tip: "devret" }, ...test(1), { tip: "geriBildirim", metin: "Bir sorun yaşamadım." }];
      const bir = oynat([...basla(y), ...kur]), iki = oynat([...ara, { tip: "sonrakiTur" }, ...kur], bir), teslim = oynat([...ara, { tip: "teslimeGec" }], iki);
      expect([bir, oynat([{ tip: "devret" }], bir), iki, teslim, oynat(test(1), teslim)].map(gorevi), y).toEqual([g[0], g[0], g[1], g[2], g[2]]);
      expect(gorevi(oynat([...ara, { tip: "teslimeGec" }], bir)), y).toEqual(g[2]); // erken teslim
    }
  });

  it("Şelale: şartname onaylanınca kilitlenir, ara test yok; teslimden sonraki istek kaydedilir, test edilmez", () => {
    let d = oynat([...basla("selale"), { tip: "sec", secim: { duzen: "tek", dokunma: "genis", konu: "haber" } }, { tip: "devret" }]);
    expect(d).toMatchObject({ asama: "devret", teslimde: true, secim: { konu: "yemek", duzen: "tek", dokunma: "genis" } });
    expect(oynat([{ tip: "kurmayaDon" }, { tip: "sec", secim: { renk: "yesil" } }], d)).toEqual(d);
    d = oynat([...test(9000), { tip: "istekAc" }, { tip: "sec", secim: { durum: "yazi", menu: "yan" } }, { tip: "istekGonder" }], d);
    expect(d).toMatchObject({ asama: "teslim", turlar: [], teslim: { bitti: true, sureMs: 9000, yanlis: 1 }, secim: { durum: "renk", menu: "ust" }, istek: { durum: "yazi", menu: "yan" } });
    d = oynat([{ tip: "takimBitir", karsilastir: true }], d);
    expect(d.asama).toBe("karsilastir");
    expect(d.takimlar).toMatchObject([{ yontem: "selale", degisiklik: 2, istek: 2 }]);
    expect(karsilananTur(d.takimlar[0]!, "telefon")).toBe("Şartnamede");
    expect(karsilananTur(d.takimlar[0]!, "renkkoru")).toBeNull(); // istek test edilmedi, sayılmaz
  });

  it("Spiral: 2 tur; turda yalnız seçilen riskin parçaları değişir; Gitme teslim ettirir", () => {
    let d = oynat([...basla("spiral"), { tip: "sec", secim: { durum: "yazi" } }]);
    expect(d).toMatchObject({ asama: "risk", secim: { durum: "renk" } });
    d = oynat([{ tip: "riskSec", risk: "renk" }, { tip: "sec", secim: { durum: "yazi", menu: "simge", duzen: "tek" } }, { tip: "devret" }, ...test(5000)], d);
    expect(d).toMatchObject({ asama: "ara", secim: { durum: "yazi", menu: "ust", duzen: "izgara" }, turlar: [{ risk: "renk", test: { sureMs: 5000 } }] });
    d = oynat([{ tip: "sonrakiTur" }, { tip: "riskSec", risk: "ekran" }, { tip: "sec", secim: { duzen: "tek", dokunma: "genis", durum: "renk" } }, { tip: "devret" }, ...test(4000)], d);
    expect(d).toMatchObject({ asama: "ara", secim: { duzen: "tek", durum: "yazi" } });
    expect(oynat([{ tip: "sonrakiTur" }], d)).toEqual(d); // üçüncü tur yok
    d = oynat([{ tip: "teslimeGec" }, { tip: "kurmayaDon" }, ...test(3000), { tip: "takimBitir", karsilastir: false }], d);
    expect(d).toMatchObject({ asama: "basla", ihtiyac: "telefon", yontem: null, turlar: [] });
    expect(d.takimlar[0]).toMatchObject({ yontem: "spiral", degisiklik: 3, istek: null, teslim: { sureMs: 3000 } });
    expect(karsilananTur(d.takimlar[0]!, "telefon")).toBe("2. tur");
    expect(karsilananTur(d.takimlar[0]!, "renkkoru")).toBe("1. tur");
    expect(karsilananTur(d.takimlar[0]!, "acele")).toBeNull();
    const gitme = oynat([...basla("spiral"), { tip: "riskSec", risk: "dikkat" }, { tip: "devret" }, ...test(1), { tip: "teslimeGec" }]);
    expect(gitme).toMatchObject({ asama: "devret", teslimde: true });
  });

  it("Çevik: sprintte en çok 2 parça; geri bildirim olmadan sprint kapanmaz; 2. sprintte yeniden 2", () => {
    let d = oynat([...basla("cevik"), { tip: "sec", secim: { duzen: "tek" } }, { tip: "sec", secim: { menu: "simge" } }, { tip: "sec", secim: { arama: "var" } }]);
    expect(d.secim).toMatchObject({ duzen: "tek", menu: "simge", arama: "yok" });
    d = oynat([{ tip: "sec", secim: { menu: "yan" } }, { tip: "sec", secim: { menu: "ust" } }, { tip: "sec", secim: { arama: "var" } }], d); // değişeni geri al, yerine başkası
    expect(d.secim).toMatchObject({ duzen: "tek", menu: "ust", arama: "var" });
    d = oynat([{ tip: "devret" }, ...test(2000)], d);
    expect(oynat([{ tip: "sonrakiTur" }], d)).toEqual(d);
    expect(oynat([{ tip: "teslimeGec" }], d)).toEqual(d);
    d = oynat([{ tip: "geriBildirim", metin: "Aradığımı bulmak uzun sürdü." }, { tip: "sonrakiTur" }, { tip: "sec", secim: { tanitim: "ince" } }, { tip: "sec", secim: { boyut: "buyuk" } }, { tip: "sec", secim: { durum: "yazi" } }], d);
    expect(d).toMatchObject({ asama: "kur", turlar: [{ geri: "Aradığımı bulmak uzun sürdü." }], secim: { tanitim: "ince", boyut: "buyuk", durum: "renk" } });
    d = oynat([{ tip: "devret" }, ...test(1500), { tip: "geriBildirim", metin: "Bir sorun yaşamadım." }, { tip: "sonrakiTur" }, { tip: "teslimeGec" }, ...test(1000), { tip: "takimBitir", karsilastir: true }], d);
    expect(d.takimlar[0]).toMatchObject({ yontem: "cevik", degisiklik: 4, turlar: [{}, { geri: "Bir sorun yaşamadım." }] });
    expect(karsilananTur(d.takimlar[0]!, "acele")).toBe("2. sprint");
    // 1. sprintte karşılanan ihtiyaç 2. sprintte bozulduysa teslim edilen site karşılamaz
    const t = d.takimlar[0]!;
    expect(karsilananTur({ ...t, turlar: [{ ...t.turlar[0]!, secim: { ...t.secim, durum: "yazi" } }, t.turlar[1]!] }, "renkkoru")).toBeNull();
  });

  it("önerilen konu takımın seçimi sayılmaz; takım kendi seçince işaret kalır, yeni ders siler", () => {
    const oneri = oynat([{ tip: "sec", secim: { konu: "haber" }, oneri: true }]);
    expect(oneri).toMatchObject({ secim: { konu: "haber" }, konuElle: false });
    const elle = oynat([{ tip: "sec", secim: { konu: "yemek" } }], oneri);
    expect(elle).toMatchObject({ secim: { konu: "yemek" }, konuElle: true });
    // Yöntem seçip baştan başlayan takımın seçimi durur; teslimden sonra öneri de elle seçim de konuyu değiştiremez
    expect(oynat([{ tip: "basla", yontem: "cevik", ihtiyac: "acele" }, { tip: "takimBastan" }], elle)).toMatchObject({ asama: "basla", secim: { konu: "yemek" }, konuElle: true });
    const teslim = oynat([{ tip: "basla", yontem: "selale", ihtiyac: "acele" }, { tip: "devret" }, ...test(10), { tip: "takimBitir", karsilastir: false }, { tip: "sec", secim: { konu: "saglik" }, oneri: true }], elle);
    expect(teslim.secim.konu).toBe("yemek");
    expect(oynat([{ tip: "karsilastirAc" }, { tip: "bastan" }], teslim).konuElle).toBeUndefined();
  });

  it("gizli ihtiyaç ve konu ders boyunca sabit; takım baştan başlayınca teslim edenler kalır", () => {
    let d = oynat([...basla("selale", "gozluk"), { tip: "devret" }, ...test(10), { tip: "takimBitir", karsilastir: false }]);
    d = oynat([{ tip: "sec", secim: { konu: "haber" } }, { tip: "basla", yontem: "cevik", ihtiyac: "acele" }, { tip: "sec", secim: { boyut: "buyuk" } }, { tip: "takimBastan" }], d);
    expect(d).toMatchObject({ asama: "basla", ihtiyac: "gozluk", secim: { konu: "yemek", boyut: "normal" } });
    expect(d.takimlar).toHaveLength(1);
    // Karşılaştırmadan sonra başka takım eklenebilir, teslim edenler silinmez
    expect(oynat([{ tip: "karsilastirAc" }, { tip: "takimBastan" }], d)).toMatchObject({ asama: "basla", ihtiyac: "gozluk", takimlar: d.takimlar });
    expect(oynat([{ tip: "karsilastirAc" }, { tip: "bastan" }], d)).toEqual(ilkKur());
  });

  it("acelede süre dolan görev bitmedi sayılır; telefonda ölçüm uydurulmaz; yarıda kalan test sayılmaz", () => {
    const d = oynat([...basla("selale", "acele"), { tip: "devret" }, ...test(30000, false, true)]);
    expect(d.teslim).toEqual({ bitti: false, doldu: true, sureMs: 30000, yanlis: 1 });
    // Zamanlayıcı arka planda gecikse de (ekran kilidi) süre dolan testin süresi 30 sn yazar
    const gec = oynat([...basla("selale", "acele"), { tip: "devret" }, ...test(90000, false, true)]);
    expect(gec.teslim?.sureMs).toBe(30000);
    const tel = oynat([...basla("selale"), { tip: "devret" }, { tip: "testBaslat", simdi: 0, olculur: false }, { tip: "tik", yanlis: true }, { tip: "testBitir", simdi: 10, bitti: true }]);
    expect(tel.teslim).toEqual({ bitti: true, sureMs: null, yanlis: null });
    expect(oynat([...basla("cevik"), { tip: "devret" }, { tip: "testBaslat", simdi: 0, olculur: true }, { tip: "testIptal" }])).toMatchObject({ asama: "devret", turlar: [], suren: null, yarim: true });
  });
});

describe("saklama", () => {
  const depo = new Map<string, string>();
  beforeEach(() => {
    depo.clear();
    vi.stubGlobal("localStorage", { getItem: (a: string) => depo.get(a) ?? null, setItem: (a: string, v: string) => depo.set(a, v) });
  });

  it("kayıt aynen açılır, süren test sayılmaz; bozuk ve eski (v1) kayıt baştan açılır", () => {
    const d = oynat([...basla("spiral"), { tip: "riskSec", risk: "renk" }, { tip: "sec", secim: { durum: "yazi" } }, { tip: "devret" }, ...test(5)]);
    kaydetKur(d);
    expect(yukleKur()).toEqual(d);
    kaydetKur(oynat([{ tip: "sonrakiTur" }, { tip: "riskSec", risk: "dikkat" }, { tip: "devret" }, { tip: "testBaslat", simdi: 0, olculur: true }], d));
    expect(yukleKur()).toMatchObject({ asama: "devret", yarim: true, suren: null });
    depo.set("ibe-kur-v2", JSON.stringify({ ...d, secim: { ...d.secim, kart: "dev" } }));
    expect(yukleKur()).toEqual(ilkKur());
    depo.clear();
    depo.set("ibe-kur-v1", JSON.stringify({ asama: "kur", secim: { konu: "haber", yazi: "duz", renk: "mor", yerlesim: "yan" } }));
    expect(yukleKur()).toEqual(ilkKur());
    expect(ilkKur().secim).toEqual({ konu: "eticaret", ...BASLANGIC });
  });

  it("Dokunma alanından önceki kayıt bozulmaz: eksik alan her yerde Sıkı sayılır", () => {
    let d = oynat([...basla("spiral"), { tip: "riskSec", risk: "renk" }, { tip: "sec", secim: { durum: "yazi" } }, { tip: "devret" }, ...test(5), { tip: "teslimeGec" }, ...test(5), { tip: "takimBitir", karsilastir: false }]);
    d = oynat([{ tip: "basla", yontem: "selale", ihtiyac: "telefon" }, { tip: "devret" }, ...test(5), { tip: "istekAc" }, { tip: "sec", secim: { renk: "mor" } }], d);
    depo.set("ibe-kur-v2", JSON.stringify(d, (ad, x) => (ad === "dokunma" ? undefined : x)));
    expect(depo.get("ibe-kur-v2")).not.toContain("dokunma");
    expect(yukleKur()).toEqual(d);
  });

  const gecmis = () => JSON.parse(depo.get("ibe-kur-gecmis-v1") ?? "null");
  const ada = { id: "kisi-ada", ad: "Ada Ak" };

  it("teslim geçmişe yazılır: her testin sonucu, ölçülmeyen null, karşılanan tur; yeni ders geçmişi silmez", () => {
    gecmisiAc();
    const d = oynat([...basla("spiral", "renkkoru"), { tip: "riskSec", risk: "renk" }, { tip: "sec", secim: { durum: "yazi" } }, { tip: "devret" }, ...test(5000), { tip: "teslimeGec" },
      { tip: "testBaslat", simdi: 0, olculur: false }, { tip: "testBitir", simdi: 10, bitti: true, kisi: "goz-1" }]);
    teslimiKaydet(d, ada);
    kaydetKur(oynat([{ tip: "takimBitir", karsilastir: true }, { tip: "bastan" }], d));
    gecmisiAc(); // sayfa yenilendi
    expect(gecmis()).toEqual([{ zaman: expect.any(Number), kimlik: ada, konu: "yemek", yontem: "spiral", ihtiyac: "renkkoru", degisiklik: 1, karsilanan: "1. tur",
      testler: [{ bitti: true, sureMs: 5000, yanlis: 1 }, { bitti: true, sureMs: null, yanlis: null, kisi: "goz-1" }] }]);
    teslimiKaydet(d, null);
    kisininTeslimleriniSil(ada.id);
    expect(gecmis()).toMatchObject([{ kimlik: null }]);
  });

  it("var olan teslimler bir kez taşınır: yeniden açılınca çiftlenmez, silinen geri gelmez", () => {
    const d = oynat([...basla("selale", "gozluk"), { tip: "devret" }, ...test(4000), { tip: "takimBitir", karsilastir: false }]);
    kaydetKur(d);
    gecmisiAc();
    gecmisiAc();
    expect(gecmis()).toHaveLength(1);
    expect(gecmis()[0]).toMatchObject({ zaman: null, kimlik: null, yontem: "selale", ihtiyac: "gozluk", karsilanan: null, testler: [{ sureMs: 4000 }] });
    expect(yukleKur()).toEqual(d); // süren etkinlik olduğu gibi
    teslimleriSil();
    gecmisiAc();
    expect(gecmis()).toEqual([]);
  });
});
