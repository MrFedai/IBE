/** Spiral risk simülasyonu. Sayılar öğretim amaçlı kurgudur; arayüzde "simülasyon değeri" diye yazar. */
export const RISKLER = ["performans", "butce", "memnuniyet", "gereksinim", "zaman"] as const;
export type RiskId = (typeof RISKLER)[number];
export const RISK_ADI: Record<RiskId, string> = {
  performans: "Sistem performansı",
  butce: "Bütçe",
  memnuniyet: "Kullanıcı memnuniyeti",
  gereksinim: "Gereksinim değişiklikleri",
  zaman: "Zaman yönetimi",
};

export type Seviye = "dusuk" | "orta" | "yuksek";
export const SEVIYE_ADI: Record<Seviye, string> = { dusuk: "Düşük", orta: "Orta", yuksek: "Yüksek" };
export const seviye = (n: number): Seviye => (n < 40 ? "dusuk" : n < 70 ? "orta" : "yuksek");

export type Riskler = Record<RiskId, number>;
export type OzellikId = "takip" | "iptal" | "bildirim";
export type Secenek = "tam" | "kucuk" | "ertele";

export interface Etki {
  maliyet: number; // bin ₺
  hafta: number;
  risk: Partial<Riskler>;
}

export interface Ozellik {
  id: OzellikId;
  ad: string;
  talep: string;
  secenekler: Record<Secenek, { ad: string; aciklama: string; etki: Etki }>;
}

export const SECENEKLER: Secenek[] = ["tam", "kucuk", "ertele"];

const ertele = { ad: "Ertele", aciklama: "Bu döngüde yapılmaz.", etki: { maliyet: 0, hafta: 0, risk: { memnuniyet: 14, gereksinim: 8 } } };

/** Döngü sırasıyla gelen talepler */
export const OZELLIKLER: Ozellik[] = [
  {
    id: "takip",
    ad: "Canlı sipariş takibi",
    talep: "Siparişim hazırlanırken hangi aşamada olduğunu canlı görmek istiyorum.",
    secenekler: {
      tam: { ad: "Tam kapsam", aciklama: "Saniyelik güncellenen takip.", etki: { maliyet: 90, hafta: 4, risk: { performans: 26, butce: 24, zaman: 18, memnuniyet: -16, gereksinim: -6 } } },
      kucuk: { ad: "Küçük kapsam", aciklama: "Üç aşamalı basit durum.", etki: { maliyet: 35, hafta: 2, risk: { performans: 8, butce: 10, zaman: 8, memnuniyet: -9, gereksinim: -4 } } },
      ertele,
    },
  },
  {
    id: "iptal",
    ad: "Sipariş iptali",
    talep: "Yanlış sipariş verirsem hazırlanmadan iptal edebileyim.",
    secenekler: {
      tam: { ad: "Tam kapsam", aciklama: "Her aşamada iptal, otomatik iade.", etki: { maliyet: 70, hafta: 3, risk: { performans: 6, butce: 20, zaman: 16, memnuniyet: -14, gereksinim: -6 } } },
      kucuk: { ad: "Küçük kapsam", aciklama: "İlk iki dakikada iptal.", etki: { maliyet: 25, hafta: 1, risk: { butce: 7, zaman: 5, memnuniyet: -10, gereksinim: -5 } } },
      ertele,
    },
  },
  {
    id: "bildirim",
    ad: "Mobil bildirim",
    talep: "Yemeğim hazır olunca telefonuma haber gelsin.",
    secenekler: {
      tam: { ad: "Tam kapsam", aciklama: "Her aşamada anlık bildirim.", etki: { maliyet: 60, hafta: 3, risk: { performans: 14, butce: 18, zaman: 16, memnuniyet: -12, gereksinim: -6 } } },
      kucuk: { ad: "Küçük kapsam", aciklama: "Yalnız “hazır” bildirimi.", etki: { maliyet: 20, hafta: 1, risk: { performans: 4, butce: 6, zaman: 5, memnuniyet: -9, gereksinim: -5 } } },
      ertele,
    },
  },
];

export type Gorus = "begendim" | "kararsiz" | "begenmedim";
export const GORUSLER: { id: Gorus; ad: string; risk: number }[] = [
  { id: "begendim", ad: "Beğendim", risk: -10 },
  { id: "kararsiz", ad: "Kararsızım", risk: 2 },
  { id: "begenmedim", ad: "Beğenmedim", risk: 14 },
];

export interface Proje {
  butce: number;
  harcanan: number;
  hafta: number;
  riskler: Riskler;
  kararlar: Partial<Record<OzellikId, Secenek>>;
}

export const ILK_HAFTA = 12;
export const ilkProje = (): Proje => ({
  butce: 200,
  harcanan: 0,
  hafta: ILK_HAFTA,
  riskler: { performans: 28, butce: 30, memnuniyet: 48, gereksinim: 55, zaman: 32 },
  kararlar: {},
});

const sinirla = (n: number) => Math.min(100, Math.max(5, n));
const ekle = (r: Riskler, fark: Partial<Riskler>): Riskler =>
  Object.fromEntries(RISKLER.map((k) => [k, sinirla(r[k] + (fark[k] ?? 0))])) as Riskler;

export function kararUygula(p: Proje, ozellik: Ozellik, secenek: Secenek): Proje {
  const { maliyet, hafta, risk } = ozellik.secenekler[secenek].etki;
  return {
    ...p,
    harcanan: p.harcanan + maliyet,
    hafta: p.hafta + hafta,
    riskler: ekle(p.riskler, risk),
    kararlar: { ...p.kararlar, [ozellik.id]: secenek },
  };
}

export const gorusUygula = (p: Proje, g: Gorus): Proje => ({
  ...p,
  riskler: ekle(p.riskler, { memnuniyet: GORUSLER.find((x) => x.id === g)!.risk }),
});

export const yuksekRiskler = (p: Proje) => RISKLER.filter((r) => seviye(p.riskler[r]) === "yuksek");
