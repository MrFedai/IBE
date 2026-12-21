import { expect, type Locator, type Page } from "@playwright/test";

export const panel = (p: Page, id: string) => p.locator(`[data-tasarim="${id}"]`);
export const dugme = (k: Locator | Page, ad: string | RegExp, exact = true) => k.getByRole("button", { name: ad, exact });
export const sayac = async (p: Page, id: string) => {
  const t = await p.locator(`[data-test="sayac-${id}"] dd`).allTextContents();
  return { yanlis: Number(t[0]), hata: Number(t[1]), bildirim: Number(t[2]) };
};

/** Ekran görüntüsü yalnız EKRAN=<klasör> verilirse alınır. */
/** Geniş ekranda görev tam ekran açılır; Yan yana genel bakışa döner. */
export const yanYana = async (p: Page) => { await p.getByRole("button", { name: "Yan yana", exact: true }).click(); await expect(p).toHaveURL(/tasarimlar/); };

/** Giriş ekranı: ad ve soyad bir kez; katılınca yönlendirilen sayfa beklenir */
export async function yeniKatilimciGir(p: Page, ad: string, soyad: string) {
  await expect(p).toHaveURL(/#\/katil/);
  await p.getByLabel("Ad", { exact: true }).fill(ad);
  await p.getByLabel("Soyad", { exact: true }).fill(soyad);
  await p.getByRole("button", { name: "Katıl ve sunumu aç" }).click();
  await expect(p).not.toHaveURL(/#\/katil/);
}

export const cek = async (p: Page, ad: string) => {
  if (process.env.EKRAN) { await p.waitForTimeout(450); await p.screenshot({ path: `${process.env.EKRAN}/${ad}.png` }); }
};

export async function selaleSiparis(p: Page, basla = true) {
  const s = panel(p, "selale");
  if (basla) await dugme(s, "Görevi başlat").click();
  await s.getByRole("navigation").getByRole("button", { name: "Gıda Talep İşlemleri" }).click();
  await s.getByLabel("Hizmet kalemi:").selectOption("ana");
  await dugme(s, "Seçimi onayla").click();
  await dugme(s, "Listele").click();
  await s.getByRole("radio").first().check();
  await dugme(s, "İleri").click();
  await s.getByRole("checkbox").check();
  await dugme(s, "Talep sepetine aktar").click();
  await s.getByLabel("Adet").fill("1");
  await dugme(s, "Sepeti güncelle").click();
  await dugme(s, "Devam").click();
  await s.getByLabel("Ad soyad:").fill("Deniz Test");
  await s.getByLabel("Sicil / Ö. No:").fill("202612345");
  await s.getByLabel("Şifre:").fill("Pilav25!");
  await dugme(s, "Kaydet").click();
  await dugme(s, "Onayla").click();
  await expect(s.getByText("Talebiniz kayda alınmıştır.")).toBeVisible();
}

export async function spiralKapi(p: Page, karar: RegExp) {
  const k = p.locator('[data-test="spiral-kapi"]');
  await k.getByRole("radio", { name: karar }).check();
  await dugme(k, "Kararı uygula").click();
  if (!karar.source.includes("Ertele")) await dugme(k, "Beğendim").click();
  await dugme(k, "Git, devam et").click();
}

export async function spiralSiparis(p: Page, basla = true) {
  const s = panel(p, "spiral");
  if (basla) await dugme(s, "Görevi başlat").click();
  await dugme(s, /Ana yemekler/, false).click();
  await spiralKapi(p, /^Küçük kapsam/);
  await dugme(s, "Izgara köfte detayı").click();
  await dugme(s, "Sepete ekle").click();
  await spiralKapi(p, /^Küçük kapsam/);
  await s.getByLabel("Ad soyad").fill("Deniz Test");
  await s.getByLabel("Öğrenci numarası").fill("202612345");
  await s.getByLabel("Şifre").fill("deneme123");
  await dugme(s, "Siparişi tamamla").click();
  await spiralKapi(p, /^Ertele/);
  await expect(s.getByText("Siparişin alındı")).toBeVisible();
}

export async function cevikSiparis(p: Page, basla = true) {
  const s = panel(p, "cevik");
  if (basla) await dugme(s, "Görevi başlat").click();
  await dugme(s, "Ana yemekler").click();
  await dugme(s, /Izgara köfte/, false).click();
  await dugme(s, "Sepete ekle").click();
  await s.getByLabel("Adın").fill("Deniz Test");
  await s.getByLabel("Öğrenci numaran").fill("202612345");
  await dugme(s, /Üye ol ve siparişi tamamla/, false).click();
  await expect(s.getByText("Afiyet olsun Deniz")).toBeVisible();
}

/** Etkinlik 3 görev kartı: onay kutusu işaretlenmeden test başlamaz */
export async function gorevOku(p: Page) {
  await p.getByRole("checkbox", { name: "Görevi anladım" }).check();
  await dugme(p, "Okudum, başla").click();
}
