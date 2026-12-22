import type { Asama, KurDurum, Takim, TestSonucu } from "../kur/durum";
import { GERI_BILDIRIMLER, IHTIYACLAR, RISKLER, YONTEMLER, type Ihtiyac, type Yontem } from "../kur/oyun";
import { KONULAR, MODULLER, RENKLER, YAZILAR, eskiSecim, kimlikler, type KonuId, type Secim } from "../kur/secenekler";

/**
 * Canlı yansıtmanın paketleri (Supabase Realtime broadcast). Görüntü, ad, bakış kaydı gitmez; ekran veriden yeniden çizilir.
 * Takım cihazı yalnız kendi durumunu gönderir; izleyici odanın konusunu ve gizli ihtiyacını duyurur. Gelen her paket doğrulanır.
 */

/** Bir noktanın yeri: `i`. `[data-bolge]` öğesinin içinde (sırası aynı seçimde iki ekranda da aynıdır), -1 ise bütün sitenin içinde; x, y ∈ [0, 1] */
export interface Capa { i: number; x: number; y: number }
/** Sitede açık bölüm, arama ve (Hamburger) açık bölüm listesi */
export interface Gorunum { bolum: string | null; aranan: string; menuAcik?: boolean }

export interface DurumPaketi {
  v: 1;
  /** Takım cihazının rastgele kimliği (ad değil) */
  id: string;
  /** Artan; geç gelen eski paket atılır */
  sira: number;
  yontem: Yontem | null;
  asama: Asama;
  /** Tamamlanan tur / sprint sayısı */
  tur: number;
  teslimde: boolean;
  secim: Secim;
  ihtiyac: Ihtiyac | null;
  gorunum: Gorunum;
  /** Sitenin alanı, CSS pikseli: izleyici aynı oranda çizer */
  /** Takımın yansıtılan alanı (px); izleyici siteyi kendi kutusuna göre çizer, bu yalnız bilgi */
  pencere: { en: number; boy: number } | null;
  /** `.ms` kaydırması, [0, 1] */
  kaydirma: number;
  bakis: Capa | null;
  /** Son tıklama; `n` her tıklamada artar */
  tik: (Capa & { n: number }) | null;
  /** Son testin sonucu (ara / teslim ekranı) */
  sonuc: { bitti: boolean; doldu: boolean } | null;
  /** Bu bağlantıda teslim eden takımlar (bakış kaydı kimliği çıkarılır) */
  takimlar: Takim[];
}
export interface OdaPaketi { v: 1; konu: KonuId; ihtiyac: Ihtiyac }
export interface AyrilPaketi { v: 1; id: string }

// — oda kodu —
/** 32 harf ve rakam; I, O, 0, 1 yok (karışmasın). 10 karakter ≈ 50 bit: tahmin edilemez. */
const ABECE = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export const KOD_UZUNLUGU = 10;

export function odaKodu(): string {
  const b = crypto.getRandomValues(new Uint8Array(KOD_UZUNLUGU));
  return Array.from(b, (x) => ABECE[x & 31]).join("");
}
/** "abcde-fghjk", boşluklu ya da tireli yazılanı kanonik koda çevirir; geçersizse null */
export function kodCoz(girdi: string): string | null {
  const k = girdi.toUpperCase().replace(/[\s-]/g, "");
  return k.length === KOD_UZUNLUGU && [...k].every((c) => ABECE.includes(c)) ? k : null;
}
export const kodYaz = (k: string) => `${k.slice(0, 5)}-${k.slice(5)}`;
export const kanalAdi = (k: string) => `ibe-oda-${k}`;
export const takimKimligi = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (x) => "abcdefghijklmnopqrstuvwxyz234567"[x & 31]).join("");

// — gönderen —
/** Yalnız bilinen alanlar kopyalanır (bakış kaydı kimliği çıkar): fazlası ne gider ne çizime ulaşır */
/** Pakette en uzun test süresi; uzunu kesilir (ekran kilidinde kalan test yüzünden cihazın bütün paketleri reddedilmesin) */
const EN_UZUN_MS = 36e5;
const testKopya = (t: TestSonucu): TestSonucu => ({ bitti: t.bitti, ...(t.doldu && { doldu: true }), sureMs: t.sureMs === null ? null : Math.min(t.sureMs, EN_UZUN_MS), yanlis: t.yanlis, kisi: null });
const takimKopya = (t: Takim): Takim => ({
  yontem: t.yontem,
  secim: eskiSecim(t.secim),
  turlar: t.turlar.map((u) => ({ secim: eskiSecim(u.secim), test: testKopya(u.test), ...(u.risk && { risk: u.risk }), ...(u.geri && { geri: u.geri }) })),
  teslim: testKopya(t.teslim),
  degisiklik: t.degisiklik,
  istek: t.istek,
});

