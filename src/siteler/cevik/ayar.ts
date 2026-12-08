/** Çevik sitenin değişebilir yanı. Geri bildirim → yeni ayar; saf işlev, kolay test edilir. */
export interface Ayar {
  tema: "acik" | "koyu";
  yazi: 0 | 1 | 2;
  palet: "nane" | "mavi" | "karsitlik";
  menu: "sekme" | "karo";
  tekEkran: boolean;
  arama: boolean;
}

export const ILK_AYAR: Ayar = { tema: "acik", yazi: 0, palet: "nane", menu: "sekme", tekEkran: false, arama: false };

export const YAZI_ADI = ["Normal", "Büyük", "Çok büyük"] as const;
export const PALET_ADI: Record<Ayar["palet"], string> = { nane: "Nane", mavi: "Mavi", karsitlik: "Yüksek karşıtlık" };
const PALETLER: Ayar["palet"][] = ["nane", "mavi", "karsitlik"];

export type GeriBildirimId = "menu" | "yazi" | "renk" | "siparis" | "ozellik";

export interface Secenek {
  id: GeriBildirimId;
  metin: string;
  degisen: string;
  /** Farkın göründüğü ekran */
  ekran: "menu" | "detay";
  uygula: (a: Ayar) => Ayar;
}

export const SECENEKLER: Secenek[] = [
  { id: "menu", metin: "Menü çok karmaşık.", degisen: "Kategoriler büyük karolara dönüştü; önce kategori, sonra yemek.", ekran: "menu", uygula: (a) => ({ ...a, menu: "karo" }) },
  { id: "yazi", metin: "Yazılar küçük.", degisen: "Yazı boyutu bir kademe büyüdü.", ekran: "menu", uygula: (a) => ({ ...a, yazi: Math.min(2, a.yazi + 1) as Ayar["yazi"] }) },
  { id: "renk", metin: "Renkler uygun değil.", degisen: "Renk takımı değişti.", ekran: "menu", uygula: (a) => ({ ...a, palet: PALETLER[(PALETLER.indexOf(a.palet) + 1) % PALETLER.length] }) },
  { id: "siparis", metin: "Sipariş vermek zor.", degisen: "Sepet adımı kalktı; detay ve sipariş tek ekranda.", ekran: "detay", uygula: (a) => ({ ...a, tekEkran: true }) },
  { id: "ozellik", metin: "Daha fazla özellik istiyorum.", degisen: "Arama ve “yalnız vejetaryen” süzgeci eklendi.", ekran: "menu", uygula: (a) => ({ ...a, arama: true }) },
];

export const ayniMi = (a: Ayar, b: Ayar) => (Object.keys(a) as (keyof Ayar)[]).every((k) => a[k] === b[k]);

export interface Surum {
  /** Değişiklikten hemen önceki görünüm; tercihlerden gelen fark karşılaştırmaya karışmaz */
  once: Ayar;
  ayar: Ayar;
  neden: string;
  degisen: string;
  ekran: "menu" | "detay";
}

export const ILK_SURUM: Surum = { once: ILK_AYAR, ayar: ILK_AYAR, neden: "İlk tasarım", degisen: "Çalışan en küçük sürüm.", ekran: "menu" };

export const DONGU = ["İlk tasarım", "Kullanıcı testi", "Geri bildirim", "Tasarım değişikliği", "Tekrar test"] as const;
