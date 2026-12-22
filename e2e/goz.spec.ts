import { expect, test, type Page } from "@playwright/test";
import { oyunBasla, selaleTeslim } from "./ekranlar";
import { cek, dugme, gorevOku } from "./yardimci";

// Sahte kamera ve kendiliğinden kabul edilen sekme paylaşımı: izin pencereleri testi durdurmasın.
test.use({ launchOptions: { args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--auto-accept-this-tab-capture"] } });

const site = (p: Page) => p.locator('[data-test="kur-site"]');
const pencere = (p: Page) => p.getByRole("dialog", { name: "Göz takibi ayarı" });
const goz = (p: Page) => p.getByRole("checkbox", { name: /Göz takibine izin/ });
const ekran = (p: Page) => p.getByRole("checkbox", { name: /Ekran paylaşımına izin/ });
const sonuc = (p: Page) => p.locator('[data-test="kur-sonuc"]');
const izler = (p: Page) => p.evaluate(() => (window as unknown as { __izler: MediaStreamTrack[] }).__izler.map((i) => i.readyState));

/** Bakış farenin olduğu yerdedir (`__kayma` kadar sağında); `__yuz` kapanınca yüz görünmez. Açılan bütün akış izleri sayılır. */
async function kur(page: Page, { gercekModel = false, ret = "" } = {}) {
  page.on("pageerror", (e) => { throw e; });
  await page.addInitScript(({ gercekModel, ret }) => {
    const w = window as unknown as { __izler: MediaStreamTrack[]; __yuz: boolean; __kayma: number };
    Object.assign(w, { __izler: [], __yuz: true, __kayma: 0 });
    for (const ad of ["getUserMedia", "getDisplayMedia"] as const) {
      const asil = navigator.mediaDevices[ad].bind(navigator.mediaDevices);
      navigator.mediaDevices[ad] = async (a?: MediaStreamConstraints) => {
        if (ret.includes(ad)) throw new DOMException("ret", "NotAllowedError");
        const akis = await asil(a);
        w.__izler.push(...akis.getTracks());
        return akis;
      };
    }
    if (gercekModel) return;
    const fare = { x: 0, y: 0 };
    addEventListener("mousemove", (e) => { fare.x = e.clientX; fare.y = e.clientY; }, true);
    window.__ibeBakisKaynagi = () => {
      let sayac = 0, ogrenildi = false;
      return {
        baslat: async (_kamera, dinle, model) => { ogrenildi = !!model; sayac = window.setInterval(() => dinle({ yuz: w.__yuz, nokta: w.__yuz && ogrenildi ? { x: fare.x + w.__kayma, y: fare.y } : null }), 20); },
        ogret: () => (ogrenildi = w.__yuz),
        sifirla: () => { ogrenildi = false; },
        model: () => ({}),
        kapat: () => clearInterval(sayac),
      };
    };
  }, { gercekModel, ret });
  await page.goto("/#/kur");
  await selaleTeslim(page);
}

/** Tam ayar 12 nokta (9 + 3); yalnız kontrol 3 */
async function ayarla(p: Page, nokta = 12) {
  for (let i = 1; i <= nokta; i++) {
    await dugme(p, `Nokta ${i}`).click();
    await expect(dugme(p, `Nokta ${i}`)).toHaveCount(0);
  }
}

async function izinVer(p: Page) {
  await ekran(p).check();
  await goz(p).check();
  await dugme(p, "Onaylıyorum, ekranı paylaş ve kamerayı aç").click();
  await dugme(p, "Ayara başla").click();
}

/** E-ticaret görevi; fare ortadaki bir öğede bekler ki bakış orada toplansın. */
async function gorevYap(p: Page, bolge = '[data-bolge="fiyat"]') {
  await site(p).locator(bolge).first().hover();
  await p.waitForTimeout(900);
  await dugme(site(p), "Ayakkabı").click();
  await site(p).locator(bolge).first().hover();
  await p.waitForTimeout(900);
  await dugme(site(p), "Sepete ekle: Bez ayakkabı").click();
}

test("onay → izin → kalibrasyon → teslim testi → ısı haritası → karşılaştırma; Sonuçlar'da ortalama, kişi ve silme", async ({ page }) => {
  test.setTimeout(90_000);
  const disari: string[] = [];
  page.on("request", (i) => { if (!/^(http:\/\/localhost:5180\/|data:|blob:)/.test(i.url())) disari.push(i.url()); });
  await kur(page);
  await expect(goz(page)).not.toBeChecked();
  await expect(ekran(page)).not.toBeChecked();
  await expect(page.getByRole("checkbox")).toHaveCount(2);
  await expect(page.getByRole("checkbox").first()).toHaveAccessibleName(/^Ekran paylaşımına izin/);
  await expect(page.locator("form").getByRole("textbox")).toHaveCount(0); // ad girişte alındı
  await expect(page.locator('[data-test="onay-metni"]')).toContainText("bu bilgisayardan çıkmaz ve kaydedilmez");
  await cek(page, "a1-onay");

  await ekran(page).check();
  await goz(page).check();
  await cek(page, "a2-onay-isaretli");
  await dugme(page, "Onaylıyorum, ekranı paylaş ve kamerayı aç").click();
  await expect(pencere(page).getByText("Yüzün görünüyor")).toBeVisible();
  await cek(page, "a3-yuz");
  await dugme(page, "Ayara başla").click();
  await cek(page, "a4-nokta");

  // Yüz görünmüyorsa nokta geçilmez
  await page.evaluate(() => { (window as unknown as { __yuz: boolean }).__yuz = false; });
  await dugme(page, "Nokta 1").click();
  await expect(page.getByText("Aynı noktaya yeniden tıkla", { exact: false })).toBeVisible();
  await page.evaluate(() => Object.assign(window, { __yuz: true, __kayma: 400 }));

  // Büyük sapma: yeniden ayar önerilir, sürdürme de açık
  await ayarla(page);
  await expect(page.locator('[data-test="sapma"]')).toHaveText("400 piksel");
  await expect(dugme(page, "Yine de görevi başlat")).toBeVisible();
  await cek(page, "a5-sapma-buyuk");
  await page.evaluate(() => Object.assign(window, { __kayma: 60 }));
  await dugme(page, "Yeniden ayarla").click();
  await ayarla(page);
  await expect(page.locator('[data-test="sapma"]')).toHaveText("60 piksel");
  await cek(page, "a6-sapma-iyi");
  await page.evaluate(() => Object.assign(window, { __kayma: 0 }));
  await page.waitForTimeout(1500); // beklerken görev saati işlemez
  await dugme(page, "Görevi başlat").click();
  await gorevOku(page);
  await expect(page.locator('[data-test="kur-sure"]')).toHaveText("0:00");
  expect(await izler(page)).toEqual(["live", "live"]);
  await gorevYap(page);

  await expect(sonuc(page)).toContainText("Görev tamamlandı");
  expect(await izler(page)).toEqual(["ended", "ended"]);
  await expect(sonuc(page).getByRole("row").nth(1)).toHaveText(/^Fiyatlar%[5-9]\d$/);
  await expect(sonuc(page).getByRole("row", { name: "Arama kutusu" })).toHaveText("Arama kutusuBu sitede yok");
  const harita = page.locator('[data-test="isi-haritasi"]');
  await expect(harita.getByRole("button")).toHaveText(["Öne çıkanlar", "Ayakkabı"]);
  await expect(page.locator('[data-test="olcum-notu"]')).toContainText("Sapma ortalama 60 piksel.");
  // Leke farenin beklediği yerde, kare sitenin kendisi
  const renk = await harita.getByRole("img").evaluate((t) => {
    const k = t as HTMLCanvasElement, c = k.getContext("2d")!, d = c.getImageData(0, 0, k.width, k.height).data;
    let sicak = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i]! > 150 && d[i + 2]! < 90) sicak++;
    return { en: k.width, oran: sicak / (d.length / 4) };
  });
  expect(renk.en).toBeGreaterThan(1000);
  expect(renk.oran).toBeGreaterThan(0.0005);
  expect(renk.oran).toBeLessThan(0.2);
  await cek(page, "a7-isi-haritasi");
  await harita.getByRole("button", { name: "Ayakkabı" }).click();
  await cek(page, "a8-isi-haritasi-2");

  // İkinci teslim, yalnız göz takibi: kutular yine işaretsiz, göz ayarı durduğu için yalnız kontrol yapılır
  await dugme(page, "Sıradaki takım başlasın").click();
  await oyunBasla(page, "Şelale");
  await page.getByRole("radiogroup", { name: "Arama kutusu" }).getByRole("radio", { name: "Var" }).check();
  await dugme(page, "Şartnameyi onayla ve kilitle").click();
  await expect(goz(page)).not.toBeChecked();
  await expect(ekran(page)).not.toBeChecked();
  await goz(page).check();
  await dugme(page, "Onaylıyorum, kamerayı aç").click();
  await dugme(page, "Kontrole başla").click();
  await ayarla(page, 3);
  await expect(page.locator('[data-test="sapma"]')).toBeVisible();
  await dugme(page, "Görevi başlat").click();
  await gorevOku(page);
  await gorevYap(page, '[data-bolge="logo"]');
  await expect(sonuc(page).getByRole("row").nth(1)).toHaveText(/^Logo%[5-9]\d$/);
  await expect(page.getByRole("region", { name: "Önizleme" })).toBeVisible();
  expect(await izler(page)).toEqual(["ended", "ended", "ended"]);
  await cek(page, "a9-haritasiz");
  await dugme(page, "Takımları karşılaştır").click();
  await expect(page.locator('[data-test="karsilastirma"]')).toBeVisible();
  await expect(page.getByRole("figure", { name: "Şelale 1" }).locator('[data-test="isi-haritasi"]')).toBeVisible(); // ilk takımın kareleri bellekte
  await cek(page, "a10-karsilastirma-harita");
  // Filtre seçilince ısı haritasının yerine filtreli site gelir; Filtresiz haritayı geri getirir
  await dugme(page, "Renk körlüğü").click();
  await expect(page.locator('[data-test="isi-haritasi"]')).toHaveCount(0);
  await expect(page.locator('figure [data-filtre="renkkoru"] .ms')).toHaveCount(2);
  await dugme(page, "Filtresiz").click();
  await expect(page.getByRole("figure", { name: "Şelale 1" }).locator('[data-test="isi-haritasi"]')).toBeVisible();
  await expect(page.getByRole("figure", { name: "Şelale 2" })).toBeVisible();

  await dugme(page, "Sonuçlar").click();
  // Kayıtlar girişteki kişiye bağlı
  await expect(page.locator('[data-test="goz-sonuclari"]').getByRole("option")).toHaveText(["Bütün testleri, ortalama (2)", "Ayla Örnek", "Ayla Örnek 2"]);
  await page.locator('[data-test="kisi-secimi"]').selectOption("hepsi");
  const bolum = page.locator('[data-test="goz-sonuclari"]');
  await bolum.scrollIntoViewIfNeeded();
  await expect(bolum.getByRole("option")).toHaveText(["Herkes, ortalama (2 kişi)", "Ayla Örnek", "Ayla Örnek 2"]);
  await expect(page.getByText("Henüz ölçüm yok.", { exact: false })).toBeVisible(); // örnek sitelere karışmaz
  await expect(bolum.getByRole("row", { name: "Logo" })).toContainText("2 kişi");
  await expect(bolum.getByRole("row", { name: "Arama kutusu" })).toHaveText("Arama kutusu%01 kişi"); // yalnız ikinci sitede vardı, hiç bakılmadı
  await expect(bolum.getByRole("row", { name: "Kampanya bandı" })).toHaveText("Kampanya bandıÖlçülmedi0 kişi");
  await cek(page, "b1-sonuclar-ortalama");
  await bolum.getByLabel("Göster").selectOption({ label: "Ayla Örnek" });
  await expect(bolum.locator('[data-test="isi-haritasi"]')).toBeVisible();
  await cek(page, "b2-sonuclar-kisi");
  await page.reload(); // kareler gider, paylar kalır
  await page.locator('[data-test="kisi-secimi"]').selectOption("hepsi");
  await bolum.getByLabel("Göster").selectOption({ label: "Ayla Örnek" });
  await expect(bolum).toContainText("Isı haritası yok");
  await expect(bolum.getByRole("row").nth(1)).toContainText("Fiyatlar");
  await dugme(bolum, "Bu kaydı sil").click();
  await dugme(bolum.getByRole("dialog", { name: "Ayla Örnek kaydı silinsin mi?" }), "Sil").click();
  await expect(bolum.getByRole("option")).toHaveText(["Herkes, ortalama (1 kişi)", "Ayla Örnek 2"]);
  await dugme(bolum, "Hepsini sil").click();
  await dugme(bolum.getByRole("dialog"), "Sil").click();
  await expect(bolum).toContainText("Ölçülmedi.");
  expect(await page.evaluate(() => localStorage.getItem("ibe-goz-v1"))).toBe("[]");
  expect(disari).toEqual([]);
});

test("izin vermeyen yine dener: süre ve yanlış tıklama ölçülür, bakış ölçülmez", async ({ page }) => {
  await kur(page);
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(page);
  await expect(dugme(page, "Ölçümden vazgeç")).toHaveCount(0);
  await dugme(site(page), "Ayakkabı").click();
  await dugme(site(page), "Sepete ekle: Bez ayakkabı").click();
  await expect(sonuc(page).getByRole("definition")).toHaveText([/^0:0\d$/, "0", "Ölçülmedi"]);
  expect(await izler(page)).toEqual([]);
  expect(await page.evaluate(() => localStorage.getItem("ibe-goz-v1"))).toBeNull();
});

test("tarayıcı kamerayı reddederse ekran da kapanır, site ölçümsüz denenir", async ({ page }) => {
  await kur(page, { ret: "getUserMedia" });
  await ekran(page).check();
  await goz(page).check();
  await dugme(page, "Onaylıyorum, ekranı paylaş ve kamerayı aç").click();
  await expect(page.getByRole("alert")).toContainText("Kamera izni verilmedi.");
  await expect.poll(() => izler(page)).toEqual(["ended"]);
  await cek(page, "b3-ret");
  await goz(page).uncheck();
  await ekran(page).uncheck();
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(page);
  await dugme(page, "Görevi bırak").click();
  await expect(sonuc(page).getByRole("definition").last()).toHaveText("Ölçülmedi");
});

test("başka sekme, pencere ya da bütün ekran paylaşılırsa hemen kapatılır", async ({ page }) => {
  await kur(page);
  await page.evaluate(() => { MediaStreamTrack.prototype.getSettings = () => ({ displaySurface: "monitor" }); });
  await ekran(page).check();
  await goz(page).check();
  await dugme(page, "Onaylıyorum, ekranı paylaş ve kamerayı aç").click();
  await expect(pencere(page)).toContainText("Yalnız bu sekme paylaşılabilir; başka seçim hemen kapatıldı.");
  expect(await izler(page)).toEqual(["ended", "live"]);
  // Kamera kendiliğinden kesilirse ölçüm bırakılır
  await page.evaluate(() => (window as unknown as { __izler: MediaStreamTrack[] }).__izler[1]!.dispatchEvent(new Event("ended")));
  await expect(page.getByRole("alert")).toContainText("Kamera kapandı");
  expect(await izler(page)).toEqual(["ended", "ended"]);
});

test("ekran reddedilirse göz takibi sürer, yeniden paylaşılabilir", async ({ page }) => {
  await kur(page, { ret: "getDisplayMedia" });
  await ekran(page).check();
  await goz(page).check();
  await dugme(page, "Onaylıyorum, ekranı paylaş ve kamerayı aç").click();
  await expect(pencere(page)).toContainText("Ekran paylaşılmadı.");
  await expect(dugme(page, "Ekranı yeniden paylaş")).toBeVisible();
  await cek(page, "b4-ekran-ret");
  await page.keyboard.press("Escape");
  await expect(pencere(page)).toHaveCount(0);
  await expect.poll(() => izler(page)).toEqual(["ended"]);
});

test("yarıda bırakma: ayarda, testte ve sayfadan çıkınca akışlar kapanır, kayıt kalmaz", async ({ page }) => {
  test.setTimeout(90_000);
  await kur(page);
  await izinVer(page);
  await dugme(page, "Nokta 1").click();
  await dugme(page, "Ölçümden vazgeç").click();
  await expect.poll(() => izler(page)).toEqual(["ended", "ended"]);
  await expect(goz(page)).toBeVisible();

  await izinVer(page);
  await ayarla(page);
  await dugme(page, "Görevi başlat").click();
  await gorevOku(page);
  expect((await izler(page)).slice(2)).toEqual(["live", "live"]);
  await page.waitForTimeout(800);
  await dugme(page, "Ölçümden vazgeç").click(); // test sürer, bakış biter
  await expect.poll(() => izler(page)).toEqual(Array(4).fill("ended"));
  await expect(page.locator('[data-test="kur-sure"]')).toBeVisible();
  await dugme(page, "Görevi bırak").click();
  await expect(sonuc(page)).toContainText("Deneyen ölçümden vazgeçti");

  await dugme(page, "Takımı baştan başlat").click();
  await dugme(page, "Sil ve baştan başlat").click();
  await selaleTeslim(page);
  await izinVer(page);
  await ayarla(page);
  await dugme(page, "Görevi başlat").click();
  await gorevOku(page);
  await page.waitForTimeout(800);
  expect(await izler(page)).toEqual([...Array(4).fill("ended"), "live", "live"]); // üçüncü kişide de aynı sekme tanınır
  await dugme(page, "Sonuçlar").click();
  await expect.poll(() => izler(page)).toEqual(Array(6).fill("ended"));
  await expect(page.locator('[data-test="goz-sonuclari"]')).toContainText("Ölçülmedi.");
});

test("izin her testte yeniden sorulur, göz ayarı girişteki kişide durur: yalnız kontrol edilir; büyük sapma, pencere boyutu ve vazgeçme tam ayar ister", async ({ page }) => {
  test.setTimeout(90_000);
  await kur(page);
  await izinVer(page);
  await ayarla(page);
  const yaridaBirak = async () => {
    await dugme(page, "Görevi başlat").click();
    await gorevOku(page);
    await dugme(page, "Etkinlikler").click();
    await expect.poll(async () => (await izler(page)).every((d) => d === "ended")).toBe(true);
    await page.goto("/#/kur");
    await expect(page.getByText("Önceki deneme yarıda kaldı", { exact: false })).toBeVisible();
  };
  await yaridaBirak();

  await expect(goz(page)).not.toBeChecked(); // önceki karar taşınmaz
  await expect(ekran(page)).not.toBeChecked();
  await goz(page).check();
  await dugme(page, "Onaylıyorum, kamerayı aç").click();
  await expect(dugme(page, "Kontrole başla")).toBeEnabled();
  await cek(page, "b6-kontrol");
  await page.evaluate(() => Object.assign(window, { __kayma: 400 }));
  await dugme(page, "Kontrole başla").click();
  await ayarla(page, 3);
  await expect(page.locator('[data-test="sapma"]')).toHaveText("400 piksel");
  await page.evaluate(() => Object.assign(window, { __kayma: 0 }));
  await dugme(page, "Yeniden ayarla").click();
  await ayarla(page);
  await yaridaBirak();

  // Pencere boyutu değişti: önceki model geçersiz
  await page.setViewportSize({ width: 1600, height: 900 });
  await goz(page).check();
  await dugme(page, "Onaylıyorum, kamerayı aç").click();
  await expect(page.locator('[data-test="onceki-ayar"]')).toContainText("Pencere boyutu önceki ayarından beri değişti");
  await expect(dugme(page, "Ayara başla")).toBeEnabled();
  // Vazgeçenin ayarı unutulur: tam ayar
  await dugme(page, "Ölçümden vazgeç").click();
  await expect(pencere(page)).toHaveCount(0);
  await izinVer(page);
  await ayarla(page);
  await expect(page.locator('[data-test="sapma"]')).toHaveText("0 piksel");
  expect(await page.evaluate(() => Object.keys({ ...localStorage, ...sessionStorage }).filter((a) => /goz/.test(a)))).toEqual([]); // ayar yalnız bellekte
});

test("yalnız ekran paylaşımı: kamera ve ayar yok; tıklamalar kare üstünde, bakış ölçülmez; hiçbir şey dışarı ya da depoya gitmez", async ({ page }) => {
  test.setTimeout(90_000);
  const disari: string[] = [], model: string[] = [];
  page.on("request", (i) => {
    if (!/^(http:\/\/localhost:5180\/|data:|blob:)/.test(i.url())) disari.push(i.url());
    if (/webgazer_dist|mediapipe/.test(i.url())) model.push(i.url());
  });
  await page.setViewportSize({ width: 1366, height: 660 }); // site kaydırılabilsin
  await kur(page, { ret: "getUserMedia" }); // kamera istense hata verirdi
  await ekran(page).check();
  await expect(goz(page)).not.toBeChecked();
  await cek(page, "c1-yalniz-ekran");
  await dugme(page, "Onaylıyorum, ekranı paylaş").click();
  await gorevOku(page);
  await expect(pencere(page)).toHaveCount(0);
  expect(await izler(page)).toEqual(["live"]);

  await page.waitForTimeout(700); // ilk kare
  const kutu = (await site(page).boundingBox())!;
  const bosaTikla = () => page.mouse.click(kutu.x + kutu.width / 4, kutu.y + kutu.height / 2); // tıklanamayan yer: yanlış
  await bosaTikla();
  // Kaydırınca yeni kare alınır, tıklama onun üstüne yazılır; karesi alınamadan geçilen yerdeki tıklama ayrıca sayılır
  expect(await site(page).locator(".ms").evaluate((m) => { m.scrollTop = 60; (m as HTMLElement).click(); m.scrollTop = 120; return m.scrollTop; })).toBe(120);
  await page.waitForTimeout(700);
  await bosaTikla();
  await site(page).locator(".ms").evaluate((m) => { m.scrollTop = 0; });
  await dugme(site(page), "Ayakkabı").click();
  await dugme(site(page), "Sepete ekle: Bez ayakkabı").scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await dugme(site(page), "Sepete ekle: Bez ayakkabı").click();

  await expect(sonuc(page)).toContainText("Görev tamamlandı");
  expect(await izler(page)).toEqual(["ended"]);
  await expect(sonuc(page).getByRole("definition").last()).toHaveText("Ölçülmedi");
  await expect(page.locator('[data-test="bakis-tablosu"]')).toHaveCount(0);
  const harita = page.locator('[data-test="tiklama-haritasi"]');
  await expect(page.getByRole("heading", { name: "Nereye tıkladı?" })).toBeVisible();
  await expect(harita.getByRole("button")).toHaveText(["Öne çıkanlar", "Öne çıkanlar 2", "Ayakkabı"]);
  await expect(harita.getByRole("img")).toHaveAccessibleName(/2 tıklama, 1 yanlış/);
  await expect(page.getByText("1 tıklama haritada yok", { exact: false })).toBeVisible();
  await cek(page, "c2-tiklama-haritasi");
  await harita.getByRole("button", { name: "Öne çıkanlar 2" }).click();
  await expect(harita.getByRole("img")).toHaveAccessibleName(/1 tıklama, 1 yanlış/);
  await harita.getByRole("button", { name: "Ayakkabı" }).click();
  await expect(harita.getByRole("img")).toHaveAccessibleName(/1 tıklama, 0 yanlış/);
  const mavi = await harita.getByRole("img").evaluate((t) => {
    const k = t as HTMLCanvasElement, d = k.getContext("2d")!.getImageData(0, 0, k.width, k.height).data;
    let n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i] === 0x1f && d[i + 1] === 0x6f && d[i + 2] === 0xeb) n++;
    return n;
  });
  expect(mavi).toBeGreaterThan(100); // nokta gerçekten çizildi
  await cek(page, "c3-tiklama-haritasi-2");

  await dugme(page, "Takımları karşılaştır").click();
  await expect(page.getByRole("figure").locator('[data-test="tiklama-haritasi"]')).toBeVisible();
  await expect(page.getByRole("figure")).toContainText("bakış ölçülmedi");
  await cek(page, "c4-karsilastirma");
  await dugme(page, "Renk körlüğü").click();
  await expect(page.locator('[data-test="tiklama-haritasi"]')).toHaveCount(0);

  await dugme(page, "Sonuçlar").click();
  const bolum = page.locator('[data-test="goz-sonuclari"]');
  await expect(bolum).toContainText("Bakış: Ölçülmedi.");
  await expect(bolum.locator('[data-test="tiklama-haritasi"]')).toBeVisible();
  await bolum.scrollIntoViewIfNeeded();
  await cek(page, "c5-sonuclar");
  expect(await page.evaluate(() => localStorage.getItem("ibe-goz-v1"))).toBeNull();
  await dugme(bolum, "Bu kaydı sil").click();
  await dugme(bolum.getByRole("dialog", { name: "Ayla Örnek kaydı silinsin mi?" }), "Sil").click();
  await expect(bolum.locator('[data-test="tiklama-haritasi"]')).toHaveCount(0);
  await expect(bolum).toContainText("Ölçülmedi.");
  expect(disari).toEqual([]);
  expect(model).toEqual([]);
});

