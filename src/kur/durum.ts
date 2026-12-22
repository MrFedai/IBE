import { ACELE_MS, IHTIYACLAR, RISKLER, SPRINT_SINIRI, YONTEMLER, type Ihtiyac, type Risk, type Yontem } from "./oyun";
import { BASLANGIC, KONULAR, MODULLER, RENKLER, YAZILAR, eskiSecim, farklar, kimlikler, type Gorev, type KonuId, type Parca, type Secim } from "./secenekler";

/**
 * Etkinlik 2 "Yöntemi sen uygula": saf indirgeyici, olaylar düz JSON (canlı yansıtma aynı olayları yayabilsin).
 * Örnek sitelerin ölçümlerinden (olcum/durum.ts) ve saklama anahtarından ayrıdır.
 * basla → (Spiral: risk →) kur → devret → test → ara (tur sonucu) → … → devret (teslim) → test → teslim (→ Şelale: istek) → karşılaştır
 */
export type Asama = "basla" | "risk" | "kur" | "devret" | "test" | "ara" | "teslim" | "istek" | "karsilastir";

export interface TestSonucu {
  bitti: boolean;
  /** Acelesi olanın süresi doldu (bitti: false) */
  doldu?: boolean;
  /** null = ölçülmedi (telefon) */
  sureMs: number | null;
  yanlis: number | null;
  /** Bakış kaydının kimliği (goz/kayit.ts); yoksa bakış ölçülmedi */
  kisi?: string | null;
}

/** Ara test: Spiral turu ya da Çevik sprinti */
export interface Tur { secim: Secim; test: TestSonucu; risk?: Risk; geri?: string }

/** Bu cihazda teslim eden takım; ad saklanmaz, takımın adı yöntemidir. */
export interface Takim {
  yontem: Yontem;
  secim: Secim;
  turlar: Tur[];
  teslim: TestSonucu;
  /** Teslime dek değişen parça sayısı (başlangıç sitesinden) */
  degisiklik: number;
  /** Şelale: teslimden sonra istenen, test edilmeyen değişiklik; yoksa null */
  istek: number | null;
}

export interface KurDurum {
  asama: Asama;
  /** Ders boyunca bütün takımlarda aynı; ilk takım başlarken kurayla seçilir */
  ihtiyac: Ihtiyac | null;
  yontem: Yontem | null;
  secim: Secim;
  /** Tur / sprint başındaki tasarım: Çevikte sınır buna göre sayılır */
  baz: Secim;
  risk: Risk | null;
  turlar: Tur[];
  /** Süren devret / test teslim testidir */
  teslimde: boolean;
  teslim: TestSonucu | null;
  /** Şelale: teslimden sonra istenen tasarım (test edilmez) */
  istek: Secim | null;
  takimlar: Takim[];
  /** Süren test; saklanmaz */
  suren: { basi: number; yanlis: number; olculur: boolean } | null;
  /** Son deneme sayfadan çıkıldığı için sayılmadı */
  yarim: boolean;
  /** Konuyu takım kendi seçti: projektörün önerdiği konu artık uygulanmaz ("Yeni ders"e dek) */
  konuElle?: boolean;
}

export type KurEylem =
  | { tip: "sec"; secim: Partial<Secim>; /** konu projektörün önerisi, takımın seçimi değil */ oneri?: true }
  | { tip: "basla"; yontem: Yontem; ihtiyac: Ihtiyac }
  | { tip: "riskSec"; risk: Risk }
  | { tip: "devret" }
  | { tip: "kurmayaDon" }
  | { tip: "testBaslat"; simdi: number; olculur: boolean }
  | { tip: "tik"; yanlis: boolean }
  | { tip: "testBitir"; simdi: number; bitti: boolean; doldu?: boolean; kisi?: string | null }
  | { tip: "testIptal" }
  | { tip: "geriBildirim"; metin: string }
  | { tip: "sonrakiTur" }
  | { tip: "teslimeGec" }
  | { tip: "istekAc" }
  | { tip: "istekGonder" }
  | { tip: "takimBitir"; karsilastir: boolean }
  | { tip: "karsilastirAc" }
  | { tip: "takimBastan" }
  | { tip: "bastan" };

