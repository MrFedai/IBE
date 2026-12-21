/** Ölçüm durumu: saf indirgeyici. Zaman dışarıdan (`simdi`) gelir, testte sabitlenebilir. */
export const TASARIMLAR = ["selale", "spiral", "cevik"] as const;
export type TasarimId = (typeof TASARIMLAR)[number];

export const TASARIM_ADI: Record<TasarimId, string> = { selale: "Şelale", spiral: "Spiral", cevik: "Çevik" };
/** Hazır üç site artık etkinlik değil, örnek: Projeler'den açılır, ölçümü Sonuçlar'da */
export const ORNEK_ADI = "Örnek: aynı sipariş, üç yöntem";
export const TASARIM_ALT: Record<TasarimId, string> = { selale: "Waterfall", spiral: "Spiral Model", cevik: "Agile" };

export const ADIMLAR = [
  "Siteyi aç",
  "Yemek kategorisini bul",
  "Bir yemek seç",
  "Ürün detaylarını incele",
  "Sepete ekle",
  "Siparişi tamamla",
] as const;
export type AdimNo = 1 | 2 | 3 | 4 | 5 | 6;

/** askida: kullanıcı başka tasarıma geçti, saati durdu. */
export type GorevDurumu = "hazir" | "suruyor" | "askida" | "bitti" | "birakildi";

export interface Olcum {
  durum: GorevDurumu;
  /** Kapanmış zaman dilimlerinin toplamı; süren dilim `dilimBasi`'ndan hesaplanır. */
  birikenMs: number;
  dilimBasi: number | null;
  /** adım no → o adıma varıldığındaki görev süresi (ms) */
  adimlar: Partial<Record<AdimNo, number>>;
  tiklama: number;
  yanlisTiklama: number;
  hatalar: string[];
  geriBildirimler: string[];
  memnuniyet: number | null;
}

export type Olcumler = Record<TasarimId, Olcum>;

export const BOYUTLAR = ["kucuk", "orta", "buyuk"] as const;
export type Boyut = (typeof BOYUTLAR)[number];
export const BOYUT_ADI: Record<Boyut, string> = { kucuk: "Küçük proje", orta: "Orta proje", buyuk: "Büyük proje" };
/** "Hangi projeye hangi yöntem?" sorusunun yanıtı. Görüştür: doğrusu yok, puanlanmaz. */
export type BoyutYaniti = Record<Boyut, { yontem: TasarimId; gerekce: string }>;

/** Katılımcının kimliği (src/katilim/kimlik.ts); eski kayıtlarda yok */
export interface Kimlik { id: string; ad: string }

export interface Kayit {
  no: number;
  kimlik?: Kimlik | null;
  olcumler: Olcumler;
  boyut: BoyutYaniti | null;
}

export interface Durum {
  etkinlik: "hazir" | "calisiyor" | "duraklatildi";
  aktif: TasarimId | null;
  katilimciNo: number;
  kimlik: Kimlik | null;
  olcumler: Olcumler;
  boyut: BoyutYaniti | null;
  /** Artınca ilgili site baştan kurulur. */
  kurulum: Record<TasarimId, number>;
  gecmis: Kayit[];
}

export const bosOlcum = (): Olcum => ({
  durum: "hazir",
  birikenMs: 0,
  dilimBasi: null,
  adimlar: {},
  tiklama: 0,
  yanlisTiklama: 0,
  hatalar: [],
  geriBildirimler: [],
  memnuniyet: null,
});

export const bosOlcumler = (): Olcumler => ({ selale: bosOlcum(), spiral: bosOlcum(), cevik: bosOlcum() });

export const ilkDurum = (): Durum => ({
  etkinlik: "hazir",
  aktif: null,
  katilimciNo: 1,
  kimlik: null,
  olcumler: bosOlcumler(),
  boyut: null,
  kurulum: { selale: 0, spiral: 0, cevik: 0 },
  gecmis: [],
});

export const sonlandi = (o: Olcum) => o.durum === "bitti" || o.durum === "birakildi";
export const sureMs = (o: Olcum, simdi: number) => o.birikenMs + (o.dilimBasi === null ? 0 : Math.max(0, simdi - o.dilimBasi));

