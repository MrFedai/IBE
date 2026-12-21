import { expect, test } from "@playwright/test";
import { izleyiciAc, pusulaYerine, sahteAktarim, yansitiliyor } from "./ekranlar";
import { dugme, yeniKatilimciGir } from "./yardimci";

// Bu dosyada testler girişsiz başlar.
test.use({ storageState: { cookies: [], origins: [] } });

test("QR adresi: kod kendiliğinden dolar, ad bir kez sorulur, sunum açılır; yenileme ve sayfa geçişi kimliği korur", async ({ context, page }) => {
  await sahteAktarim(context);
  const kod = (await izleyiciAc(page)).replace("-", "");
  const qr = page.locator('[data-test="qr"]');
  await expect(qr.locator("svg")).toBeVisible();
  const adres = (await qr.getAttribute("data-adres"))!;
  expect(adres).toMatch(new RegExp(`#/katil\\?oda=${kod}$`));
  // Yeni oda açılınca QR da değişir
  await dugme(page, "Yeni oda").click();
  await page.getByRole("dialog", { name: "Yeni oda açılsın mı?" }).getByRole("button", { name: "Sil" }).click();
  await expect(qr).not.toHaveAttribute("data-adres", adres);

  const t = await context.newPage();
  await t.goto(adres.slice(adres.indexOf("#") - 1)); // aynı sunucu, QR'nin açtığı adres
  await expect(t.getByLabel("Katılım kodu")).toHaveValue(`${kod.slice(0, 5)}-${kod.slice(5)}`);
  await expect(t.getByLabel(/şifre/i)).toHaveCount(0); // katılımcı şifresi yok
  await dugme(t, "Katıl ve sunumu aç").click();
  await expect(t.getByRole("alert").first()).toHaveText("Ad boş kalamaz.");
  await yeniKatilimciGir(t, "Ayşe", "Yılmaz");
  await expect(t).toHaveURL(/#\/sunum$/);
  await expect(t.getByRole("heading", { name: /Sunum: Hafta 12/ })).toBeVisible();
  await expect(t.locator('[data-test="katilimci"]')).toHaveText("Ayşe Yılmaz");

  await t.reload();
  await expect(t.locator('[data-test="katilimci"]')).toHaveText("Ayşe Yılmaz");
  await t.goto("/#/kur");
  await expect(t.getByRole("heading", { name: "Aynı site, farklı süreç" })).toBeVisible();
  await expect(yansitiliyor(t)).toHaveText("Projektöre yansıtılıyor"); // QR'deki kodla kendiliğinden bağlandı
  // Aynı QR'yi yeniden okutmak adı yeniden sormaz; sunum açıldığı için sıradaki Etkinlik 1 (Pusula)
  await t.goto(adres.slice(adres.indexOf("#") - 1));
  await expect(t).toHaveURL(/#\/$/);
  await expect(t.getByRole("link", { name: /Etkinlik 1/ })).toHaveText("Başla");
  await t.close();

  // Yeni sekme (oturum deposu boş): kod yeniden sorulmaz. Ayrılan, sayfayı yenilese de kendiliğinden bağlanmaz.
  const y = await context.newPage();
  await y.goto("/#/kur");
  await expect(yansitiliyor(y)).toHaveText("Projektöre yansıtılıyor");
  await expect(y.getByRole("dialog")).toHaveCount(0);
  await dugme(y, "Ayrıl").click();
  await y.reload();
  await dugme(y, "Projektöre bağlan").click();
  await expect(y.getByLabel("Oda kodu")).toHaveValue(`${kod.slice(0, 5)}-${kod.slice(5)}`);
});

test("kod elle yazılır; yanlış kod uyarır; çıkış yapınca giriş ekranı döner, sonuçlar silinmez", async ({ page }) => {
  await page.goto("/#/sonuclar");
  await expect(page).toHaveURL(/#\/katil\?geri=%2Fsonuclar/);
  await page.getByLabel("Ad", { exact: true }).fill("Mehmet");
  await page.getByLabel("Soyad", { exact: true }).fill("Demir");
  await page.getByLabel("Katılım kodu").fill("abc");
  await dugme(page, "Katıl ve sunumu aç").click();
  await expect(page.getByRole("alert")).toContainText("Katılım kodu 10 harf ve rakamdır");
  await page.getByLabel("Katılım kodu").fill("");
  await dugme(page, "Katıl ve sunumu aç").click();
  await expect(page).toHaveURL(/#\/sonuclar$/); // girişten önce açılmak istenen sayfaya döner
  await expect(page.getByRole("combobox", { name: "Göster" })).toHaveValue(/^k:/);
  await expect(page.locator('[data-test="katilimci-ozeti"]')).toContainText("Mehmet Demir");

  // Ad düğmesi örnek siteler ve Sonuçlar dahil her ekranda, ad bir kez yazar
  for (const adres of ["/#/", "/#/tasarimlar", "/#/sonuclar"]) {
    await page.goto(adres);
    await expect(page.locator('[data-test="katilimci"]')).toHaveText("Mehmet Demir");
    await expect(page.getByRole("banner").getByText("Mehmet Demir", { exact: true })).toHaveCount(2); // düğme + kapalı çıkış penceresi
  }
  await page.locator('[data-test="katilimci"]').click();
  await page.getByRole("dialog").getByRole("button", { name: "Çıkış yap" }).click();
  await expect(page).toHaveURL(/#\/katil/);
  await yeniKatilimciGir(page, "mehmet ", "DEMİR"); // aynı ad: aynı kimlik
  await page.goto("/#/sonuclar");
  const secenekler = page.getByRole("combobox", { name: "Göster" }).getByRole("option");
  await expect(secenekler).toHaveText(["Mehmet Demir (sen)", "Bütün katılımcılar, ortalama"]);
  await page.locator('[data-test="katilimci"]').click();
  await page.getByRole("dialog").getByRole("button", { name: "Çıkış yap" }).click();
  await yeniKatilimciGir(page, "Mehmet", "Demirci"); // farklı ad: yeni kimlik
  await page.goto("/#/sonuclar");
  await expect(secenekler).toHaveText(["Mehmet Demir", "Mehmet Demirci (sen)", "Bütün katılımcılar, ortalama"]);
});

test("Pusula yanıtları kişinin kimliğiyle saklanır; Sonuçlar'da görünür, başka kişiye geçince boş açılır", async ({ page }) => {
  await page.goto("/");
  await yeniKatilimciGir(page, "Zeynep", "Ak");
  await page.goto("/#/pusula");
  const ic = page.frameLocator('iframe[title="index.html"]');
  await expect(ic.getByText("Soru 1 / 5")).toBeVisible();
  await expect(ic.locator(".q-icon svg")).toHaveCount(5); // her sorunun ikonu var
  for (let i = 0; i < 5; i++) {
    await expect(async () => {
      await ic.locator(`.opt-btn[data-q="${i}"][data-key="B"]`).click({ timeout: 1000 });
      await expect(ic.locator(`.opt-btn[data-q="${i}"][data-key="B"]`)).toContainText("Seçildi", { timeout: 1000 });
    }).toPass();
  }
  await ic.getByRole("button", { name: /Hangi Siteye Gidiyorum/ }).click();
  await page.reload();
  await page.goto("/#/sonuclar");
  const pusula = page.locator('[data-test="pusula-sonuclari"]');
  await expect(pusula).toContainText("E-Ticaret");
  await expect(page.locator('[data-test="katilimci-ozeti"]')).toContainText("1/16");

  await page.goto("/#/pusula"); // yenilemeden sonra da aynı kişinin yanıtı çerçeveye döner
  await expect(ic.getByText("Soru 1 / 5")).toHaveCount(0);
  await page.goto("/#/");
  await expect(page.getByText("1/16 kategori tamamlandı")).toBeVisible();
  await page.locator('[data-test="katilimci"]').click();
  await page.getByRole("dialog").getByRole("button", { name: "Çıkış yap" }).click();
  await yeniKatilimciGir(page, "Can", "Er");
  await page.goto("/#/sonuclar");
  const goster = page.getByRole("combobox", { name: "Göster" });
  await expect(goster).toHaveValue("hepsi"); // Can'ın kaydı yok, Zeynep'in var
  await expect(pusula).toContainText("E-Ticaret");
  await goster.selectOption({ label: "Can Er (sen)" });
  await expect(pusula).toContainText("Ölçülmedi");
});

/** [genişlik, yükseklik, projektör modu]: 1536x864 = 1920 %125, 1280x720 = 1920 %150, 960x600 = 1440 %150 */
for (const [g, y, projektor] of [[1920, 1080], [1440, 900], [1366, 768], [1280, 800], [1536, 864], [1280, 720], [960, 600], [390, 844], [1920, 1080, 1], [1024, 768, 1]] as const)
  test(`Pusula ${g}x${y}${projektor ? " projektör" : ""}: soru kutuları ${g < 700 ? "tek sütun" : "ikişer ikişer"}, boş şerit ve kesik yazı yok`, async ({ page }) => {
    await page.setViewportSize({ width: g, height: y });
    if (projektor) await page.addInitScript(() => { try { localStorage.setItem("ibe-sunum", "1"); } catch { /* yalıtık çerçeve */ } });
    await page.addInitScript((k) => { try { localStorage.setItem("ibe-katilimci-v1", k); } catch { /* yalıtık çerçeve */ } }, JSON.stringify({ id: "e2e-pusula-0001", ad: "Ayla", soyad: "Örnek", oda: null, giris: 1 }));
    await page.goto("/#/pusula");
    const ic = page.frameLocator('iframe[title="index.html"]');
    await expect(ic.getByText("Soru 1 / 5")).toBeVisible();
    await expect(ic.locator(".q-list")).toHaveCSS("display", "grid"); // internetten gelen biçim yüklendi
    for (const kategori of [0, 2]) {
      await ic.locator(`[data-cat-idx="${kategori}"]`).dispatchEvent("click"); // büyütülmüş çerçevede Playwright'ın tıklama noktası kayar
      const o = await ic.locator(".q-list").evaluate((liste) => {
        const kok = document.documentElement;
        const ustler = [...liste.children].map((k) => Math.round(k.getBoundingClientRect().top));
        return {
          satirlar: [...new Set(ustler)].map((u) => ustler.filter((x) => x === u).length),
          boyFarki: Math.abs(liste.children[0]!.getBoundingClientRect().height - liste.children[1]!.getBoundingClientRect().height),
          bosluk: kok.clientWidth - document.querySelector("#main-view")!.getBoundingClientRect().width,
          tasma: kok.scrollWidth - kok.clientWidth,
          kesik: [...document.querySelectorAll("#category-tabs .truncate, .opt-title, .opt-desc, .q-title")].filter((e) => e.scrollWidth > e.clientWidth).map((e) => e.textContent!.trim()),
          govde: parseFloat(getComputedStyle(document.querySelector(".opt-desc")!).fontSize),
        };
      });
      expect(o.tasma).toBe(0);
      expect(o.kesik).toEqual([]);
      expect(o.satirlar).toEqual(g < 700 ? [1, 1, 1, 1, 1] : [2, 2, 1]);
      if (g < 700) { expect(o.govde).toBe(12); continue; }
      expect(o.boyFarki).toBeLessThan(1);
      expect(o.bosluk).toBeLessThan(65); // yalnız iç boşluk
      expect(o.govde).toBeGreaterThanOrEqual(g === 1920 && !projektor ? 20 : 16);
    }
  });

test("projektör ekranı girişsiz açılır; giriş sayfası dış adrese yönlendirmez", async ({ page }) => {
  await pusulaYerine(page);
  await page.goto("/#/izle");
  await expect(page).toHaveURL(/#\/izle$/);
  await page.goto("/#/katil?geri=//kotu.example");
  await yeniKatilimciGir(page, "Ali", "Veli");
  await expect(page).toHaveURL(/#\/sunum$/);
});

test("sunum ekibi parolayla girer; yanlış parola reddedilir, sunum ekip rolüyle açılır, çıkışta rol düşer", async ({ page }) => {
  test.skip(!process.env.EKIP_PAROLASI, "EKIP_PAROLASI ortam değişkeni yok (parola depoya yazılmaz)");
  await page.goto("/#/katil");
  await page.getByRole("tab", { name: "Sunum ekibi" }).click();
  await page.getByLabel("Ad", { exact: true }).fill("Efe");
  await page.getByLabel("Soyad", { exact: true }).fill("Bulut");
  await page.getByLabel("Ekip parolası").fill("yanlis-parola");
  await dugme(page, "Ekip olarak gir").click();
  await expect(page.getByRole("alert")).toContainText("Parola yanlış", { timeout: 15000 });
  await page.getByLabel("Ekip parolası").fill(process.env.EKIP_PAROLASI!);
  await dugme(page, "Ekip olarak gir").click();
  await expect(page).toHaveURL(/#\/sunum$/, { timeout: 15000 });
  await expect(page.locator('iframe[title="Hafta 12 sunumu"]')).toHaveAttribute("src", /\?rol=ekip$/);
  await expect(page.getByText("Sunum ekibi", { exact: true })).toBeVisible();
  await page.locator('[data-test="katilimci"]').click();
  await page.getByRole("dialog").getByRole("button", { name: "Çıkış yap" }).click();
  await yeniKatilimciGir(page, "Ece", "Kaya");
  await expect(page.locator('iframe[title="Hafta 12 sunumu"]')).toHaveAttribute("src", /\?rol=ogrenci$/);
});
