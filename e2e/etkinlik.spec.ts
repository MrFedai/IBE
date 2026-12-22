import { expect, test, type Page } from "@playwright/test";
import { oyunBasla, pusulaYerine, sec, secenek, selaleTeslim, site, type Ihtiyac } from "./ekranlar";
import { cek, dugme, gorevOku, yeniKatilimciGir } from "./yardimci";

const tasma = (p: Page) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
/** Dikey kaydırma çubuğu hariç: ne sayfa ne site yana taşar. */
const siteTasmasi = (p: Page) => p.locator(".ms").first().evaluate((e) => e.scrollWidth - e.clientWidth);
const hepsiniSec = async (p: Page, secim: Record<string, string>) => { for (const [grup, ad] of Object.entries(secim)) await sec(p, grup, ad); };
const UCLAR = {
  "en dolu": { secim: { Konu: "Yemek", Menü: "Solda", "Tanıtım alanı": "Büyük", "Arama kutusu": "Var", "Kampanya bandı": "Var", Düzen: "Izgara", "Ürün kartı": "Büyük görsel", Düğme: "Dolu" }, bolum: "Tatlılar", hedef: "Sipariş ver: Fırın sütlaç", bolge: 10 },
  "en yalın": { secim: { Konu: "Sağlık", Menü: "Üstte", "Tanıtım alanı": "Yok", "Arama kutusu": "Yok", "Kampanya bandı": "Yok", Düzen: "Liste", "Ürün kartı": "Yalnız yazı", Düğme: "Çerçeveli" }, bolum: "Göz", hedef: "Randevu al: Göz tansiyonu ölçümü", bolge: 6 },
  "hepsi simgeli": { secim: { Konu: "Haber", Menü: "Simgeli", "Tanıtım alanı": "İnce", "Arama kutusu": "Yok", "Kampanya bandı": "Yok", Düzen: "Tek sütun", "Ürün kartı": "Küçük görsel", Düğme: "Yalnız simge" }, bolum: "Spor", hedef: "Haberi kaydet: Voleybolda final heyecanı", bolge: 8 },
  "altta ve geniş": { secim: { Konu: "Eğitim", "Yazı boyu": "Büyük", Menü: "Altta", "Tanıtım alanı": "Büyük", "Arama kutusu": "Var", "Kampanya bandı": "Var", Düzen: "Liste", "Dokunma alanı": "Geniş", "Ürün kartı": "Büyük görsel", Düğme: "Dolu" }, bolum: "Yazılım", hedef: "Derse kaydol: Web'e giriş", bolge: 10 },
};
const GOREV = "Tatlılar arasından hazır olan en ucuzunu bul ve sipariş ver.";
const CARSI_GOREVLERI = ["Elektronik ürünler", "Ev ürünleri", "Ayakkabılar"].map((b) => `${b} arasından stokta olan en ucuz ürünü bul ve sepete ekle.`) as [string, string, string];
const DOTERANOPI = /^url\("#ibe-doteranopi-[^"]+"\)$/;
const gorevKarti = (p: Page) => p.locator('[data-test="gorev-karti"]');
const filtreSec = (p: Page) => p.getByRole("group", { name: "Siteleri filtreyle gör" });
const SELALE_YANITI = "Bu tasarım başlangıçta onaylanmıştır. Değişiklik talebi yeni bir geliştirme süreci gerektirir.";
const sonuc = (p: Page) => p.locator('[data-test="kur-sonuc"]');
const tablo = (p: Page) => p.locator('[data-test="karsilastirma"]');
/** Karşılaştırma tablosunun satırı: ad + her takımın değeri */
const satir = (p: Page, ad: string) => tablo(p).getByRole("row", { name: ad });

test.beforeEach(async ({ page }) => {
  page.on("pageerror", (e) => { throw e; });
  await page.goto("/");
});

test("sunum ve iki etkinlik girişten sırayla açılır; örnek siteler Projeler'den açılır; Sonuçlar yerinde", async ({ page }) => {
  await pusulaYerine(page);
  const kartlar = page.getByRole("heading", { level: 3 });
  await expect(kartlar).toHaveCount(3);
  await expect(kartlar).toHaveText([/Sunum/, /1\s*Tasarım Pusulası/, /2\s*Yöntemi sen uygula/]);
  await expect(page.getByRole("link", { name: /^Sunum/ })).toHaveText("Başla");
  await cek(page, "90-giris");

  await page.getByRole("link", { name: /^Sunum/ }).click();
  await expect(page.getByRole("heading", { name: /Sunum: Hafta 12/ })).toBeVisible();
  await expect(page.locator('iframe[title="Hafta 12 sunumu"]')).toHaveAttribute("src", /netlify\.app\/\?rol=ogrenci$/); // canlı sunum yayındaki adreste
  await dugme(page, "Sıradaki: Etkinlik 1").click();
  await expect(page.getByRole("heading", { name: "Etkinlik 1: Tasarım Pusulası" })).toBeVisible();
  const cerceve = page.locator('iframe[title="index.html"]');
  await expect(cerceve).toHaveAttribute("sandbox", /^allow-scripts (?!.*allow-same-origin)/);
  const ic = page.frameLocator('iframe[title="index.html"]');
  // Sandbox'lı çerçeve ayrı süreçte; Chrome yüklenir yüklenmez gelen ilk tıklamayı çerçeveye iletmeyebiliyor: seçilene dek yeniden tıkla.
  await expect(async () => {
    await ic.getByRole("button", { name: "Pusula" }).click({ timeout: 1000 });
    await expect(ic.getByRole("button", { name: "Seçildi" })).toBeVisible({ timeout: 1000 });
  }).toPass();
  await dugme(page, "Sıradaki: Etkinlik 2").click();
  await expect(page.getByRole("heading", { name: "Aynı site, farklı süreç" })).toBeVisible();
  await page.goBack(); // Pusula'daki ilerleme korunur
  await expect(ic.getByRole("button", { name: "Seçildi" })).toBeVisible();

  await dugme(page, "Etkinlikler").click();
  await expect(page.getByRole("link", { name: /Etkinlik 1/ })).toHaveText("Başla"); // sunum açıldı: sıradaki Pusula
  await page.getByRole("link", { name: /Etkinlik 2/ }).click();
  await expect(page.getByRole("heading", { name: "Aynı site, farklı süreç" })).toBeVisible();
  await dugme(page, "Projeler").click();
  await expect(page.getByRole("navigation", { name: "Projeler" })).toBeVisible();
  await page.getByRole("link", { name: "Örnek siteleri aç" }).click();
  await expect(page.locator('[data-tasarim="selale"]')).toBeVisible();
  await dugme(page, "Sonuçlar").click();
  await expect(page.getByRole("heading", { name: "Örnek: aynı sipariş, üç yöntem" })).toBeVisible();
  await expect(page.getByText("Yanıtlanmadı. Yöntemi sen uygula'da takımlar karşılaştırılınca sorulur.")).toBeVisible();
});

