import { BOLGELER } from "../kur/secenekler";

export interface Nokta { x: number; y: number }
/** "dis": hiçbir `data-bolge`nin içine düşmeyen bakış (boşluk, görev çubuğu, ekran dışı) */
export type Bolge = (typeof BOLGELER)[number] | "dis";
/** null = bölge o sitede yok (modülü kapalı); bakılmamış bölge 0'dır. */
export type Paylar = Record<Bolge, number | null>;

export const BOLGE_ADI: Record<Bolge, string> = {
  logo: "Logo",
  menu: "Menü",
  arama: "Arama kutusu",
  kampanya: "Kampanya bandı",
  tanitim: "Tanıtım alanı",
  gorsel: "Görseller",
  baslik: "Başlıklar",
  aciklama: "Açıklamalar",
  fiyat: "Fiyatlar",
  "ana-dugme": "Ana düğmeler",
  dis: "Bölge dışı",
};
export const TUM_BOLGELER = Object.keys(BOLGE_ADI) as Bolge[];

const herBolge = <T>(f: (b: Bolge) => T) => Object.fromEntries(TUM_BOLGELER.map((b) => [b, f(b)])) as Record<Bolge, T>;

/** Bölge başına bakış süresinden pay (toplam 1). `sitede`: o sitede bulunan bölgeler. Hiç bakış yoksa null: ölçülmedi. */
export function payHesapla(ms: Partial<Record<Bolge, number>>, sitede: readonly Bolge[]): Paylar | null {
  const toplam = TUM_BOLGELER.reduce((t, b) => t + (ms[b] ?? 0), 0);
  return toplam > 0 ? herBolge((b) => (b === "dis" || sitede.includes(b) ? (ms[b] ?? 0) / toplam : null)) : null;
}

/** Kişilerin ortalaması: testi uzun süren daha ağır basmasın diye süre değil pay ortalanır.
    Her bölge yalnız onu sitesinde gören kişilerle; `kisi` onların sayısı, kimse görmediyse pay null. */
export function payOrtala(kisiler: Paylar[]): { paylar: Paylar; kisi: Record<Bolge, number> } | null {
  if (!kisiler.length) return null;
  const goren = herBolge((b) => kisiler.map((p) => p[b]).filter((v) => v !== null));
  return {
    paylar: herBolge((b) => (goren[b].length ? goren[b].reduce((t, v) => t + v, 0) / goren[b].length : null)),
    kisi: herBolge((b) => goren[b].length),
  };
}

/** Doğrulama noktalarında tahminin hedefe ortalama uzaklığı (piksel). Noktalar eşit ağırlıktadır; tahmin yoksa null. */
export function sapmaHesapla(olcumler: { hedef: Nokta; tahminler: Nokta[] }[]): number | null {
  const uzaklik = olcumler.filter((o) => o.tahminler.length).map(({ hedef, tahminler }) =>
    tahminler.reduce((t, n) => t + Math.hypot(n.x - hedef.x, n.y - hedef.y), 0) / tahminler.length);
  return uzaklik.length ? uzaklik.reduce((a, b) => a + b, 0) / uzaklik.length : null;
}

/** Ekran genişliğinin %12'sini aşan sapmada bir ürün kartı komşusuna karışır. */
export const sapmaBuyuk = (sapma: number | null, genislik: number) => sapma === null || sapma > genislik * 0.12;

/** Pencereye oranla (0–1). Öğretme ve doğrulama noktaları çakışmaz. */
export const KALIBRASYON: Nokta[] = [0.1, 0.5, 0.9].flatMap((y) => [0.06, 0.5, 0.94].map((x) => ({ x, y })));
export const DOGRULAMA: Nokta[] = [{ x: 0.25, y: 0.3 }, { x: 0.75, y: 0.3 }, { x: 0.5, y: 0.72 }];

/** Sitenin o an görünen hali: açık bölüm, kaydırma ve alanın boyutu */
export interface Gorunum { ad: string; kaydirma: number; en: number; boy: number }
export const ayniGorunum = (a: Gorunum, b: Gorunum) => a.ad === b.ad && a.en === b.en && a.boy === b.boy && Math.abs(a.kaydirma - b.kaydirma) < 8;

/** Bakışları kabaca ızgaraya yayar (Gauss); değerler en yoğun hücreye göre 0–1. `yayilim`: lekenin görünen yarıçapı. */
export function yogunluk(noktalar: (Nokta & { ms: number })[], en: number, boy: number, yayilim: number, hucre = 8) {
  const g = Math.max(1, Math.ceil(en / hucre)), y = Math.max(1, Math.ceil(boy / hucre));
  const izgara = new Float32Array(g * y);
  const s2 = 2 * (yayilim / hucre / 2) ** 2;
  const r = (yayilim / hucre) * 1.5; // Gauss'un kuyruğu; burada %1'e iner, leke kare kesilmez
  for (const n of noktalar) {
    const cx = n.x / hucre - 0.5, cy = n.y / hucre - 0.5;
    for (let j = Math.max(0, Math.ceil(cy - r)); j <= Math.min(y - 1, cy + r); j++)
      for (let i = Math.max(0, Math.ceil(cx - r)); i <= Math.min(g - 1, cx + r); i++)
        izgara[j * g + i]! += n.ms * Math.exp(-((i - cx) ** 2 + (j - cy) ** 2) / s2);
  }
  const enCok = izgara.reduce((a, b) => Math.max(a, b), 0);
  return { g, y, izgara: enCok ? izgara.map((v) => v / enCok) : izgara };
}
