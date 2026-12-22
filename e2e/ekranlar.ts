import { expect, type BrowserContext, type Page } from "@playwright/test";
import { dugme, gorevOku, panel, selaleSiparis, spiralKapi, yanYana, yeniKatilimciGir } from "./yardimci";

/** Bir ekran göründüğünde çağrılır; `ad` tablo ve dosya adıdır. */
export type Bak = (ad: string) => Promise<void>;

/** Saat elle ilerler: süreler her çalıştırmada aynı çıkar, iki çekim karşılaştırılabilir. */
export const saatKur = async (p: Page) => {
  let simdi = Date.UTC(2026, 11, 22, 9);
  await p.clock.setFixedTime(simdi);
  return (sn: number) => p.clock.setFixedTime((simdi += sn * 1000));
};

/** Pusula dış kaynak yükler; test internete çıkmasın diye yerine, en küçük yazısı onunki kadar (12 piksel) olan sayfa konur. */
export const pusulaYerine = (p: Page) =>
  p.route(/\/projeler\/tasar.*\/index\.html/, (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: "<body style='margin:0;font:12px sans-serif'><p id=en-kucuk>En küçük yazı</p><button onclick=\"this.textContent='Seçildi'\">Pusula</button></body>" }));

/** Giriş, Pusula kabuğu, Projeler */
export async function genelEkranlar(p: Page, bak: Bak) {
  await pusulaYerine(p);
  await p.goto("/");
  await expect(p.getByRole("heading", { level: 3 })).toHaveCount(3);
  await bak("giriş");
  await p.getByRole("link", { name: /Etkinlik 1/ }).click();
  await expect(p.frameLocator('iframe[title="index.html"]').getByRole("button", { name: "Pusula" })).toBeVisible();
  await bak("pusula kabuğu");
  await dugme(p, "Projeler").click();
  await expect(p.getByRole("navigation", { name: "Projeler" })).toBeVisible();
  await bak("projeler");
}

