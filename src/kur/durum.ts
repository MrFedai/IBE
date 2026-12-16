import { ESKI_YERLESIMLER, KONULAR, MODULLER, RENKLER, YAZILAR, kimlikler, type Secim } from "./secenekler";

/** Etkinlik 3 durumu: saf indirgeyici. Etkinlik 2 ölçümlerinden (olcum/durum.ts) ve saklama anahtarından ayrıdır. */
export type Asama = "kur" | "devret" | "test" | "sonuc" | "duzelt" | "karsilastir";

export interface TestSonucu {
  bitti: boolean;
  /** null = ölçülmedi (telefon) */
  sureMs: number | null;
  yanlis: number | null;
  /** Bakış kaydının kimliği (goz/kayit.ts); yoksa bakış ölçülmedi */
  kisi?: string | null;
}

export interface KurDurum {
  asama: Asama;
  secim: Secim;
  /** Test edilen tasarım; düzeltmede "önce" tarafı */
  ilk: Secim | null;
  test: TestSonucu | null;
  /** Süren test; saklanmaz */
  suren: { basi: number; yanlis: number; olculur: boolean } | null;
  /** Son deneme sayfadan çıkıldığı için sayılmadı */
  yarim: boolean;
}

export type KurEylem =
  | { tip: "sec"; secim: Partial<Secim> }
  | { tip: "devret" }
  | { tip: "kurmayaDon" }
  | { tip: "testBaslat"; simdi: number; olculur: boolean }
  | { tip: "tik"; yanlis: boolean }
  | { tip: "testBitir"; simdi: number; bitti: boolean; kisi?: string | null }
  | { tip: "testIptal" }
  | { tip: "duzelt" }
  | { tip: "duzeltmeBitir" }
  | { tip: "bastan" };

export const ilkKur = (): KurDurum => ({
  asama: "kur",
  secim: { konu: "eticaret", yazi: "duz", renk: "mavi", ...ESKI_YERLESIMLER.vitrin! },
  ilk: null,
  test: null,
  suren: null,
  yarim: false,
});

export function indirgeKur(d: KurDurum, e: KurEylem): KurDurum {
  switch (e.tip) {
    case "sec":
      if (d.asama === "kur") return { ...d, secim: { ...d.secim, ...e.secim } };
      // Düzeltmede konu sabit: görev değişirse önce / sonra karşılaştırılamaz.
      if (d.asama === "duzelt") return { ...d, secim: { ...d.secim, ...e.secim, konu: d.secim.konu } };
      return d;
    case "devret":
      return d.asama === "kur" ? { ...d, asama: "devret", yarim: false } : d;
    case "kurmayaDon":
      return d.asama === "devret" ? { ...d, asama: "kur", yarim: false } : d;
    case "testBaslat":
      return d.asama === "devret" ? { ...d, asama: "test", yarim: false, suren: { basi: e.simdi, yanlis: 0, olculur: e.olculur } } : d;
    case "tik":
      return d.suren && e.yanlis ? { ...d, suren: { ...d.suren, yanlis: d.suren.yanlis + 1 } } : d;
    case "testBitir": {
      if (!d.suren) return d;
      const { basi, yanlis, olculur } = d.suren;
      return { ...d, asama: "sonuc", suren: null, ilk: d.secim, test: { bitti: e.bitti, sureMs: olculur ? Math.max(0, e.simdi - basi) : null, yanlis: olculur ? yanlis : null, kisi: e.kisi } };
    }
    case "testIptal":
      return d.suren ? { ...d, asama: "devret", suren: null, yarim: true } : d;
    case "duzelt":
      return d.asama === "sonuc" ? { ...d, asama: "duzelt" } : d;
    case "duzeltmeBitir":
      return d.asama === "duzelt" ? { ...d, asama: "karsilastir" } : d;
    case "bastan":
      return ilkKur();
  }
}

const ANAHTAR = "ibe-kur-v1";

export function kaydetKur(d: KurDurum) {
  try { localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch { /* depolama kapalıysa yalnız bu oturumda kalır */ }
}

const gecerli = (s: Secim | null) =>
  !!s && s.konu in KONULAR && s.yazi in YAZILAR && s.renk in RENKLER && kimlikler(MODULLER).every((m) => s[m] in MODULLER[m].secenekler);

/** Modüllerden önce saklanan seçimde yedi modül yerine tek `yerlesim` vardır. */
function cevir(s: (Secim & { yerlesim?: string }) | null): Secim | null {
  if (!s?.yerlesim) return s;
  const { yerlesim, ...kalan } = s;
  return { ...kalan, ...ESKI_YERLESIMLER[yerlesim] };
}

export function yukleKur(): KurDurum {
  try {
    const ham = JSON.parse(localStorage.getItem(ANAHTAR) ?? "null") as KurDurum | null;
    const k = ham && { ...ham, secim: cevir(ham.secim)!, ilk: cevir(ham.ilk) };
    if (!k || !gecerli(k.secim) || (k.ilk && !gecerli(k.ilk))) return ilkKur();
    return indirgeKur(k, { tip: "testIptal" }); // yenilenen sayfada süren test sayılmaz
  } catch {
    return ilkKur();
  }
}