test("Şelale: şartname kilitlenir, ara test yok; teslimden sonra istek sabit yanıt alır, test edilmez; örnek sitelere karışmaz; karşılaştırmada boyut sorusu", async ({ page }) => {
  await page.goto("/#/kur");
  const onizleme = page.getByRole("region", { name: "Önizleme" });
  await sec(page, "Konu", "Yemek");
  await oyunBasla(page, "Şelale", "renkkoru");
  await expect(page.getByRole("radiogroup", { name: "Konu" })).toHaveCount(0);
  await expect(onizleme.getByText("Sofra")).toBeVisible();
  await sec(page, "Yazı tipi", "Tırnaklı");
  await sec(page, "Tema rengi", "Yeşil");
  await sec(page, "Menü", "Solda");
  await sec(page, "Düzen", "Liste");
  await expect(onizleme.locator(".ms")).toHaveAttribute("data-menu", "yan");
  expect(await onizleme.locator(".ms").evaluate((e) => getComputedStyle(e).fontFamily)).toContain("Lora");
  await expect(onizleme.locator(".ms-bas")).toHaveCSS("background-color", "rgb(10, 117, 70)");
  await expect(onizleme.locator(".ms-hal").first()).toHaveText(""); // yalnız renk
  await cek(page, "91-kur");

  await dugme(page, "Şartnameyi onayla ve kilitle").click();
  await expect(page.getByRole("heading", { name: /Teslim testi/ })).toBeVisible();
  await expect(dugme(page, "Kurmaya dön")).toHaveCount(0); // onaydan sonra değişmez
  await cek(page, "92-devret");
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  // Önce görev kartı: ekranı kaplar, görev yazılı, süre henüz işlemez
  await expect(page.locator('[data-test="gorev-karti"]')).toHaveText(GOREV);
  await expect(page.getByRole("checkbox", { name: "Görevi anladım" })).toBeFocused();
  await expect(dugme(page, "Okudum, başla")).toBeDisabled(); // kutu işaretlenmeden başlamaz
  await expect(page.locator('[data-test="kur-sure"]')).toHaveCount(0);
  await cek(page, "92b-gorev-karti");
  await gorevOku(page);
  await expect(page.locator('[data-test="gorev-karti"]')).toHaveCount(0);
  await expect(page.getByRole("heading", { name: GOREV })).toBeFocused();
  // Görev yazısı test sırasında görünmez (göz onu okumasın); düğme bir an gösterir
  await expect(page.getByText(GOREV, { exact: true })).toBeHidden();
  await dugme(page, "Görevi göster").click();
  await expect(page.locator('[data-test="kur-gorev"]')).toHaveText(GOREV);
  await dugme(page, "Görevi gizle").click();
  await expect(page.locator('[data-test="kur-gorev"]')).toHaveCount(0);
  await expect(site(page).locator('[data-filtre="renkkoru"]')).toHaveCSS("filter", DOTERANOPI);

  // Sayfadan çıkılan test sayılmaz
  await dugme(page, "Sonuçlar").click();
  await expect(page.getByRole("heading", { name: "Kullanılabilirlik sonuçları" })).toBeVisible();
  await page.goBack();
  await expect(page.getByText("Önceki deneme yarıda kaldı ve sayılmadı.", { exact: false })).toBeVisible();
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(page);

  await dugme(site(page), "Çorbalar").click(); // yanlış 1: görevde olmayan bölüm
  await dugme(site(page), "Tatlılar").click();
  await dugme(site(page), "Sipariş ver: Maraş dondurması").click(); // yanlış 2: en ucuz ama tükendi
  await expect(site(page).getByRole("status")).toHaveText("Maraş dondurması: tükendi. Görevde istenen bu değil, aramayı sürdür.");
  await site(page).getByText("Üstü kızarmış").click(); // yanlış 3: tıklanamayan yer
  await cek(page, "93-test");
  await page.waitForTimeout(1100);
  await dugme(site(page), "Sipariş ver: Fırın sütlaç").click();

  await expect(sonuc(page)).toContainText("Görev tamamlandı");
  await expect(sonuc(page).getByRole("definition").nth(1)).toHaveText("3");
  await expect(sonuc(page).getByRole("definition").first()).toHaveText(/^0:0[1-9]$/);
  await expect(page.getByText("Renk körü")).toHaveCount(0); // gizli ihtiyaç sonda açıklanır
  await expect(filtreSec(page)).toHaveCount(0);
  await cek(page, "94-sonuc");
  await page.reload(); // kalıcı
  await expect(sonuc(page)).toContainText("Görev tamamlandı");

  await dugme(page, "Değişiklik iste").click();
  await sec(page, "Durum gösterimi", "Renk + yazı");
  await dugme(page, "Değişiklik isteğini gönder").click();
  const yanit = page.locator('[data-test="selale-yaniti"]');
  await expect(yanit).toContainText(SELALE_YANITI);
  await expect(yanit).toContainText("İstenen 1 parça değişikliği kaydedildi, test edilmedi.");
  await cek(page, "95-selale-yaniti");

  await page.goto("/#/sonuclar");
  await expect(page.getByText("Henüz ölçüm yok.", { exact: false })).toBeVisible();
  await page.goto("/#/kur");
  await dugme(page, "Takımları karşılaştır").click();
  await expect(page.getByRole("heading", { name: "Gizli ihtiyaç: Renk körü (kırmızı-yeşil)" })).toBeVisible();
  await expect(satir(page, "Test sayısı")).toHaveText("Test sayısı1");
  await expect(satir(page, "Değişiklik sayısı")).toHaveText("Değişiklik sayısı4+1 istek, test edilmedi");
  await expect(satir(page, "İhtiyaç karşılandı")).toHaveText("İhtiyaç karşılandıKarşılanmadı");
  await expect(satir(page, "Yanlış tıklama")).toHaveText("Yanlış tıklama3");
  await cek(page, "96-karsilastirma");

  // Sunumun bölüm sonu sorusu karşılaştırmanın sonunda: eksik yanıt kaydedilmez; kaydedilen kalıcıdır ve Sonuçlar'da görünür
  const soru = page.locator('[data-test="boyut-sorusu"]');
  await soru.getByRole("group", { name: "Küçük proje" }).getByRole("radio", { name: "Şelale" }).check();
  await dugme(soru, "Yanıtı kaydet").click();
  await expect(soru.getByRole("alert")).toHaveText("Her proje boyutu için bir yöntem seç.");
  await soru.getByRole("group", { name: "Orta proje" }).getByRole("radio", { name: "Spiral" }).check();
  await soru.getByRole("group", { name: "Büyük proje" }).getByRole("radio", { name: "Çevik" }).check();
  await soru.getByRole("group", { name: "Büyük proje" }).getByRole("textbox").fill("İhtiyaçlar yolda değişir");
  await cek(page, "96-boyut-form");
  await dugme(soru, "Yanıtı kaydet").click();
  await expect(soru.getByText("İhtiyaçlar yolda değişir")).toBeVisible();
  await page.reload();
  await expect(soru.getByRole("definition").filter({ hasText: "Spiral" })).toBeVisible();
  await dugme(soru, "Yanıtı değiştir").click();
  await soru.getByRole("group", { name: "Küçük proje" }).getByRole("radio", { name: "Çevik" }).check();
  await dugme(soru, "Yanıtı kaydet").click();
  await dugme(page, "Sonuçlar").click();
  await expect(soru.getByRole("heading")).toHaveText("Etkinlik 2: Küçük, orta ve büyük projede hangi yöntem daha uygun?");
  await expect(soru.getByRole("definition").filter({ hasText: "Çevik" })).toHaveCount(2);
  await expect(soru.getByText("İhtiyaçlar yolda değişir")).toBeVisible();
  await expect(dugme(soru, "Yanıtı değiştir")).toHaveCount(0); // Sonuçlar'da yalnız gösterilir
  await page.locator('[data-test="kisi-secimi"]').selectOption("hepsi");
  await expect(soru.getByText("1 katılımcı yanıtladı.", { exact: false })).toBeVisible();
  await page.goBack();

  await dugme(page, "Yeni ders").click();
  await dugme(page, "Sil ve yeni ders").click();
  await expect(page.getByRole("radio", { name: "E-Ticaret" })).toBeChecked();
  await expect(page.getByRole("radio", { name: "E-Ticaret" })).toBeEnabled();
});