/** Örnek siteler: üçlü görünüm, üç sipariş (her sayfası), görev kartları, kavramlar, sonuçlar */
export async function ornekSiteler(p: Page, bak: Bak) {
  const ilerle = await saatKur(p);
  await p.goto("/#/tasarimlar");
  const [sl, sp, cv] = ["selale", "spiral", "cevik"].map((t) => panel(p, t)) as [ReturnType<typeof panel>, ReturnType<typeof panel>, ReturnType<typeof panel>];
  await expect(dugme(sl, "Görevi başlat")).toBeVisible();
  await bak("üçlü görünüm");
  await dugme(p, "Sıfırla").click();
  await bak("sıfırla penceresi");
  await dugme(p, "Vazgeç").click();
  await p.goto("/#/sonuclar");
  await bak("sonuçlar boş");
  await p.goto("/#/tasarim/selale");
  await bak("görev kartı");

  await dugme(sl, "Görevi başlat").click();
  await bak("şelale ana");
  await ilerle(12);
  await dugme(p, "Duraklat").click();
  await bak("görev duraklatıldı");
  await dugme(sl, "Sürdür").click();
  await ilerle(83);
  await selaleSiparis(p, false);
  await bak("görev puanı");
  await dugme(sl, "2 Kötü").click();
  await bak("kavramlar");

  await dugme(sl, "Sıradaki: Spiral").click();
  await bak("spiral kategoriler");
  await ilerle(25);
  await dugme(sp, /Çorbalar/, false).click();
  const k = p.locator('[data-test="spiral-kapi"]');
  await bak("spiral kapı, risk");
  await k.getByRole("radio", { name: /^Tam kapsam/ }).check();
  await dugme(k, "Kararı uygula").click();
  await bak("spiral kapı, prototip");
  await dugme(k, "Beğenmedim").click();
  await bak("spiral kapı, karar");
  await dugme(k, "Yeniden değerlendir").click();
  await spiralKapi(p, /^Küçük kapsam/);
  await bak("spiral liste");
  await dugme(sp, "Mercimek çorbası detayı").click();
  await bak("spiral detay");
  await dugme(sp, "Sepete ekle").click();
  await ilerle(31);
  await spiralKapi(p, /^Küçük kapsam/);
  await dugme(sp, "Siparişi tamamla").click();
  await bak("spiral üyelik");
  await sp.getByLabel("Ad soyad").fill("Deniz Test");
  await sp.getByLabel("Öğrenci numarası").fill("202612345");
  await sp.getByLabel("Şifre").fill("deneme123");
  await dugme(sp, "Siparişi tamamla").click();
  await k.getByRole("radio", { name: /^Küçük kapsam/ }).check();
  await dugme(k, "Kararı uygula").click();
  await dugme(k, "Bildirimi dene").click();
  await bak("spiral kapı, bildirim");
  await dugme(k, "Beğendim").click();
  await dugme(k, "Git, devam et").click();
  await dugme(sp, "3 Orta").click();
  await dugme(sp, "Sitede serbest gez").click();
  await bak("spiral bitti");
  await dugme(sp, "Kavramlar").click();
  await dugme(sp, "Sıradaki: Çevik").click();

  await bak("çevik menü");
  await ilerle(9);
  await dugme(cv, "Tercihler").click();
  await bak("çevik tercihler");
  await p.keyboard.press("Escape");
  await dugme(cv, "Geri bildirim").click();
  await bak("çevik geri bildirim");
  await dugme(cv, "Yazılar küçük.").click();
  await bak("çevik önce / sonra");
  await dugme(cv, "Eskisi kalsın").click();
  await dugme(cv, /Sürümleri aç/, false).click();
  await bak("çevik sürümler");
  await p.keyboard.press("Escape");
  await dugme(cv, "Ana yemekler").click();
  await dugme(cv, /Izgara köfte/, false).click();
  await bak("çevik detay");
  await yanYana(p);
  await bak("üçlü görünüm, askıda");
  await dugme(cv, "Sürdür").click();
  await dugme(cv, "Sepete ekle").click();
  await cv.getByLabel("Adın").fill("Deniz Test");
  await bak("çevik sepet");
  await cv.getByLabel("Öğrenci numaran").fill("202612345");
  await ilerle(27);
  await dugme(cv, /Üye ol ve siparişi tamamla/, false).click();
  await yanYana(p);
  await bak("üçlü görünüm, puan");
  await dugme(cv, "5 Çok iyi").click();
  await bak("üçlü görünüm, kavramlar");
  await dugme(cv, "Sonuçları göster").click();

  await bak("sonuçlar, kişi");
  await dugme(p, "Yeni katılımcı").click();
  await yeniKatilimciGir(p, "Ece", "Kaya");
  await dugme(p, "Sonuçlar").click();
  await p.locator('[data-test="kisi-secimi"]').selectOption("hepsi");
  await bak("sonuçlar, herkes");
}

export const site = (p: Page) => p.locator('[data-test="kur-site"]');
export const sonuc = (p: Page) => p.locator('[data-test="kur-sonuc"]');
export const sec = (p: Page, grup: string, ad: string) => p.getByRole("radiogroup", { name: grup }).getByRole("radio", { name: ad }).check();
export const secenek = (p: Page, grup: string, ad: string) => p.getByRole("radiogroup", { name: grup }).getByRole("radio", { name: ad });

/** Kuranın düşeceği değer: dört ihtiyaç sırayla [0, 1) aralığının çeyrekleri */
const KURA = { gozluk: 0, renkkoru: 0.3, telefon: 0.6, acele: 0.9 } as const;
export type Ihtiyac = keyof typeof KURA;
/** Yöntemle oyunu başlatır; ilk takımda kura `ihtiyac`a düşer (Math.random yalnız bir kez sahtelenir). */
export async function oyunBasla(p: Page, yontem: "Şelale" | "Spiral" | "Çevik", ihtiyac: Ihtiyac = "renkkoru") {
  await p.evaluate((n) => { const asil = Math.random; Math.random = () => { Math.random = asil; return n; }; }, KURA[ihtiyac]);
  await dugme(p, `${yontem} ile başla`).click();
}
/** Şelale: şartname onaylanır, teslim testinin devret ekranına gelinir */
export async function selaleTeslim(p: Page, ihtiyac: Ihtiyac = "renkkoru", secim: [string, string][] = []) {
  await oyunBasla(p, "Şelale", ihtiyac);
  for (const [grup, ad] of secim) await sec(p, grup, ad);
  await dugme(p, "Şartnameyi onayla ve kilitle").click();
}