/** Öğrenme etkisini dengelemek için sıra katılımcıya göre döner (3×3 Latin kare). */
export const onerilenSira = (no: number): TasarimId[] => {
  const k = (no - 1) % 3;
  return [...TASARIMLAR.slice(k), ...TASARIMLAR.slice(0, k)];
};

export type Eylem =
  | { tip: "etkinlikBaslat"; simdi: number }
  | { tip: "duraklat"; simdi: number }
  | { tip: "gorevBaslat"; id: TasarimId; simdi: number }
  | { tip: "birak"; id: TasarimId; simdi: number }
  | { tip: "adim"; id: TasarimId; no: AdimNo; simdi: number }
  | { tip: "tik"; id: TasarimId; yanlis: boolean }
  | { tip: "hata"; id: TasarimId; neden: string }
  | { tip: "geriBildirim"; id: TasarimId; metin: string }
  | { tip: "puan"; id: TasarimId; puan: number }
  | { tip: "yenidenDene"; id: TasarimId }
  | { tip: "boyut"; yanit: BoyutYaniti }
  | { tip: "sifirla" }
  | { tip: "hepsiniSil" }
  | { tip: "yeniKatilimci"; simdi: number }
  | { tip: "kimlik"; kimlik: Kimlik | null; simdi: number }
  | { tip: "kisiSil"; id: string };

const durdur = (o: Olcum, simdi: number): Olcum => ({ ...o, birikenMs: sureMs(o, simdi), dilimBasi: null });

const degis = (d: Durum, id: TasarimId, f: (o: Olcum) => Olcum): Durum => ({
  ...d,
  olcumler: { ...d.olcumler, [id]: f(d.olcumler[id]) },
});

const temizTur = (d: Durum): Durum => ({
  ...d,
  etkinlik: "hazir",
  aktif: null,
  olcumler: bosOlcumler(),
  boyut: null,
  kurulum: { selale: d.kurulum.selale + 1, spiral: d.kurulum.spiral + 1, cevik: d.kurulum.cevik + 1 },
});

