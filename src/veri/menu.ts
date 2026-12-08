/** Üç sitenin de kullandığı tek menü. Ürün, fiyat ve metin farkı olmamalı: karşılaştırma ancak böyle adil olur. */
export type KategoriId = "corba" | "ana" | "vejetaryen" | "tatli" | "icecek";

export interface Kategori {
  id: KategoriId;
  ad: string;
}

export interface Urun {
  id: string;
  kategori: KategoriId;
  ad: string;
  fiyat: number;
  kalori: number;
  porsiyon: string;
  sureDk: number;
  alerjen: string;
  vejetaryen: boolean;
  aciklama: string;
}

export const KATEGORILER: Kategori[] = [
  { id: "corba", ad: "Çorbalar" },
  { id: "ana", ad: "Ana yemekler" },
  { id: "vejetaryen", ad: "Zeytinyağlılar" },
  { id: "tatli", ad: "Tatlılar" },
  { id: "icecek", ad: "İçecekler" },
];

export const URUNLER: Urun[] = [
  { id: "mercimek", kategori: "corba", ad: "Mercimek çorbası", fiyat: 25, kalori: 180, porsiyon: "250 ml", sureDk: 3, alerjen: "Gluten", vejetaryen: true, aciklama: "Kırmızı mercimek, havuç ve tereyağlı pul biber. Limonla servis edilir." },
  { id: "yayla", kategori: "corba", ad: "Yayla çorbası", fiyat: 28, kalori: 165, porsiyon: "250 ml", sureDk: 3, alerjen: "Süt, yumurta, gluten", vejetaryen: true, aciklama: "Yoğurt, pirinç ve kuru nane." },
  { id: "kofte", kategori: "ana", ad: "Izgara köfte", fiyat: 95, kalori: 520, porsiyon: "4 adet, pilavla", sureDk: 10, alerjen: "Gluten", vejetaryen: false, aciklama: "Dana köfte, pirinç pilavı, közlenmiş domates ve biber." },
  { id: "tavuk", kategori: "ana", ad: "Tavuk sote", fiyat: 85, kalori: 460, porsiyon: "280 g", sureDk: 8, alerjen: "Yok", vejetaryen: false, aciklama: "Tavuk göğsü, renkli biber, domates ve kekik." },
  { id: "kurufasulye", kategori: "ana", ad: "Kuru fasulye ve pilav", fiyat: 70, kalori: 540, porsiyon: "350 g", sureDk: 5, alerjen: "Süt", vejetaryen: true, aciklama: "Domates soslu kuru fasulye, tereyağlı pirinç pilavı." },
  { id: "balik", kategori: "ana", ad: "Fırında balık", fiyat: 120, kalori: 390, porsiyon: "1 fileto", sureDk: 14, alerjen: "Balık", vejetaryen: false, aciklama: "Levrek fileto, limon, roka ve haşlanmış patates." },
  { id: "tazefasulye", kategori: "vejetaryen", ad: "Taze fasulye", fiyat: 55, kalori: 150, porsiyon: "200 g", sureDk: 2, alerjen: "Yok", vejetaryen: true, aciklama: "Zeytinyağlı, domatesli. Soğuk servis edilir." },
  { id: "mercimekkofte", kategori: "vejetaryen", ad: "Mercimek köftesi", fiyat: 50, kalori: 240, porsiyon: "6 adet", sureDk: 2, alerjen: "Gluten", vejetaryen: true, aciklama: "Kırmızı mercimek, ince bulgur, taze soğan. Marul yaprağında." },
  { id: "sutlac", kategori: "tatli", ad: "Fırın sütlaç", fiyat: 40, kalori: 260, porsiyon: "180 g", sureDk: 1, alerjen: "Süt", vejetaryen: true, aciklama: "Üstü kızarmış, günlük sütle yapılır." },
  { id: "revani", kategori: "tatli", ad: "Revani", fiyat: 38, kalori: 310, porsiyon: "2 dilim", sureDk: 1, alerjen: "Gluten, yumurta", vejetaryen: true, aciklama: "İrmikli, şerbetli. Hindistan ceviziyle." },
  { id: "ayran", kategori: "icecek", ad: "Ayran", fiyat: 15, kalori: 75, porsiyon: "300 ml", sureDk: 1, alerjen: "Süt", vejetaryen: true, aciklama: "Yoğurt, su ve tuz." },
  { id: "limonata", kategori: "icecek", ad: "Limonata", fiyat: 20, kalori: 95, porsiyon: "300 ml", sureDk: 1, alerjen: "Yok", vejetaryen: true, aciklama: "Taze sıkılmış limon ve nane." },
];

export const urunBul = (id: string): Urun => {
  const u = URUNLER.find((x) => x.id === id);
  if (!u) throw new Error(`Ürün yok: ${id}`);
  return u;
};

export const kategoriAdi = (id: KategoriId) => KATEGORILER.find((k) => k.id === id)!.ad;

export const tl = (n: number) => `${n.toLocaleString("tr-TR")} ₺`;

export const GOREV = "Yemekhaneden bir yemek seç, ürün detayını incele ve siparişini tamamla.";
export const SITE_ADI = "Üniversite Yemekhane Sipariş Sistemi";