/** Durumdan paketin oyunla ilgili kısmı; `ilk`: bağlanırken bu cihazda zaten teslim etmiş takım sayısı */
export function durumParcasi(d: KurDurum, ilk: number) {
  const son = d.asama === "teslim" ? d.teslim : d.asama === "ara" ? d.turlar.at(-1)?.test : null;
  return {
    yontem: d.yontem,
    asama: d.asama,
    tur: d.turlar.length,
    teslimde: d.teslimde,
    secim: d.asama === "istek" ? d.istek ?? d.secim : d.secim,
    ihtiyac: d.ihtiyac,
    sonuc: son ? { bitti: son.bitti, doldu: !!son.doldu } : null,
    takimlar: d.takimlar.slice(Math.min(ilk, d.takimlar.length)).slice(-10).map(takimKopya),
  };
}

// — doğrulama —
const nesne = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);
const sayi = (x: unknown, a: number, b: number): x is number => typeof x === "number" && Number.isFinite(x) && x >= a && x <= b;
const tam = (x: unknown, a: number, b: number): x is number => sayi(x, a, b) && Number.isInteger(x);
const anahtar = <T extends object>(t: T, x: unknown): x is keyof T => typeof x === "string" && Object.hasOwn(t, x);
const metin = (x: unknown, en: number): x is string => typeof x === "string" && x.length <= en;
const kimlik = (x: unknown): x is string => typeof x === "string" && /^[a-z2-7]{12}$/.test(x);

/** Yalnız kendi anahtarlar ("constructor" gibi miras adlar geçmez); alan sayısı da tutmalı */
const secimGecerli = (gelen: unknown): gelen is Secim => {
  const x = eskiSecim(gelen);
  return nesne(x) && Object.keys(x).length === 3 + kimlikler(MODULLER).length && anahtar(KONULAR, x.konu) && anahtar(YAZILAR, x.yazi) && anahtar(RENKLER, x.renk)
  && kimlikler(MODULLER).every((m) => anahtar(MODULLER[m].secenekler, x[m]));
};
const capa = (x: unknown): x is Capa => nesne(x) && tam(x.i, -1, 500) && sayi(x.x, 0, 1) && sayi(x.y, 0, 1);
const test = (x: unknown): x is TestSonucu =>
  nesne(x) && typeof x.bitti === "boolean" && (x.doldu === undefined || typeof x.doldu === "boolean")
  && (x.sureMs === null || sayi(x.sureMs, 0, EN_UZUN_MS)) && (x.yanlis === null || tam(x.yanlis, 0, 1e4)) && (x.kisi === undefined || x.kisi === null);
const tur = (x: unknown) =>
  nesne(x) && secimGecerli(x.secim) && test(x.test) && (x.risk === undefined || anahtar(RISKLER, x.risk))
  && (x.geri === undefined || (GERI_BILDIRIMLER as readonly unknown[]).includes(x.geri));
const takim = (x: unknown): x is Takim =>
  nesne(x) && anahtar(YONTEMLER, x.yontem) && secimGecerli(x.secim) && Array.isArray(x.turlar) && x.turlar.length <= 5 && x.turlar.every(tur)
  && test(x.teslim) && tam(x.degisiklik, 0, 200) && (x.istek === null || tam(x.istek, 0, 20));
const ASAMALAR: Record<Asama, true> = { basla: true, risk: true, kur: true, devret: true, test: true, ara: true, teslim: true, istek: true, karsilastir: true };

