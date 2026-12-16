import { expect, test, type Page } from "@playwright/test";
import { cek, dugme } from "./yardimci";

const tasma = (p: Page) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
const sec = (p: Page, grup: string, ad: string) => p.getByRole("group", { name: grup }).getByRole("radio", { name: ad }).check();
const site = (p: Page) => p.locator('[data-test="kur-site"]');
const GOREV = "Tatlılar arasından en ucuz olanı bul ve sipariş ver.";

test.beforeEach(async ({ page }) => {
  page.on("pageerror", (e) => { throw e; });
  await page.goto("/");
});

/** Pusula dış kaynak yükler (Tailwind CDN, Google Fonts); test internete çıkmasın. */
const pusulaYerine = (p: Page) =>
  p.route(/\/projeler\/tasar.*\/index\.html/, (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: "<button onclick=\"this.textContent='Seçildi'\">Pusula</button>" }));

test("üç etkinlik girişten açılır; Projeler ve Sonuçlar yerinde", async ({ page }) => {
  await pusulaYerine(page);
  await expect(page.getByRole("heading", { level: 3 })).toHaveCount(3);
  await cek(page, "90-giris");

  await page.getByRole("link", { name: /Etkinlik 1/ }).click();
  const cerceve = page.locator('iframe[title="index.html"]');
  await expect(cerceve).toHaveAttribute("sandbox", /^allow-scripts (?!.*allow-same-origin)/);
  await page.frameLocator('iframe[title="index.html"]').getByRole("button", { name: "Pusula" }).click();
  await dugme(page, "Sıradaki: Etkinlik 2").click();
  await expect(page.locator('[data-tasarim="selale"]')).toBeVisible();
  await page.goBack(); // Pusula'daki ilerleme korunur
  await expect(page.frameLocator('iframe[title="index.html"]').getByRole("button", { name: "Seçildi" })).toBeVisible();

  await dugme(page, "Etkinlikler").click();
  await page.getByRole("link", { name: /Etkinlik 3/ }).click();
  await expect(page.getByRole("heading", { name: "Siteni kur" })).toBeVisible();
  await dugme(page, "Projeler").click();
  await expect(page.getByRole("navigation", { name: "Projeler" })).toBeVisible();
  await dugme(page, "Sonuçlar").click();
  await expect(page.getByText("Üç görev de bitince burada yanıtlayabilirsin.")).toBeVisible();
});

