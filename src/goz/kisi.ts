import type { GozModeli } from "./kaynak";

/** Bir kişinin göz ayarı; ayarlandığı pencere boyutunda geçerlidir */
export interface GozAyari { model: GozModeli; en: number; boy: number }
interface Kisi { ekran: boolean; ayar: GozAyari | null }

/**
 * Göz takibine izin verenler, addan. İzin ve ayar kişi başına bir kez alınsın diye tutulur.
 * Yalnız bellekte: sayfa yenilenince gider, depoya yazılmaz. İzin vermeyen ya da vazgeçen burada durmaz.
 */
const kisiler = new Map<string, Kisi>();
const anahtar = (ad: string) => ad.trim().replace(/\s+/g, " ").toLocaleLowerCase("tr");

export const kisiOku = (ad: string): Kisi | null => kisiler.get(anahtar(ad)) ?? null;
/** Adsız deneyen tanınmaz: her seferinde yeni kişidir. */
export function izinVerdi(ad: string, ekran: boolean) {
  if (anahtar(ad)) kisiler.set(anahtar(ad), { ekran, ayar: kisiOku(ad)?.ayar ?? null });
}
export function ayarSakla(ad: string, ayar: GozAyari | null) {
  const k = kisiOku(ad);
  if (k) k.ayar = ayar;
}
export const kisiUnut = (ad: string) => { kisiler.delete(anahtar(ad)); };
export const hepsiniUnut = () => kisiler.clear();
