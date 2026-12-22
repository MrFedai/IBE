import { expect, test, type Page } from "@playwright/test";
import { ayarla, cevikTeslim, enCokPaket, izleyiciAc, kopar, kutu, oyunBasla, sahteAktarim, sahteBakis, sec, secenek, site, spiralTeslim, takimBagla, yansitiliyor } from "./ekranlar";
import { dugme, gorevOku } from "./yardimci";

test.use({ launchOptions: { args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--auto-accept-this-tab-capture"] } });

const kutular = (v: Page) => v.locator('[data-test="izle-kutu"]');
/** İzleyicide site, kutunun başlık altındaki bütün alanını kaplar */
async function dolduruyor(k: ReturnType<Page["locator"]>) {
  const s = (await k.locator('[data-test="izle-site"]').boundingBox())!;
  const sahne = (await k.locator('[data-test="izle-site"]').locator("..").boundingBox())!;
  expect(Math.abs(s.width - sahne.width)).toBeLessThan(2);
  expect(Math.abs(s.height - sahne.height)).toBeLessThan(2);
  expect(s.width).toBeGreaterThan(200);
}

/** Telefon takımının sitesi: `en` genişliğinde (ölçekle çarpılı), kutuda ortada, kutunun boyunda */
async function telefonGibi(k: ReturnType<Page["locator"]>, en: number, olcek = 1) {
  const l = k.locator('[data-test="izle-site"]');
  await expect(async () => {
    const [s, sahne] = [(await l.boundingBox())!, (await l.locator("..").boundingBox())!];
    expect(Math.abs(s.width - en * olcek)).toBeLessThan(1);
    expect(Math.abs(s.x + s.width / 2 - (sahne.x + sahne.width / 2))).toBeLessThan(2);
    expect(Math.abs(s.height - sahne.height)).toBeLessThan(2);
  }).toPass({ timeout: 5000 });
  expect(await l.evaluate((e) => (e as HTMLElement).offsetWidth)).toBe(en); // büyütülse de telefonun genişliğinde dizilir
}

test("üç takım yan yana yansır: seçim ≤ 1 sn'de, testte filtre, bakış ve tıklama doğru yerde; teslimler karşılaştırılır", async ({ page: v, context }) => {
  test.setTimeout(120_000);
  await sahteAktarim(context);
  const kod = await izleyiciAc(v, "gozluk");
  expect(kod).toMatch(/^[A-HJ-NP-Z2-9]{5}-[A-HJ-NP-Z2-9]{5}$/);
  await expect(v.getByText("Takım bekleniyor", { exact: false })).toBeVisible();

  const [a, b, c] = [await context.newPage(), await context.newPage(), await context.newPage()];
  await sahteBakis(a);
  for (const t of [a, b, c]) await takimBagla(t, kod);
  await expect(kutular(v)).toHaveCount(3);
  await expect(kutular(v).locator('[data-test="izle-baslik"]')).toHaveText(["Yeni takım", "Yeni takım", "Yeni takım"]);
  await oyunBasla(a, "Şelale");
  await oyunBasla(b, "Spiral");
  await oyunBasla(c, "Çevik");
  await expect(kutular(v).locator('[data-test="izle-baslik"]')).toHaveText(["Şelale takımı", "Spiral takımı", "Çevik takımı"]);
  await expect(kutu(v, "Spiral").locator('[data-test="izle-asama"]')).toHaveText("1. tur: risk seçiyor");
  await expect(v.locator('[data-test="izle-konu"]')).toHaveText(["Konu: E-Ticaret", "Konu: E-Ticaret", "Konu: E-Ticaret"]);

  // Yan yana: aynı satırda, soldan sağa, üst üste binmeden
  const k = await Promise.all([0, 1, 2].map((i) => kutular(v).nth(i).boundingBox()));
  for (let i = 1; i < 3; i++) { expect(Math.abs(k[i]!.y - k[0]!.y)).toBeLessThan(2); expect(k[i]!.x).toBeGreaterThanOrEqual(k[i - 1]!.x + k[i - 1]!.width); }

  // Seçim değişikliği bir saniyede yansır; site kutuyu doldurur (örnek sitelerin panelleri gibi)
  const sl = kutu(v, "Şelale");
  await expect(sl.locator(".ms")).toHaveAttribute("data-boyut", "normal");
  await sec(a, "Yazı boyu", "Büyük");
  await expect(sl.locator(".ms")).toHaveAttribute("data-boyut", "buyuk", { timeout: 1000 });
  await dolduruyor(sl);

  // Şelale teslim testi göz takibiyle: izleyicide "test ediliyor", filtre, bakış noktası, tıklama ve açılan bölüm
  await dugme(a, "Şartnameyi onayla ve kilitle").click();
  await a.getByRole("checkbox", { name: /Göz takibine izin/ }).check();
  await dugme(a, "Onaylıyorum, kamerayı aç").click();
  await dugme(a, "Ayara başla").click();
  await ayarla(a);
  await dugme(a, "Görevi başlat").click();
  await gorevOku(a);
  await expect(sl.locator('[data-test="izle-baslik"]')).toHaveText("Şelale takımı test ediliyor");
  await expect(sl.locator('[data-test="izle-asama"]')).toHaveText("Teslim testi");
  await expect(sl.locator('[data-filtre="gozluk"]')).toHaveCSS("filter", "blur(1.6px)");
  await expect(site(a).locator('[data-filtre="gozluk"]')).toBeVisible();

  await dugme(site(a), "Ayakkabı").click();
  await expect(sl.locator('[data-test="izle-tik"]')).toBeVisible();
  await expect(sl.locator(".ms-bolum")).toHaveText("Ayakkabı");
  const takimFiyat = site(a).locator('[data-bolge="fiyat"]').nth(1);
  await takimFiyat.hover();
  const nokta = sl.locator('[data-test="izle-bakis"]');
  await expect(nokta).toBeVisible();
  // Bakış izleyicide de aynı ürünün fiyatında: takımda hangi fiyatsa izleyicide de o
  const izleyiciFiyat = sl.locator('[data-test="izle-site"] [data-bolge="fiyat"]').nth(1);
  await expect.poll(async () => {
    const [n, f] = [(await nokta.boundingBox())!, (await izleyiciFiyat.boundingBox())!];
    const [x, y] = [n.x + n.width / 2, n.y + n.height / 2];
    return x >= f.x && x <= f.x + f.width && y >= f.y && y <= f.y + f.height;
  }).toBe(true);
  await dugme(site(a), "Sepete ekle: Bez ayakkabı").click();
  await expect(sl.locator('[data-test="izle-asama"]')).toHaveText("Teslim testi bitti: görev tamamlandı");
  await expect(nokta).toHaveCount(0);
  await dugme(a, "Sıradaki takım başlasın").click();
  await expect(v.locator('[data-test="teslim-edenler"]')).toHaveText("Teslim eden: Şelale");

  await spiralTeslim(b);
  await cevikTeslim(c);
  await expect(v.locator('[data-test="teslim-edenler"]')).toHaveText("Teslim eden: Şelale, Spiral, Çevik");
  const secici = v.getByRole("group", { name: "Siteleri filtreyle gör" });
  await expect(secici).toHaveCount(0); // gizli ihtiyaç açıklanmadan önce yok
  await dugme(v, "Takımları karşılaştır").click();
  await expect(v.getByRole("heading", { name: "Gizli ihtiyaç: Gözlüğünü unutmuş" })).toBeVisible();
  const tablo = v.locator('[data-test="karsilastirma"]');
  await expect(tablo.locator("thead th")).toHaveText([/Konu: E-Ticaret/, "Şelale", "Spiral", "Çevik"]);
  await expect(tablo.getByRole("row", { name: /İhtiyaç karşılandı/ })).toHaveText("İhtiyaç karşılandıŞartnamedeKarşılanmadıKarşılanmadı");
  await expect(tablo.getByRole("row", { name: /Gizli ihtiyaç/ })).toHaveCount(0); // hepsine aynı ihtiyaç
  // Filtre seçici üç önizlemeye birden uygulanır; renk körlüğü filtresinin kimliği yinelenmez
  await expect(dugme(secici, "Filtresiz")).toHaveAttribute("aria-pressed", "true");
  await expect(v.locator("[data-filtre]")).toHaveCount(0);
  for (const [ad, ihtiyac] of [["Bulanık görme", "gozluk"], ["Telefonda tek el", "telefon"], ["Renk körlüğü", "renkkoru"]] as const) {
    await dugme(secici, ad).click();
    await expect(v.locator(`figure [data-filtre="${ihtiyac}"] .ms`)).toHaveCount(3);
  }
  expect(new Set(await v.locator("figure filter").evaluateAll((f) => f.map((e) => e.id))).size).toBe(3);
  await dugme(secici, "Filtresiz").click();
  await expect(v.locator("[data-filtre]")).toHaveCount(0);

  // Sonuçlar izleyicinin tarayıcısında kalır
  await v.reload();
  await expect(v.locator('[data-test="teslim-edenler"]')).toHaveText("Teslim eden: Şelale, Spiral, Çevik");
  for (const t of [a, b, c]) expect(await enCokPaket(t)).toBeLessThanOrEqual(5);
});

test("kopan bağlantıda takım oynamaya devam eder, izleyici bildirir ve dönünce son durumdan sürer; Ayrıl gönderimi hemen durdurur", async ({ page: v, context }) => {
  test.setTimeout(90_000);
  await sahteAktarim(context);
  const kod = await izleyiciAc(v);
  const t = await context.newPage();
  await takimBagla(t, kod);
  await oyunBasla(t, "Çevik");
  const cv = kutu(v, "Çevik");
  await expect(cv).toBeVisible();

  await kopar(t, true);
  await expect(yansitiliyor(t)).toHaveText("Projektör bağlantısı bekleniyor; oyun sürüyor");
  await sec(t, "Durum gösterimi", "Renk + yazı"); // oyun tek başına sürer
  await expect(t.locator("[data-yansit] .ms")).toHaveAttribute("data-durum", "yazi");
  await expect(cv.locator('[data-test="izle-koptu"]')).toBeVisible({ timeout: 15_000 });
  await expect(cv.locator(".ms")).toHaveAttribute("data-durum", "renk");
  await kopar(t, false);
  await expect(cv.locator('[data-test="izle-koptu"]')).toHaveCount(0);
  await expect(cv.locator(".ms")).toHaveAttribute("data-durum", "yazi");

  await dugme(t, "Ayrıl").click();
  await expect(dugme(t, "Projektöre bağlan")).toBeVisible();
  await expect(kutular(v)).toHaveCount(0);
  const giden = await t.evaluate(() => (window as unknown as { __ibeGiden: unknown[] }).__ibeGiden.length);
  await sec(t, "Arama kutusu", "Var");
  await t.waitForTimeout(5500); // nabız aralığı
  expect(await t.evaluate(() => (window as unknown as { __ibeGiden: unknown[] }).__ibeGiden.length)).toBe(giden);
});

test("anahtar yokken canlı düğmesi yok; izleyici nasıl açılacağını yazar", async ({ page }) => {
  await page.goto("/#/kur");
  await expect(dugme(page, "Şelale ile başla")).toBeVisible();
  await expect(dugme(page, "Projektöre bağlan")).toHaveCount(0);
  await page.goto("/#/izle");
  await expect(page.getByRole("heading", { name: "Canlı izleme kapalı" })).toBeVisible();
});

for (const [g, y] of [[1920, 1080], [1366, 768], [1280, 720], [1024, 768]])
  test(`${g}x${y}: yansıtılırken de seçimler ve devretme düğmesi sığar`, async ({ page: v, context }) => {
    await sahteAktarim(context);
    const kod = await izleyiciAc(v);
    const t = await context.newPage();
    await t.setViewportSize({ width: g!, height: y! });
    await t.goto("/#/kur");
    await expect(dugme(t, "Projektöre bağlan")).toBeInViewport({ ratio: 1 });
    await takimBagla(t, kod);
    await oyunBasla(t, "Şelale");
    await expect(dugme(t, "Ayrıl")).toBeInViewport({ ratio: 1 });
    await expect(dugme(t, "Şartnameyi onayla ve kilitle")).toBeInViewport({ ratio: 1 });
    if (y! >= 768) for (const r of await t.getByRole("radio").all()) await expect(r).toBeInViewport({ ratio: 1 });
  });

test("telefon takımı telefon gibi, masaüstü takımı kutu genişliğinde; büyütülünce ekranın tamamı, Esc geri getirir", async ({ page: v, context }) => {
  await sahteAktarim(context);
  await v.setViewportSize({ width: 1440, height: 900 });
  const kod = await izleyiciAc(v);
  const [t, m] = [await context.newPage(), await context.newPage()];
  await t.setViewportSize({ width: 390, height: 844 });
  await m.setViewportSize({ width: 1280, height: 720 }); // önizleme sütunu 900'den dar, yine de masaüstü
  for (const x of [t, m]) await takimBagla(x, kod);
  await oyunBasla(t, "Şelale");
  await oyunBasla(m, "Çevik");
  const [sl, cv] = [kutu(v, "Şelale"), kutu(v, "Çevik")];
  await telefonGibi(sl, 390);
  await dolduruyor(cv);

  const ekran = { x: 0, y: 0, width: 1440, height: 900 };
  await dugme(v, "Şelale: büyüt").click();
  await expect.poll(() => sl.boundingBox()).toEqual(ekran);
  await telefonGibi(sl, 390, 900 / 780);
  await expect(sl.locator('[data-test="izle-baslik"]')).toBeInViewport({ ratio: 1 });
  await v.keyboard.press("Escape");
  await telefonGibi(sl, 390);
  await expect.poll(() => v.evaluate(() => document.fullscreenElement)).toBeNull();

  await dugme(v, "Çevik: büyüt").click();
  await expect.poll(() => cv.boundingBox()).toEqual(ekran);
  await dolduruyor(cv);
  await dugme(v, "Çevik: küçült").click();
  await expect(sl).toBeVisible();

  // Projektör modunun site büyütmesi telefon genişliğini bozmaz
  await v.evaluate(() => document.documentElement.toggleAttribute("data-sunum", true));
  await telefonGibi(sl, 390);
  await expect(sl.locator(".ms")).toHaveCSS("zoom", "1");
});

test("telefonda sayfa kayınca izleyici aynı bölümü gösterir: altta alt, yukarıda üst; ≤ 1 sn'de", async ({ page: v, context }) => {
  await sahteAktarim(context);
  await v.setViewportSize({ width: 1280, height: 720 });
  const kod = await izleyiciAc(v, "gozluk");
  const t = await context.newPage();
  await t.setViewportSize({ width: 390, height: 844 });
  await takimBagla(t, kod);
  await oyunBasla(t, "Şelale");
  await sec(t, "Yazı boyu", "Büyük");
  await dugme(t, "Şartnameyi onayla ve kilitle").click();
  await dugme(t, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(t);
  await t.evaluate(() => scrollTo(0, 0));
  const sl = kutu(v, "Şelale");
  // Öğenin izleyici kutusunda görünen payı. Konumdan ölçülür: toBeInViewport arka plandaki sekmede kare beklerken takılır, 1 sn ölçülemez.
  const pay = (oge: string) => sl.locator('[data-test="izle-site"]').evaluate((k, oge) => {
    const [a, o] = [k.getBoundingClientRect(), [...k.querySelectorAll(oge)].at(-1)!.getBoundingClientRect()];
    return Math.max(0, Math.min(a.bottom, o.bottom) - Math.max(a.top, o.top)) / o.height;
  }, oge);
  const gorunur = async (yer: "ust" | "alt") => {
    await expect.poll(() => pay(yer === "ust" ? ".ms-logo" : ".ms-liste li"), { timeout: 1000, intervals: [50] }).toBeGreaterThan(0.95);
    expect(await pay(yer === "ust" ? ".ms-liste li" : ".ms-logo")).toBeLessThan(0.5); // öteki uç kutunun dışında
  };
  await gorunur("ust");

  const enAlt = () => t.evaluate(() => { scrollTo(0, document.documentElement.scrollHeight); return scrollY; });
  expect(await enAlt()).toBeGreaterThan(300); // kayan site değil sayfa
  await gorunur("alt");
  await t.evaluate(() => scrollTo(0, 0));
  await gorunur("ust");
  // Tam ekranda da aynı
  await dugme(v, "Şelale: büyüt").click();
  await gorunur("ust");
  await enAlt();
  await gorunur("alt");
  expect(await enCokPaket(t)).toBeLessThanOrEqual(5);
});

test("telefonda site tam ekran: telefonu kaplar, izleyicide telefon gibi kalır, küçült geri getirir", async ({ page: v, context }) => {
  await sahteAktarim(context);
  await v.setViewportSize({ width: 2000, height: 1090 });
  const kod = await izleyiciAc(v);
  const t = await context.newPage();
  await t.setViewportSize({ width: 390, height: 844 });
  await takimBagla(t, kod);
  await oyunBasla(t, "Çevik");
  const sl = kutu(v, "Çevik");
  await expect(sl.locator('[data-test="izle-site"]')).toBeVisible();

  await t.getByRole("button", { name: "Siteyi tam ekran aç" }).click();
  const r = (await t.locator("[data-yansit]").boundingBox())!;
  expect([r.x, r.y, r.width, r.height]).toEqual([0, 0, 390, 844]);
  await telefonGibi(sl, 390);
  // Tam ekranda da seçim yansır: site çalışır, menü açılır
  await dugme(t.locator("[data-yansit]"), "Giyim").click();
  await expect(sl.locator(".ms-bolum")).toHaveText("Giyim");

  await t.getByRole("button", { name: "Siteyi küçült" }).click();
  expect((await t.locator("[data-yansit]").boundingBox())!.height).toBeLessThan(500);
  await telefonGibi(sl, 390);
  await t.getByRole("button", { name: "Siteyi tam ekran aç" }).click();
  await t.keyboard.press("Escape");
  await expect(t.getByRole("button", { name: "Siteyi tam ekran aç" })).toBeVisible();
});

test("Altta, Hamburger ve Geniş izleyiciye yansır; açık bölüm listesi de, içindeki tıklama da menüde görünür", async ({ page: v, context }) => {
  await sahteAktarim(context);
  const kod = await izleyiciAc(v);
  const t = await context.newPage();
  await takimBagla(t, kod);
  await oyunBasla(t, "Şelale");
  const ms = kutu(v, "Şelale").locator(".ms");
  await sec(t, "Menü", "Altta");
  await sec(t, "Dokunma alanı", "Geniş");
  await expect(ms).toHaveAttribute("data-menu", "alt");
  await expect(ms).toHaveAttribute("data-dokunma", "genis");
  await sec(t, "Menü", "Hamburger");
  await expect(ms).toHaveAttribute("data-menu", "hamburger");
  const liste = ms.locator(".ms-menu button:not(.ms-ac)");
  await expect(liste).toHaveCount(0);
  await dugme(t.locator("[data-yansit]"), "Menü").click();
  await expect(liste).toHaveCount(4);
  await dugme(t.locator("[data-yansit]"), "Giyim").click();
  await expect(liste).toHaveCount(0);
  await expect(ms.locator(".ms-bolum")).toHaveText("Giyim");
  const [n, m] = [(await kutu(v, "Şelale").locator('[data-test="izle-tik"]').boundingBox())!, (await ms.locator(".ms-menu").boundingBox())!];
  expect(n.x + n.width / 2).toBeLessThanOrEqual(m.x + m.width + 1);
  expect(n.y + n.height / 2).toBeLessThanOrEqual(m.y + m.height + 1);
});

test("masaüstünde site tam ekran düğmesi yok", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#/kur");
  await oyunBasla(page, "Şelale");
  await expect(page.getByRole("button", { name: "Siteyi tam ekran aç" })).toHaveCount(0);
});

test("dört takım: iki satıra bölünür, hepsi ekrana sığar", async ({ page: v, context }) => {
  test.setTimeout(90_000);
  await sahteAktarim(context);
  await v.setViewportSize({ width: 1920, height: 1080 });
  const kod = await izleyiciAc(v);
  const takimlar = [await context.newPage(), await context.newPage(), await context.newPage(), await context.newPage()];
  for (const t of takimlar) await takimBagla(t, kod);
  const yontemler = ["Şelale", "Spiral", "Çevik", "Çevik"] as const;
  for (let i = 0; i < 4; i++) await oyunBasla(takimlar[i]!, yontemler[i]);
  await expect(kutular(v)).toHaveCount(4);
  for (let i = 0; i < 4; i++) {
    const r = (await kutular(v).nth(i).boundingBox())!;
    expect(r.y + r.height).toBeLessThanOrEqual(1080);
    expect(r.height).toBeGreaterThan(200);
  }
  await expect(v.locator('[data-test="izle-baslik"]').filter({ hasText: /^Çevik/ })).toHaveCount(2);
});

test("gizli ihtiyacı öğretmen seçer: çubukta değer yazmaz, bağlı takıma gider; kura yeniden çeker", async ({ page: v, context }) => {
  await sahteAktarim(context);
  await v.setViewportSize({ width: 1440, height: 900 });
  const kod = await izleyiciAc(v);
  const t = await context.newPage();
  await takimBagla(t, kod);
  const ac = v.locator('[data-test="ihtiyac-dugme"]');
  await expect(ac).toHaveText("Gizli ihtiyaç: kura");
  await ac.click();
  await v.getByRole("button", { name: "Telefonda tek el" }).click();
  await expect(v.getByRole("dialog")).toBeHidden();
  await expect(ac).toHaveText("Gizli ihtiyaç: elle seçildi");
  await expect(v.getByText("Telefonda tek el")).toBeHidden(); // projektörde açıkça yazmaz
  await ac.click();
  await expect(v.getByRole("button", { name: "Telefonda tek el" })).toHaveAttribute("aria-pressed", "true");
  await v.getByRole("button", { name: /Kura çek/ }).click();
  await expect(ac).toHaveText("Gizli ihtiyaç: kura");
  await ac.click();
  await v.getByRole("button", { name: "Telefonda tek el" }).click();
  // Takım yöntemi seçince odanın ihtiyacını alır (kendi kurası değil: oyunBasla kurayı "renkkoru"ya kurar)
  await v.waitForTimeout(300);
  await oyunBasla(t, "Şelale");
  const takimdaki = () => t.evaluate(() => JSON.parse(localStorage.getItem("ibe-kur-v2") ?? "{}").ihtiyac);
  await expect.poll(takimdaki, { timeout: 7000 }).toBe("telefon");
  // Yöntem seçen takım varken ihtiyaç ve önerilen konu değişmez (süren takımlar eskisiyle teslim ederdi)
  await expect(ac).toBeDisabled();
  await expect(v.getByLabel("Önerilen konu")).toBeDisabled();
});

test("konu öneridir: bağlı takım başka konu seçer, oda paketi yeniden gelince geri dönmez; izleyicide her takımın konusu yazar, teslimden sonra cihazda sabit", async ({ page: v, context }) => {
  test.setTimeout(90_000);
  await sahteAktarim(context);
  const kod = await izleyiciAc(v);
  const oneri = v.getByLabel("Önerilen konu");
  await oneri.selectOption({ label: "Haber" });
  const [a, b] = [await context.newPage(), await context.newPage()];
  for (const t of [a, b]) await takimBagla(t, kod);
  // Konu seçmemiş takımda öğretmenin önerisi seçili gelir, kilitli değildir; öneri değişince onu izler
  for (const t of [a, b]) {
    await expect(secenek(t, "Konu", "Haber")).toBeChecked();
    for (const r of await t.getByRole("radiogroup", { name: "Konu" }).getByRole("radio").all()) await expect(r).toBeEnabled();
  }
  await oneri.selectOption({ label: "Sağlık" });
  for (const t of [a, b]) await expect(secenek(t, "Konu", "Sağlık")).toBeChecked();

  // Takım kendi konusunu seçer: görev de o konunun olur, izleyicide kutusunda yazar
  await sec(a, "Konu", "Yemek");
  await expect(a.getByText("Teslim testinin görevi: Tatlılar", { exact: false })).toBeVisible();
  await expect(v.locator('[data-test="izle-konu"]')).toHaveText(["Konu: Yemek", "Konu: Sağlık"]);
  // Sayfa yenilenir, oda paketi yeniden gelir (5 sn'de bir duyurulur): seçim durur.
  // Aynı tarayıcıda Etkinlik 2 kaydı ortak: yenileme, son yazan a iken yapılır.
  await a.reload();
  await expect(a.getByText("Öğretmenin önerdiği konu: Sağlık", { exact: false })).toBeVisible({ timeout: 10_000 });
  await expect(secenek(a, "Konu", "Yemek")).toBeChecked();
  // Öğretmen öneriyi yeniden değiştirir: seçmemiş takım alır, kendi seçenin konusu ezilmez
  await oneri.selectOption({ label: "Eğitim" });
  await expect(secenek(b, "Konu", "Eğitim")).toBeChecked();
  await expect(a.getByText("Öğretmenin önerdiği konu: Eğitim", { exact: false })).toBeVisible(); // paket a'ya da geldi
  await expect(secenek(a, "Konu", "Yemek")).toBeChecked();
  await expect(v.locator('[data-test="izle-konu"]')).toHaveText(["Konu: Yemek", "Konu: Eğitim"]);

  // Farklı konulu iki takım teslim eder: tabloda tek konu başlığı yok, her takımın konusu satırda
  await spiralTeslim(a);
  await cevikTeslim(b);
  await expect(v.locator('[data-test="izle-konu"]')).toHaveText(["Konu: Yemek", "Konu: Eğitim"]);
  await expect(secenek(a, "Konu", "Sağlık")).toBeDisabled(); // cihaz içi kilit: teslimden sonra "Yeni ders"e dek sabit
  await expect(secenek(a, "Konu", "Yemek")).toBeChecked();
  await expect(a.getByText("Konu bu ders için sabit", { exact: false })).toBeVisible();
  await dugme(v, "Takımları karşılaştır").click();
  const tablo = v.locator('[data-test="karsilastirma"]');
  await expect(tablo.locator("thead th")).toHaveText(["", "Spiral", "Çevik"]);
  await expect(tablo.getByRole("row", { name: /^Konu/ })).toHaveText("KonuYemekEğitim");
});