type Pencere = Window & { __yuz: boolean; __kayma: number };
/** Sahte bakış: fare neredeyse orada. Kamera ve sekme paylaşımı tarayıcı bayrağıyla sahtelenir. */
export const sahteBakis = (p: Page) =>
  p.addInitScript(() => {
    const w = window as unknown as Pencere;
    Object.assign(w, { __yuz: true, __kayma: 0 });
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
  });

export async function ayarla(p: Page) {
  for (let i = 1; i <= 12; i++) {
    await dugme(p, `Nokta ${i}`).click();
    await expect(dugme(p, `Nokta ${i}`)).toHaveCount(0);
  }
}

/** Etkinlik 2'nin her ekranı: Spiral (göz takibiyle teslim), Çevik, Şelale (değişiklik isteği), karşılaştırma ve boyut sorusu; sonunda Sonuçlar'daki bölüm */
export async function yontemiUygula(p: Page, bak: Bak) {
  const ilerle = await saatKur(p);
  await sahteBakis(p);
  await p.goto("/#/kur");
  await sec(p, "Konu", "Yemek");
  await bak("yöntem seç");
  await oyunBasla(p, "Spiral", "gozluk");
  await p.getByRole("radio", { name: /^Ekran boyu/ }).check();
  await bak("spiral risk");
  await dugme(p, "Bu riskle turu başlat").click();
  await sec(p, "Menü", "Solda");
  await p.locator(".ms").hover({ position: { x: 5, y: 5 } });
  await bak("spiral tur, kilitli parçalar");
  await dugme(p, "Prototipi test ettir").click();
  await bak("devret, ara test");
  await dugme(p, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(p);
  await bak("test, gözlük filtresi");
  await dugme(site(p), "Çorbalar").click(); // 1. ara testin görevi
  await dugme(site(p), "Sipariş ver: Yayla çorbası").click();
  await bak("spiral tur sonucu");
  await dugme(p, "Gitme: şimdi teslim et").click();
  await bak("devret, teslim");
  await p.getByRole("checkbox", { name: /Ekran paylaşımına izin/ }).check();
  await p.getByRole("checkbox", { name: /Göz takibine izin/ }).check();
  await bak("devret, onaylı");
  await dugme(p, "Onaylıyorum, ekranı paylaş ve kamerayı aç").click();
  await expect(p.getByText("Yüzün görünüyor")).toBeVisible();
  await bak("kalibrasyon, yüz");
  await dugme(p, "Ayara başla").click();
  await p.evaluate(() => { (window as unknown as Pencere).__yuz = false; });
  await dugme(p, "Nokta 1").click();
  await expect(p.getByText("Aynı noktaya yeniden tıkla", { exact: false })).toBeVisible();
  await bak("kalibrasyon, nokta");
  await p.evaluate(() => Object.assign(window, { __yuz: true, __kayma: 400 }));
  await ayarla(p);
  await bak("kalibrasyon, sapma büyük");
  await p.evaluate(() => Object.assign(window, { __kayma: 0 }));
  await dugme(p, "Yeniden ayarla").click();
  await ayarla(p);
  await bak("kalibrasyon, sonuç");

  await dugme(p, "Görevi başlat").click();
  await gorevOku(p);
  await expect(p.locator('[data-test="kur-sure"]')).toBeVisible();
  await bak("test");
  await dugme(site(p), "Tatlılar").click();
  await site(p).locator('[data-bolge="fiyat"]').first().hover();
  await p.waitForTimeout(1200);
  await ilerle(14);
  await dugme(site(p), "Sipariş ver: Maraş dondurması").click();
  await bak("test, tükenmiş öğe");
  await dugme(site(p), "Sipariş ver: Fırın sütlaç").click();
  await expect(sonuc(p)).toContainText("Görev tamamlandı");
  await expect(p.locator('[data-test="isi-haritasi"]')).toBeVisible();
  await bak("teslim, ısı haritası");
  await dugme(p, "Takımı baştan başlat").click();
  await bak("takımı baştan başlat penceresi");
  await dugme(p, "Vazgeç").click();
  await dugme(p, "Sıradaki takım başlasın").click();

  await oyunBasla(p, "Çevik");
  await sec(p, "Durum gösterimi", "Renk + yazı");
  await sec(p, "Arama kutusu", "Var");
  await bak("çevik sprint, sınır dolu");
  await dugme(p, "Sprinti test ettir").click();
  await dugme(p, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(p);
  await dugme(p, "Görevi bırak").click();
  await p.getByRole("radio", { name: "Yazıları okumakta zorlandım." }).check();
  await bak("çevik geri bildirim");
  await dugme(p, "Teslim testine geç").click();
  await dugme(p, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(p);
  await dugme(site(p), "Tatlılar").click();
  await dugme(site(p), "Sipariş ver: Fırın sütlaç").click();
  await dugme(p, "Sıradaki takım başlasın").click();

  await bak("yöntem seç, teslim edenler");
  await oyunBasla(p, "Şelale");
  await bak("şelale şartname");
  await sec(p, "Menü", "Altta");
  await sec(p, "Dokunma alanı", "Geniş");
  await bak("şelale şartname, menü altta, geniş");
  await sec(p, "Menü", "Hamburger");
  await dugme(p.locator(".ms"), "Menü").click();
  await bak("şelale şartname, hamburger açık");
  await dugme(p, "Şartnameyi onayla ve kilitle").click();
  await dugme(p, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(p);
  await dugme(p, "Görevi bırak").click();
  await dugme(p, "Değişiklik iste").click();
  await sec(p, "Yazı boyu", "Büyük");
  await bak("şelale değişiklik isteği");
  await dugme(p, "Değişiklik isteğini gönder").click();
  await expect(p.locator('[data-test="selale-yaniti"]')).toBeVisible();
  await bak("şelale yanıtı");
  await dugme(p, "Takımları karşılaştır").click();
  await expect(p.locator('[data-test="karsilastirma"]')).toBeVisible();
  await bak("karşılaştırma");
  const soru = p.locator('[data-test="boyut-sorusu"]');
  for (const [b, y] of [["Küçük", "Şelale"], ["Orta", "Spiral"], ["Büyük", "Çevik"]] as const) await soru.getByRole("group", { name: `${b} proje` }).getByRole("radio", { name: y }).check();
  await soru.getByRole("group", { name: "Büyük proje" }).getByRole("textbox").fill("İhtiyaçlar yolda değişir");
  await soru.scrollIntoViewIfNeeded();
  await bak("karşılaştırma, boyut sorusu");
  await dugme(soru, "Yanıtı kaydet").click();
  await bak("karşılaştırma, boyut yanıtı");
  await dugme(p, "Yeni ders").click();
  await bak("yeni ders penceresi");
  await dugme(p, "Vazgeç").click();
  await dugme(p, "Sonuçlar").click();
  await p.locator('[data-test="kisi-secimi"]').selectOption("hepsi");
  const bolum = p.locator('[data-test="goz-sonuclari"]');
  await bolum.scrollIntoViewIfNeeded();
  await bak("sonuçlar, bakış ortalaması");
  await bolum.getByLabel("Göster").selectOption({ label: "Ayla Örnek" });
  await bak("sonuçlar, bakış kişi");
}

// — Canlı yansıtma (src/canli) —
type CanliPencere = Window & { __ibeKopuk: boolean; __ibeGiden: { t: number; tur: string }[]; __ibeKopukYap: (k: boolean) => void };
/**
 * Bellek içi aktarım: aynı tarayıcı bağlamındaki sayfalar BroadcastChannel ile konuşur; gerçek Supabase'e bağlanılmaz.
 * `__ibeKopukYap(true)` o sayfanın bağlantısını koparır (gelen ve giden paket atılır); `__ibeGiden` giden paketlerin zamanı.
 */
export const sahteAktarim = (c: BrowserContext) =>
  c.addInitScript(() => {
    const w = window as unknown as CanliPencere;
    const acik = new Set<() => void>();
    Object.assign(w, { __ibeKopuk: false, __ibeGiden: [], __ibeKopukYap: (k: boolean) => { w.__ibeKopuk = k; for (const f of acik) f(); } });
    window.__ibeAktarim = (kod, dinle, durum) => {
      const kanal = new BroadcastChannel(`ibe-oda-${kod}`);
      let bagli = false;
      const guncelle = () => { if (bagli !== !w.__ibeKopuk) { bagli = !w.__ibeKopuk; durum(bagli); } };
      acik.add(guncelle);
      kanal.onmessage = (m) => { if (bagli) dinle(m.data.tur, m.data.veri); };
      setTimeout(guncelle, 30);
      return {
        gonder: (tur, veri) => { if (!bagli) return; w.__ibeGiden.push({ t: Date.now(), tur }); kanal.postMessage({ tur, veri }); },
        kapat: () => { acik.delete(guncelle); bagli = false; kanal.close(); },
      };
    };
  });
export const kopar = (t: Page, k: boolean) => t.evaluate((k) => (window as unknown as CanliPencere).__ibeKopukYap(k), k);
/** Herhangi bir 1 saniyelik pencerede giden en çok paket */
export const enCokPaket = (t: Page) => t.evaluate(() => {
  const g = (window as unknown as CanliPencere).__ibeGiden.map((p) => p.t);
  return Math.max(0, ...g.map((a) => g.filter((b) => b >= a && b < a + 1000).length));
});

/** İzleyiciyi açar; `ihtiyac` verilirse odanın gizli ihtiyacı o olur (kura yerine). Oda kodunu döndürür. */
export async function izleyiciAc(p: Page, ihtiyac?: Ihtiyac) {
  await p.goto("/#/izle");
  const kod = p.locator('[data-test="oda-kodu"]');
  await expect(kod).toBeVisible();
  if (ihtiyac) {
    await p.evaluate((i) => { const o = JSON.parse(localStorage.getItem("ibe-izle-v1")!); localStorage.setItem("ibe-izle-v1", JSON.stringify({ ...o, ihtiyac: i })); }, ihtiyac);
    await p.reload();
  }
  return (await kod.textContent())!;
}
export const yansitiliyor = (t: Page) => t.locator('[data-test="yansitiliyor"]');
export async function takimBagla(t: Page, kod: string) {
  if (!t.url().includes("#/kur")) await t.goto("/#/kur");
  // Aynı tarayıcıda kod bir kez yazılır: sonraki sekmeler kendiliğinden bağlanır
  if ((await t.evaluate(() => JSON.parse(localStorage.getItem("ibe-katilimci-v1")!).oda)) !== kod.replace("-", "")) {
    await dugme(t, "Projektöre bağlan").click();
    await t.getByLabel("Oda kodu").fill(kod);
    await dugme(t, "Bağlan").click();
  }
  await expect(yansitiliyor(t)).toHaveText("Projektöre yansıtılıyor");
  await expect(t.getByText("Öğretmenin önerdiği konu", { exact: false })).toBeVisible(); // odanın paketi geldi
}
/** İzleyicide adı `ad` ile başlayan takımın kutusu */
export const kutu = (v: Page, ad: string) => v.locator('[data-test="izle-kutu"]').filter({ has: v.locator('[data-test="izle-baslik"]', { hasText: new RegExp(`^${ad} takımı`) }) });

/** Spiral (hangi adımdaysa oradan): tek tur, ölçümsüz teslim; sonda sıradaki takıma geçer (teslim izleyiciye gider) */
export async function spiralTeslim(t: Page) {
  if (await dugme(t, "Spiral ile başla").isVisible()) await oyunBasla(t, "Spiral");
  if (await dugme(t, "Bu riskle turu başlat").isVisible()) {
    await t.getByRole("radio", { name: /^Ekran boyu/ }).check();
    await dugme(t, "Bu riskle turu başlat").click();
  }
  await dugme(t, "Prototipi test ettir").click();
  await dugme(t, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(t);
  await dugme(t, "Görevi bırak").click();
  await dugme(t, "Gitme: şimdi teslim et").click();
  await dugme(t, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(t);
  await dugme(t, "Görevi bırak").click();
  await dugme(t, "Sıradaki takım başlasın").click();
}
export async function cevikTeslim(t: Page) {
  if (await dugme(t, "Çevik ile başla").isVisible()) await oyunBasla(t, "Çevik");
  await dugme(t, "Sprinti test ettir").click();
  await dugme(t, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(t);
  await dugme(t, "Görevi bırak").click();
  await t.getByRole("radio", { name: "Bir sorun yaşamadım." }).check();
  await dugme(t, "Teslim testine geç").click();
  await dugme(t, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(t);
  await dugme(t, "Görevi bırak").click();
  await dugme(t, "Sıradaki takım başlasın").click();
}

/** Canlı yansıtma: takım cihazında bağlanma (p takım), sonra izleyici (p izleyici) üç takımla, kopan bağlantı ve karşılaştırma */
export async function canliEkranlar(p: Page, bak: Bak) {
  const c = p.context();
  await sahteAktarim(c);
  const ilk = await c.newPage();
  const kod = await izleyiciAc(ilk, "gozluk");

  await p.goto("/#/kur");
  await dugme(p, "Projektöre bağlan").click();
  await p.getByLabel("Oda kodu").fill("ABC");
  await dugme(p, "Bağlan").click();
  await expect(p.getByRole("alert")).toBeVisible();
  await bak("projektöre bağlan, hatalı kod");
  await p.getByLabel("Oda kodu").fill(kod);
  await dugme(p, "Bağlan").click();
  await expect(p.getByText("Öğretmenin önerdiği konu", { exact: false })).toBeVisible();
  await bak("yöntem seç, yansıtılıyor");
  await oyunBasla(p, "Çevik");
  await bak("çevik sprint, yansıtılıyor");
  // Aynı tarayıcıdaki takım sayfaları Etkinlik 2 kaydını paylaşır: sıradakiler yöntem seçiminden başlasın
  await dugme(p, "Takımı baştan başlat").click();
  await dugme(p, "Sil ve baştan başlat").click();
  await dugme(p, "Ayrıl").click();
  await ilk.close();

  await p.goto("/#/izle"); // aynı oda: tarayıcıda saklı
  await expect(p.locator('[data-test="oda-kodu"]')).toHaveText(kod);
  await bak("izleyici, takım bekleniyor");
  const [a, b, d] = [await c.newPage(), await c.newPage(), await c.newPage()];
  for (const t of [a, b, d]) await takimBagla(t, kod);
  await oyunBasla(a, "Şelale");
  await sec(a, "Yazı boyu", "Büyük");
  await dugme(a, "Şartnameyi onayla ve kilitle").click();
  await dugme(a, "Siteyi ben kurmadım, başlat").click();
  await gorevOku(a);
  await dugme(site(a), "Ayakkabı").click();
  await sec(b, "Konu", "Yemek"); // bağlı takım önerilen konuyu değiştirebilir: izleyicide kutusunda yazar
  await oyunBasla(b, "Spiral");
  await b.getByRole("radio", { name: /^Okunabilirlik/ }).check();
  await dugme(b, "Bu riskle turu başlat").click();
  await oyunBasla(d, "Çevik");
  await sec(d, "Durum gösterimi", "Renk + yazı");
  await expect(p.locator('[data-test="izle-kutu"]')).toHaveCount(3);
  await expect(kutu(p, "Şelale").locator('[data-filtre="gozluk"]')).toBeVisible();
  await bak("izleyici, üç takım");
  await dugme(p, "Spiral: büyüt").click();
  await bak("izleyici, büyütülmüş");
  await dugme(p, "Spiral: küçült").click();
  await kopar(d, true);
  await expect(kutu(p, "Çevik").locator('[data-test="izle-koptu"]')).toBeVisible({ timeout: 15_000 });
  await bak("izleyici, bağlantı koptu");
  await kopar(d, false);

  await dugme(site(a), "Sepete ekle: Bez ayakkabı").click();
  await dugme(a, "Sıradaki takım başlasın").click();
  await spiralTeslim(b);
  await cevikTeslim(d);
  await expect(p.locator('[data-test="teslim-edenler"]')).toHaveText("Teslim eden: Şelale, Spiral, Çevik");
  await bak("izleyici, teslim edenler");
  await dugme(p, "Takımları karşılaştır").click();
  await expect(p.locator('[data-test="karsilastirma"]')).toBeVisible();
  await bak("izleyici, karşılaştırma");
  for (const t of [a, b, d]) await t.close();
}
