import {
  Apple, Armchair, Baby, BookPlus, BookmarkPlus, CakeSlice, CalendarPlus, CodeXml, CupSoda, Eye, FlaskConical, Footprints, GraduationCap,
  Headphones, HeartPulse, Landmark, Languages, Music, Newspaper, PenTool, Pizza, Shirt, ShoppingBag, ShoppingBasket, ShoppingCart, Sigma,
  Smile, Soup, UtensilsCrossed, Volleyball, type LucideIcon,
} from "lucide-react";
import { ETICARET } from "./cizim/eticaret";
import { YEMEK } from "./cizim/yemek";
import { HABER } from "./cizim/haber";
import { EGITIM } from "./cizim/egitim";
import { SAGLIK } from "./cizim/saglik";
import type { Cizim } from "./cizim/Resim";

/** Isı haritası bölgeye göre ortalanır. Hangi sitede hangisinin olduğunu `bolgeleri` söyler (kur.test.ts). */
export const BOLGELER = ["logo", "menu", "arama", "kampanya", "tanitim", "gorsel", "baslik", "aciklama", "fiyat", "ana-dugme"] as const;

/** `yok`: tükendi, dolu, eski; görev ancak durumu görerek biter. */
export interface Oge { ad: string; aciklama: string; fiyat: string; cizim: Cizim; yok?: true }
/** Üç görev eş kalıptadır: bölüm + durum + fiyat. Bölümün en ucuzu (ya da ücretsizlerden biri) `yok`tur, durumu görmeyen yanılır (kur.test.ts). */
export interface Gorev { metin: string; /** Görevi bitiren öğenin adı */ hedef: string }
export interface Konu {
  ad: string;
  Simge: LucideIcon;
  /** Kurgusal site adı */
  site: string;
  slogan: string;
  tanitim: string;
  dugme: string;
  /** "Yalnız simge" düğmede yazının yerini tutar */
  DugmeSimge: LucideIcon;
  /** "<öğe> …" biçiminde geri bildirim */
  oldu: string;
  /** Sırasıyla 1. ara test, 2. ara test, teslim testi; teslim görevi bütün takımlarda aynıdır */
  gorevler: [Gorev, Gorev, Gorev];
  /** Öğenin durumu: [uygun, uygun değil] (ör. Stokta / Tükendi) */
  durumlar: [string, string];
  /** Görevle ilgisiz bant; tıklanınca koşul yazar */
  kampanya: { ad: string; kosul: string };
  /** Büyük tanıtım alanının çizimi */
  resim: Cizim;
  bolumler: { ad: string; Simge: LucideIcon; ogeler: Oge[] }[];
}

const o = (ad: string, aciklama: string, fiyat: string, cizim: Cizim, yok?: true): Oge => ({ ad, aciklama, fiyat, cizim, ...(yok && { yok }) });
const Y = true;

