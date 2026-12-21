import { useSyncExternalStore } from "react";
import type { Kimlik } from "../olcum/durum";
import { karsilananTur, takimOzeti, yukleKur, type KurDurum, type Takim, type TestSonucu } from "./durum";
import { IHTIYACLAR, YONTEMLER, type Ihtiyac, type Yontem } from "./oyun";
import { KONULAR, type KonuId } from "./secenekler";

/**
 * Etkinlik 2 teslimlerinin kalıcı geçmişi. Yalnız bu tarayıcıda durur, hiçbir yere gönderilmez.
 * Süren etkinlikten (`ibe-kur-v2`) ayrıdır: "Yeni ders" onu temizler, geçmişe dokunmaz.
 */
export interface TeslimKaydi {
  /** null: geçmişten önceki kayıttan taşındı, zamanı bilinmiyor */
  zaman: number | null;
  /** Teslim edilirken bu cihazda girişli kişi (deneyen değil); bilinmiyorsa null */
  kimlik: Kimlik | null;
  konu: KonuId;
  yontem: Yontem;
  ihtiyac: Ihtiyac;
  /** Ara testler sırayla, sonuncusu teslim testi; teslimin `kisi` alanı bakış kaydının kimliğidir */
  testler: TestSonucu[];
  degisiklik: number;
  /** İhtiyacın karşılandığı tur; karşılanmadıysa null */
  karsilanan: string | null;
}

const ANAHTAR = "ibe-kur-gecmis-v1";
const olcum = (n: unknown) => n === null || (typeof n === "number" && Number.isFinite(n));
const gecerli = (x: unknown): x is TeslimKaydi => {
  const k = x as TeslimKaydi | null;
  return !!k && olcum(k.zaman) && (k.kimlik === null || (typeof k.kimlik?.id === "string" && typeof k.kimlik.ad === "string"))
    && k.konu in KONULAR && k.yontem in YONTEMLER && k.ihtiyac in IHTIYACLAR && typeof k.degisiklik === "number" && (k.karsilanan === null || typeof k.karsilanan === "string")
    && Array.isArray(k.testler) && k.testler.length > 0 && k.testler.every((t) => !!t && typeof t.bitti === "boolean" && olcum(t.sureMs) && olcum(t.yanlis));
};

let bellek: TeslimKaydi[] = [];
const dinleyenler = new Set<() => void>();

/** Her yazmadan önce yeniden okunur: başka sekmede silinen kayıt geri gelmesin. */
function oku(): TeslimKaydi[] {
  try { const k: unknown = JSON.parse(localStorage.getItem(ANAHTAR) ?? "[]"); return Array.isArray(k) ? k.filter(gecerli) : []; } catch { return bellek; }
}
function yaz(yeni: TeslimKaydi[]) {
  bellek = yeni;
  try { localStorage.setItem(ANAHTAR, JSON.stringify(yeni)); } catch { /* depolama kapalı: yalnız bu sekmede */ }
  dinleyenler.forEach((f) => f());
}

const kayit = (t: Takim, ihtiyac: Ihtiyac, zaman: number | null, kimlik: Kimlik | null): TeslimKaydi =>
  ({ zaman, kimlik, konu: t.secim.konu, yontem: t.yontem, ihtiyac, testler: [...t.turlar.map((u) => u.test), t.teslim], degisiklik: t.degisiklik, karsilanan: karsilananTur(t, ihtiyac) });

/** Açılış: geçmiş anahtarı hiç yazılmadıysa süren etkinlikteki teslimler bir kez taşınır. Silmek anahtarı kaldırmaz, boş yazar: silinen geri gelmez. */
export function gecmisiAc() {
  bellek = oku();
  try { if (localStorage.getItem(ANAHTAR) !== null) return; } catch { return; }
  const { takimlar, ihtiyac } = yukleKur();
  if (takimlar.length && ihtiyac) yaz(takimlar.map((t) => kayit(t, ihtiyac, null, null)));
}

/** Teslim ekranındaki takım biterken (`takimBitir`'den hemen önce) çağrılır */
export const teslimiKaydet = (d: KurDurum, kimlik: Kimlik | null) => yaz([...oku(), kayit(takimOzeti(d), d.ihtiyac!, Date.now(), kimlik)]);
export const kisininTeslimleriniSil = (id: string) => yaz(oku().filter((k) => k.kimlik?.id !== id));
export const teslimleriSil = () => yaz([]);

if (typeof window !== "undefined") {
  gecmisiAc();
  window.addEventListener("storage", (e) => { if (e.key === ANAHTAR || e.key === null) { bellek = oku(); dinleyenler.forEach((f) => f()); } });
}

export const useTeslimler = () =>
  useSyncExternalStore((f) => { dinleyenler.add(f); return () => { dinleyenler.delete(f); }; }, () => bellek);
