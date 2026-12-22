import { expect, test, type Page } from "@playwright/test";
import { constants, createCipheriv, createHash, generateKeyPairSync, publicEncrypt, randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import { cek } from "./yardimci";

/** Sunumun sınıf raporları sayfası (davetli içeriği, toplu bakış bizim). Ekip parolası kullanılmaz: sahte anahtar çifti
    tarayıcının anahtar deposuna konur, raporlar onunla şifrelenir; sayfanın gerçek okuma ve çözme yolu koşar. */
const SAYFA = "/projeler/IBE-Hafta12-Sunum/site/sinif.html";
const cift = generateKeyPairSync("rsa", { modulusLength: 2048 });

export interface Gorunum { title: string; slide: number; key: string; html: string; w: number; h: number; count: number; grid: number[] }
export interface Rapor { ad: string; kod: string; css?: string; states: Gorunum[]; bozuk?: boolean }

const sifrele = (anahtar: Buffer, veri: unknown) => {
  const iv = randomBytes(12), c = createCipheriv("aes-256-gcm", anahtar, iv);
  return { iv: iv.toString("base64"), cipher: Buffer.concat([c.update(JSON.stringify(veri)), c.final(), c.getAuthTag()]).toString("base64") };
};

/** Raporlar en yeniden eskiye verilir (sunucunun sırası). `bekle`: her raporun okunmasından önce. */
export async function sinifAc(page: Page, raporlar: Rapor[], bekle: () => Promise<void> = async () => {}) {
  const kayit = raporlar.map((r, i) => {
    const anahtar = randomBytes(32), bas = sifrele(anahtar, { name: r.ad, code: r.kod, views: r.states.length });
    const govde = sifrele(anahtar, { fullName: r.ad, code: r.kod, date: "22.12.2026", error: 0.05, css: r.css ?? "body{margin:0}", states: r.states });
    return {
      satir: { id: `rapor-${i}`, headIV: bas.iv, head: bas.cipher, received: Date.UTC(2026, 11, 22, 9) - i * 60_000,
        wrapped: publicEncrypt({ key: cift.publicKey, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: "sha256" }, anahtar).toString("base64") },
      govde: r.bozuk ? { ...govde, cipher: randomBytes(64).toString("base64") } : govde,
    };
  });
  const istekler: string[] = [];
  await page.route("**/.netlify/functions/sinif?*", async (yol) => {
    const { searchParams: s } = new URL(yol.request().url());
    istekler.push(`${yol.request().method()} ${s.get("action")}`);
    if (s.get("action") === "list") return yol.fulfill({ json: kayit.map((k) => k.satir) });
    await bekle();
    return yol.fulfill({ json: kayit.find((k) => k.satir.id === s.get("id"))!.govde });
  });
  // Laboratuvar projeleri yalıtılmış kökende sunar (anahtar deposu kapalı); Netlify'daki gibi başlıksız verilir
  await page.route(`**${SAYFA}`, (yol) => yol.fulfill({ path: `public${SAYFA}`, contentType: "text/html; charset=utf-8" }));
  await page.goto(SAYFA);
  await page.evaluate(async (b64) => {
    const der = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const signing = await crypto.subtle.importKey("pkcs8", der, { name: "RSA-PSS", hash: "SHA-256" }, false, ["sign"]);
    const decrypting = await crypto.subtle.importKey("pkcs8", der, { name: "RSA-OAEP", hash: "SHA-256" }, false, ["unwrapKey"]);
    await new Promise<void>((tamam, hata) => {
      const q = indexedDB.open("ibe-sinif", 1);
      q.onupgradeneeded = () => q.result.createObjectStore("keys");
      q.onerror = () => hata(q.error);
      q.onsuccess = () => { const t = q.result.transaction("keys", "readwrite"); t.objectStore("keys").put({ signing, decrypting }, "team"); t.oncomplete = () => { q.result.close(); tamam(); }; };
    });
  }, cift.privateKey.export({ type: "pkcs8", format: "der" }).toString("base64"));
  await page.reload();
  await expect(page.locator("#roster")).toBeVisible();
  return istekler;
}

interface Ekran { w: number; h: number; top: number; height: number }
const GENIS: Ekran = { w: 1920, h: 1080, top: 84, height: 920 }, KISA: Ekran = { w: 1280, h: 640, top: 84, height: 480 }, TELEFON: Ekran = { w: 390, h: 844, top: 120, height: 600 };

/** Uygulama çerçevesinde (x, y) oranındaki noktaya `ms` süre bakış: sunumun kaydettiği pencere ızgarasıyla. */
const bak = (slide: number, durum: string, e: Ekran, [x, y]: [number, number], ms: number): Gorunum => {
  const grid = Array<number>(576).fill(0);
  grid[Math.floor(((e.top + y * e.height) / e.h) * 18) * 32 + Math.floor(x * 32)] = ms;
  return { title: `${slide + 1}. Uygulama ${slide} · ${durum}`, slide, key: `<main>${durum} | ${slide}</main>|${e.top}|${e.height}`, w: e.w, h: e.h, count: 9, grid,
    html: `<div style="position:absolute;left:0;top:${e.top}px;width:100%;height:${e.height}px;background:#e8f0da"><h1>${durum}</h1></div>` };
};

const NOKTA: [number, number] = [0.52, 0.14], OTEKI: [number, number] = [0.2, 0.8];
const SINIF: Rapor[] = [
  { ad: "Ayla Örnek", kod: "K-1", states: [bak(4, "Kapı", GENIS, NOKTA, 60_000), bak(8, "İndirme", GENIS, NOKTA, 900)] },
  { ad: "Bora Deneme", kod: "K-2", states: [bak(4, "Kapı", KISA, NOKTA, 500), bak(8, "İndirme", KISA, OTEKI, 900)] },
  { ad: "Bozuk Kayıt", kod: "K-3", bozuk: true, states: [bak(4, "Kapı", GENIS, NOKTA, 100)] },
  { ad: "Cem Telefon", kod: "K-4", states: [bak(4, "Kapı", TELEFON, OTEKI, 700), bak(12, "Şifre", TELEFON, NOKTA, 700)] },
  { ad: "AYLA ÖRNEK ", kod: "K-5", states: [bak(4, "Kapı", GENIS, OTEKI, 90_000)] }, // Ayla'nın eski raporu: sayılmaz
  { ad: "Katılımcı", kod: "K-6", states: [bak(12, "Şifre", GENIS, NOKTA, 700)] },
  { ad: "Katılımcı", kod: "K-7", states: [bak(12, "Şifre", KISA, NOKTA, 700)] }, // adsız iki ayrı öğrenci
];

const kartlar = (page: Page) => page.locator(".mergedCard button").allTextContents();
/** Karttaki toplu ızgara: en yoğun satır ile sütun ve o satır komşuluğunun payı */
const izgara = (page: Page, kart: number) => page.locator(".mergedCard .surface").nth(kart).evaluate((e) => (e as HTMLElement & { group: { grid: number[] } }).group.grid);
const tepe = (g: number[]) => { const i = g.indexOf(Math.max(...g)); return [Math.floor(i / 32), i % 32]; };

test("toplu bakış: farklı boydaki ekranlarda aynı nokta aynı hücreye düşer, öğrenciler eşit ağırlıkta", async ({ page }) => {
  const istekler = await sinifAc(page, SINIF);
  await page.getByRole("button", { name: "Toplu bakış" }).click();
  await expect(page.locator("#classCount")).toHaveText("5 öğrenci · 7 rapor · 1 açılamadı");
  expect(await kartlar(page)).toEqual(["2 öğrenci1. Kapı", "1 öğrenci2. Kapı", "2 öğrenci1. İndirme", "2 öğrenci1. Şifre", "1 öğrenci2. Şifre"]);

  // Pencere ızgarasında aynı nokta iki ayrı satırdır; doğrudan toplansaydı kayardı
  const satir = (g: Gorunum) => Math.floor(g.grid.findIndex(Boolean) / 32);
  expect(satir(SINIF[0].states[0])).not.toBe(satir(SINIF[1].states[0]));
  const tek = await page.evaluate(([a, b]) => { // sayfanın kendi işlevleri
    const s = window as unknown as { frameOf(g: Gorunum): unknown; frameGrid(g: Gorunum, f: unknown): number[] };
    return [a, b].map((g) => s.frameGrid(g, s.frameOf(g)));
  }, [SINIF[0].states[0], SINIF[1].states[0]]);
  const hedef = [Math.floor(NOKTA[1] * 18), Math.floor(NOKTA[0] * 32)];
  expect(tek.map(tepe)).toEqual([hedef, hedef]);
  expect(tek.map((g) => Math.round(g.reduce((x, y) => x + y)))).toEqual([60_000, 500]); // süre kaybolmaz

  const kapi = await izgara(page, 0);
  expect(tepe(kapi)).toEqual(hedef);
  expect(kapi.reduce((x, y) => x + y)).toBeCloseTo(2); // 60 sn bakan da 0,5 sn bakan da 1
  const indirme = await izgara(page, 2); // iki ayrı noktaya bakan iki öğrenci: iki leke, eşit pay
  const pay = (sutun: number) => indirme.filter((_, i) => i % 32 === sutun).reduce((x, y) => x + y);
  expect([pay(Math.floor(NOKTA[0] * 32)), pay(Math.floor(OTEKI[0] * 32))].map((v) => +v.toFixed(6))).toEqual([1, 1]);
  expect(new Set(istekler)).toEqual(new Set(["GET list", "GET read"])); // sunucuya yazılmaz
});

for (const [w, h] of [[1440, 900], [390, 844]] as const) {
  test(`toplu bakış ${w}x${h}: taşma yok, kart büyür, listeye dönülür`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await sinifAc(page, SINIF);
    await cek(page, `sinif-liste-${w}`);
    await page.getByRole("button", { name: "Toplu bakış" }).click();
    await expect(page.locator(".mergedCard")).toHaveCount(5);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await expect(page.locator(".mergedCard canvas").first()).toBeVisible();
    await cek(page, `sinif-toplu-${w}`);
    for (const ad of ["2 öğrenci 1. Kapı", "1 öğrenci 2. Kapı"]) { // masaüstü ve telefon yerleşimi
      await page.getByRole("button", { name: ad }).click();
      const pencere = page.getByRole("dialog");
      await expect(pencere.locator("canvas")).toBeVisible();
      const k = (await pencere.boundingBox())!;
      expect(k.x >= 0 && k.y >= 0 && k.x + k.width <= w && k.y + k.height <= h).toBe(true);
      await cek(page, `sinif-buyuk-${w}-${ad[0]}`);
      await pencere.getByRole("button", { name: "Kapat" }).click();
    }
    await page.getByRole("button", { name: "← Sınıf listesi" }).click();
    await expect(page.locator(".studentRow")).toHaveCount(SINIF.length);
  });
}

