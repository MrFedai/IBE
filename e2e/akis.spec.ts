import { expect, test, type Page } from "@playwright/test";
import { cek, cevikSiparis, dugme, panel, sayac, selaleSiparis, spiralKapi, spiralSiparis, yanYana, yeniKatilimciGir } from "./yardimci";

test.beforeEach(async ({ page }) => {
  page.on("pageerror", (e) => { throw e; });
  page.on("console", (m) => { if (m.type() === "error") throw new Error(m.text()); });
  await page.goto("/#/tasarimlar");
});

test("üç site eşit genişlikte yan yana açılır, sayfa kaymaz", async ({ page }) => {
  const g = await Promise.all(["selale", "spiral", "cevik"].map(async (t) => (await panel(page, t).boundingBox())!));
  expect(Math.max(...g.map((k) => k.width)) - Math.min(...g.map((k) => k.width))).toBeLessThan(1.5);
  expect(g[0].y).toBe(g[2].y);
  expect(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight && document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await cek(page, "01-ana");
});

test("uçtan uca: üç sipariş, puanlar, sonuç tablosu, yeni katılımcı, sıfırlama", async ({ page }) => {
  await expect(dugme(page, "Duraklat")).toHaveCount(0); // ilk görev başlamadan duraklatılacak bir şey yok
  await selaleSiparis(page);
  await cek(page, "02-selale-puan");
  await dugme(panel(page, "selale"), "2 Kötü").click();
  for (const k of ["Doğrusal geliştirme", "Geç kullanıcı testi", "Değişiklik maliyeti", "İletişim eksikliği"]) await expect(panel(page, "selale").getByText(k, { exact: true })).toBeVisible();
  await cek(page, "03-selale-kavram");
  // Sıradaki sitenin görevi yine tam genişlikte açılır; yan yana görünüme dönmek gerekmez.
  await dugme(panel(page, "selale"), "Sıradaki: Spiral").click();
  await expect(page).toHaveURL(/tasarim\/spiral/);
  await spiralSiparis(page, false);
  await dugme(panel(page, "spiral"), "3 Orta").click();
  await dugme(panel(page, "spiral"), "Sıradaki: Çevik").click();
  await expect(page).toHaveURL(/tasarim\/cevik/);
  await cevikSiparis(page, false);
  await dugme(panel(page, "cevik"), "5 Çok iyi").click();
  await dugme(panel(page, "cevik"), "Sonuçları göster").click();

  const tablo = page.locator('[data-test="sonuc-tablosu"]');
  await expect(tablo.getByRole("row", { name: /Memnuniyet/ })).toContainText(/2 \/ 5.*3 \/ 5.*5 \/ 5/);
  await expect(tablo.getByRole("row", { name: /Görev tamamlama/ })).toContainText("%100%100%100");
  await expect(tablo.getByRole("row", { name: /Geri bildirim/ })).toContainText("020"); // Spiral'de iki prototip görüşü
  await expect(tablo.getByText("Ölçülmedi")).toHaveCount(0);
  await cek(page, "04-sonuc");
  await dugme(page, "Açık temaya geç").click();
  await cek(page, "05-sonuc-acik");

  await page.reload(); // ölçümler kalıcı
  await expect(tablo.getByRole("row", { name: /Memnuniyet/ })).toContainText("2 / 5");

  // Saklanan veride şifre, ad ve numara yok
  const depo = await page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }));
  for (const gizli of ["Pilav25!", "deneme123", "Deniz", "202612345"]) expect(depo).not.toContain(gizli);

  await dugme(page, "Yeni katılımcı").click();
  await yeniKatilimciGir(page, "Ece", "Kaya"); // ad bir kez; öncekinin ölçümleri kendi adıyla ayrılır
  await expect(page.getByRole("banner").getByText("Ece Kaya", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Sırada Spiral")).toBeVisible();
  await dugme(page, "Sonuçlar").click();
  await expect(page.getByRole("combobox", { name: "Göster" })).toHaveValue("hepsi"); // yeni katılımcının kaydı yok: herkes açılır
  await expect(tablo.getByRole("row", { name: /Memnuniyet/ })).toContainText("5 / 5");
  await page.getByRole("combobox", { name: "Göster" }).selectOption({ label: "Ece Kaya (sen)" });
  await expect(page.locator('[data-test="sonuc-bos"]')).toBeVisible(); // ölçümü yok: tablo yerine ölçüt tanımları

  await page.evaluate(() => localStorage.setItem("ibe-kur-gecmis-v1", JSON.stringify([{ zaman: 1, kimlik: null, konu: "yemek", yontem: "selale", ihtiyac: "acele", testler: [{ bitti: true, sureMs: 5000, yanlis: 0 }], degisiklik: 0, karsilanan: null }])));
  await page.reload();
  await page.locator('[data-test="kisi-secimi"]').selectOption("hepsi");
  await expect(page.locator('[data-test="teslim-gecmisi"]')).toContainText("Karşılanmadı");
  await dugme(page, "Sıfırla").click();
  await expect(page.getByRole("dialog")).toContainText("herkesin örnek site ölçümleri, proje boyutu yanıtları ve Yöntemi sen uygula teslimleri silinir");
  await dugme(page, "Bütün katılımcıları sil").click();
  expect(await page.evaluate(() => localStorage.getItem("ibe-kur-gecmis-v1"))).toBe("[]");
  await expect(page.getByText("Sırada Şelale")).toBeVisible(); // sıra numarası 1'e döner
});

