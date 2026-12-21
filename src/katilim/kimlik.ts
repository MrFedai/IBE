import { useSyncExternalStore } from "react";
import { ekipYap } from "./ekip";

/**
 * Katılımcının tek seferlik girişi. Ad ve soyad yalnız bu tarayıcıda (localStorage) durur; canlı yansıtmaya,
 * sunucuya ya da başka cihaza gitmez. Bütün etkinlik sonuçları `id` ile bağlanır; bu cihazda aynı ad ve soyad aynı kişidir.
 */
export interface Katilimci {
  id: string;
  ad: string;
  soyad: string;
  /** Katıldığı oturumun kodu (QR ya da elle); yoksa null */
  oda: string | null;
  giris: number;
  /** Sunumu en az bir kez açtı: girişte sıradaki artık Etkinlik 1 */
  sunum?: boolean;
}

const ETKIN = "ibe-katilimci-v1";
const DIZIN = "ibe-katilimcilar-v1";

const metin = (x: unknown, en: number) => typeof x === "string" && x.trim().length > 0 && x.length <= en;
const gecerli = (k: unknown): k is Katilimci => {
  const o = k as Katilimci | null;
  return !!o && typeof o.id === "string" && /^[a-z0-9-]{8,40}$/.test(o.id) && metin(o.ad, 40) && metin(o.soyad, 40) && (o.oda === null || typeof o.oda === "string") && typeof o.giris === "number";
};

function okuEtkin(): Katilimci | null {
  try { const k: unknown = JSON.parse(localStorage.getItem(ETKIN) ?? "null"); return gecerli(k) ? k : null; } catch { return bellek; }
}
function okuDizin(): Katilimci[] {
  try { const d: unknown = JSON.parse(localStorage.getItem(DIZIN) ?? "[]"); return Array.isArray(d) ? d.filter(gecerli) : []; } catch { return dizinBellek; }
}

let bellek: Katilimci | null = null;
let dizinBellek: Katilimci[] = [];
const dinleyenler = new Set<() => void>();
const duyur = () => dinleyenler.forEach((f) => f());

if (typeof window !== "undefined") {
  bellek = okuEtkin();
  dizinBellek = okuDizin();
  window.addEventListener("storage", (e) => {
    if (e.key === ETKIN || e.key === DIZIN || e.key === null) { bellek = okuEtkin(); dizinBellek = okuDizin(); duyur(); }
  });
}

/** Ad ve soyad için: boşluklar toplanır, 2–40 karakter, harf ile başlar. Hata yoksa null. */
export function adHatasi(ad: string, alan: "Ad" | "Soyad"): string | null {
  const t = ad.trim().replace(/\s+/g, " ");
  if (!t) return `${alan} boş kalamaz.`;
  if (t.length < 2) return `${alan} en az iki harf olmalı.`;
  if (t.length > 40) return `${alan} en çok 40 karakter olabilir.`;
  if (!/^\p{L}[\p{L}\p{M} .'-]*$/u.test(t)) return `${alan} yalnız harf, boşluk, kesme ve tire içerebilir.`;
  return null;
}

const temiz = (s: string) => s.trim().replace(/\s+/g, " ");

/** Giriş: dizinde aynı ad ve soyad varsa o kimliğe döner (sonuçları yerinde durur), yoksa yeni kimlik açar.
 *  Eski sürümden aynı adla birkaç kimlik kaldıysa en son girilen seçilir. */
export function girisYap(ad: string, soyad: string, oda: string | null): Katilimci {
  const yeni = { ad: temiz(ad), soyad: temiz(soyad) };
  const eski = okuDizin().filter((d) => ayniAd(d, yeni)).at(-1);
  const k: Katilimci = { ...(eski ?? { id: crypto.randomUUID(), ...yeni }), oda, giris: Date.now() };
  bellek = k;
  dizinBellek = [...okuDizin().filter((d) => d.id !== k.id), k];
  try {
    localStorage.setItem(ETKIN, JSON.stringify(k));
    localStorage.setItem(DIZIN, JSON.stringify(dizinBellek));
  } catch { /* depolama kapalı: yalnız bu sekmede */ }
  duyur();
  return k;
}

/** Aynı kişinin oturum kodu değişti (ör. projektörde yeni oda açıldı ama aynı etkinlik): kimlik aynı kalır. */
export function odaDegistir(oda: string | null) {
  const k = okuEtkin() ?? bellek;
  if (!k || k.oda === oda) return;
  girisGuncelle({ ...k, oda });
}

/** Etkin kişi sunumu açtı */
export function sunumAcildi() {
  const k = okuEtkin() ?? bellek;
  if (k && !k.sunum) girisGuncelle({ ...k, sunum: true });
}

function girisGuncelle(k: Katilimci) {
  bellek = k;
  dizinBellek = okuDizin().map((d) => (d.id === k.id ? k : d));
  try { localStorage.setItem(ETKIN, JSON.stringify(k)); localStorage.setItem(DIZIN, JSON.stringify(dizinBellek)); } catch { /* yukarıdaki gibi */ }
  duyur();
}

let cikisSonrasi: string | null = null;
/** Çıkıştan sonra giriş ekranının döneceği sayfa (verilmediyse o an açık olan sayfa) */
export const cikistanSonra = () => cikisSonrasi;

/** Çıkış: bu cihaz kimliği unutur; sonuçlar ve dizindeki ad silinmez (Sonuçlar'dan silinir).
 *  Giriş ekranına uygulamanın kapısı (App) götürür; `sonra` girişten sonra açılacak sayfadır. */
export function cikisYap(sonra: string | null = null) {
  cikisSonrasi = sonra;
  ekipYap(false);
  bellek = null;
  try { localStorage.removeItem(ETKIN); } catch { /* yukarıdaki gibi */ }
  duyur();
}

/** Dizinden kişiyi siler (Sonuçlar'daki silme). Etkin kişi silinirse çıkış da yapılır. */
export function kisiyiUnut(id: string) {
  dizinBellek = okuDizin().filter((d) => d.id !== id);
  try { localStorage.setItem(DIZIN, JSON.stringify(dizinBellek)); } catch { /* yukarıdaki gibi */ }
  if ((okuEtkin() ?? bellek)?.id === id) cikisYap(); else duyur();
}

const abone = (f: () => void) => { dinleyenler.add(f); return () => { dinleyenler.delete(f); }; };
export const useKatilimci = () => useSyncExternalStore(abone, () => bellek);
export const useKatilimcilar = () => useSyncExternalStore(abone, () => dizinBellek);
export const etkinKatilimci = () => bellek;

export const tamAd = (k: Pick<Katilimci, "ad" | "soyad">) => `${k.ad} ${k.soyad}`;

const ayniAd = (a: Pick<Katilimci, "ad" | "soyad">, b: Pick<Katilimci, "ad" | "soyad">) => tamAd(a).toLocaleLowerCase("tr") === tamAd(b).toLocaleLowerCase("tr");

/** Eski sürümde aynı adla açılmış ayrı kimlikler listede ayırt edilsin: kimliğin ilk dört harfi eklenir. */
export function gorunenAd(k: Katilimci, hepsi: Katilimci[]): string {
  const ad = tamAd(k);
  return hepsi.filter((d) => ayniAd(d, k)).length > 1 ? `${ad} · #${k.id.slice(0, 4)}` : ad;
}