export const KONULAR = {
  eticaret: {
    ad: "E-Ticaret", Simge: ShoppingBag, site: "Çarşı", slogan: "Kış indirimi başladı", tanitim: "Ayakkabıdan kulaklığa, kampüs için ne lazımsa.",
    dugme: "Sepete ekle", DugmeSimge: ShoppingCart, oldu: "sepete eklendi.", durumlar: ["Stokta", "Tükendi"],
    gorevler: [
      { metin: "Elektronik ürünler arasından stokta olan en ucuz ürünü bul ve sepete ekle.", hedef: "Klavye" },
      { metin: "Ev ürünleri arasından stokta olan en ucuz ürünü bul ve sepete ekle.", hedef: "Termos bardak" },
      { metin: "Ayakkabılar arasından stokta olan en ucuz ürünü bul ve sepete ekle.", hedef: "Bez ayakkabı" },
    ],
    resim: ETICARET.tanitim,
    kampanya: { ad: "Giyimde üç al, iki öde", kosul: "Koşul: yalnız hafta sonu geçerli." },
    bolumler: [
      { ad: "Giyim", Simge: Shirt, ogeler: [o("Pamuklu tişört", "Düz renk, bol kesim", "349 ₺", ETICARET.tisort), o("Yağmurluk", "Su geçirmez, kapüşonlu", "1.190 ₺", ETICARET.yagmurluk), o("Kar beresi", "Yün karışımı", "229 ₺", ETICARET.bere)] },
      { ad: "Ayakkabı", Simge: Footprints, ogeler: [o("Koşu ayakkabısı", "Hafif taban, file yüzey", "590 ₺", ETICARET.kosu, Y), o("Bez ayakkabı", "Günlük, yıkanabilir", "690 ₺", ETICARET.bez), o("Yürüyüş botu", "Kaymaz taban, bilek destekli", "2.450 ₺", ETICARET.bot)] },
      { ad: "Elektronik", Simge: Headphones, ogeler: [o("Kulaklık", "Kablosuz, 30 saat pil", "790 ₺", ETICARET.kulaklik, Y), o("Klavye", "Türkçe Q, sessiz tuş", "840 ₺", ETICARET.klavye), o("Hoparlör", "Cep boyu, suya dayanıklı", "990 ₺", ETICARET.hoparlor)] },
      { ad: "Ev", Simge: Armchair, ogeler: [o("Masa lambası", "Üç parlaklık ayarı", "290 ₺", ETICARET.lamba, Y), o("Okuma koltuğu", "Keten kumaş", "5.200 ₺", ETICARET.koltuk), o("Termos bardak", "Altı saat sıcak tutar", "310 ₺", ETICARET.termos)] },
    ],
  },
  yemek: {
    ad: "Yemek", Simge: UtensilsCrossed, site: "Sofra", slogan: "Yarım saatte kapında", tanitim: "Mahallenin mutfakları tek listede.",
    dugme: "Sipariş ver", DugmeSimge: ShoppingBasket, oldu: "siparişi alındı.", durumlar: ["Hazır", "Tükendi"],
    gorevler: [
      { metin: "Çorbalar arasından hazır olan en ucuzunu bul ve sipariş ver.", hedef: "Yayla çorbası" },
      { metin: "Ana yemekler arasından hazır olan en ucuzunu bul ve sipariş ver.", hedef: "Tavuklu sandviç" },
      { metin: "Tatlılar arasından hazır olan en ucuzunu bul ve sipariş ver.", hedef: "Fırın sütlaç" },
    ],
    resim: YEMEK.tanitim,
    kampanya: { ad: "İlk siparişe içecek bizden", kosul: "Koşul: 200 ₺ üstü siparişte geçerli." },
    bolumler: [
      { ad: "Çorbalar", Simge: Soup, ogeler: [o("Mercimek çorbası", "Limon ve pul biberle", "70 ₺", YEMEK.mercimek, Y), o("Yayla çorbası", "Yoğurtlu, naneli", "75 ₺", YEMEK.yayla), o("Balık çorbası", "Levrekli, sebzeli", "130 ₺", YEMEK.balikcorba)] },
      { ad: "Ana yemek", Simge: Pizza, ogeler: [o("Karışık pizza", "Orta boy, ince hamur", "260 ₺", YEMEK.pizza), o("Tavuklu sandviç", "Ekşi maya ekmekte", "170 ₺", YEMEK.sandvic), o("Mevsim salata", "Nar ekşili", "140 ₺", YEMEK.salata, Y)] },
      { ad: "Tatlılar", Simge: CakeSlice, ogeler: [o("Çikolatalı pasta", "Bir dilim", "145 ₺", YEMEK.pasta), o("Maraş dondurması", "İki top", "75 ₺", YEMEK.dondurma, Y), o("Fırın sütlaç", "Üstü kızarmış", "85 ₺", YEMEK.sutlac)] },
      { ad: "İçecekler", Simge: CupSoda, ogeler: [o("Ayran", "300 ml", "30 ₺", YEMEK.ayran), o("Limonata", "Taze sıkılmış", "60 ₺", YEMEK.limonata), o("Şalgam", "Acılı ya da acısız", "40 ₺", YEMEK.salgam)] },
    ],
  },
  haber: {
    ad: "Haber", Simge: Newspaper, site: "Günlük", slogan: "Kampüste bugün", tanitim: "Üniversiteden ve şehirden kısa haberler.",
    dugme: "Haberi kaydet", DugmeSimge: BookmarkPlus, oldu: "kaydedildi.", durumlar: ["Güncel", "Eski"],
    gorevler: [
      { metin: "Kültür haberleri arasından güncel ve ücretsiz olanı bul ve kaydet.", hedef: "Kısa film gecesi" },
      { metin: "Bilim haberleri arasından güncel ve ücretsiz olanı bul ve kaydet.", hedef: "Robot takımı yarışıyor" },
      { metin: "Spor haberleri arasından güncel ve ücretsiz olanı bul ve kaydet.", hedef: "Voleybolda final heyecanı" },
    ],
    resim: HABER.tanitim,
    kampanya: { ad: "İlk ay abonelik yarı fiyatına", kosul: "Koşul: yalnız yeni aboneler için." },
    bolumler: [
      { ad: "Gündem", Simge: Landmark, ogeler: [o("Kütüphane gece de açık", "Sınav haftasında 24 saat", "Ücretsiz", HABER.kutuphane), o("Kampüse yeni otobüs hattı", "İlk sefer sabah yedide", "Ücretsiz", HABER.otobus), o("Yurt binası yenilendi", "Üç katta yeni çalışma odası", "Abonelere özel", HABER.yurt, Y)] },
      { ad: "Spor", Simge: Volleyball, ogeler: [o("Basketbolda yeni sezon", "Takımın kadrosu belli oldu", "Abonelere özel", HABER.basketbol), o("Salon saatleri değişti", "Akşam seansı eklendi", "Ücretsiz", HABER.salon, Y), o("Voleybolda final heyecanı", "Maç cuma akşamı oynanacak", "Ücretsiz", HABER.voleybol)] },
      { ad: "Kültür", Simge: Music, ogeler: [o("Bahar konseri programı", "Dört grup sahne alacak", "Ücretsiz", HABER.konser, Y), o("Öğrenci sergisi açıldı", "Kırk resim, iki salon", "Abonelere özel", HABER.sergi), o("Kısa film gecesi", "Gösterim açık havada", "Ücretsiz", HABER.film)] },
      { ad: "Bilim", Simge: FlaskConical, ogeler: [o("Laboratuvarda açık gün", "Deneyler ziyaretçiye açık", "Ücretsiz", HABER.lab, Y), o("Gökyüzü gözlem gecesi", "Teleskoplar çatıda", "Abonelere özel", HABER.gozlem), o("Robot takımı yarışıyor", "On iki üniversite katılıyor", "Ücretsiz", HABER.robot)] },
    ],
  },
  egitim: {
    ad: "Eğitim", Simge: GraduationCap, site: "Derslik", slogan: "Bu dönem yeni bir şey öğren", tanitim: "Kısa dersler, kendi hızında.",
    dugme: "Derse kaydol", DugmeSimge: BookPlus, oldu: "dersine kaydoldun.", durumlar: ["Kayıt açık", "Dolu"],
    gorevler: [
      { metin: "Tasarım dersleri arasından kaydı açık ücretsiz dersi bul ve kaydol.", hedef: "Renk bilgisi" },
      { metin: "Matematik dersleri arasından kaydı açık ücretsiz dersi bul ve kaydol.", hedef: "Analiz tekrarı" },
      { metin: "Yazılım dersleri arasından kaydı açık ücretsiz dersi bul ve kaydol.", hedef: "Web'e giriş" },
    ],
    resim: EGITIM.tanitim,
    kampanya: { ad: "Arkadaşını getir, bir ders hediye", kosul: "Koşul: ikiniz de kaydolunca geçerli." },
    bolumler: [
      { ad: "Tasarım", Simge: PenTool, ogeler: [o("Çizim temelleri", "8 ders, başlangıç", "420 ₺", EGITIM.cizim), o("Fotoğrafçılık", "6 ders, uygulamalı", "Ücretsiz", EGITIM.foto, Y), o("Renk bilgisi", "4 ders, başlangıç", "Ücretsiz", EGITIM.renk)] },
      { ad: "Yazılım", Simge: CodeXml, ogeler: [o("Python ile başla", "12 ders, başlangıç", "Ücretsiz", EGITIM.python, Y), o("Web'e giriş", "10 ders, başlangıç", "Ücretsiz", EGITIM.web), o("Veri tabanı", "9 ders, orta düzey", "610 ₺", EGITIM.veri)] },
      { ad: "Dil", Simge: Languages, ogeler: [o("İngilizce konuşma", "Haftada iki oturum", "750 ₺", EGITIM.ingilizce, Y), o("İspanyolca A1", "16 ders, başlangıç", "690 ₺", EGITIM.ispanyolca), o("Akademik yazma", "5 ders, orta düzey", "Ücretsiz", EGITIM.yazma)] },
      { ad: "Matematik", Simge: Sigma, ogeler: [o("Olasılık", "7 ders, orta düzey", "390 ₺", EGITIM.olasilik), o("İstatistik", "11 ders, orta düzey", "Ücretsiz", EGITIM.istatistik, Y), o("Analiz tekrarı", "6 ders, sınava hazırlık", "Ücretsiz", EGITIM.analiz)] },
    ],
  },
  saglik: {
    ad: "Sağlık", Simge: HeartPulse, site: "Şifa", slogan: "Randevun iki dakikada hazır", tanitim: "Bölümünü seç, sana uyan hizmeti bul.",
    dugme: "Randevu al", DugmeSimge: CalendarPlus, oldu: "için randevu alındı.", durumlar: ["Randevu var", "Dolu"],
    gorevler: [
      { metin: "Beslenme bölümünden randevusu boş ve ücretsiz olan hizmeti bul, randevu al.", hedef: "Bütçe dostu beslenme" },
      { metin: "Çocuk bölümünden randevusu boş ve ücretsiz olan hizmeti bul, randevu al.", hedef: "Aşı" },
      { metin: "Göz bölümünden randevusu boş ve ücretsiz olan hizmeti bul, randevu al.", hedef: "Göz tansiyonu ölçümü" },
    ],
    resim: SAGLIK.tanitim,
    kampanya: { ad: "Ücretsiz sağlık bülteni", kosul: "Koşul: haftada bir e-posta gelir." },
    bolumler: [
      { ad: "Diş", Simge: Smile, ogeler: [o("Diş kontrolü", "En erken yarın 09.30", "Ücretsiz", SAGLIK.diskontrol), o("Diş taşı temizliği", "En erken salı 11.00", "900 ₺", SAGLIK.distasi), o("Diş teli görüşmesi", "Kontrolden sonra planlanır", "650 ₺", SAGLIK.disteli, Y)] },
      { ad: "Göz", Simge: Eye, ogeler: [o("Göz muayenesi", "En erken yarın 14.00", "800 ₺", SAGLIK.gozmuayene), o("Gözlük reçetesi", "Muayeneden sonra yazılır", "Ücretsiz", SAGLIK.gozluk, Y), o("Göz tansiyonu ölçümü", "En erken perşembe 09.00", "Ücretsiz", SAGLIK.goztansiyon)] },
      { ad: "Çocuk", Simge: Baby, ogeler: [o("Bebek izlemi", "Boy, kilo ve gelişim takibi", "Ücretsiz", SAGLIK.bebek, Y), o("Aşı", "En erken pazartesi 13.00", "Ücretsiz", SAGLIK.asi), o("Gelişim görüşmesi", "En erken perşembe 16.00", "850 ₺", SAGLIK.gelisim)] },
      { ad: "Beslenme", Simge: Apple, ogeler: [o("Diyetisyen görüşmesi", "En erken salı 14.30", "700 ₺", SAGLIK.diyetisyen), o("Kilo takibi", "Ayda bir görüşme", "Ücretsiz", SAGLIK.kilo, Y), o("Bütçe dostu beslenme", "En erken cuma 10.00", "Ücretsiz", SAGLIK.butce)] },
    ],
  },
} satisfies Record<string, Konu>;