const takimSifir = (konu: KonuId) => {
  const secim: Secim = { konu, ...BASLANGIC };
  return { asama: "basla" as Asama, yontem: null, secim, baz: secim, risk: null, turlar: [], teslimde: false, teslim: null, istek: null, suren: null, yarim: false };
};

export const ilkKur = (): KurDurum => ({ ...takimSifir("eticaret"), ihtiyac: null, takimlar: [] });

/** Bu adımda değişebilecek parçalar; Çevikte sınır dolunca yalnız değişmiş olanlar */
export function acikParcalar(d: KurDurum): Parca[] | "hepsi" | "konu" {
  if (d.asama === "basla") return d.takimlar.length ? [] : "konu";
  if (d.asama === "istek") return "hepsi";
  if (d.asama !== "kur") return [];
  if (d.yontem === "spiral") return d.risk ? RISKLER[d.risk].parcalar : [];
  if (d.yontem === "cevik") {
    const degisen = farklar(d.baz, d.secim);
    return degisen.length >= SPRINT_SINIRI ? degisen : "hepsi";
  }
  return "hepsi";
}

function secimUygula(d: KurDurum, yeni: Partial<Secim>, oneri?: true): KurDurum {
  const acik = acikParcalar(d);
  if (acik === "konu") return yeni.konu ? { ...d, ...takimSifir(yeni.konu), konuElle: !oneri } : d;
  const { konu: _, ...parcalar } = yeni;
  const izinli = Object.fromEntries(Object.entries(parcalar).filter(([p]) => acik === "hepsi" || acik.includes(p as Parca)));
  if (d.asama === "istek") return { ...d, istek: { ...(d.istek ?? d.secim), ...izinli } };
  const secim = { ...d.secim, ...izinli };
  if (d.yontem === "cevik" && farklar(d.baz, secim).length > SPRINT_SINIRI) return d;
  return { ...d, secim };
}

export const takimOzeti = (d: KurDurum): Takim => {
  let onceki: Secim = { konu: d.secim.konu, ...BASLANGIC }, degisiklik = 0;
  for (const s of [...d.turlar.map((t) => t.secim), d.secim]) { degisiklik += farklar(onceki, s).length; onceki = s; }
  return { yontem: d.yontem!, secim: d.secim, turlar: d.turlar, teslim: d.teslim!, degisiklik, istek: d.istek ? farklar(d.secim, d.istek).length : null };
};

export function indirgeKur(d: KurDurum, e: KurEylem): KurDurum {
  switch (e.tip) {
    case "sec":
      return secimUygula(d, e.secim, e.oneri);
    case "basla":
      if (d.asama !== "basla") return d;
      return { ...d, asama: e.yontem === "spiral" ? "risk" : "kur", yontem: e.yontem, ihtiyac: d.ihtiyac ?? e.ihtiyac, baz: d.secim };
    case "riskSec":
      return d.asama === "risk" ? { ...d, asama: "kur", risk: e.risk, baz: d.secim } : d;
    case "devret":
      // Şelalede "Onayla": şartname kilitlenir, ara test olmadan teslim testine gider.
      return d.asama === "kur" ? { ...d, asama: "devret", teslimde: d.yontem === "selale", yarim: false } : d;
    case "kurmayaDon":
      return d.asama === "devret" && !d.teslimde ? { ...d, asama: "kur", yarim: false } : d;
    case "testBaslat":
      return d.asama === "devret" ? { ...d, asama: "test", yarim: false, suren: { basi: e.simdi, yanlis: 0, olculur: e.olculur } } : d;
    case "tik":
      return d.suren && e.yanlis ? { ...d, suren: { ...d.suren, yanlis: d.suren.yanlis + 1 } } : d;
    case "testBitir": {
      if (!d.suren) return d;
      const { basi, yanlis, olculur } = d.suren;
      const test: TestSonucu = { bitti: e.bitti, ...(e.doldu && { doldu: true }), sureMs: olculur ? (e.doldu ? ACELE_MS : Math.max(0, e.simdi - basi)) : null, yanlis: olculur ? yanlis : null, kisi: e.kisi };
      if (d.teslimde) return { ...d, asama: "teslim", suren: null, teslim: test };
      return { ...d, asama: "ara", suren: null, turlar: [...d.turlar, { secim: d.secim, test, ...(d.risk && { risk: d.risk }) }] };
    }
    case "testIptal":
      return d.suren ? { ...d, asama: "devret", suren: null, yarim: true } : d;
    case "geriBildirim": {
      if (d.asama !== "ara" || d.yontem !== "cevik") return d;
      const turlar = [...d.turlar];
      turlar[turlar.length - 1] = { ...turlar.at(-1)!, geri: e.metin };
      return { ...d, turlar };
    }
    case "sonrakiTur":
      if (d.asama !== "ara" || d.turlar.length >= YONTEMLER[d.yontem!].tur || !geriVerildi(d)) return d;
      return d.yontem === "spiral" ? { ...d, asama: "risk", risk: null } : { ...d, asama: "kur", baz: d.secim };
    case "teslimeGec":
      return d.asama === "ara" && geriVerildi(d) ? { ...d, asama: "devret", teslimde: true, yarim: false } : d;
    case "istekAc":
      return d.asama === "teslim" && d.yontem === "selale" ? { ...d, asama: "istek" } : d;
    case "istekGonder":
      return d.asama === "istek" ? { ...d, asama: "teslim" } : d;
    case "takimBitir":
      if (d.asama !== "teslim") return d;
      return { ...d, ...takimSifir(d.secim.konu), asama: e.karsilastir ? "karsilastir" : "basla", takimlar: [...d.takimlar, takimOzeti(d)] };
    case "karsilastirAc":
      return d.asama === "basla" && d.takimlar.length ? { ...d, asama: "karsilastir" } : d;
    case "takimBastan":
      return d.asama === "test" ? d : { ...d, ...takimSifir(d.secim.konu) };
    case "bastan":
      return ilkKur();
  }
}