test("toplu bakış: ilerleme yazılır, yarıda dönülünce ekran geri gelmez; rapor yoksa boş durum", async ({ page }) => {
  let birak = () => {};
  const kapi = new Promise<void>((t) => { birak = t; });
  await sinifAc(page, SINIF, () => kapi);
  await page.getByRole("button", { name: "Toplu bakış" }).click();
  await expect(page.locator("#classCount")).toHaveText("1 / 7 rapor");
  await page.getByRole("button", { name: "← Sınıf listesi" }).click();
  birak();
  await expect(page.locator(".studentRow").first()).toBeVisible();
  await expect(page.locator(".mergedCard")).toHaveCount(0);
  await page.unrouteAll();
  await sinifAc(page, []);
  await page.getByRole("button", { name: "Toplu bakış" }).click();
  await expect(page.locator("#classCount")).toHaveText("Henüz tamamlanmış bir öğrenci raporu yok.");
});

test("tek öğrenci raporu ve PDF önceki gibi çalışır", async ({ page }) => {
  await sinifAc(page, SINIF);
  await page.getByRole("button", { name: "Raporu aç" }).first().click();
  await expect(page.locator("#info")).toContainText("Ayla Örnek · K-1");
  await expect(page.locator("#pick option")).toHaveCount(2);
  await expect(page.locator("#measure")).toHaveText("9 geçerli tahmin · 60.0 sn");
  await page.getByRole("button", { name: "Tüm haritaları PDF yap" }).click();
  await expect(page.locator("#pdfStatus")).toContainText("PDF hazır");
  const [inen] = await Promise.all([page.waitForEvent("download"), page.locator("#pdfLink").click()]);
  expect(inen.suggestedFilename()).toBe("Bakis-K-1.pdf");
  await page.locator("#return").click();
  await expect(page.locator("#roster")).toBeVisible();
});

test("sayfanın betik özeti güvenlik kuralıyla aynı", () => {
  const html = readFileSync(`public${SAYFA}`, "utf8");
  const ozet = createHash("sha256").update(html.match(/<script>([\s\S]*?)<\/script>/)![1]).digest("base64");
  expect(html).toContain(`script-src 'sha256-${ozet}'`);
});
