import { expect, test, devices } from "@playwright/test";
import { pusulaYerine } from "./ekranlar";

// Telefonda çerçeveli sayfalar (Sunum, Pusula) ekrana sığar: alttaki düğmeler ekran dışında kalmaz, dokunulur.
const { defaultBrowserType: _, ...se } = devices["iPhone SE"];
// Ölçek 1: Chrome 159, öykünülen 2x ekranda ayrı süreçteki çerçevenin içini yarı boyda sayar, dokunuş düğmeyi ıskalar.
// Gerçek 2x ekranda (--force-device-scale-factor=2) sorun yok; yerleşim CSS pikseliyle ölçüldüğü için sonuç değişmez.
test.use({ ...se, deviceScaleFactor: 1 });

const SAHTE_SUNUM = `<!doctype html><meta charset="utf-8"><body style="margin:0;height:100dvh;display:flex;flex-direction:column">
<main style="flex:1">slayt</main><button id="next" style="height:44px" onclick="this.textContent='Geçti'">İleri</button></body>`;

test("telefon: sunum ve Pusula çerçevesi ekrana sığar, alttaki düğmeye dokunulur", async ({ page }) => {
  await pusulaYerine(page);
  await page.route(/algiyi-tasarlamak-ibe-atolyesi\.netlify\.app/, (r) => r.fulfill({ body: SAHTE_SUNUM, contentType: "text/html" }));
  await page.goto("/#/sunum");
  const sunum = page.locator('iframe[title="Hafta 12 sunumu"]');
  const alt = async () => { const b = (await sunum.boundingBox())!; return b.y + b.height; };
  await expect.poll(alt).toBeLessThanOrEqual(page.viewportSize()!.height + 1);
  const ileri = page.frameLocator('iframe[title="Hafta 12 sunumu"]').locator("#next");
  await ileri.tap();
  await expect(ileri).toHaveText("Geçti");
  await page.getByRole("button", { name: "Sıradaki: Etkinlik 1" }).tap();
  await expect(page).toHaveURL(/#\/pusula$/);
  const pusula = (await page.locator('iframe[title="index.html"]').boundingBox())!;
  expect(pusula.y + pusula.height).toBeLessThanOrEqual(page.viewportSize()!.height + 1);
  await page.getByRole("button", { name: "Sıradaki: Etkinlik 2" }).tap();
  await expect(page).toHaveURL(/#\/kur$/);
});
