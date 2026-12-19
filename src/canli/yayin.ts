import type { KurDurum } from "../kur/durum";
import type { Aktarim, Kanal } from "./aktarim";
import { durumParcasi, odaPaketi, type Capa, type DurumPaketi, type Gorunum, type OdaPaketi } from "./paket";

/** İki paket arası en az: saniyede en çok 4 durum paketi (+ ayrılırken bir paket) */
export const ARALIK_MS = 250;
/** Değişiklik olmasa da tam durum bu aralıkla yeniden gider: izleyici kopukluğu anlar, dönünce sürer */
export const NABIZ_MS = 5000;
/** Bu kadar süredir yeni bakış gelmediyse nokta gösterilmez */
const BAKIS_OMRU = 1000;

/** Yansıtılan alan: Kur ekranında önizleme ya da test edilen site */
export const yansitilan = () => document.querySelector<HTMLElement>("[data-yansit]");

const sinirla = (x: number) => Math.min(1, Math.max(0, x));
/** Pencere noktasının yeri: altındaki `[data-bolge]` öğesine göre (iki ekranda aynı öğe), yoksa sitenin tamamına göre */
export function capaBul(kok: HTMLElement, x: number, y: number): Capa | null {
  const k = kok.getBoundingClientRect();
  if (!k.width || x < k.left || x > k.right || y < k.top || y > k.bottom) return null;
  const e = document.elementFromPoint(x, y);
  const b = e && kok.contains(e) ? e.closest("[data-bolge]") : null;
  const i = b ? [...kok.querySelectorAll("[data-bolge]")].indexOf(b) : -1;
  const r = i >= 0 ? b!.getBoundingClientRect() : k;
  return { i, x: sinirla((x - r.left) / (r.width || 1)), y: sinirla((y - r.top) / (r.height || 1)) };
}

/** İzleyicide çapanın pencere noktası: aynı sıradaki `[data-bolge]` öğesinde (görünmüyorsa sitede) aynı oran */
export function capaYeri(kok: Element, c: Capa) {
  const b = c.i >= 0 ? kok.querySelectorAll("[data-bolge]")[c.i] : undefined;
  let r = (b ?? kok).getBoundingClientRect();
  if (!r.width || !r.height) r = kok.getBoundingClientRect();
  return { x: r.left + c.x * r.width, y: r.top + c.y * r.height };
}

/**
 * Takım cihazının yayını. Bütün gönderim tek kapıdan geçer (`planla`): değişiklikler birleştirilir, paketler arası ≥ ARALIK_MS.
 * Her paket tam durumdur; kaybolan paketin yerini sonraki tutar. Oyunu değiştirmez: durumu yalnız okur.
 */
export class Yayinci {
  bagli = false;
  private kanal: Kanal;
  private sira = Date.now(); // yeniden yüklenen sayfanın paketleri de eskilerden büyük kalır
  private son = 0;
  private bekleyen = 0;
  private nabiz: number;
  private kapandi = false;
  private birak = new AbortController();
  private d: KurDurum;
  private ilk: number;
  private gorunum: Gorunum = { bolum: null, aranan: "" };
  private bakisNokta: { x: number; y: number; t: number } | null = null;
  private tik: DurumPaketi["tik"] = null;
  private pencere: DurumPaketi["pencere"] = null;

  constructor(aktarim: Aktarim, kod: string, private id: string, d: KurDurum, private degisti: (bagli: boolean) => void, private odaGeldi: (o: OdaPaketi) => void) {
    this.d = d;
    this.ilk = d.takimlar.length;
    this.kanal = aktarim(kod, (tur, veri) => {
      const o = tur === "oda" ? odaPaketi(veri) : null; // takımlar birbirinin paketini kullanmaz
      if (o && !this.kapandi) this.odaGeldi(o);
    }, (bagli) => {
      if (this.kapandi || bagli === this.bagli) return;
      this.bagli = bagli;
      this.degisti(bagli);
      if (bagli) this.planla();
    });
    this.nabiz = window.setInterval(() => this.planla(), NABIZ_MS);
    const s = this.birak.signal;
    document.addEventListener("click", (e) => this.tiklandi(e), { capture: true, signal: s });
    document.addEventListener("scroll", (e) => { if ((e.target as Element).closest?.("[data-yansit]")) this.planla(); }, { capture: true, passive: true, signal: s });
    window.addEventListener("resize", () => this.planla(), { passive: true, signal: s });
  }