test("teslim geçmişi: kamerasız teslim Sonuçlar'da kalır (yenileme, yeni ders, çıkış); aynı adla dönen görür, kaydı olmayan herkesi açar; kişiyle silinir", async ({ page }) => {
  await page.goto("/#/kur");
  await sec(page, "Konu", "Yemek");
  await selaleTeslim(page, "renkkoru", [["Durum gösterimi", "Renk + yazı"]]);
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(page);
  await dugme(site(page), "Çorbalar").click(); // yanlış tıklama
  await dugme(site(page), "Tatlılar").click();
  await dugme(site(page), "Sipariş ver: Fırın sütlaç").click();
  await dugme(page, "Takımları karşılaştır").click();

  const secim = page.locator('[data-test="kisi-secimi"]');
  const gecmis = page.locator('[data-test="teslim-gecmisi"]');
  const satirlar = gecmis.locator("tbody tr");
  const ozet = page.locator('[data-test="katilimci-ozeti"]');
  const ayla = "k:e2e-katilimci-0001";
  const SATIR = /^\d{2}\.\d{2}\.\d{4} \d{2}:\d{2}YemekŞelale10:\d{2}1Şartnamede$/;
  await dugme(page, "Sonuçlar").click();
  await expect(secim).toHaveValue(ayla);
  await expect(satirlar).toHaveText([SATIR]);
  await expect(ozet).toContainText("1 teslim");
  await page.goBack();
  await dugme(page, "Yeni ders").click();
  await dugme(page, "Sil ve yeni ders").click();
  await dugme(page, "Sonuçlar").click();
  await page.reload();
  await expect(satirlar).toHaveText([SATIR]);
  await secim.selectOption("hepsi");
  await expect(satirlar).toHaveText([/Ayla ÖrnekYemekŞelale/]);
  await expect(ozet).toContainText("1 teslim");

  const cikis = async () => {
    await page.locator('[data-test="katilimci"]').click();
    await page.getByRole("dialog").getByRole("button", { name: "Çıkış yap" }).click();
  };
  await cikis();
  await yeniKatilimciGir(page, "Can", "Er"); // kaydı yok: boş sayfa yerine herkes
  await expect(page).toHaveURL(/sonuclar/);
  await expect(secim).toHaveValue("hepsi");
  await expect(satirlar).toHaveCount(1);
  await secim.selectOption({ label: "Can Er (sen)" });
  await expect(gecmis).toContainText("Bu kişi girişliyken teslim eden takım olmadı.");
  await cikis();
  await yeniKatilimciGir(page, "ayla", " ÖRNEK "); // aynı kişi
  await expect(secim).toHaveValue(ayla);
  await expect(satirlar).toHaveText([SATIR]);

  await dugme(page, "Bu kişiyi sil").click();
  await expect(page.getByRole("dialog", { name: "Ayla Örnek silinsin mi?" })).toContainText("Yöntemi sen uygula teslimleri");
  await page.getByRole("dialog", { name: "Ayla Örnek silinsin mi?" }).getByRole("button", { name: "Sil", exact: true }).click();
  expect(await page.evaluate(() => localStorage.getItem("ibe-kur-gecmis-v1"))).toBe("[]");
});

