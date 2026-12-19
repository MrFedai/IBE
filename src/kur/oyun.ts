import type { Parca, Secim } from "./secenekler";

/** Etkinlik 3 oyununun sabitleri: yöntem, gizli ihtiyaç, risk (~/fai_notes/ibe/ETKINLIK3_YONTEM.md). */
export const YONTEMLER = {
  selale: { ad: "Şelale", kural: "Bütün seçimleri baştan yap ve onayla. Onaydan sonra değişmez, ara test yok; site doğrudan teslim testine gider.", tur: 0 },
  spiral: { ad: "Spiral", kural: "2 tur. Her turda bir risk seç; yalnız o riskin parçaları değişir. Prototipi test et, sonra devam et ya da teslim et.", tur: 2 },
  cevik: { ad: "Çevik", kural: "2 sprint. Her sprintte en çok 2 parça değişir. Sprint sonunda test eden geri bildirim verir.", tur: 2 },
} as const;
export type Yontem = keyof typeof YONTEMLER;

export const SELALE_YANITI = "Bu tasarım başlangıçta onaylanmıştır. Değişiklik talebi yeni bir geliştirme süreci gerektirir.";
/** Çevikte bir sprintte değişebilecek en çok parça */
export const SPRINT_SINIRI = 2;
/** "Acelesi var" testinin süresi */
export const ACELE_MS = 30_000;

/** Gizli ihtiyaç: takım görmez, test eden ekran filtresiyle yaşar. `karsilar` tasarım tablosunun koddaki hali. */
export const IHTIYACLAR = {
  gozluk: { ad: "Gözlüğünü unutmuş", cozum: "Yazı boyu Büyük ve yazılı düğme (Yalnız simge değil)", karsilar: (s: Secim) => s.boyut === "buyuk" && s.dugme !== "simge" },
  renkkoru: { ad: "Renk körü (kırmızı-yeşil)", cozum: "Durum gösterimi: Renk + yazı", karsilar: (s: Secim) => s.durum === "yazi" },
  telefon: { ad: "Telefonda tek el", cozum: "Menü Üstte ya da Simgeli (Solda değil) ve Düzen: Tek sütun", karsilar: (s: Secim) => s.menu !== "yan" && s.duzen === "tek" },
  acele: { ad: "Acelesi var (30 saniye)", cozum: "Arama kutusu Var, Kampanya bandı Yok, Tanıtım İnce ya da Yok", karsilar: (s: Secim) => s.arama === "var" && s.kampanya === "yok" && s.tanitim !== "buyuk" },
} as const;
export type Ihtiyac = keyof typeof IHTIYACLAR;
export const IHTIYAC_LISTESI = Object.keys(IHTIYACLAR) as Ihtiyac[];
/** Kura; `sayi` ∈ [0, 1) */
export const kura = (sayi: number): Ihtiyac => IHTIYAC_LISTESI[Math.min(IHTIYAC_LISTESI.length - 1, Math.floor(sayi * IHTIYAC_LISTESI.length))]!;

/** Test edende filtre. Sabit: yanıp sönme, titreme, geçiş yok. */
export const FILTRE = {
  /** Gözlük: sitenin tamamı hafif bulanık */
  bulaniklik: "blur(1.6px)",
  /** Telefon: site bu genişlikte çerçevede */
  telefonPx: 390,
  /** Renk körü: Machado 2009, döteranopi, şiddet 1 (doğrusal RGB; SVG feColorMatrix varsayılanı) */
  doteranopi: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
} as const;

/** Spiral riskleri: ihtiyaçların genel adı; turda yalnız seçilen riskin parçaları değişir. */
export const RISKLER: Record<"okunabilirlik" | "renk" | "ekran" | "dikkat", { ad: string; parcalar: Parca[] }> = {
  okunabilirlik: { ad: "Okunabilirlik", parcalar: ["yazi", "boyut", "dugme"] },
  renk: { ad: "Renk", parcalar: ["renk", "durum"] },
  ekran: { ad: "Ekran boyu", parcalar: ["menu", "duzen", "kart"] },
  dikkat: { ad: "Dikkat", parcalar: ["arama", "kampanya", "tanitim"] },
};
export type Risk = keyof typeof RISKLER;

/** Çevik sprint sonunda test edenin seçtiği geri bildirim (takım görür) */
export const GERI_BILDIRIMLER = [
  "Yazıları okumakta zorlandım.",
  "Hangi öğenin uygun olduğunu ayırt edemedim.",
  "Ekran dardı, parçalar sığmadı.",
  "Aradığımı bulmak uzun sürdü.",
  "Bir sorun yaşamadım.",
] as const;