/** Süren ya da sıradaki testin görevi: 1. ve 2. ara test kendi görevini, teslim testi (Şelale'de tek test) bütün takımlarda aynı görevi sorar */
export function gorevi(d: KurDurum): Gorev {
  const { gorevler } = KONULAR[d.secim.konu];
  return (d.teslimde || d.yontem === null || d.yontem === "selale" ? undefined : gorevler[d.turlar.length]) ?? gorevler[2];
}

/** Çevikte sprint, test edenin geri bildirimiyle kapanır */
const geriVerildi = (d: KurDurum) => d.yontem !== "cevik" || !!d.turlar.at(-1)?.geri;

/** İhtiyacın ilk karşılandığı tur ("1. tur", "2. sprint", "Şartnamede"); teslim edilen site karşılamıyorsa (sonradan bozulduysa da) null */
export function karsilananTur(t: Takim, ihtiyac: Ihtiyac): string | null {
  const karsilar = IHTIYACLAR[ihtiyac].karsilar;
  if (!karsilar(t.secim)) return null;
  return t.yontem === "selale" ? "Şartnamede" : turAdi(t.yontem, t.turlar.findIndex((u) => karsilar(u.secim)));
}

export const turAdi = (y: Yontem, i: number) => `${i + 1}. ${y === "cevik" ? "sprint" : "tur"}`;

const ANAHTAR = "ibe-kur-v2";

export function kaydetKur(d: KurDurum) {
  try { localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch { /* depolama kapalıysa yalnız bu oturumda kalır */ }
}

const gecerli = (s: Secim | null | undefined) =>
  !!s && s.konu in KONULAR && s.yazi in YAZILAR && s.renk in RENKLER && kimlikler(MODULLER).every((m) => s[m] in MODULLER[m].secenekler);

/** Eski `ibe-kur-v1` kaydı yok sayılır. */
export function yukleKur(): KurDurum {
  try {
    const k = JSON.parse(localStorage.getItem(ANAHTAR) ?? "null", (ad, x) => (ad === "secim" || ad === "baz" || ad === "istek" ? eskiSecim(x) : x)) as KurDurum | null;
    const tamam = k && gecerli(k.secim) && gecerli(k.baz) && (k.istek === null || gecerli(k.istek)) && (k.yontem === null || k.yontem in YONTEMLER)
      && (k.ihtiyac === null || k.ihtiyac in IHTIYACLAR) && k.turlar.every((t) => gecerli(t.secim)) && k.takimlar.every((t) => gecerli(t.secim) && t.yontem in YONTEMLER);
    return tamam ? indirgeKur(k, { tip: "testIptal" }) : ilkKur(); // yenilenen sayfada süren test sayılmaz
  } catch {
    return ilkKur();
  }
}