test("Spiral: 2 tur; turda yalnız seçilen riskin parçaları değişir; Git, sonra teslim", async ({ page }) => {
  await page.goto("/#/kur");
  await oyunBasla(page, "Spiral", "telefon");
  await expect(dugme(page, "Bu riskle turu başlat")).toBeDisabled();
  await page.getByRole("radio", { name: /^Renk/ }).check();
  await dugme(page, "Bu riskle turu başlat").click();
  await expect(page.getByRole("heading", { name: "1. tur: Renk riski" })).toBeVisible();
  await expect(secenek(page, "Menü", "Solda")).toBeDisabled();
  await expect(secenek(page, "Düzen", "Tek sütun")).toBeDisabled();
  await expect(secenek(page, "Dokunma alanı", "Geniş")).toBeDisabled();
  await sec(page, "Durum gösterimi", "Renk + yazı");
  await expect(page.getByText(CARSI_GOREVLERI[0])).toBeVisible(); // kurarken sıradaki testin görevi
  await expect(filtreSec(page)).toHaveCount(0);
  await dugme(page, "Prototipi test ettir").click();
  await expect(page.getByText("Her testi bir öncekinden başka biri yapsın.", { exact: false })).toBeVisible();
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await expect(gorevKarti(page)).toHaveText(CARSI_GOREVLERI[0]);
  await gorevOku(page);
  await dugme(site(page), "Ayakkabı").click(); // teslim görevinin hedefi ara testi bitirmez
  await dugme(site(page), "Sepete ekle: Bez ayakkabı").click();
  await expect(site(page).getByRole("status")).toContainText("Görevde istenen bu değil");
  expect(await site(page).locator('[data-filtre="telefon"] > div').evaluate((e) => e.clientWidth)).toBeLessThanOrEqual(390);
  await dugme(page, "Görevi bırak").click();
  await expect(page.getByRole("heading", { name: "1. tur test edildi" })).toBeVisible();
  await dugme(page, "Git: 2. tura geç").click();

  await page.getByRole("radio", { name: /^Ekran boyu/ }).check();
  await dugme(page, "Bu riskle turu başlat").click();
  await expect(secenek(page, "Durum gösterimi", "Yalnız renk")).toBeDisabled();
  await sec(page, "Düzen", "Tek sütun");
  await sec(page, "Dokunma alanı", "Geniş");
  await expect(page.getByText(CARSI_GOREVLERI[1])).toBeVisible();
  await dugme(page, "Prototipi test ettir").click();
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await expect(gorevKarti(page)).toHaveText(CARSI_GOREVLERI[1]);
  await gorevOku(page);
  await dugme(site(page), "Ev").click();
  await dugme(site(page), "Sepete ekle: Termos bardak").click();
  await expect(sonuc(page)).toContainText("Görev tamamlandı");
  await expect(sonuc(page).getByRole("definition").nth(1)).toHaveText("0"); // o testin bölümü ve öğesi yanlış sayılmaz
  await expect(dugme(page, /^Git:/)).toHaveCount(0); // üçüncü tur yok
  await dugme(page, "Teslim testine geç").click();
  await expect(dugme(page, "Kurmaya dön")).toHaveCount(0);
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await expect(gorevKarti(page)).toHaveText(CARSI_GOREVLERI[2]);
  await gorevOku(page);
  await dugme(site(page), "Ayakkabı").click();
  await dugme(site(page), "Sepete ekle: Bez ayakkabı").click();
  await expect(sonuc(page)).toContainText("Görev tamamlandı");
  await expect(dugme(page, "Değişiklik iste")).toHaveCount(0);
  await dugme(page, "Takımları karşılaştır").click();
  await expect(page.getByRole("heading", { name: "Gizli ihtiyaç: Telefonda tek el" })).toBeVisible();
  await expect(satir(page, "Test sayısı")).toHaveText("Test sayısı3");
  await expect(satir(page, "İhtiyaç karşılandı")).toHaveText("İhtiyaç karşılandı2. tur");

  // Karşılaştırmada filtre seçici: açılışta filtresiz, üç filtre önizlemelere uygulanır, geri alınır
  const secici = filtreSec(page);
  await expect(secici.getByRole("button")).toHaveText(["Filtresiz", "Bulanık görme", "Renk körlüğü", "Telefonda tek el"]);
  await expect(dugme(secici, "Filtresiz")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("[data-filtre]")).toHaveCount(0);
  for (const [ad, ihtiyac, filtre] of [["Bulanık görme", "gozluk", "blur(1.6px)"], ["Renk körlüğü", "renkkoru", DOTERANOPI], ["Telefonda tek el", "telefon", "none"]] as const) {
    await dugme(secici, ad).click();
    await expect(dugme(secici, ad)).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("[data-filtre]")).toHaveCount(1);
    await expect(page.locator(`figure [data-filtre="${ihtiyac}"]`)).toHaveCSS("filter", filtre);
    await expect(page.locator(`figure [data-filtre="${ihtiyac}"] .ms`)).toBeVisible();
  }
  await dugme(secici, "Filtresiz").click();
  await expect(page.locator("[data-filtre]")).toHaveCount(0);
  await expect(page.locator("figure .ms")).toBeVisible();
});