export const YAZILAR = {
  duz: { ad: "Düz", aile: '"IBM Plex Sans"' },
  tirnakli: { ad: "Tırnaklı", aile: '"Lora"' },
  yuvarlak: { ad: "Yuvarlak", aile: '"Nunito"' },
  daktilo: { ad: "Daktilo", aile: '"IBM Plex Mono"' },
};

/** `ana` beyazla ve `acik` ile en az 4,5:1 (kur.test.ts). */
export const RENKLER = {
  mavi: { ad: "Mavi", ana: "#1b5fd0", acik: "#e4edfc" },
  yesil: { ad: "Yeşil", ana: "#0a7546", acik: "#dff3e8" },
  kirmizi: { ad: "Kırmızı", ana: "#c4202f", acik: "#fde7e8" },
  mor: { ad: "Mor", ana: "#7438c8", acik: "#efe7fc" },
  turuncu: { ad: "Turuncu", ana: "#b04300", acik: "#fdeadd" },
};
export const METIN = { ana: "#15171c", soluk: "#525a66" };
/** Kampanya bandı her temada aynı sarıdır, dikkati görevden çeker. */
export const BANT = "#ffd02e";

/** Öğe durumunun iki rengi: yeşil ve kırmızı, ışıklılıkları yakın; kırmızı-yeşil renk körü ayırt edemez (kur.test.ts). */
export const DURUM_RENGI = { var: "#2f7d1f", yok: "#c0392b" };

