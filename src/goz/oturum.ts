import { yanlisTik } from "../olcum/tik";
import { ayniGorunum, sapmaHesapla, payHesapla, type Bolge, type Gorunum, type Nokta } from "./hesap";
import { durdur, ekranAl, kameraAl, IzinHatasi } from "./izin";
import { kaynakKur, type Bakis } from "./kaynak";
import type { GozAyari } from "./kisi";
import { kayitEkle, tiklamaEkle, type BakisKaydi, type Sahne, type Tik } from "./kayit";

const bekle = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Yakalama akışının yeni bölümü göstermesi için pay */
const KARE_GECIKMESI = 300;
const EN_COK_SAHNE = 20;
const EN_AZ_BAKIS = 500;
/** Nokta başına dolma süresi; düğmenin dolgusu da bunu kullanır */
export const NOKTA_SURESI = 700;

interface Olcum { kok: HTMLElement; basi: number; son: number; ms: Partial<Record<Bolge, number>>; bolum: string; sahne: Sahne | null; sahneler: Sahne[]; tiklar: (Tik & Gorunum)[]; bekleyen?: number; birak: AbortController }

/** Bir deneyenin izinden test sonuna kadar süren ölçümü: göz takibi ya da (kamerasız, yalnız ekran paylaşılınca) tıklama haritası. Kamera ve ekran akışlarının tek sahibi budur; `kapat` ikisini de durdurur. */
export class GozOturumu {
  sapma: number | null = null;
  /** Ekran karesi alınamıyorsa nedeni */
  ekranNotu: string | null = null;
  kamera: MediaStream | null = null;
  /** Kullanıcı ya da aygıt kamerayı testin ortasında kapattı */
  kameraKesildi: () => void = () => {};
  yuzDegisti: (var_: boolean) => void = () => {};
  /** Testte her bakış noktası (pencere pikseli); canlı yansıtma yalnız bunu okur */
  bakisDinle: ((n: Nokta | null) => void) | null = null;

  private ekran: MediaStream | null = null;
  private ekranVideo: HTMLVideoElement | null = null;
  private kaynak = kaynakKur();
  private kapandi = false;
  private yuz = false;
  private pencereDegisti = false;
  private boyut = { en: 0, boy: 0 };
  private tahminler: Nokta[] | null = null;
  private dogrulamalar: { hedef: Nokta; tahminler: Nokta[] }[] = [];
  private olcum: Olcum | null = null;

  /** `kamerali` değilse göz takibi hiç başlamaz; paylaşılan ekranın karesi üstüne tıklamalar yazılır. `ayar`: kişinin bu sayfa oturumunda yaptığı önceki ayar; varsa 9 nokta yeniden öğretilmez, 3 noktayla denetlenir. */
  constructor(readonly kamerali: boolean, private ayar: GozAyari | null = null) {}

  /** Tıklama işlenirken çağrılmalı: tarayıcı ekran paylaşımını yalnız yeni bir tıklamayla açar, o yüzden kameradan önce istenir. */
  async ac(ekranIste: boolean) {
    try {
      if (ekranIste) await this.ekraniPaylas();
      if (!this.kamerali) {
        if (this.ekranNotu) throw new IzinHatasi(this.ekranNotu); // ölçülecek başka şey yok
        return;
      }
      this.kamera = this.sahiplen(await kameraAl());
      this.kamera.getVideoTracks()[0]?.addEventListener("ended", () => { if (!this.kapandi) { this.kapat(); this.kameraKesildi(); } });
      await this.kaynak.baslat(this.kamera, (b) => this.isle(b), this.ayar?.model ?? null);
    } catch (e) {
      const vazgecildi = this.kapandi;
      this.kapat();
      if (vazgecildi || e instanceof IzinHatasi) throw e;
      console.error(e);
      throw new IzinHatasi(this.kamerali ? "Göz takibi başlatılamadı." : "Ekran paylaşımı açılamadı.");
    }
  }

  async ekraniPaylas() {
    this.ekranNotu = null;
    try {
      const akis = this.sahiplen(await ekranAl());
      const video = document.createElement("video");
      video.muted = true;
      video.srcObject = akis;
      this.ekran = akis;
      this.ekranVideo = video;
      akis.getVideoTracks()[0]?.addEventListener("ended", () => { this.ekranVideo = null; });
      video.play().catch(() => {}); // beklenmez: duran sayfada yeni kare gelmeyebilir
    } catch (e) {
      if (this.kapandi) throw e;
      this.ekranVideo = null;
      this.ekranNotu = e instanceof IzinHatasi ? e.message : "Ekran paylaşımı açılamadı.";
    }
  }