  durum(d: KurDurum) {
    // Yeni ders (bütün takımlar silindi) sonrası teslimler baştan sayılır
    if (d.takimlar.length < this.ilk) this.ilk = d.takimlar.length;
    this.d = d;
    this.planla();
  }
  gorunumDegisti(g: Gorunum) { this.gorunum = { bolum: g.bolum, aranan: g.aranan.slice(0, 40) }; this.planla(); }
  bakis(n: { x: number; y: number } | null) { this.bakisNokta = n && { ...n, t: performance.now() }; this.planla(); }

  private tiklandi(e: MouseEvent) {
    const kok = yansitilan();
    if (!kok || !(e.target instanceof Element) || !kok.contains(e.target)) return;
    // Klavyeyle basılan düğmenin yeri kendi ortasıdır
    const r = e.target.getBoundingClientRect();
    const [x, y] = e.detail === 0 ? [r.left + r.width / 2, r.top + r.height / 2] : [e.clientX, e.clientY];
    const c = capaBul(kok, x, y);
    if (c) { this.tik = { ...c, n: (this.tik?.n ?? 0) + 1 }; this.planla(); }
  }

  /** Tek kapı: hemen ya da aralık dolunca bir kez gönderir */
  planla() {
    if (!this.bagli || this.kapandi || this.bekleyen) return;
    const bekle = this.son + ARALIK_MS - Date.now();
    if (bekle <= 0) this.gonder();
    else this.bekleyen = window.setTimeout(() => { this.bekleyen = 0; if (this.bagli && !this.kapandi) this.gonder(); }, bekle);
  }

  private gonder() {
    this.son = Date.now();
    this.kanal.gonder("durum", this.paket());
  }

  paket(): DurumPaketi {
    const kok = yansitilan();
    const ms = kok?.querySelector<HTMLElement>(".ms");
    if (kok) {
      const r = kok.getBoundingClientRect();
      const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) * (ms ? Number.parseFloat(getComputedStyle(ms).zoom) || 1 : 1);
      if (r.width >= 100 && r.height >= 100) this.pencere = { en: Math.round(r.width), boy: Math.round(r.height), ...(rem >= 6 && rem <= 48 ? { rem: Math.round(rem * 100) / 100 } : {}) };
    }
    const testte = this.d.asama === "test";
    const b = this.bakisNokta;
    const bakis = testte && kok && b && performance.now() - b.t < BAKIS_OMRU ? capaBul(kok, b.x, b.y) : null;
    const asagi = ms ? ms.scrollHeight - ms.clientHeight : 0;
    return {
      v: 1, id: this.id, sira: ++this.sira, ...durumParcasi(this.d, this.ilk),
      gorunum: this.gorunum, pencere: this.pencere, kaydirma: ms && asagi > 0 ? sinirla(ms.scrollTop / asagi) : 0, bakis, tik: kok ? this.tik : null,
    };
  }

  /** Ayrıl: son bir paketle izleyiciye haber verir, gönderim hemen durur */
  ayril() {
    if (this.bagli) this.kanal.gonder("ayril", { v: 1, id: this.id });
    this.kapat();
  }

  kapat() {
    this.kapandi = true;
    this.bagli = false;
    clearTimeout(this.bekleyen);
    clearInterval(this.nabiz);
    this.birak.abort();
    this.kanal.kapat();
  }
}