/** Site bu parçalardan kurulur; her biri ayrı seçilir. */
export const MODULLER = {
  boyut: { ad: "Yazı boyu", secenekler: { normal: "Normal", buyuk: "Büyük" } },
  durum: { ad: "Durum gösterimi", secenekler: { renk: "Yalnız renk", yazi: "Renk + yazı" } },
  menu: { ad: "Menü", secenekler: { ust: "Üstte", yan: "Solda", simge: "Simgeli", alt: "Altta", hamburger: "Hamburger" } },
  tanitim: { ad: "Tanıtım alanı", secenekler: { buyuk: "Büyük", ince: "İnce", yok: "Yok" } },
  arama: { ad: "Arama kutusu", secenekler: { var: "Var", yok: "Yok" } },
  kampanya: { ad: "Kampanya bandı", secenekler: { var: "Var", yok: "Yok" } },
  duzen: { ad: "Düzen", secenekler: { izgara: "Izgara", liste: "Liste", tek: "Tek sütun" } },
  dokunma: { ad: "Dokunma alanı", secenekler: { siki: "Sıkı", genis: "Geniş" } },
  kart: { ad: "Ürün kartı", secenekler: { buyuk: "Büyük görsel", kucuk: "Küçük görsel", yazi: "Yalnız yazı" } },
  dugme: { ad: "Düğme", secenekler: { dolu: "Dolu", cerceve: "Çerçeveli", simge: "Yalnız simge" } },
} as const;

