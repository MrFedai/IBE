import { expect, test, type Page } from "@playwright/test";
import { cek, cevikSiparis, dugme, panel, sayac, selaleSiparis, spiralKapi, spiralSiparis, yanYana } from "./yardimci";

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

  // Kapanış sorusu: eksik yanıt kaydedilmez, kaydedilen sonuç ekranında görünür ve kalıcıdır
  const soru = page.locator('[data-test="boyut-sorusu"]');
  await soru.getByRole("group", { name: "Küçük proje" }).getByRole("radio", { name: "Şelale" }).check();
  await dugme(soru, "Yanıtı kaydet").click();
  await expect(soru.getByRole("alert")).toHaveText("Her proje boyutu için bir yöntem seç.");
  await soru.getByRole("group", { name: "Orta proje" }).getByRole("radio", { name: "Spiral" }).check();
  await soru.getByRole("group", { name: "Büyük proje" }).getByRole("radio", { name: "Çevik" }).check();
  await soru.getByRole("group", { name: "Büyük proje" }).getByRole("textbox").fill("İhtiyaçlar yolda değişir");
  await cek(page, "06-boyut-form");
  await dugme(soru, "Yanıtı kaydet").click();
  await expect(soru.getByText("İhtiyaçlar yolda değişir")).toBeVisible();
  await page.reload();
  await expect(soru.getByRole("definition").filter({ hasText: "Spiral" })).toBeVisible();
  await cek(page, "07-boyut-yanit");

  await dugme(page, "Yeni katılımcı").click();
  await expect(page.getByText("Katılımcı 2", { exact: true })).toBeVisible();
  await expect(page.getByText("Sırada Spiral")).toBeVisible();
  await dugme(page, "Sonuçlar").click();
  await expect(page.locator('[data-test="sonuc-bos"]')).toBeVisible(); // yeni katılımcının ölçümü yok: tablo yerine ölçüt tanımları
  await page.getByRole("combobox", { name: "Göster" }).selectOption("hepsi");
  await expect(tablo.getByRole("row", { name: /Memnuniyet/ })).toContainText("5 / 5");
  await expect(soru.getByText("1 katılımcı yanıtladı.", { exact: false })).toBeVisible();

  await dugme(page, "Sıfırla").click();
  await dugme(page, /Bütün katılımcıları sil/, false).click();
  await expect(page.getByText("Katılımcı 1", { exact: true })).toBeVisible();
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
  test("yanlış yol: işlevsiz düğme, anlamsız hata, çalışmayan liste, şartname yanıtı", async ({ page }) => {
    const s = panel(page, "selale");
    await dugme(s, "Görevi başlat").click();
    await dugme(s, "SİPARİŞ VER").click();
    await s.getByText("İşbu sistem").click();
    expect(await sayac(page, "selale")).toMatchObject({ yanlis: 2, hata: 0 });

    await s.getByRole("navigation").getByRole("button", { name: "Gıda Talep İşlemleri" }).click();
    await dugme(s, "LİSTELE").click();
    await expect(s.getByRole("alert")).toHaveText("Hata: Listeleme yapılamadı.");
    expect((await sayac(page, "selale")).hata).toBe(1);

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

  for (const [ad, sunum] of [["", false], [", sunum modunda da", true]] as const)
    test(`bildirim düğmesi en çok üç kez kaçar${ad}; Esc ve klavye kapatır`, async ({ page }) => {
      if (sunum) await page.getByRole("button", { name: /^Sunum modu/ }).click();
      await page.clock.install();
      const s = panel(page, "selale");
      await dugme(s, "Görevi başlat").click();
      const b = s.locator('[data-test="selale-bildirim"]');
      await page.clock.runFor(7500);
      await expect(b).toBeVisible();
      const kapat = dugme(b, "Bildirimi kapat");
      /** Konum değil köşe okunur: kayma sürerken ölçülen konum yanıltır */
      const kose = () => kapat.evaluate((e) => ["left", "right", "top", "bottom"].filter((k) => e.style.getPropertyValue(k)).join());
      const yaklas = async () => {
        const k = (await kapat.boundingBox())!;
        await page.mouse.move(1, 1);
        await page.mouse.move(k.x + k.width * 0.9, k.y + k.height / 2); // büyütülmüş düğmenin kenarı da kaçırır
      };
      const kutu = (await b.boundingBox())!;
      for (let i = 0; i < 3; i++) {
        const once = await kose();
        await yaklas();
        await expect.poll(kose).not.toBe(once);
        for (let t = 0; t < 8; t++) { // kayarken de bildirimin içinde kalır
          await page.clock.runFor(60);
          const k = (await kapat.boundingBox())!;
          expect(k.x).toBeGreaterThanOrEqual(kutu.x - 1);
          expect(k.x + k.width).toBeLessThanOrEqual(kutu.x + kutu.width + 1);
        }
        await page.clock.runFor(600);
      }
      const son = await kose();
      for (let i = 0; i < 4; i++) {
        await yaklas();
        await page.clock.runFor(700);
        await page.waitForTimeout(100);
        expect(await kose()).toBe(son);
      }
      await page.keyboard.press("Escape");
      await expect(b).toBeHidden();
      await page.clock.runFor(15500);
      await expect(b).toBeVisible();
      await kapat.focus();
      await page.keyboard.press("Enter");
      await expect(b).toBeHidden();
    });

  test("reklamlar üst üste binmez, kapatılır ve içerik genişler", async ({ page }) => {
    const s = panel(page, "selale");
    await dugme(s, "Görevi başlat").click();
    const reklam = s.getByRole("complementary");
    await expect(reklam).toHaveCount(3);
    const k = await Promise.all([0, 1, 2].map(async (i) => (await reklam.nth(i).boundingBox())!));
    for (const [a, b] of [[0, 1], [0, 2], [1, 2]]) {
      const ortusme = k[a].x < k[b].x + k[b].width && k[b].x < k[a].x + k[a].width && k[a].y < k[b].y + k[b].height && k[b].y < k[a].y + k[a].height;
      expect(ortusme).toBe(false);
    }
    const once = (await s.locator("main").boundingBox())!.width;
    await dugme(s, "HALI YIKAMA reklamını kapat").click();
    expect((await s.locator("main").boundingBox())!.width).toBeGreaterThan(once);
  });

  test("form: kurallar birer birer açılır, üçüncü başarısız denemede ipucu çıkar", async ({ page }) => {
    const s = panel(page, "selale");
    await dugme(s, "Görevi başlat").click();
    await s.getByRole("navigation").getByRole("button", { name: "Gıda Talep İşlemleri" }).click();
    await s.getByLabel("Hizmet kalemi:").selectOption("corba");
    await dugme(s, "seçimi onayla").click();
    await dugme(s, "LİSTELE").click();
    await s.getByRole("radio").first().check();
    await dugme(s, "ileri >>").click();
    await s.getByRole("checkbox").check();
    await cek(page, "10-selale-kunye");
    await dugme(s, "talep sepetine aktar").click();
    await dugme(s, "Devam").click();
    await expect(s.getByRole("alert")).toHaveText("Hata: Sepet tutarsız.");
    await s.getByLabel("Adet").fill("1");
    await dugme(s, "sepeti güncelle").click();
    await dugme(s, "Devam").click();
    const kurallar = s.locator("#sl-kurallar li");
    await expect(kurallar).toHaveCount(1);
    await s.getByLabel("Şifre:").fill("abcdef");
    await expect(kurallar).toHaveCount(2);
    await s.getByLabel("Şifre:").fill("abcd12");
    await expect(kurallar).toHaveCount(3);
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
