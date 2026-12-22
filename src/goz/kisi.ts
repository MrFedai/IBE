import type { GozModeli } from "./kaynak";

/** Bir kişinin göz ayarı; ayarlandığı pencere boyutunda geçerlidir */
export interface GozAyari { model: GozModeli; en: number; boy: number }

/**
 * Girişteki adın göz ayarı: 9 nokta yeniden öğretilmesin diye tutulur. İzin tutulmaz, her testte yeniden sorulur.
 * Yalnız bellekte: sayfa yenilenince gider, depoya yazılmaz. Vazgeçenin ayarı silinir.
 */
const ayarlar = new Map<string, GozAyari>();
const anahtar = (ad: string) => ad.trim().replace(/\s+/g, " ").toLocaleLowerCase("tr");

export const ayarOku = (ad: string): GozAyari | null => ayarlar.get(anahtar(ad)) ?? null;
/** Adsız kişi tanınmaz: ayarı saklanmaz. */
export function ayarSakla(ad: string, ayar: GozAyari | null) {
  if (anahtar(ad) && ayar) ayarlar.set(anahtar(ad), ayar);
}
export const ayarUnut = (ad: string) => { ayarlar.delete(anahtar(ad)); };
export const hepsiniUnut = () => ayarlar.clear();