export type KonuId = keyof typeof KONULAR;
export type YaziId = keyof typeof YAZILAR;
export type RenkId = keyof typeof RENKLER;
export type ModulId = keyof typeof MODULLER;
export type Moduller = { [M in ModulId]: keyof (typeof MODULLER)[M]["secenekler"] };
export type Secim = { konu: KonuId; yazi: YaziId; renk: RenkId } & Moduller;
/** Takımın değiştirebildiği her şey: konu öğretmenindir */
export type Parca = Exclude<keyof Secim, "konu">;

export const kimlikler = <T extends object>(t: T) => Object.keys(t) as (keyof T & string)[];
export const modulAdi = (m: ModulId, s: Secim) => (MODULLER[m].secenekler as Record<string, string>)[s[m]]!;
export const PARCALAR: Parca[] = ["yazi", "renk", ...kimlikler(MODULLER)];
export const parcaAdi = (p: Parca) => (p === "yazi" ? "Yazı tipi" : p === "renk" ? "Tema rengi" : MODULLER[p].ad);
export const parcaDegeri = (p: Parca, s: Secim) => (p === "yazi" ? YAZILAR[s.yazi].ad : p === "renk" ? RENKLER[s.renk].ad : modulAdi(p, s));
/** İki tasarım arasında değişen parçalar */
export const farklar = (a: Secim, b: Secim) => PARCALAR.filter((p) => a[p] !== b[p]);

/** Her takımın başladığı site: dört gizli ihtiyacın hiçbirini karşılamaz (kur.test.ts). */
export const BASLANGIC: Omit<Secim, "konu"> = {
  yazi: "duz", renk: "mavi", boyut: "normal", durum: "renk",
  menu: "ust", tanitim: "buyuk", arama: "yok", kampanya: "yok", duzen: "izgara", dokunma: "siki", kart: "buyuk", dugme: "dolu",
};
/** Dokunma alanı 22.12.2026'da eklendi: ondan önceki kayıtta ve pakette alan yoktur, başlangıç değeri sayılır. */
export const eskiSecim = <T,>(s: T): T => (typeof s === "object" && s !== null ? { dokunma: BASLANGIC.dokunma, ...s } : s);

/** Kurulan sitede bulunan bölgeler: kapatılan modülün bölgesi o sitede yoktur. */
export const bolgeleri = (s: Secim) =>
  BOLGELER.filter((b) => (b === "gorsel" ? s.kart !== "yazi" : b === "tanitim" || b === "arama" || b === "kampanya" ? s[b] !== "yok" : true));