test("Çevik: 2 sprint; sprintte üçüncü parça değişmez; test edenin geri bildirimi takıma görünür", async ({ page }) => {
  await page.goto("/#/kur");
  await oyunBasla(page, "Çevik", "acele");
  await sec(page, "Arama kutusu", "Var");
  await sec(page, "Tanıtım alanı", "İnce");
  await expect(page.locator('[data-test="sprint-sayac"]')).toHaveText("Bu sprintte değişen: 2 / 2");
  await expect(secenek(page, "Kampanya bandı", "Var")).toBeDisabled();
  await expect(secenek(page, "Tanıtım alanı", "Yok")).toBeEnabled(); // değişen parça yeniden seçilebilir
  await dugme(page, "Sprinti test ettir").click();
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await expect(gorevKarti(page)).toHaveText(CARSI_GOREVLERI[0]); // sıra her takımda aynı
  await gorevOku(page);
  await expect(page.locator('[data-test="kur-kalan"]')).toHaveText("Kalan 0:30");
  await dugme(page, "Görevi bırak").click();
  await expect(dugme(page, "2. sprinte geç")).toBeDisabled();
  await page.getByRole("radio", { name: "Aradığımı bulmak uzun sürdü." }).check();
  await dugme(page, "2. sprinte geç").click();
  await expect(page.getByText('Test eden: "Aradığımı bulmak uzun sürdü."')).toBeVisible();
  await expect(secenek(page, "Kampanya bandı", "Var")).toBeEnabled(); // yeni sprintte sınır sıfırlanır
  await sec(page, "Yazı boyu", "Büyük");
  await dugme(page, "Sprinti test ettir").click();
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await expect(gorevKarti(page)).toHaveText(CARSI_GOREVLERI[1]);
  await gorevOku(page);
  await dugme(page, "Görevi bırak").click();
  await expect(dugme(page, "Teslim testine geç")).toBeDisabled();
  await page.getByRole("radio", { name: "Bir sorun yaşamadım." }).check();
  await expect(dugme(page, /sprinte geç/)).toHaveCount(0);
  await dugme(page, "Teslim testine geç").click();
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await expect(gorevKarti(page)).toHaveText(CARSI_GOREVLERI[2]);
  await gorevOku(page);
  await site(page).getByRole("searchbox").fill("ayakkabi");
  await dugme(site(page), "Sepete ekle: Bez ayakkabı").click();
  await dugme(page, "Takımları karşılaştır").click();
  await expect(satir(page, "Değişiklik sayısı")).toHaveText("Değişiklik sayısı3");
  await expect(satir(page, "İhtiyaç karşılandı")).toHaveText("İhtiyaç karşılandı1. sprint");
});

const FILTRELER: [Ihtiyac, string | RegExp][] = [["gozluk", "blur(1.6px)"], ["renkkoru", DOTERANOPI], ["telefon", "none"], ["acele", "none"]];
for (const [ihtiyac, filtre] of FILTRELER)
  test(`gizli ihtiyaç ${ihtiyac}: yalnız testte görünür; Bırak her an çalışır`, async ({ page }) => {
    await page.clock.install();
    await page.goto("/#/kur");
    await selaleTeslim(page, ihtiyac);
    await expect(page.locator("[data-filtre]")).toHaveCount(0);
    await dugme(page, "Siteyi ben kurmadım, başlat").click();
    await gorevOku(page);
    const kutu = site(page).locator(`[data-filtre="${ihtiyac}"]`);
    await expect(kutu).toHaveCSS("filter", filtre);
    await expect(kutu).toHaveCSS("animation-name", "none");
    await cek(page, `75-filtre-${ihtiyac}`);
    if (ihtiyac === "telefon") expect(await kutu.locator("> div").evaluate((e) => e.getBoundingClientRect().width)).toBe(390);
    if (ihtiyac === "acele") {
      await page.clock.runFor(29_000);
      await expect(page.locator('[data-test="kur-kalan"]')).toHaveText("Kalan 0:01");
      await page.clock.runFor(1_500);
      await expect(sonuc(page)).toContainText("Süre doldu");
      await expect(sonuc(page).getByRole("definition").first()).toHaveText("0:30");
      return;
    }
    await dugme(page, "Görevi bırak").click();
    await expect(sonuc(page)).toContainText("Görev bırakıldı");
    await expect(page.locator("[data-filtre]")).toHaveCount(0);
  });