test("Görevi başlat siteyi tam genişlikte açar; önerilen sıradakinin düğmesi dolu", async ({ page }) => {
  await expect(dugme(panel(page, "selale"), "Görevi başlat")).toHaveClass(/dgm-ana/);
  await expect(dugme(panel(page, "spiral"), "Görevi başlat")).not.toHaveClass(/dgm-ana/);
  await dugme(panel(page, "spiral"), "Görevi başlat").click();
  await expect(page).toHaveURL(/tasarim\/spiral/);
  await expect(panel(page, "selale")).toBeHidden();
  expect((await panel(page, "spiral").boundingBox())!.width).toBe(1920);
  await page.waitForTimeout(1200);
  await expect(page.locator('[data-test="sure-spiral"]')).not.toHaveText("0:00");
});

test("1024 pikselde panel başlığında kesik yazı yok", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.evaluate(() => document.fonts.ready); // yazı tipi geç yüklenince ölçü değişmesin
  for (const t of ["selale", "spiral", "cevik"]) {
    const kesik = await panel(page, t).locator("header *").evaluateAll((l) =>
      l.filter((e) => e.getClientRects().length && e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent));
    expect(kesik, t).toEqual([]);
  }
  await cek(page, "01-ana-1024");
});

test("telefonda Tam ekran yana taşmaz, sayaçlar görünür", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const t of ["selale", "spiral", "cevik"]) {
    await page.goto(`/#/tasarim/${t}`);
    await expect(page.locator(`[data-test="sayac-${t}"]`)).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), t).toBeLessThanOrEqual(0);
  }
});