export function indirge(d: Durum, e: Eylem): Durum {
  switch (e.tip) {
    case "etkinlikBaslat": {
      const y: Durum = { ...d, etkinlik: "calisiyor" };
      if (!d.aktif || d.etkinlik === "calisiyor") return y;
      return degis(y, d.aktif, (o) => ({ ...o, dilimBasi: e.simdi }));
    }
    case "duraklat": {
      if (d.etkinlik !== "calisiyor") return d;
      const y: Durum = { ...d, etkinlik: "duraklatildi" };
      return d.aktif ? degis(y, d.aktif, (o) => durdur(o, e.simdi)) : y;
    }
    case "gorevBaslat": {
      const hedef = d.olcumler[e.id];
      if (sonlandi(hedef) || (d.aktif === e.id && d.etkinlik === "calisiyor")) return d;
      let y = d;
      if (d.aktif && d.aktif !== e.id) y = degis(y, d.aktif, (o) => ({ ...durdur(o, e.simdi), durum: "askida" }));
      y = degis(y, e.id, (o) => ({ ...o, durum: "suruyor", dilimBasi: e.simdi, adimlar: { 1: 0, ...o.adimlar } }));
      return { ...y, etkinlik: "calisiyor", aktif: e.id };
    }
    case "birak": {
      const o = d.olcumler[e.id];
      if (o.durum !== "suruyor" && o.durum !== "askida") return d;
      const y = degis(d, e.id, (x) => ({ ...durdur(x, e.simdi), durum: "birakildi" }));
      // Duraklatılmış başka bir görev varsa onu kendiliğinden sürdürme.
      return d.aktif === e.id ? { ...y, etkinlik: "calisiyor", aktif: null } : y;
    }
    case "adim": {
      const o = d.olcumler[e.id];
      if (o.durum !== "suruyor" || o.adimlar[e.no] !== undefined) return d;
      const adimlar = { ...o.adimlar, [e.no]: sureMs(o, e.simdi) };
      if (e.no < 6) return degis(d, e.id, (x) => ({ ...x, adimlar }));
      return { ...degis(d, e.id, (x) => ({ ...durdur(x, e.simdi), adimlar, durum: "bitti" })), aktif: null };
    }
    case "tik":
      if (d.olcumler[e.id].durum !== "suruyor") return d;
      return degis(d, e.id, (o) => ({ ...o, tiklama: o.tiklama + 1, yanlisTiklama: o.yanlisTiklama + (e.yanlis ? 1 : 0) }));
    case "hata":
      if (d.olcumler[e.id].durum !== "suruyor") return d;
      return degis(d, e.id, (o) => ({ ...o, hatalar: [...o.hatalar, e.neden] }));
    case "geriBildirim":
      // Görev bittikten sonra verilen geri bildirim de sayılır; süreyi etkilemez.
      if (d.olcumler[e.id].durum === "hazir") return d;
      return degis(d, e.id, (o) => ({ ...o, geriBildirimler: [...o.geriBildirimler, e.metin] }));
    case "puan":
      if (!sonlandi(d.olcumler[e.id])) return d;
      return degis(d, e.id, (o) => ({ ...o, memnuniyet: Math.min(5, Math.max(1, Math.round(e.puan))) }));
    case "yenidenDene":
      return {
        ...d,
        aktif: d.aktif === e.id ? null : d.aktif,
        olcumler: { ...d.olcumler, [e.id]: bosOlcum() },
        kurulum: { ...d.kurulum, [e.id]: d.kurulum[e.id] + 1 },
      };
    case "boyut":
      return { ...d, boyut: e.yanit };
    case "sifirla": // örnek siteler baştan; proje boyutu yanıtı Yöntemi sen uygula'nındır, kalır
      return { ...temizTur(d), boyut: d.boyut };
    case "hepsiniSil":
      return { ...temizTur(d), gecmis: [], katilimciNo: 1 };
    case "kisiSil": {
      const gecmis = d.gecmis.filter((g) => g.kimlik?.id !== e.id);
      return d.kimlik?.id === e.id ? { ...temizTur(d), gecmis, kimlik: null } : { ...d, gecmis };
    }
    case "kimlik": {
      // Aynı kişi: değişen yok. Başka kişi: öncekinin ölçümleri kendi adıyla geçmişe geçer, yeni kişi temiz başlar.
      if (d.kimlik?.id === e.kimlik?.id) return d.kimlik?.ad === e.kimlik?.ad ? d : { ...d, kimlik: e.kimlik };
      if (!e.kimlik) return d; // çıkış: ölçümler, sonraki giriş hangi kişiye aitse ona göre ayrılır
      const eski = d.gecmis.filter((g) => g.kimlik?.id === e.kimlik!.id).at(-1);
      if (!eski && !d.kimlik && !TASARIMLAR.some((t) => d.olcumler[t].durum !== "hazir") && !d.boyut) return { ...d, kimlik: e.kimlik };
      const y: Durum = { ...indirge(d, { tip: "yeniKatilimci", simdi: e.simdi }), kimlik: e.kimlik };
      if (!eski) return y;
      // Geri dönen kişi: kaydı geçmişten çıkar, kaldığı yerden sürer (iki kez sayılmaz)
      return { ...y, katilimciNo: eski.no, olcumler: eski.olcumler, boyut: eski.boyut, gecmis: y.gecmis.filter((g) => g !== eski), etkinlik: TASARIMLAR.some((t) => sonlandi(eski.olcumler[t])) ? "duraklatildi" : "hazir" };
    }
    case "yeniKatilimci": {
      // Yarım kalan görev bırakılmış sayılır: takılıp geçilen yöntem tamamlama oranında görünsün.
      const kapat = (o: Olcum): Olcum => (o.durum === "suruyor" || o.durum === "askida" ? { ...durdur(o, e.simdi), durum: "birakildi" } : o);
      const olcumler: Olcumler = { selale: kapat(d.olcumler.selale), spiral: kapat(d.olcumler.spiral), cevik: kapat(d.olcumler.cevik) };
      const olculdu = TASARIMLAR.some((t) => sonlandi(olcumler[t]));
      if (!olculdu && !d.boyut) return temizTur(d); // yalnız boyut sorusunu yanıtlayan da geçmişe geçer
      return {
        ...temizTur(d),
        gecmis: [...d.gecmis, { no: d.katilimciNo, kimlik: d.kimlik, olcumler, boyut: d.boyut }],
        katilimciNo: Math.max(d.katilimciNo, ...d.gecmis.map((g) => g.no)) + 1, // geri dönen kişi eski numarasını taşır
      };
    }
  }
}

