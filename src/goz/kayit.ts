import { useSyncExternalStore } from "react";
import { KONULAR, type KonuId } from "../kur/secenekler";
import { hepsiniUnut } from "./kisi";
import { TUM_BOLGELER, type Nokta, type Paylar } from "./hesap";

/** Kalıcı olan yalnız budur: deneyenin adı, kimliği ve bölge payları. */
export interface BakisKaydi {
  id: string;
  ad: string;
  /** Katılımcı kimliği (src/katilim/kimlik.ts); eski kayıtlarda yok */
  katilimci?: string | null;
  /** Bakışın yakalandığı toplam süre, ms (eski kayıtlarda yok: ölçülmedi) */
  bakisMs?: number | null;
  /** Testin toplam süresi, ms (eski kayıtlarda yok) */
  testMs?: number | null;
  konu: KonuId;
  zaman: number;
  paylar: Paylar;
  /** Doğrulamada ölçülen ortalama sapma, piksel */
  sapma: number | null;
  /** Test süresinin bakış yakalanabilen kısmı, 0–1 */
  yakalanan: number;
  /** Kalibrasyondan sonra pencere boyutu değişti */
  pencereDegisti: boolean;
}

/** Bir bölümün ekran karesi ve üstüne düşen bakışlar. Yalnız bellekte durur; sayfa yenilenince silinir. */
export interface Sahne {
  ad: string;
  kaydirma: number;
  en: number;
  boy: number;
  kare: HTMLCanvasElement;
  noktalar: (Nokta & { ms: number })[];
}

const ANAHTAR = "ibe-goz-v1";
const sayi = (n: unknown) => typeof n === "number" && Number.isFinite(n);
/** Arama ve kampanya modüllerinden önceki kayıtta bu iki bölge yazmaz: o sitelerde yoktu. */
const tamamla = (k: BakisKaydi | null): BakisKaydi | null => k && { ...k, katilimci: typeof k.katilimci === "string" ? k.katilimci : null, bakisMs: sayi(k.bakisMs) ? k.bakisMs : null, testMs: sayi(k.testMs) ? k.testMs : null, paylar: k.paylar && { ...k.paylar, arama: k.paylar.arama ?? null, kampanya: k.paylar.kampanya ?? null } };
const gecerli = (k: BakisKaydi | null): k is BakisKaydi =>
  !!k && typeof k.id === "string" && typeof k.ad === "string" && k.konu in KONULAR && sayi(k.yakalanan) && (k.sapma === null || sayi(k.sapma)) && !!k.paylar && sayi(k.paylar.dis) && TUM_BOLGELER.every((b) => k.paylar[b] === null || sayi(k.paylar[b]));

let kayitlar: BakisKaydi[] = [];
const sahneler = new Map<string, Sahne[]>();
const dinleyenler = new Set<() => void>();

/** Her yazmadan önce yeniden okunur: başka sekmede silinen kayıt geri gelmesin. */
function oku(): BakisKaydi[] {
  try {
    const k: unknown = JSON.parse(localStorage.getItem(ANAHTAR) ?? "[]");
    return Array.isArray(k) ? k.map(tamamla).filter(gecerli) : [];
  } catch {
    return kayitlar; // depolama kapalıysa yalnız bu oturumda kalır
  }
}

function yaz(yeni: BakisKaydi[]) {
  kayitlar = yeni;
  for (const id of sahneler.keys()) if (!yeni.some((k) => k.id === id)) sahneler.delete(id);
  try { localStorage.setItem(ANAHTAR, JSON.stringify(yeni)); } catch { /* yukarıdaki gibi */ }
  dinleyenler.forEach((f) => f());
}

export const bosAd = (no: number) => `Deneyen ${no}`;

/** Aynı adı iki kişi yazarsa ikincisi "Ada 2" olur; seçim listesinde ayırt edilsin. */
export function tekAd(ad: string, varolan: string[]): string {
  const kok = ad.trim();
  if (!kok) { let n = varolan.length + 1; while (varolan.includes(bosAd(n))) n++; return bosAd(n); }
  let sonuc = kok;
  for (let n = 2; varolan.includes(sonuc); n++) sonuc = `${kok} ${n}`;
  return sonuc;
}

export function kayitEkle(k: Omit<BakisKaydi, "id" | "zaman">, s: Sahne[]): string {
  const once = oku();
  const id = crypto.randomUUID();
  sahneler.set(id, s);
  yaz([...once, { ...k, ad: tekAd(k.ad, once.map((o) => o.ad)), id, zaman: Date.now() }]);
  return id;
}
/** Veri silen, bellekteki göz ayarının da gitmesini bekler. */
const sil = (kalan: BakisKaydi[]) => { hepsiniUnut(); yaz(kalan); };
export const kayitSil = (id: string) => sil(oku().filter((k) => k.id !== id));
export const hepsiniSil = () => sil([]);
/** Bir katılımcının bütün bakış kayıtları (Sonuçlar'da kişiyi silince) */
export const kisininKayitlariniSil = (katilimci: string) => sil(oku().filter((k) => k.katilimci !== katilimci));
export const sahneleri = (id: string): Sahne[] => sahneler.get(id) ?? [];

if (typeof window !== "undefined") {
  kayitlar = oku();
  window.addEventListener("storage", (e) => { if (e.key === ANAHTAR || e.key === null) { kayitlar = oku(); dinleyenler.forEach((f) => f()); } });
}

export const useKayitlar = () =>
  useSyncExternalStore((f) => { dinleyenler.add(f); return () => dinleyenler.delete(f); }, () => kayitlar);