const MENULER = ["Üstte", "Solda", "Simgeli", "Altta", "Hamburger"];
/** Sitede bölüm açar; Hamburger'de önce ☰ */
const bolumAc = async (p: Page, ad: string) => {
  const ac = dugme(site(p), "Menü");
  if (await ac.count()) await ac.click();
  await dugme(site(p), ad).click();
};

for (const menu of MENULER)
  test(`telefon ihtiyacı, ${menu}: Izgara dar çerçevede sıkışır, Tek sütun rahat; her düğme yine tıklanır`, async ({ page }) => {
    const sutun: Record<string, number> = {};
    for (const duzen of ["Izgara", "Liste", "Tek sütun"]) {
      const ad = `${menu} + ${duzen}`, dokunma = duzen === "Tek sütun" ? "Geniş" : "Sıkı";
      await page.evaluate(() => Object.keys(localStorage).filter((k) => !k.startsWith("ibe-katilimci")).forEach((k) => localStorage.removeItem(k))); // giriş kalır
      await page.goto("/#/kur");
      await page.reload();
      await selaleTeslim(page, "telefon", [["Menü", menu], ["Düzen", duzen], ["Dokunma alanı", dokunma]]);
      await dugme(page, "Siteyi ben kurmadım, başlat").click();
      await gorevOku(page);
      await bolumAc(page, "Ayakkabı");
      expect(await siteTasmasi(page), ad).toBeLessThanOrEqual(0);
      const dugmeler = site(page).locator(".ms-ana");
      await expect(dugmeler).toHaveCount(3);
      // Dört köşe ve orta o düğmeye aittir: komşusu ya da yazı üstüne binmez
      for (const d of await dugmeler.all()) {
        await d.scrollIntoViewIfNeeded();
        expect(await d.evaluate((e) => { const r = e.getBoundingClientRect(); return [[0.5, 0.5], [0.1, 0.2], [0.9, 0.2], [0.1, 0.8], [0.9, 0.8]].every(([x, y]) => e.contains(document.elementFromPoint(r.left + r.width * x!, r.top + r.height * y!))); }), ad).toBe(true);
      }
      sutun[duzen] = new Set(await dugmeler.evaluateAll((l) => l.map((e) => Math.round(e.getBoundingClientRect().left)))).size;
      await cek(page, `76-telefon-${menu}-${duzen}`);
    }
    expect(sutun).toMatchObject({ Izgara: 3, "Tek sütun": 1 });
  });

test("Dokunma alanı: Geniş'te her düğme ve menü öğesi ≥ 44 piksel, Sıkı'da belirgin küçük; Geniş'te ekrana daha az öğe sığar", async ({ page }) => {
  await page.goto("/#/kur");
  await oyunBasla(page, "Şelale");
  const ms = page.locator(".ms");
  const kisa = () => ms.locator("button").evaluateAll((l) => l.map((e) => Math.min(e.getBoundingClientRect().height, e.textContent ? Infinity : e.getBoundingClientRect().width)));
  await sec(page, "Kampanya bandı", "Var");
  for (const menu of MENULER) {
    await sec(page, "Menü", menu);
    await sec(page, "Dokunma alanı", "Sıkı");
    if (menu === "Hamburger") await dugme(ms, "Menü").click();
    const siki = await kisa();
    expect(Math.max(...siki), menu).toBeLessThan(40);
    expect(Math.min(...siki), menu).toBeGreaterThanOrEqual(27);
    await sec(page, "Dokunma alanı", "Geniş");
    expect(Math.min(...(await kisa())), menu).toBeGreaterThanOrEqual(44);
    await sec(page, "Düzen", "Liste");
    const genisBoy = await ms.evaluate((e) => e.querySelector("ul")!.scrollHeight);
    await sec(page, "Dokunma alanı", "Sıkı");
    expect(await ms.evaluate((e) => e.querySelector("ul")!.scrollHeight), menu).toBeLessThan(genisBoy);
    await sec(page, "Düzen", "Izgara");
  }
});

test("Altta: çubuk kaydırınca da sitenin altında durur; Hamburger: liste ☰ ile açılır, seçince ve Esc ile kapanır, altındakini oynatmaz, yanlış tıklama sayılmaz", async ({ page }) => {
  await page.goto("/#/kur");
  await oyunBasla(page, "Şelale");
  const ms = page.locator(".ms");
  await sec(page, "Menü", "Altta");
  await sec(page, "Düzen", "Tek sütun");
  const altta = () => ms.evaluate((e) => Math.round(e.getBoundingClientRect().bottom - e.querySelector(".ms-menu")!.getBoundingClientRect().bottom));
  expect(await altta()).toBe(0);
  await ms.evaluate((e) => e.scrollTo(0, 300));
  expect(await altta()).toBe(0);
  await sec(page, "Menü", "Hamburger");
  await dugme(page, "Şartnameyi onayla ve kilitle").click();
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(page);
  const ac = dugme(site(page), "Menü"), bolum = dugme(site(page), "Ayakkabı");
  await expect(ac).toHaveAttribute("aria-expanded", "false");
  await expect(bolum).toHaveCount(0);
  const yer = async () => (await site(page).locator(".ms-liste").boundingBox())!.y;
  const once = await yer();
  await ac.click();
  await expect(ac).toHaveAttribute("aria-expanded", "true");
  expect(await yer()).toBe(once);
  await bolum.focus();
  await page.keyboard.press("Escape");
  await expect(bolum).toHaveCount(0);
  await expect(ac).toBeFocused();
  await ac.click();
  await bolum.click();
  await expect(bolum).toHaveCount(0);
  await expect(site(page).locator(".ms-bolum")).toHaveText("Ayakkabı");
  await dugme(site(page), "Sepete ekle: Bez ayakkabı").click();
  await expect(sonuc(page).getByRole("definition").nth(1)).toHaveText("0");
});

