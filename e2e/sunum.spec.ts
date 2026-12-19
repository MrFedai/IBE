import { expect, test, type Page } from "@playwright/test";
import { ayarla, canliEkranlar, etkinlikIki, etkinlikUc, genelEkranlar, pusulaYerine, sahteBakis, selaleTeslim, site, sonuc, type Bak } from "./ekranlar";
import { cek, dugme, panel } from "./yardimci";

test.use({ launchOptions: { args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--auto-accept-this-tab-capture"] } });

const BOYUTLAR = [[1920, 1080], [1366, 768], [1280, 800], [1024, 768]] as const;
const ANA = 18, OTEKI = 12;
const simge = (p: Page) => p.getByRole("button", { name: /^Sunum modu/ });
const sunumAc = (p: Page) => p.addInitScript(() => { try { localStorage.setItem("ibe-sunum", "1"); } catch { /* yalıtık çerçeve */ } });

interface Yazi { punto: number; ana: boolean; metin: string }

/** Görünen her yazının slayt puntosu: yazı boyu × üst öğelerin zoom'u / pencere yüksekliği × 540. Kaydırma alanının dışındakiler de sayılır.
    Muaf: Şelale'nin kendi yazıları (bilinçli kötü), genel bakış ve giriş kartındaki site önizlemeleri. */
const yazilar = (p: Page): Promise<Yazi[]> => p.evaluate(() => {
  const ANA_YAZI = [
    "button, a, h1, h2, h3, h4, legend, select, input, .s18", "[data-test='sapma'], [data-test^='sure-'], [data-test='kur-sure'], [data-test^='sayac-'] dd",
    "[data-test='kur-sonuc'] dd, [data-test='kur-secimler'] dd, figure dd, [data-test='sonuc-tablosu'] td, [data-test='bakis-tablosu'] td:nth-child(3)",
    ".sp label[for], [data-test='spiral-kapi'] label .font-bold, .cv label:not(:has(.sr-only))",
  ].join();
  /** Ana öğenin içindeki ikincil yazı: adım numarası, kategori düğmesindeki ürün sayısı */
  const IKINCIL = ".s12, .sp button .text-\\[var\\(--sp-soluk\\)\\]";
  const gorunur = (e: Element) => { const k = e.getBoundingClientRect(); return k.width > 2 && k.height > 2 && e.checkVisibility({ visibilityProperty: true, opacityProperty: true }); };
  const liste: Yazi[] = [];
  const ekle = (e: Element, metin: string) => {
    if (e.closest(".sl, [data-onizleme], option, [aria-hidden] svg") || !gorunur(e)) return;
    let carpan = e.currentCSSZoom;
    if (e instanceof SVGGraphicsElement) carpan = e.getBoundingClientRect().height / e.getBBox().height; // çizimin ölçeği, zoom içinde
    liste.push({ punto: (parseFloat(getComputedStyle(e).fontSize) * carpan / innerHeight) * 540, ana: !!e.closest(ANA_YAZI) && !e.matches(IKINCIL), metin: metin.trim().slice(0, 40) });
  };
  const gez = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (gez.nextNode()) if (gez.currentNode.textContent!.trim()) ekle(gez.currentNode.parentElement!, gez.currentNode.textContent!);
  for (const g of document.querySelectorAll<HTMLInputElement>("input[type=text], input[type=search], input:not([type])")) ekle(g, g.value || g.placeholder || "(boş girdi)");
  return liste;
});

/** Pencereye, kaydırma alanına ya da karta sığmayan; kaydırınca da tıklanamayan ana düğmeler */
const kusurlar = (p: Page): Promise<string[]> => p.evaluate(() => {
  const l: string[] = [];
  const ad = (e: Element) => `${e.tagName} ${e.className.toString().slice(0, 60)} "${e.textContent!.trim().slice(0, 30)}"`;
  const tas = document.documentElement.scrollWidth - innerWidth;
  if (tas > 0) l.push(`sayfa ${tas} piksel taşıyor`);
  const pencere = [...document.querySelectorAll("dialog[open]")].at(-1);
  for (const e of document.querySelectorAll("body *")) {
    if (e.closest(".sl, [data-onizleme]") || !e.checkVisibility()) continue;
    if (/auto|scroll/.test(getComputedStyle(e).overflowX) && !(e instanceof HTMLSelectElement) && e.scrollWidth > e.clientWidth + 1) l.push(`yana taşan alan: ${ad(e)}`);
    if (!e.matches(".dgm")) continue;
    if (!(e instanceof HTMLSelectElement) && e.scrollWidth > e.clientWidth + 1) l.push(`yazısı sığmayan düğme: ${ad(e)}`);
    const k = e.getBoundingClientRect(), kart = e.parentElement!.closest(".kart")?.getBoundingClientRect();
    if (k.right > innerWidth + 1 || k.left < -1 || (kart && (k.right > kart.right + 1 || k.left < kart.left - 1))) l.push(`kutusundan taşan düğme: ${ad(e)}`);
    if (!e.matches(".dgm-ana:not(:disabled)") || e.closest("[inert]") || (pencere && !pencere.contains(e))) continue;
    e.scrollIntoView({ block: "center" });
    const s = e.getBoundingClientRect();
    if (!e.contains(document.elementFromPoint(s.x + s.width / 2, s.y + s.height / 2))) l.push(`ulaşılamayan düğme: ${ad(e)}`);
  }
  return l;
});

for (const [g, y] of BOYUTLAR)
  for (const [ad, akis] of [["giriş, Pusula, Projeler", genelEkranlar], ["üçlü görünüm, üç sipariş, sonuçlar", etkinlikIki], ["Etkinlik 3 ve göz takibi", etkinlikUc], ["canlı yansıtma: takım ve izleyici", canliEkranlar]] as const)
    test(`${g}x${y}, ${ad}: punto tabanı tutar, yana taşmaz, ana düğmelere ulaşılır`, async ({ page }) => {
      test.setTimeout(180_000);
      await page.setViewportSize({ width: g, height: y });
      await sunumAc(page);
      const bulunan: string[] = [];
      const bak: Bak = async (ekran) => {
        await page.waitForTimeout(450); // açılış hareketi bitsin
        await cek(page, `sunum-${g}-${ekran.replace(/[^\p{L}]+/gu, "-")}`);
        const l = await yazilar(page);
        for (const o of l) if (o.punto < (o.ana ? ANA : OTEKI) - 0.05) bulunan.push(`${ekran}: ${o.punto.toFixed(1)} punto${o.ana ? " (ana)" : ""} "${o.metin}"`);
        bulunan.push(...(await kusurlar(page)).map((k) => `${ekran}: ${k}`));
        const enAz = (ana: boolean) => Math.min(...l.filter((o) => o.ana === ana).map((o) => o.punto)).toFixed(1);
        if (process.env.PUNTO) console.log(`PUNTO|${g}x${y}|${ekran}|${enAz(true)}|${enAz(false)}`);
      };
      await akis(page, bak);
      expect(bulunan).toEqual([]);
    });

test("simge büyük yazıyı ve tam ekranı açar, kapatır; tercih saklanır ama tam ekran kendiliğinden açılmaz", async ({ page }) => {
  await page.goto("/");
  const kok = () => page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  const tam = () => page.evaluate(() => document.fullscreenElement !== null);
  const ilk = await kok();
  await expect(simge(page)).toHaveAttribute("aria-pressed", "false");
  await simge(page).click();
  await expect(simge(page)).toHaveAttribute("aria-pressed", "true");
  await expect.poll(tam).toBe(true);
  expect(await kok()).toBeGreaterThan(ilk);
  await page.reload();
  await expect(simge(page)).toHaveAttribute("aria-pressed", "true");
  expect(await kok()).toBeGreaterThan(ilk);
  await simge(page).click();
  await expect(simge(page)).toHaveAttribute("aria-pressed", "false");
  await expect.poll(tam).toBe(false);
  expect(await kok()).toBe(ilk);
  expect(await page.evaluate(() => localStorage.getItem("ibe-sunum"))).toBeNull();
});

test("tarayıcı tam ekrana izin vermezse yazı yine büyür; telefonda saklı tercih etkisizdir", async ({ page }) => {
  await page.addInitScript(() => { Element.prototype.requestFullscreen = () => Promise.reject(new TypeError("ret")); });
  await page.goto("/");
  await simge(page).click();
  await expect(page.locator("html")).toHaveAttribute("data-sunum");
  const kok = () => page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  expect(await kok()).toBeGreaterThan(25);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await kok()).toBe(15);
});

test("siteler bütün olarak büyür: her yazı aynı oranda", async ({ page }) => {
  const boylar = (secici: string) => page.locator(secici).first().evaluate((k) => [k, ...k.querySelectorAll(":not(svg, svg *)")].map((e) => parseFloat(getComputedStyle(e).fontSize) * k.currentCSSZoom)); // gizli öğenin kendi zoom'u okunmaz
  for (const [adres, secici] of [["tasarim/selale", ".sl"], ["tasarim/spiral", ".sp"], ["tasarim/cevik", ".cv"]]) {
    await page.goto(`/#/${adres}`);
    const once = await boylar(secici!);
    await simge(page).click();
    const oran = (await boylar(secici!)).map((b, i) => b / once[i]!);
    expect(Math.min(...oran)).toBeGreaterThan(1.5);
    expect(Math.max(...oran) - Math.min(...oran)).toBeLessThan(0.02);
    await simge(page).click();
  }
});

test("Pusula çerçevesi büyür, içindeki düğme tıklanır", async ({ page }) => {
  await sunumAc(page);
  await pusulaYerine(page);
  await page.goto("/#/pusula");
  const cerceve = page.locator('iframe[title="index.html"]');
  const ic = page.frameLocator('iframe[title="index.html"]').locator("button");
  await expect(ic).toHaveText("Pusula");
  expect(await cerceve.evaluate((e) => e.currentCSSZoom)).toBeCloseTo(2, 2); // 12 piksel = 12 punto
  const k = await ic.evaluate((e) => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  const d = (await cerceve.boundingBox())!;
  // Sandbox'lı çerçeve ilk tıklamayı kaçırabiliyor (etkinlik.spec.ts'teki gibi): seçilene dek yeniden tıkla.
  await expect(async () => {
    if ((await ic.textContent()) !== "Seçildi") await page.mouse.click(d.x + k.x * 2, d.y + k.y * 2);
    await expect(ic).toHaveText("Seçildi", { timeout: 1000 });
  }).toPass();
});

test("bakış büyütülmüş sitede doğru bölgeye düşer, ısı haritasındaki leke oradadır", async ({ page }) => {
  test.setTimeout(90_000);
  await sunumAc(page);
  await sahteBakis(page);
  await page.goto("/#/kur");
  await selaleTeslim(page, "renkkoru", [["Tanıtım alanı", "Yok"]]);
  await page.getByRole("checkbox", { name: /Göz takibine izin/ }).check();
  await page.getByRole("checkbox", { name: /Ekran paylaşımına izin/ }).check();
  await dugme(page, "Onaylıyorum, kamerayı aç").click();
  await dugme(page, "Ayara başla").click();
  await ayarla(page);
  await dugme(page, "Görevi başlat").click();
  await dugme(page, "Okudum, başla").click();

  // Her bölgenin ortası, ekranda göründüğü yerde kendi bölgesini verir
  const yanlis = await site(page).locator("[data-bolge]").evaluateAll((l) => l.filter((e) => {
    e.scrollIntoView({ block: "center" });
    const k = e.getBoundingClientRect();
    return document.elementFromPoint(k.x + k.width / 2, k.y + k.height / 2)?.closest("[data-bolge]") !== e;
  }).map((e) => (e as HTMLElement).dataset.bolge));
  expect(yanlis).toEqual([]);

  await dugme(site(page), "Ayakkabı").click();
  const fiyat = site(page).locator('[data-bolge="fiyat"]').first();
  await fiyat.hover();
  await page.waitForTimeout(2500);
  const [f, s] = [(await fiyat.boundingBox())!, (await site(page).boundingBox())!];
  const yer = { x: (f.x + f.width / 2 - s.x) / s.width, y: (f.y + f.height / 2 - s.y) / s.height };
  await dugme(site(page), "Sepete ekle: Bez ayakkabı").click();
  await expect(sonuc(page).getByRole("row").nth(1)).toHaveText(/^Fiyatlar%[4-9]\d$/);
  const harita = page.locator('[data-test="isi-haritasi"]');
  await harita.getByRole("button").last().click();
  const [r, , b] = await harita.getByRole("img").evaluate((t, o) => { const k = t as HTMLCanvasElement; return [...k.getContext("2d")!.getImageData(Math.round(o.x * k.width), Math.round(o.y * k.height), 1, 1).data]; }, yer);
  expect(r).toBeGreaterThan(150);
  expect(b).toBeLessThan(90);
  await expect(panel(page, "selale")).toBeHidden();
});