/** Gelen durum paketi; şemaya uymayan her şey atılır */
export function durumPaketi(x: unknown): DurumPaketi | null {
  if (!nesne(x) || x.v !== 1 || !kimlik(x.id) || !tam(x.sira, 0, Number.MAX_SAFE_INTEGER)) return null;
  if (!(x.yontem === null || anahtar(YONTEMLER, x.yontem)) || !anahtar(ASAMALAR, x.asama) || !tam(x.tur, 0, 5) || typeof x.teslimde !== "boolean") return null;
  if (!secimGecerli(x.secim) || !(x.ihtiyac === null || anahtar(IHTIYACLAR, x.ihtiyac))) return null;
  const s = x.secim as Secim, g = x.gorunum;
  if (!nesne(g) || !(g.bolum === null || KONULAR[s.konu].bolumler.some((b) => b.ad === g.bolum)) || !metin(g.aranan, 40) || !(g.menuAcik === undefined || typeof g.menuAcik === "boolean")) return null;
  const p = x.pencere;
  if (!(p === null || (nesne(p) && tam(p.en, 100, 8000) && tam(p.boy, 100, 8000)))) return null;
  if (!sayi(x.kaydirma, 0, 1) || !(x.bakis === null || capa(x.bakis)) || !(x.tik === null || (capa(x.tik) && tam((x.tik as Capa & { n: unknown }).n, 0, 1e9)))) return null;
  const so = x.sonuc;
  if (!(so === null || (nesne(so) && typeof so.bitti === "boolean" && typeof so.doldu === "boolean"))) return null;
  if (!Array.isArray(x.takimlar) || x.takimlar.length > 10 || !x.takimlar.every(takim)) return null;
  // Yalnız bilinen alanlar kopyalanır: fazlası çizime ulaşmaz.
  return {
    v: 1, id: x.id, sira: x.sira, yontem: x.yontem, asama: x.asama, tur: x.tur, teslimde: x.teslimde, secim: eskiSecim(s), ihtiyac: x.ihtiyac,
    gorunum: { bolum: g.bolum as string | null, aranan: g.aranan, ...(g.menuAcik && { menuAcik: true }) }, pencere: p === null ? null : { en: p.en as number, boy: p.boy as number },
    kaydirma: x.kaydirma, bakis: x.bakis as Capa | null, tik: x.tik as DurumPaketi["tik"], sonuc: so === null ? null : { bitti: so.bitti as boolean, doldu: so.doldu as boolean },
    takimlar: (x.takimlar as Takim[]).map(takimKopya),
  };
}
export const odaPaketi = (x: unknown): OdaPaketi | null =>
  nesne(x) && x.v === 1 && anahtar(KONULAR, x.konu) && anahtar(IHTIYACLAR, x.ihtiyac) ? { v: 1, konu: x.konu, ihtiyac: x.ihtiyac } : null;
export const ayrilPaketi = (x: unknown): AyrilPaketi | null => (nesne(x) && x.v === 1 && kimlik(x.id) ? { v: 1, id: x.id } : null);

// — izleyici —
/** İzleyicide biriken teslim: hangi cihazdan, hangi gizli ihtiyaçla */
export interface Teslim { anahtar: string; ihtiyac: Ihtiyac | null; takim: Takim }

/** Yeni teslimleri ekler; aynı cihazın aynı sonucu ikinci kez eklenmez (tam durum ara ara yeniden gelir) */
export function teslimEkle(liste: Teslim[], p: Pick<DurumPaketi, "id" | "ihtiyac" | "takimlar">): Teslim[] {
  const yeni = p.takimlar.map((takim) => ({ anahtar: `${p.id}:${JSON.stringify(takim)}`, ihtiyac: p.ihtiyac, takim })).filter((t) => !liste.some((u) => u.anahtar === t.anahtar));
  return yeni.length ? [...liste, ...yeni] : liste;
}

/** İzleyicinin sakladığı teslimler; bozuk kayıt atılır */
export const teslimleriOku = (x: unknown): Teslim[] =>
  Array.isArray(x)
    ? x.filter((t) => nesne(t) && typeof t.anahtar === "string" && t.anahtar.length < 4000 && (t.ihtiyac === null || anahtar(IHTIYACLAR, t.ihtiyac)) && takim(t.takim))
      // Anahtar yeniden kurulur: eksik alanı tamamlanan eski teslim, cihazından yeniden gelince çiftlenmesin
      .map((t) => { const takim = takimKopya(t.takim); return { anahtar: `${t.anahtar.split(":")[0]}:${JSON.stringify(takim)}`, ihtiyac: t.ihtiyac, takim }; })
    : [];