  /** İzin penceresi açıkken vazgeçildiyse sonradan gelen akış açık kalmasın. */
  private sahiplen(a: MediaStream): MediaStream {
    if (!this.kapandi) return a;
    durdur(a);
    throw new IzinHatasi("Vazgeçildi.");
  }

  get yuzVar() { return this.yuz; }

  private isle(b: Bakis) {
    if (this.kapandi) return;
    if (b.yuz !== this.yuz) { this.yuz = b.yuz; this.yuzDegisti(b.yuz); }
    if (b.nokta) this.tahminler?.push(b.nokta);
    if (this.olcum) { this.bakisYaz(this.olcum, b.nokta); this.bakisDinle?.(b.nokta); }
  }

  // — kalibrasyon —
  get ayarVar() { return !!this.ayar; }
  /** Model bakışı pencere pikseline çevirir: başka boyutta geçersizdir. */
  get ayarGecerli() { return this.ayar?.en === innerWidth && this.ayar.boy === innerHeight; }

  /** `yalnizKontrol`: önceki ayar korunur, yalnız sapma yeniden ölçülür */
  kalibrasyonaBasla(yalnizKontrol: boolean) {
    if (!yalnizKontrol) {
      this.kaynak.sifirla();
      this.ayar = null;
    }
    this.boyut = { en: innerWidth, boy: innerHeight };
    this.sapma = null;
    this.dogrulamalar = [];
    this.pencereDegisti = false;
    removeEventListener("resize", this.boyutDegisti);
    addEventListener("resize", this.boyutDegisti);
  }
  private boyutDegisti = () => { this.pencereDegisti = true; };

  /** Nokta dolarken beş örnek öğretir. Yüz yeterince görünmediyse false. */
  async ogret(n: Nokta): Promise<boolean> {
    let tutan = 0;
    for (let i = 0; i < 5; i++) {
      await bekle(NOKTA_SURESI / 5);
      if (this.kaynak.ogret(n)) tutan++;
    }
    return tutan >= 3;
  }

  async dogrula(hedef: Nokta): Promise<boolean> {
    this.tahminler = [];
    await bekle(NOKTA_SURESI);
    const tahminler = this.tahminler;
    this.tahminler = null;
    if (!tahminler.length) return false;
    this.dogrulamalar.push({ hedef, tahminler });
    this.sapma = sapmaHesapla(this.dogrulamalar);
    return true;
  }

  /** Kişi sonraki testte yeniden ayarlanmasın diye saklanacak ayar */
  get biten(): GozAyari | null {
    const model = this.kaynak.model();
    return model && { model, ...this.boyut };
  }

  // — test —
  testBasla(kok: HTMLElement, bolum: string) {
    this.olcum?.birak.abort();
    clearTimeout(this.olcum?.bekleyen);
    const simdi = performance.now();
    const o: Olcum = (this.olcum = { kok, basi: simdi, son: simdi, ms: {}, bolum, sahne: null, sahneler: [], tiklar: [], birak: new AbortController() });
    // Kaydırma da görüneni değiştirir: durunca yeni kare alınır, yoksa bakışlar yanlış yere düşer.
    kok.addEventListener("scroll", () => this.sahneBekle(o), { capture: true, passive: true, signal: o.birak.signal });
    // Yakalama evresinde: tıklama bölümü değiştirmeden önce, basılan yerin görünümüyle yazılsın.
    if (!this.kamerali) kok.addEventListener("click", (e) => this.tikYaz(o, e), { capture: true, signal: o.birak.signal });
    this.sahneBekle(o);
  }

  bolumDegisti(ad: string) {
    if (!this.olcum) return;
    this.olcum.bolum = ad;
    this.sahneBekle(this.olcum);
  }

  private gorunum(o: Olcum): Gorunum {
    const { width: en, height: boy } = o.kok.getBoundingClientRect();
    return { ad: o.bolum, kaydirma: o.kok.querySelector(".ms")?.scrollTop ?? 0, en, boy }; // kaydırılan öğe sitenin kendisi, filtre kabı değil
  }