// 2000x1090: kök yazı boyu genişlikle büyür, yükseklik aynı kalır (kullanıcının ekranı)
for (const [g, y] of [[1920, 1080], [2000, 1090], [1440, 900], [1366, 768]])
  test(`${g}x${y}: karşılaştırma kaydırmadan sığar; boyut sorusu açıkken de, yanıtlanınca da`, async ({ page }) => {
    await page.setViewportSize({ width: g, height: y });
    await page.goto("/#/kur");
    for (const sonraki of ["Sıradaki takım başlasın", "Sıradaki takım başlasın", "Takımları karşılaştır"]) { // üç takım: tablo dört sütun
      await selaleTeslim(page);
      await dugme(page, "Siteyi ben kurmadım, başlat").click();
      await gorevOku(page);
      await dugme(site(page), "Ayakkabı").click();
      await dugme(site(page), "Sepete ekle: Bez ayakkabı").click();
      await dugme(page, sonraki).click();
    }
    const ekran = page.locator('[data-test="karsilastir"]');
    const soru = page.locator('[data-test="boyut-sorusu"]');
    const olc = () => ekran.evaluate((e) => ({ tasma: e.scrollHeight - e.clientHeight, onizleme: Math.round(e.querySelector("figure")!.getBoundingClientRect().height) }));
    await expect(dugme(soru, "Yanıtı kaydet")).toBeVisible();
    await cek(page, `93-karsilastirma-soru-${g}x${y}`);
    const acik = await olc();
    expect(acik.tasma, "soru açık").toBeLessThanOrEqual(0);
    expect(await page.locator('[data-test="karsilastirma"]').evaluate((e) => e.parentElement!.scrollWidth - e.parentElement!.clientWidth), "tablo yana kaymaz").toBeLessThanOrEqual(0);
    expect(acik.onizleme, "soru açık, önizleme boyu").toBeGreaterThanOrEqual(150);
    for (const [boyut, yontem] of [["Küçük proje", "Şelale"], ["Orta proje", "Spiral"], ["Büyük proje", "Çevik"]] as const)
      await soru.getByRole("group", { name: boyut }).getByRole("radio", { name: yontem }).check();
    await soru.getByRole("group", { name: "Büyük proje" }).getByRole("textbox", { name: "Neden? (isteğe bağlı)" }).fill("İhtiyaçlar yolda değişir");
    await dugme(soru, "Yanıtı kaydet").click();
    await expect(dugme(soru, "Yanıtı değiştir")).toBeVisible();
    await cek(page, `93-karsilastirma-yanit-${g}x${y}`);
    expect((await olc()).tasma, "yanıtlı").toBeLessThanOrEqual(0);
    expect(await tasma(page)).toBeLessThanOrEqual(0);
  });

for (const [g, y] of [[1920, 1080], [1366, 768], [1280, 720], [1024, 768]])
  test(`${g}x${y}: seçimler ve devretme düğmesi sığar, sol menü solda kalır`, async ({ page }) => {
    await page.setViewportSize({ width: g!, height: y! });
    await page.goto("/#/kur");
    await oyunBasla(page, "Şelale");
    await sec(page, "Menü", "Solda");
    await expect(dugme(page, "Şartnameyi onayla ve kilitle")).toBeInViewport({ ratio: 1 });
    if (y! >= 768) for (const r of await page.getByRole("radio").all()) await expect(r).toBeInViewport({ ratio: 1 });
    // Seçenek adı kutusundan taşmaz
    expect(await page.getByRole("radio").evaluateAll((l) => l.map((r) => r.parentElement!).filter((k) => k.scrollWidth > k.clientWidth).map((k) => k.textContent))).toEqual([]);
    const [menu, liste] = await Promise.all([".ms-menu", ".ms-liste"].map(async (s) => (await page.locator(s).boundingBox())!));
    expect(menu!.x + menu!.width).toBeLessThanOrEqual(liste!.x + 1);
    await cek(page, `91-kur-${g}`);
  });

for (const [g, y] of [[1920, 1080], [1366, 768]])
  test(`${g}x${y}: Spiral'de ve üst yazısı en uzun Çevik sprintinde de seçimler kaydırmadan sığar; başlıklar risklerdir`, async ({ page }) => {
    await page.setViewportSize({ width: g!, height: y! });
    await page.goto("/#/kur");
    const sigar = async () => { for (const r of await page.getByRole("radio").all()) await expect(r).toBeInViewport({ ratio: 1 }); };
    await oyunBasla(page, "Spiral");
    await page.getByRole("radio", { name: /^Ekran boyu.*Dokunma alanı/ }).check();
    await dugme(page, "Bu riskle turu başlat").click();
    await expect(page.getByRole("heading", { level: 4 })).toHaveText(["Okunabilirlik", "Renk", "Ekran boyu", "Dikkat"]);
    await sigar();
    await dugme(page, "Takımı baştan başlat").click();
    await dugme(page, "Sil ve baştan başlat").click();
    await oyunBasla(page, "Çevik");
    await dugme(page, "Sprinti test ettir").click();
    await dugme(page, "Siteyi ben kurmadım, başlat").click();
    await gorevOku(page);
    await dugme(page, "Görevi bırak").click();
    await page.getByRole("radio", { name: "Hangi öğenin uygun olduğunu ayırt edemedim." }).check(); // en uzun geri bildirim
    await dugme(page, "2. sprinte geç").click();
    await hepsiniSec(page, { Düzen: "Tek sütun", "Dokunma alanı": "Geniş" }); // telefonun çözümü tek sprinte sığar
    await expect(secenek(page, "Menü", "Altta")).toBeDisabled();
    await sigar();
  });