export const yalnizSonlanan = (o: Olcumler): Olcumler => ({
  selale: sonlandi(o.selale) ? o.selale : bosOlcum(),
  spiral: sonlandi(o.spiral) ? o.spiral : bosOlcum(),
  cevik: sonlandi(o.cevik) ? o.cevik : bosOlcum(),
});

/* ---------- Özet (sonuç ekranı) ---------- */

export interface Ozet {
  /** Görevi bitiren ya da bırakan katılımcı sayısı */
  deneyen: number;
  tamamlayan: number;
  /** null = ölçülmedi. Hiçbir değer tahminle doldurulmaz. */
  sure: number | null;
  yanlisTiklama: number | null;
  tiklama: number | null;
  hata: number | null;
  geriBildirim: number | null;
  memnuniyet: number | null;
  tamamlamaOrani: number | null;
  adim: number | null;
}

const ort = (x: number[]) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : null);

export function ozetle(olcumler: Olcum[]): Ozet {
  const denenen = olcumler.filter(sonlandi);
  const biten = denenen.filter((o) => o.durum === "bitti");
  return {
    deneyen: denenen.length,
    tamamlayan: biten.length,
    sure: ort(biten.map((o) => o.birikenMs)), // yarım kalan görevin süresi ortalamaya girmez
    yanlisTiklama: ort(denenen.map((o) => o.yanlisTiklama)),
    tiklama: ort(denenen.map((o) => o.tiklama)),
    hata: ort(denenen.map((o) => o.hatalar.length)),
    geriBildirim: ort(denenen.map((o) => o.geriBildirimler.length)),
    memnuniyet: ort(denenen.flatMap((o) => (o.memnuniyet === null ? [] : [o.memnuniyet]))),
    tamamlamaOrani: denenen.length ? biten.length / denenen.length : null,
    adim: ort(denenen.map((o) => Object.keys(o.adimlar).length)),
  };
}

export const sureYaz = (ms: number) => {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/* ---------- Kalıcılık ---------- */

const ANAHTAR = "ibe-lab-v1";

export function kaydet(d: Durum) {
  try {
    localStorage.setItem(
      ANAHTAR,
      JSON.stringify({ katilimciNo: d.katilimciNo, kimlik: d.kimlik, olcumler: yalnizSonlanan(d.olcumler), boyut: d.boyut, gecmis: d.gecmis }),
    );
  } catch {
    /* depolama kapalıysa ölçümler yalnız bu oturumda kalır */
  }
}

export function yukle(): Durum {
  const bos = ilkDurum();
  try {
    const ham = localStorage.getItem(ANAHTAR);
    if (!ham) return bos;
    const k = JSON.parse(ham) as Pick<Durum, "katilimciNo" | "olcumler" | "boyut" | "gecmis"> & { kimlik?: unknown };
    const olcumler = yalnizSonlanan(k.olcumler);
    const suren = TASARIMLAR.some((t) => sonlandi(olcumler[t]));
    return { ...bos, katilimciNo: k.katilimciNo, kimlik: kimlikOku(k.kimlik), gecmis: k.gecmis.map((g) => ({ ...g, kimlik: kimlikOku(g.kimlik), boyut: g.boyut ?? null })), boyut: k.boyut ?? null, olcumler, etkinlik: suren ? "duraklatildi" : "hazir" };
  } catch {
    return bos;
  }
}

function kimlikOku(x: unknown): Kimlik | null {
  const k = x as Kimlik | null;
  return k && typeof k.id === "string" && typeof k.ad === "string" ? { id: k.id, ad: k.ad } : null;
}