  /** Kare henüz alınmamış olabilir: tıklama görünümüyle tutulur, karesiyle test bitince eşlenir. */
  private tikYaz(o: Olcum, e: MouseEvent) {
    const hedef = e.target as Element, k = o.kok.getBoundingClientRect(), r = hedef.getBoundingClientRect();
    const [x, y] = e.detail === 0 ? [r.x + r.width / 2, r.y + r.height / 2] : [e.clientX, e.clientY]; // klavyeyle basışın yeri yok: öğenin ortası
    o.tiklar.push({ ...this.gorunum(o), x: x - k.x, y: y - k.y, yanlis: yanlisTik(hedef) });
  }

  private sahneBekle(o: Olcum) {
    o.sahne = null;
    clearTimeout(o.bekleyen);
    o.bekleyen = window.setTimeout(() => {
      const g = this.gorunum(o);
      const ayni = o.sahneler.find((s) => ayniGorunum(s, g));
      const kare = ayni || o.sahneler.length >= EN_COK_SAHNE ? null : this.kareAl(o.kok);
      if (kare) o.sahneler.push({ ...g, kare, noktalar: [], tiklar: [] });
      o.sahne = ayni ?? (kare ? o.sahneler.at(-1)! : null);
    }, KARE_GECIKMESI);
  }

  /** Paylaşılan sekmeden yalnız sitenin alanı, tek kare */
  private kareAl(kok: HTMLElement): HTMLCanvasElement | null {
    const v = this.ekranVideo;
    if (!v?.videoWidth) return null;
    const k = kok.getBoundingClientRect();
    const olcek = v.videoWidth / innerWidth;
    const kare = document.createElement("canvas");
    const kucult = Math.min(1, 1600 / (k.width * olcek));
    kare.width = Math.round(k.width * olcek * kucult);
    kare.height = Math.round(k.height * olcek * kucult);
    kare.getContext("2d")!.drawImage(v, k.x * olcek, k.y * olcek, k.width * olcek, k.height * olcek, 0, 0, kare.width, kare.height);
    return kare;
  }

  private bakisYaz(o: Olcum, n: Nokta | null) {
    const simdi = performance.now();
    const ms = Math.min(simdi - o.son, 250); // sekme gizliyken geçen süre bakış sayılmaz
    o.son = simdi;
    if (!n) return;
    const oge = document.elementFromPoint(n.x, n.y);
    const bolge = (oge && o.kok.contains(oge) ? oge.closest<HTMLElement>("[data-bolge]")?.dataset.bolge : undefined) ?? "dis";
    o.ms[bolge as Bolge] = (o.ms[bolge as Bolge] ?? 0) + ms;
    const k = o.kok.getBoundingClientRect();
    o.sahne?.noktalar.push({ x: n.x - k.x, y: n.y - k.y, ms });
  }

  /** Testi kapatır, akışları durdurur, payları ya da tıklama haritasını saklar. Bakış / tıklama yakalanamadıysa null: ölçülmedi. */
  bitir(bilgi: Pick<BakisKaydi, "ad" | "konu"> & { katilimci: string | null }, sitede: readonly Bolge[]): string | null {
    const o = this.olcum;
    const { sapma, pencereDegisti } = this;
    this.kapat();
    if (!o) return null;
    if (!this.kamerali) {
      let karesiz = 0;
      for (const { x, y, yanlis, ...g } of o.tiklar) {
        const s = o.sahneler.find((s) => ayniGorunum(s, g));
        if (s) s.tiklar.push({ x, y, yanlis }); else karesiz++;
      }
      const dolu = o.sahneler.filter((s) => s.tiklar.length);
      return dolu.length ? tiklamaEkle({ ...bilgi, karesiz }, dolu) : null;
    }
    const paylar = payHesapla(o.ms, sitede);
    const toplam = Object.values(o.ms).reduce((a, b) => a + b, 0);
    if (!paylar || toplam < EN_AZ_BAKIS) return null;
    const testMs = performance.now() - o.basi;
    const yakalanan = Math.min(1, toplam / testMs);
    return kayitEkle({ ...bilgi, paylar, sapma, pencereDegisti, yakalanan, bakisMs: Math.round(toplam), testMs: Math.round(testMs) }, o.sahneler.filter((s) => s.noktalar.length));
  }

  kapat() {
    this.kapandi = true;
    this.kaynak.kapat();
    durdur(this.kamera);
    durdur(this.ekran);
    this.ekranVideo = null;
    this.olcum?.birak.abort();
    clearTimeout(this.olcum?.bekleyen);
    this.olcum = null;
    removeEventListener("resize", this.boyutDegisti);
  }
}