for (const [ad, { secim, bolum, hedef, bolge }] of Object.entries(UCLAR))
  test(`uç birleşim, ${ad}: yana taşmaz, görev menüden baştan sona biter`, async ({ page }) => {
    await page.goto("/#/kur");
    const { Konu, ...kalan } = secim;
    await sec(page, "Konu", Konu);
    await oyunBasla(page, "Şelale");
    await hepsiniSec(page, kalan);
    for (const [g, y] of [[390, 844], [1920, 1080], [1366, 768]]) {
      await page.setViewportSize({ width: g!, height: y! });
      expect(await tasma(page)).toBeLessThanOrEqual(0);
      expect(await siteTasmasi(page)).toBeLessThanOrEqual(0);
      await cek(page, `70-${ad}-${g}`);
    }
    expect(new Set(await page.locator("[data-bolge]").evaluateAll((e) => e.map((x) => (x as HTMLElement).dataset.bolge))).size).toBe(bolge);
    await dugme(page, "Şartnameyi onayla ve kilitle").click();
    await dugme(page, "Siteyi ben kurmadım, başlat").click();
    await gorevOku(page);
    await cek(page, `71-${ad}-test`);
    await dugme(site(page), bolum).click();
    expect(await siteTasmasi(page)).toBeLessThanOrEqual(0);
    await dugme(site(page), hedef).click();
    const sonuc = page.locator('[data-test="kur-sonuc"]');
    await expect(sonuc).toContainText("Görev tamamlandı");
    await expect(sonuc.getByRole("definition").nth(1)).toHaveText("0");
  });

test("arama çalışır ve yanlış tıklama sayılmaz; kampanya bandı sayılır", async ({ page }) => {
  await page.goto("/#/kur");
  await selaleTeslim(page, "renkkoru", [["Arama kutusu", "Var"], ["Kampanya bandı", "Var"]]);
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(page);
  await dugme(site(page), "Giyimde üç al, iki öde").click(); // tek yanlış
  await expect(site(page).getByRole("status")).toHaveText("Koşul: yalnız hafta sonu geçerli. Görevde istenen bu değil, aramayı sürdür.");
  const kutu = site(page).getByRole("searchbox", { name: "Çarşı içinde ara" });
  await kutu.click();
  await kutu.fill("uçak");
  await expect(site(page).getByText('"uçak" için sonuç yok')).toBeVisible();
  await kutu.fill("AYAKKABI");
  await expect(site(page).getByRole("listitem")).toHaveCount(3); // "Yürüyüş botu" bölüm adından
  await cek(page, "72-arama");
  await dugme(site(page), "Sepete ekle: Bez ayakkabı").click();
  await expect(page.locator('[data-test="kur-sonuc"]').getByRole("definition").nth(1)).toHaveText("1");
});

test("telefon: yatay taşma yok, site ölçümsüz denenir", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await cek(page, "96-giris-390");
  expect(await tasma(page)).toBeLessThanOrEqual(0);
  await page.goto("/#/kur");
  expect(await tasma(page)).toBeLessThanOrEqual(0);
  await cek(page, "97-yontem-390");
  await oyunBasla(page, "Şelale");
  await hepsiniSec(page, { "Yazı tipi": "Daktilo", "Yazı boyu": "Büyük", "Durum gösterimi": "Renk + yazı", "Arama kutusu": "Var", "Kampanya bandı": "Var" }); // en geniş yazı
  await sec(page, "Dokunma alanı", "Geniş");
  for (const menu of MENULER)
    for (const duzen of ["Izgara", "Liste", "Tek sütun"])
      for (const kart of ["Büyük görsel", "Küçük görsel", "Yalnız yazı"]) {
        await hepsiniSec(page, { Menü: menu, Düzen: duzen, "Ürün kartı": kart });
        expect(await tasma(page)).toBeLessThanOrEqual(0);
        expect(await siteTasmasi(page), `${menu} ${duzen} ${kart}`).toBeLessThanOrEqual(0);
      }
  await cek(page, "97-kur-390");
  await dugme(page, "Şartnameyi onayla ve kilitle").click();
  await expect(page.getByText("Telefonda ölçüm yapılmaz", { exact: false })).toBeVisible();
  await dugme(page, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(page);
  await bolumAc(page, "Ayakkabı");
  expect(await tasma(page)).toBeLessThanOrEqual(0);
  await cek(page, "98-test-390");
  await dugme(site(page), "Sepete ekle: Bez ayakkabı").click();
  await expect(page.locator('[data-test="kur-sonuc"]').getByText("Ölçülmedi")).toHaveCount(3); // süre, yanlış tıklama, bakış
  await dugme(page, "Takımları karşılaştır").click();
  await expect(satir(page, "Teslim süresi")).toHaveText("Teslim süresiÖlçülmedi");
  expect(await tasma(page)).toBeLessThanOrEqual(0);
  await cek(page, "99-karsilastirma-390");
  await dugme(page, "Sonuçlar").click();
  await expect(page.locator('[data-test="teslim-gecmisi"] tbody tr')).toHaveText([/E-TicaretŞelale1ÖlçülmediÖlçülmedi/]);
  expect(await tasma(page)).toBeLessThanOrEqual(0);
});