test("yalnız ekran: reddedince ya da başka ekran seçilince test başlamaz; vazgeçince ve sayfadan çıkınca paylaşım kapanır", async ({ page }) => {
  await kur(page);
  await page.evaluate(() => {
    const asil = MediaStreamTrack.prototype.getSettings;
    MediaStreamTrack.prototype.getSettings = () => ({ displaySurface: "monitor" });
    Object.assign(window, { __duzelt: () => { MediaStreamTrack.prototype.getSettings = asil; } });
  });
  await ekran(page).check();
  await dugme(page, "Onaylıyorum, ekranı paylaş").click();
  await expect(page.getByRole("alert")).toContainText("Yalnız bu sekme paylaşılabilir; başka seçim hemen kapatıldı.");
  expect(await izler(page)).toEqual(["ended"]);
  await page.evaluate(() => (window as unknown as { __duzelt: () => void }).__duzelt());

  await dugme(page, "Onaylıyorum, ekranı paylaş").click(); // yeniden denenebilir
  await gorevOku(page);
  expect(await izler(page)).toEqual(["ended", "live"]);
  await dugme(page, "Ölçümden vazgeç").click(); // test sürer
  await expect.poll(() => izler(page)).toEqual(["ended", "ended"]);
  await dugme(site(page), "Ayakkabı").click();
  await dugme(page, "Görevi bırak").click();
  await expect(sonuc(page)).toContainText("Deneyen ölçümden vazgeçti");
  await expect(page.locator('[data-test="tiklama-haritasi"]')).toHaveCount(0);

  await dugme(page, "Takımı baştan başlat").click();
  await dugme(page, "Sil ve baştan başlat").click();
  await selaleTeslim(page);
  await ekran(page).check();
  await dugme(page, "Onaylıyorum, ekranı paylaş").click();
  await gorevOku(page);
  expect((await izler(page)).at(-1)).toBe("live");
  await dugme(page, "Sonuçlar").click();
  await expect.poll(() => izler(page)).toEqual(["ended", "ended", "ended"]);
});

