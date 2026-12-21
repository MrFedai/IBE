import { useSyncExternalStore } from "react";

/** Etkinlik 1 (Tasarım Pusulası) yanıtları, katılımcı kimliğiyle. Yalnız bu tarayıcıda. */
export interface PusulaSonucu { id: string; kategori: string; anahtar: "A" | "B" | "C"; site: string }
export interface PusulaKaydi {
  yanitlar: Record<string, Record<string, "A" | "B" | "C">>;
  biten: Record<string, true>;
  sonuclar: PusulaSonucu[];
  zaman: number;
}

const ANAHTAR = "ibe-pusula-v1";
const nesne = (x: unknown): x is Record<string, unknown> => !!x && typeof x === "object" && !Array.isArray(x);
const kisa = (x: unknown, en = 80): x is string => typeof x === "string" && x.length > 0 && x.length <= en;
const SECENEK = ["A", "B", "C"];

/** Çerçeveden gelen iletiyi doğrular; uymayan alan atılır. Geçersizse null. */
export function pusulaIletisi(x: unknown): Omit<PusulaKaydi, "zaman"> | null {
  if (!nesne(x) || x.ibe !== "pusula" || x.v !== 1 || !nesne(x.answers) || !nesne(x.completedCats) || !Array.isArray(x.results)) return null;
  if (JSON.stringify(x).length > 60_000) return null;
  const yanitlar: PusulaKaydi["yanitlar"] = {};
  for (const [kat, a] of Object.entries(x.answers)) {
    if (!kisa(kat, 30) || !nesne(a)) continue;
    const y: Record<string, "A" | "B" | "C"> = {};
    for (const [i, k] of Object.entries(a)) if (/^\d{1,2}$/.test(i) && typeof k === "string" && SECENEK.includes(k)) y[i] = k as "A" | "B" | "C";
    yanitlar[kat] = y;
  }
  const biten: Record<string, true> = {};
  for (const [kat, v] of Object.entries(x.completedCats)) if (kisa(kat, 30) && v === true) biten[kat] = true;
  const sonuclar: PusulaSonucu[] = x.results.flatMap((r) =>
    nesne(r) && kisa(r.id, 30) && kisa(r.category) && kisa(r.site) && typeof r.key === "string" && SECENEK.includes(r.key)
      ? [{ id: r.id, kategori: r.category, anahtar: r.key as PusulaSonucu["anahtar"], site: r.site }] : []);
  return { yanitlar, biten, sonuclar };
}

function oku(): Record<string, PusulaKaydi> {
  try { const k: unknown = JSON.parse(localStorage.getItem(ANAHTAR) ?? "{}"); return nesne(k) ? (k as Record<string, PusulaKaydi>) : {}; } catch { return bellek; }
}
let bellek: Record<string, PusulaKaydi> = {};
const dinleyenler = new Set<() => void>();
if (typeof window !== "undefined") {
  bellek = oku();
  window.addEventListener("storage", (e) => { if (e.key === ANAHTAR || e.key === null) { bellek = oku(); dinleyenler.forEach((f) => f()); } });
}

function yaz(yeni: Record<string, PusulaKaydi>) {
  bellek = yeni;
  try { localStorage.setItem(ANAHTAR, JSON.stringify(yeni)); } catch { /* depolama kapalı: yalnız bu sekmede */ }
  dinleyenler.forEach((f) => f());
}

export function pusulaKaydet(kisi: string, k: Omit<PusulaKaydi, "zaman">) {
  const once = oku();
  // Hiç yanıt yokken gelen boş ileti (ör. açılış) var olan kaydı silmez; "Tümünü sıfırla" ise siler.
  if (!Object.keys(k.yanitlar).length && !once[kisi]) return;
  yaz({ ...once, [kisi]: { ...k, zaman: Date.now() } });
}
export const pusulaSil = (kisi: string) => { const { [kisi]: _, ...kalan } = oku(); yaz(kalan); };
export const pusulaKaydi = (kisi: string): PusulaKaydi | null => bellek[kisi] ?? null;
export const usePusulaKayitlari = () =>
  useSyncExternalStore((f) => { dinleyenler.add(f); return () => { dinleyenler.delete(f); }; }, () => bellek);