test.describe("tema varsayılanı", () => {
  test.describe("taze tarayıcı", () => {
    test.use({ storageState: { cookies: [], origins: [] } });
    test("giriş ekranları koyu açılır, depoda tema kaydı yoktur", async ({ page }) => {
      for (const yol of ["/#/", "/#/katil"]) {
        await page.goto(yol);
        await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
      }
      expect(await page.evaluate(() => localStorage.getItem("ibe-tema-v2"))).toBeNull();
    });
  });

  test("düğme açığa çevirir, kayıt yenilemede kalır", async ({ page }) => {
    await page.goto("/#/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    expect(await page.evaluate(() => localStorage.getItem("ibe-tema-v2"))).toBeNull();
    await dugme(page, "Açık temaya geç").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });
});

test("ölçüm yokken sonuç uydurulmaz", async ({ page }) => {
  await page.goto("/#/sonuclar");
  await expect(page.getByText("Henüz ölçüm yok.", { exact: false })).toBeVisible();
  // Grafik ve tablo yerine ölçütlerin tanımı: değer yok, "Ölçülmedi" kalabalığı yok
  await expect(page.locator('[data-test="sonuc-tablosu"]')).toHaveCount(0);
  const olcutler = page.locator('[data-test="sonuc-bos"]').getByRole("listitem");
  await expect(olcutler).toHaveCount(6);
  for (const [i, ad] of ["Görev süresi", "Yanlış tıklama", "Hata sayısı", "Memnuniyet", "Görev tamamlama", "Geri bildirim"].entries()) await expect(olcutler.nth(i)).toContainText(ad);
  await expect(page.getByRole("figure")).toHaveCount(0);
});

test.describe("Şelale", () => {
  test("yanlış yol: kurum menüsü, belirsiz hata, şartname yanıtı", async ({ page }) => {
    const s = panel(page, "selale");
    await dugme(s, "Görevi başlat").click();
    await dugme(s, "Kurumsal").click();
    await dugme(s, "Giriş").click();
    await s.getByText("İşbu sistem").click();
    expect(await sayac(page, "selale")).toMatchObject({ yanlis: 2, hata: 0 });

    await s.getByRole("navigation").getByRole("button", { name: "Gıda Talep İşlemleri" }).click();
    await dugme(s, "Listele").click();
    await expect(s.getByRole("alert")).toHaveText("Hata: Listeleme yapılamadı.");
    expect((await sayac(page, "selale")).hata).toBe(1);
    await dugme(s, "Seçimi onayla").click(); // seçili görünen ilk satır onaylanır
    await expect(s.getByText("Onaylanan: 01 - Kırtasiye talebi")).toBeVisible();

    await dugme(s, "Değişiklik talebi").click();
    await s.getByLabel("Talep edilen değişiklik").fill("Menü sabit dursun");
    await dugme(s, "Gönder").click();
    await expect(s.getByText("Bu tasarım başlangıçta onaylanmıştır. Değişiklik talebi yeni bir geliştirme süreci gerektirir.")).toBeVisible();
    await dugme(s, "Tamam").click();
    await dugme(s, "Sorun bildir", false).click();
    await dugme(s, "Gönder").click();
    await expect(s.getByText(/SB-0002/)).toBeVisible();
    expect((await sayac(page, "selale")).bildirim).toBe(2);
  });

  test("bütün düğmeler çalışır; menü ve işlem düğmeleri her sayfada aynı yerde; kendiliğinden pencere açılmaz", async ({ page }) => {
    await page.clock.install();
    const s = panel(page, "selale");
    await dugme(s, "Görevi başlat").click();
    const menu = s.getByRole("navigation", { name: "Ana menü" });
    const yer = JSON.stringify(await menu.boundingBox());
    const ilerleten = async () => { const k = (await s.locator(".sl-islem button").last().boundingBox())!; return Math.round(k.x + k.width); };
    for (const ad of ["Kurumsal", "Mevzuat"]) {
      await dugme(menu, ad).click();
      await expect(s.getByRole("heading", { name: ad })).toBeVisible();
    }
    expect((await sayac(page, "selale")).yanlis).toBe(2); // çalışır ama göreve götürmez
    await dugme(menu, "Giriş").click();
    await dugme(s, "Gıda Talep İşlemleri modülü").click();
    const sag = await ilerleten();
    await s.getByLabel("Hizmet kalemi:").selectOption("corba");
    await dugme(s, "Seçimi onayla").click();
    await dugme(s, "Listele").click();
    expect(await ilerleten()).toBe(sag);
    await s.getByRole("radio").first().check();
    await dugme(s, "İleri").click();
    expect(await ilerleten()).toBe(sag);
    expect(JSON.stringify(await menu.boundingBox())).toBe(yer);
    await page.clock.runFor(40_000);
    await expect(s.getByRole("dialog")).toHaveCount(0);
    await expect(s.getByRole("complementary")).toHaveCount(0);
    await dugme(s, "Değişiklik talebi").click();
    await page.keyboard.press("Escape");
    await expect(s.getByRole("dialog")).toHaveCount(0);
    expect((await sayac(page, "selale")).hata).toBe(0);
  });

  test("form: kurallar baştan yazar, hata belirsizdir, üçüncü başarısız denemede ipucu çıkar", async ({ page }) => {
    const s = panel(page, "selale");
    await dugme(s, "Görevi başlat").click();
    await s.getByRole("navigation").getByRole("button", { name: "Gıda Talep İşlemleri" }).click();
    await s.getByLabel("Hizmet kalemi:").selectOption("corba");
    await dugme(s, "Seçimi onayla").click();
    await dugme(s, "Listele").click();
    await s.getByRole("radio").first().check();
    await dugme(s, "İleri").click();
    await s.getByRole("checkbox").check();
    await cek(page, "10-selale-kunye");
    await dugme(s, "Talep sepetine aktar").click();
    await dugme(s, "Devam").click();
    await expect(s.getByRole("alert")).toHaveText("Hata: Sepet tutarsız.");
    await s.getByLabel("Adet").fill("1");
    await dugme(s, "Sepeti güncelle").click();
    await dugme(s, "Devam").click();
    await expect(s.locator("#sl-kurallar li")).toHaveCount(4);
    await cek(page, "11-selale-form");
    for (let i = 0; i < 3; i++) await dugme(s, "Kaydet").click();
    await expect(s.getByRole("alert")).toHaveText("Hata: Geçersiz giriş.");
    await expect(s.getByText(/9 hanedir/)).toBeVisible();
  });
});

test.describe("Spiral", () => {
  test("tam kapsam riski yükseltir, yeniden değerlendirme geri alır", async ({ page }) => {
    const s = panel(page, "spiral");
    await dugme(s, "Görevi başlat").click();
    await dugme(s, /Çorbalar/, false).click();
    const k = page.locator('[data-test="spiral-kapi"]');
    await expect(k.getByText("90 bin ₺ · +4 hafta")).toBeVisible();
    await cek(page, "20-spiral-risk");
    await k.getByRole("radio", { name: /^Tam kapsam/ }).check();
    await dugme(k, "Kararı uygula").click();
    await dugme(k, "Sonraki aşamayı göster").click();
    await cek(page, "21-spiral-prototip");
    await dugme(k, "Beğenmedim").click();
    await expect(k.getByText("90/200")).toBeVisible();
    await expect(k.getByRole("row", { name: /Sistem performansı/ })).toContainText("Orta 54");
    await cek(page, "22-spiral-karar");
    await dugme(k, "Yeniden değerlendir").click();
    await spiralKapi(page, /^Küçük kapsam/);
    await expect(s.locator("b:visible", { hasText: "35/200" }).first()).toBeVisible(); // dar ve geniş düzende iki ayrı gösterge var
    expect((await sayac(page, "spiral")).bildirim).toBe(2);
    await expect(s.getByRole("heading", { name: "Çorbalar" })).toBeVisible();
  });
});

test.describe("Çevik", () => {
  test("beş geri bildirim de ekranı değiştirir, önce / sonra gösterir, geri alınabilir", async ({ page }) => {
    const s = panel(page, "cevik");
    await dugme(s, "Görevi başlat").click();
    const kok = s.locator(".cv").first();
    const bildir = async (metin: string, yanit = "Yenisini kullan") => {
      await dugme(s, "Geri bildirim").click();
      await dugme(s, metin).click();
      await expect(s.locator('[data-test="once-sonra"]')).toBeVisible();
      await cek(page, `30-cevik-${metin.slice(0, 6).trim()}`);
      await dugme(s, yanit).click();
    };
    const boy = () => kok.evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
    const ilkBoy = await boy();
    await bildir("Yazılar küçük.", "Eskisi kalsın");
    expect(await boy()).toBe(ilkBoy);
    await bildir("Yazılar küçük.");
    expect(await boy()).toBeGreaterThan(ilkBoy);
    await bildir("Renkler uygun değil.");
    await expect(kok).toHaveAttribute("data-palet", "mavi");
    await bildir("Menü çok karmaşık.");
    await expect(dugme(s, "Bütün kategoriler")).toHaveCount(0);
    await dugme(s, "Çorbalar").click();
    await expect(dugme(s, "Bütün kategoriler")).toBeVisible();
    await bildir("Daha fazla özellik istiyorum.");
    await s.getByLabel("Yemek ara").fill("KÖFTE");
    await expect(s.getByRole("listitem")).toHaveCount(2);
    await bildir("Sipariş vermek zor.");
    expect((await sayac(page, "cevik")).bildirim).toBe(6);
    await expect(s.getByText("Sürüm 6")).toBeVisible();

    await dugme(s, /Sürümleri aç/, false).click();
    await dugme(s, "Sürüm 2").click();
    await expect(s.locator('[data-test="once-sonra"] .cv').first()).toHaveAttribute("data-yazi", "0");
    await dugme(s, "Sürüm 2 ile devam et").click();
    await expect(dugme(s, /^Sürüm 2, /, false)).toBeVisible(); // altta kullanılan sürüm yazar
    await dugme(s, /Sürümleri aç/, false).click();
    await dugme(s, "Sürüm 6").click();
    await dugme(s, "Sürüm 6 ile devam et").click();

    await dugme(s, /Izgara köfte/, false).click(); // tek ekranda sipariş
    await s.getByLabel("Adın").fill("Deniz");
    const once = (await sayac(page, "cevik")).hata;
    await s.getByLabel("Öğrenci numaran").fill("2026");
    await s.getByLabel("Öğrenci numaran").blur(); // alandan çıkınca beliren ileti de hatadır (README "gösterilen her hata iletisi")
    await expect(s.getByText("5 rakam daha yaz.")).toBeVisible();
    expect((await sayac(page, "cevik")).hata).toBe(once + 1);
    await s.getByLabel("Öğrenci numaran").fill("20261");
    await dugme(s, /Üye ol/, false).click(); // ekranda duran ileti yeniden sayılmaz
    await expect(s.getByText("4 rakam daha yaz.")).toBeVisible();
    expect((await sayac(page, "cevik")).hata).toBe(once + 1);
    await s.getByLabel("Öğrenci numaran").fill("202612345");
    await dugme(s, /Üye ol/, false).click();
    await expect(s.getByText("Afiyet olsun Deniz")).toBeVisible();
  });

  test("tema ve tercihler", async ({ page }) => {
    const s = panel(page, "cevik");
    await dugme(s, "Görevi başlat").click();
    await dugme(s, "Koyu temaya geç").click();
    await expect(s.locator(".cv").first()).toHaveAttribute("data-tema", "koyu");
    await dugme(s, "Tercihler").click();
    await dugme(s, "Çok büyük").click();
    await dugme(s, "Büyük karolar").click();
    await cek(page, "35-cevik-tercih");
    await page.keyboard.press("Escape");
    await expect(s.locator(".cv").first()).toHaveAttribute("data-yazi", "2");
    await cek(page, "36-cevik-koyu");
  });
});

test.describe("Etkinlik yönetimi", () => {
  test("duraklatınca saat durur ve site kilitlenir; tam ekranda yarım sipariş korunur", async ({ page }) => {
    const s = panel(page, "cevik");
    await dugme(s, "Görevi başlat").click();
    await dugme(s, /Izgara köfte/, false).click();
    await page.waitForTimeout(1300);
    await dugme(page, "Duraklat").click();
    const sure = await page.locator('[data-test="sure-cevik"]').textContent();
    expect(sure).not.toBe("0:00");
    await page.waitForTimeout(1500);
    await expect(page.locator('[data-test="sure-cevik"]')).toHaveText(sure!);
    await dugme(s, "Sürdür").click();
    await expect(page).toHaveURL(/tasarim\/cevik/);
    await expect(panel(page, "selale")).toBeHidden();
    await expect(s.getByRole("heading", { name: "Izgara köfte" })).toBeVisible();
    expect((await s.boundingBox())!.width).toBe(1920);
    await cek(page, "40-cevik-tam");
  });

  test("görev sürerken Yan yana'ya dönünce saat durur; devamda aynı site tam genişlikte, sipariş korunur", async ({ page }) => {
    const s = panel(page, "cevik");
    await dugme(s, "Görevi başlat").click();
    await dugme(s, /Izgara köfte/, false).click();
    await page.waitForTimeout(1200);
    await yanYana(page);
    const sure = await page.locator('[data-test="sure-cevik"]').textContent();
    expect(sure).not.toBe("0:00");
    await page.waitForTimeout(1500);
    await expect(page.locator('[data-test="sure-cevik"]')).toHaveText(sure!);
    await dugme(s, "Sürdür").click();
    await expect(page).toHaveURL(/tasarim\/cevik/);
    expect((await s.boundingBox())!.width).toBe(1920);
    await expect(s.getByRole("heading", { name: "Izgara köfte" })).toBeVisible();
    await expect(page.locator('[data-test="sure-cevik"]')).not.toHaveText(sure!, { timeout: 3000 });
  });

  test("görev bırakılabilir ve öyle raporlanır", async ({ page }) => {
    const s = panel(page, "selale");
    await dugme(s, "Görevi başlat").click();
    await dugme(page, "Duraklat").click();
    await dugme(s, "Görevi bırak").click();
    await dugme(s, "1 Çok kötü").click();
    await dugme(page, "Sonuçlar").click();
    const tablo = page.locator('[data-test="sonuc-tablosu"]');
    await expect(tablo.getByRole("row", { name: /Görev süresi/ })).toContainText("Tamamlanmadı");
    // Grafik tabloyla aynı yazar: denendi ama bitmedi, "Ölçülmedi" değil
    await expect(page.getByRole("figure").filter({ hasText: "Görev süresi" }).getByText("Tamamlanmadı")).toBeVisible();
    await expect(tablo.getByRole("row", { name: /Görev başarısı/ })).toContainText("1 denemede 0 tamam, 1/6 adım");
  });

  test("Kavramlar açıkken saat durur, kapanınca sürer", async ({ page }) => {
    const s = panel(page, "spiral");
    await dugme(s, "Görevi başlat").click();
    await dugme(s, "Kavramlar").click();
    await expect(page.getByText("Spiral duraklatıldı")).toBeVisible();
    await dugme(s, "Siteye dön").click();
    await expect(page.getByText("Spiral sürüyor")).toBeVisible();
  });
});

test.describe("Ekran boyutları", () => {
  for (const [g, y] of [[1920, 1080], [1366, 768], [1280, 720], [390, 844]]) {
    test(`${g}x${y}: yatay taşma yok, sipariş verilebilir`, async ({ page }) => {
      await page.setViewportSize({ width: g, height: y });
      await cek(page, `50-ana-${g}`);
      for (const [id, siparis, ad] of [["selale", selaleSiparis, "Şelale"], ["spiral", spiralSiparis, "Spiral"], ["cevik", cevikSiparis, "Çevik"]] as const) {
        if (g < 900) await dugme(page.getByRole("group", { name: "Tasarım seç" }), ad).click();
        await siparis(page);
        if (g >= 900) expect((await panel(page, id).boundingBox())!.width).toBe(g); // görev tam genişlikte
        await cek(page, `51-${id}-${g}`);
        await dugme(panel(page, id), "4 İyi").click();
        await dugme(panel(page, id), "Sitede serbest gez").click();
        if (g >= 900) await yanYana(page);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      }
      await dugme(page, "Sonuçlar").click();
      await cek(page, `52-sonuc-${g}`);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("Projeler", () => {
  test("eklenen projeler listelenir; web projesi yalıtılmış açılır", async ({ page }) => {
    await page.route(/virtual:projeler/, (r) => r.fulfill({ contentType: "text/javascript", body: 'export default [{"klasor":"ayse-yilmaz","dosyalar":["index.html","baglanti.txt","sunum.pptx"]},{"klasor":"irem-kaya","dosyalar":["afis.svg"]}]' }));
    await page.route("**/projeler/ayse-yilmaz/index.html", (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: "<h1>Kampüs Haritası</h1><script>try{localStorage.x=1;document.body.append('ERİŞTİ')}catch{document.body.append('yalıtık')}</script>" }));
    await page.route("**/projeler/irem-kaya/afis.svg", (r) => r.fulfill({ contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="teal"/></svg>' }));
    await page.reload();
    await dugme(page, "Projeler").click();
    const icerik = page.frameLocator("#proje-gosterim iframe");
    await expect(icerik.getByRole("heading", { name: "Kampüs Haritası" })).toBeVisible();
    await expect(icerik.getByText("yalıtık")).toBeVisible();
    await cek(page, "80-projeler");
    await page.route("**/ayse-yilmaz/baglanti.txt", (r) => r.fulfill({ contentType: "text/plain", body: "Gösterim: https://example.com/video" }));
    await dugme(page, "baglanti.txt").click();
    await expect(page.getByText("Gösterim:")).toBeVisible();
    await expect(page.getByRole("link", { name: "https://example.com/video" })).toBeVisible();
    await dugme(page, "sunum.pptx").click();
    await expect(page.getByText("Bu dosya türü tarayıcıda açılmaz.", { exact: false })).toBeVisible();
    await dugme(page, "İrem Kaya").click();
    await expect(page.getByRole("img", { name: "afis.svg" })).toBeVisible();
  });

  test("projedeki bağlantı yeni sekmede normal açılır; yeni sekmedeki proje dosyası ölçümlere erişemez", async ({ page, context }) => {
    await context.route("https://ornek.test/", (r) => r.fulfill({ contentType: "text/html", body: "<h1>Örnek</h1>" }));
    await page.route(/virtual:projeler/, (r) => r.fulfill({ contentType: "text/javascript", body: 'export default [{"klasor":"ali","dosyalar":["index.html"]}]' }));
    await page.route("**/projeler/ali/index.html", (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: '<a href="https://ornek.test/" target="_blank">Site</a> <a href="/projeler/OKU.md" target="_blank">Dosya</a>' }));
    await page.reload();
    await dugme(page, "Projeler").click();
    const depoOkunur = async (ad: string) => {
      const bag = page.frameLocator("#proje-gosterim iframe").getByRole("link", { name: ad });
      // Sandbox'lı çerçeve ilk tıklamayı kaçırabiliyor: sekme açılana dek yeniden tıkla.
      let sekme: Page | undefined;
      await expect(async () => {
        [sekme] = await Promise.all([context.waitForEvent("page", { timeout: 2000 }), bag.click()]);
      }).toPass();
      await sekme!.waitForLoadState();
      return sekme!.evaluate(() => { try { return localStorage.length >= 0; } catch { return false; } });
    };
    expect(await depoOkunur("Site")).toBe(true);
    expect(await depoOkunur("Dosya")).toBe(false);
  });

  test("proje yokken nasıl ekleneceğini gösterir", async ({ page }) => {
    await page.route(/virtual:projeler/, (r) => r.fulfill({ contentType: "text/javascript", body: "export default []" }));
    await page.reload();
    await dugme(page, "Projeler").click();
    await expect(page.getByRole("link", { name: "Proje ekle" })).toHaveAttribute("href", /upload\/dev\/public\/projeler/);
  });
});

test("telefonda tam ekran düğmesi açar ve kapatır; masaüstünde yok", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#/kur");
  await expect(page.getByRole("button", { name: "Tam ekran", exact: true })).toHaveCount(0);
  await page.setViewportSize({ width: 390, height: 844 });
  const ac = page.getByRole("button", { name: "Tam ekran", exact: true });
  await ac.click();
  await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(true);
  await page.getByRole("button", { name: "Tam ekrandan çık", exact: true }).click();
  await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(false);
  await expect(ac).toBeVisible();
});

// Uzun ad en dar hali: ad başlığın satırında kısalır, simge düğmeleri tek satırda kalır (üçüncü satıra düşen düğme yok)
// Dokunmatik ekran taklidi: düğmeler gerçek telefondaki gibi 44 px (index.css, `pointer: coarse`), en dar hal budur
test.describe("telefon üst çubuğu", () => { test.use({ hasTouch: true, isMobile: true });
for (const [g, y] of [[360, 740], [365, 960], [390, 844]] as const)
  test(`${g}x${y}: telefonda üst çubuk iki satır; ad başlığın yanında, gezinme düğmeleri tek satırda (örnek site ekranları dahil)`, async ({ page }) => {
    await page.setViewportSize({ width: g, height: y });
    await page.evaluate(() => {
      const k = { ...JSON.parse(localStorage.getItem("ibe-katilimci-v1")!), ad: "Abdurrahman Gazi", soyad: "Karahasanoğlu" };
      localStorage.setItem("ibe-katilimci-v1", JSON.stringify(k));
      localStorage.setItem("ibe-katilimcilar-v1", JSON.stringify([k]));
    });
    await page.goto("/#/kur");
    await page.reload();
    const ust = page.getByRole("banner");
    const orta = (l: ReturnType<Page["locator"]>) => l.evaluate((e) => { const k = e.getBoundingClientRect(); return Math.round(k.top + k.height / 2); });
    const dugmeler = ["Etkinlikler", "Sonuçlar", "Projeler", "Tam ekran", "Açık temaya geç"].map((ad) => ust.getByRole("button", { name: ad, exact: true }));
    for (const d of dugmeler) await expect(d).toBeVisible();
    const satirlar = await Promise.all(dugmeler.map(orta));
    expect(new Set(satirlar).size, `gezinme düğmelerinin satırı: ${satirlar}`).toBe(1);
    const ad = page.locator('[data-test="katilimci"]');
    expect(Math.abs((await orta(ad)) - (await orta(ust.getByRole("heading", { level: 1 })))), "ad başlığın satırında").toBeLessThanOrEqual(12);
    expect(await orta(ad)).toBeLessThan(satirlar[0]!);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await cek(page, `ustbar-telefon-${g}`);

    // Örnek site ekranları: görev sürerken yedi düğme (Duraklat dahil) yine tek satırda, durum yazısı markanın altında
    const tekSatir = async (adlar: string[], cekim: string) => {
      const dg = adlar.map((a) => ust.getByRole("button", { name: a, exact: true }));
      for (const d of dg) await expect(d).toBeVisible();
      const st = await Promise.all(dg.map(orta));
      expect(new Set(st).size, `${cekim} düğme satırı: ${st}`).toBe(1);
      for (const d of dg) { const k = (await d.boundingBox())!; expect(Math.min(k.width, k.height), "dokunma alanı").toBeGreaterThanOrEqual(44); }
      expect(await orta(ad)).toBeLessThan(st[0]!);
      expect(await orta(ust.getByText("Görev:"))).toBeGreaterThan(st[0]!);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      await page.evaluate(() => scrollTo(0, 0));
      await cek(page, `${cekim}-${g}`);
    };
    await page.goto("/#/tasarimlar");
    await dugme(page, "Görevi başlat").filter({ visible: true }).first().click();
    await expect(ust.getByText("Şelale sürüyor")).toBeVisible();
    await tekSatir(["Duraklat", "Sıfırla", "Etkinlikler", "Sonuçlar", "Projeler", "Tam ekran", "Açık temaya geç"], "ustbar-ornek-lab");
    await page.goto("/#/sonuclar");
    await tekSatir(["Sıfırla", "Etkinlikler", "Projeler", "Tasarımlara dön", "Tam ekran", "Açık temaya geç"], "ustbar-ornek-sonuclar");
  });
});