test("telefonda izin istenmez", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await kur(page);
  await expect(page.getByText("Telefonda ölçüm yapılmaz", { exact: false })).toBeVisible();
  await expect(page.getByRole("checkbox")).toHaveCount(0);
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(page);
  await dugme(page, "Görevi bırak").click();
  expect(await izler(page)).toEqual([]);
  await page.goto("/#/sonuclar");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test("gerçek model kendi adresimizden yüklenir; sahte kamerada yüz bulunmaz", async ({ page }) => {
  const istekler: string[] = [];
  page.on("request", (i) => istekler.push(i.url()));
  await kur(page, { gercekModel: true });
  expect(istekler.filter((u) => /webgazer_dist|mediapipe/.test(u))).toEqual([]); // izin verilmeden yüklenmez
  await goz(page).check();
  await dugme(page, "Onaylıyorum, kamerayı aç").click();
  await expect(pencere(page).getByText("Yüzün görünmüyor")).toBeVisible({ timeout: 30_000 });
  await expect(dugme(page, "Ayara başla")).toBeDisabled();
  expect(istekler.some((u) => /mediapipe\/face_mesh\/.*\.wasm/.test(u))).toBe(true);
  expect(istekler.filter((u) => !/^(http:\/\/localhost:5180\/|data:|blob:)/.test(u))).toEqual([]);
  await dugme(page, "Ölçümden vazgeç").click();
  await expect.poll(() => izler(page)).toEqual(["ended"]);
});