test("kur → devret → test → düzelt → önce / sonra; Etkinlik 2 ölçümlerine karışmaz", async ({ page }) => {
  await page.goto("/#/kur");
  const onizleme = page.getByRole("region", { name: "Önizleme" });
  await sec(page, "Konu", "Yemek");
  await expect(onizleme.getByText("Sofra")).toBeVisible();
  await sec(page, "Yazı tipi", "Tırnaklı");
  await sec(page, "Tema rengi", "Yeşil");
  await sec(page, "Sayfa yerleşimi", "Yan menü");
  await expect(onizleme.locator(".ms")).toHaveAttribute("data-yerlesim", "yan");
  expect(await onizleme.locator(".ms").evaluate((e) => getComputedStyle(e).fontFamily)).toContain("Lora");
  await expect(onizleme.locator(".ms-menu")).toHaveCSS("background-color", "rgb(10, 117, 70)");
  await cek(page, "91-kur");

  await dugme(page, "Sırayı başkasına ver").click();
  await cek(page, "92-devret");
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await expect(page.getByRole("heading", { name: GOREV })).toBeFocused();

  // Sayfadan çıkılan test sayılmaz
  await dugme(page, "Sonuçlar").click();
  await expect(page.getByRole("heading", { name: "Kullanılabilirlik sonuçları" })).toBeVisible();
  await page.goBack();
  await expect(page.getByText("Önceki deneme yarıda kaldı ve sayılmadı.", { exact: false })).toBeVisible();
  await dugme(page, "Siteyi ben kurmadım, başlat").click();

  await dugme(site(page), "Çorbalar").click(); // yanlış 1: görevde olmayan bölüm
  await dugme(site(page), "Tatlılar").click();
  await dugme(site(page), "Sipariş ver: Maraş dondurması").click(); // yanlış 2: en ucuz değil
  await expect(site(page).getByRole("status")).toContainText("Görevde istenen bu değil");
  await site(page).getByText("Üstü kızarmış").click(); // yanlış 3: tıklanamayan yer
  await cek(page, "93-test");
  await page.waitForTimeout(1100);
  await dugme(site(page), "Sipariş ver: Fırın sütlaç").click();

  const sonuc = page.locator('[data-test="kur-sonuc"]');
  await expect(sonuc).toContainText("Görev tamamlandı");
  await expect(sonuc.getByRole("definition").nth(1)).toHaveText("3");
  await expect(sonuc.getByRole("definition").first()).toHaveText(/^0:0[1-9]$/);
  await cek(page, "94-sonuc");
  await page.reload(); // kalıcı
  await expect(sonuc).toContainText("Görev tamamlandı");

  await dugme(page, "Tasarımımı düzelt").click();
  await expect(page.getByRole("group", { name: "Konu" })).toHaveCount(0);
  await sec(page, "Tema rengi", "Mor");
  await sec(page, "Sayfa yerleşimi", "Vitrin");
  await dugme(page, "Düzeltmeyi bitir").click();

  const secimler = page.locator('[data-test="kur-secimler"]');
  await expect(secimler.getByRole("row", { name: /Yazı tipi/ })).toContainText("TırnaklıAynı kaldı");
  await expect(secimler.getByRole("row", { name: /Tema rengi/ })).toContainText("YeşilMor");
  await expect(secimler.getByRole("row", { name: /Sayfa yerleşimi/ })).toContainText("Yan menüVitrin");
  const ikisi = page.locator('[data-test="kur-once-sonra"] .ms');
  await expect(ikisi.first()).toHaveAttribute("data-yerlesim", "yan");
  await expect(ikisi.last()).toHaveAttribute("data-yerlesim", "vitrin");
  await cek(page, "95-once-sonra");

  await page.goto("/#/sonuclar");
  await expect(page.getByText("Henüz ölçüm yok.", { exact: false })).toBeVisible();

  await page.goto("/#/kur");
  await dugme(page, "Yeni site").click();
  await dugme(page, "Sil ve yeniden kur").click();
  await expect(page.getByRole("radio", { name: "E-Ticaret" })).toBeChecked();
});

for (const [g, y] of [[1366, 768], [1280, 720], [1024, 768]])
  test(`${g}x${y}: kurma ekranı kaydırmadan sığar, yan menü solda kalır`, async ({ page }) => {
    await page.setViewportSize({ width: g!, height: y! });
    await page.goto("/#/kur");
    await sec(page, "Sayfa yerleşimi", "Yan menü");
    await expect(dugme(page, "Sırayı başkasına ver")).toBeInViewport({ ratio: 1 });
    const [menu, liste] = await Promise.all([".ms-menu", ".ms-liste"].map(async (s) => (await page.locator(s).boundingBox())!));
    expect(menu!.x + menu!.width).toBeLessThanOrEqual(liste!.x + 1);
    await cek(page, `91-kur-${g}`);
  });

test("telefon: yatay taşma yok, site ölçümsüz denenir", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await cek(page, "96-giris-390");
  expect(await tasma(page)).toBeLessThanOrEqual(0);
  await page.goto("/#/kur");
  for (const y of ["Vitrin", "Yan menü", "Akış"]) {
    await sec(page, "Sayfa yerleşimi", y);
    expect(await tasma(page)).toBeLessThanOrEqual(0);
    expect(await page.locator(".ms").evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
    await cek(page, `97-kur-390-${y}`);
  }
  await dugme(page, "Sırayı başkasına ver").click();
  await expect(page.getByText("Telefonda ölçüm yapılmaz", { exact: false })).toBeVisible();
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await dugme(site(page), "Ayakkabı").click();
  expect(await tasma(page)).toBeLessThanOrEqual(0);
  await cek(page, "98-test-390");
  await dugme(site(page), "Sepete ekle: Bez ayakkabı").click();
  await expect(page.locator('[data-test="kur-sonuc"]').getByText("Ölçülmedi")).toHaveCount(3); // süre, yanlış tıklama, bakış
  await dugme(page, "Tasarımımı düzelt").click();
  await dugme(page, "Düzeltmeyi bitir").click();
  await expect(page.getByRole("heading", { name: "Tasarımını değiştirmedin" })).toBeVisible();
  expect(await tasma(page)).toBeLessThanOrEqual(0);
  await cek(page, "99-once-sonra-390");
});
