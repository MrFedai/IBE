import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import "./selale.css";
import { useSite } from "../../olcum/baglam";
import { Tabak } from "../../ortak/Tabak";
import { KATEGORILER, SITE_ADI, URUNLER, kategoriAdi, tl, urunBul, type KategoriId } from "../../veri/menu";
import { Bildirimler } from "./Bildirim";
import { Reklam, type ReklamId } from "./Reklam";
import { SIFRE_KURALLARI, acikKuralSayisi, sifreGecerli } from "./sifre";

type Sayfa = "ana" | "katalog" | "liste" | "kunye" | "sepet" | "uyelik" | "onay" | "bitti";

/** Menü her sayfada başka yerde: şartnamede konumu yazmıyordu. */
const MENU_YERI: Record<Sayfa, "ust" | "sol" | "sag" | "alt"> = {
  ana: "ust", katalog: "sag", liste: "alt", kunye: "sol", sepet: "ust", uyelik: "alt", onay: "sag", bitti: "ust",
};

const DEGISIKLIK_YANITI = "Bu tasarım başlangıçta onaylanmıştır. Değişiklik talebi yeni bir geliştirme süreci gerektirir.";

/** Katalogda yemek kategorileri, ilgisiz hizmetlerin arasına serpilmiş. */
const KATALOG: { deger: string; ad: string }[] = [
  { deger: "x1", ad: "01 - Kırtasiye talebi" },
  { deger: "x2", ad: "02 - Toplantı ikramı" },
  { deger: "icecek", ad: "03 - Gıda / İçecekler" },
  { deger: "x3", ad: "04 - Salon tahsisi" },
  { deger: "ana", ad: "05 - Gıda / Ana yemekler" },
  { deger: "x4", ad: "06 - Turnike arızası" },
  { deger: "corba", ad: "07 - Gıda / Çorbalar" },
  { deger: "x5", ad: "08 - Kart yenileme" },
  { deger: "vejetaryen", ad: "09 - Gıda / Zeytinyağlılar" },
  { deger: "x6", ad: "10 - Kayıp eşya" },
  { deger: "tatli", ad: "11 - Gıda / Tatlılar" },
];

export function SelaleSite() {
  const { adim, hata, geriBildirim } = useSite();
  const [sayfa, setSayfa] = useState<Sayfa>("ana");
  const [uyari, setUyari] = useState<string | null>(null);
  const [reklamlar, setReklamlar] = useState<ReklamId[]>(["ust", "yan", "alt"]);
  const [pencere, setPencere] = useState<null | "degisiklik" | "sorun">(null);
  const [kayitlar, setKayitlar] = useState<string[]>([]);

  const [katalogSecim, setKatalogSecim] = useState("");
  const [katalogOnay, setKatalogOnay] = useState("");
  const [urunSecim, setUrunSecim] = useState("");
  const [okudum, setOkudum] = useState(false);
  const [adet, setAdet] = useState(0);
  const [islenenAdet, setIslenenAdet] = useState(0);

  const kaydirma = useRef<HTMLDivElement>(null);
  useEffect(() => { kaydirma.current?.scrollTo(0, 0); }, [sayfa]);

  const git = (s: Sayfa) => { setUyari(null); setSayfa(s); };
  const hataVer = (mesaj: string, neden: string) => { setUyari(mesaj); hata(neden); };
  const basaDon = () => {
    setKatalogSecim(""); setKatalogOnay(""); setUrunSecim(""); setOkudum(false); setAdet(0); setIslenenAdet(0);
    git("ana");
  };

  const kategori = KATEGORILER.find((k) => k.id === katalogOnay)?.id as KategoriId | undefined;
  const urun = urunSecim ? urunBul(urunSecim) : null;
  const yer = MENU_YERI[sayfa];
  const reklamKapat = (id: ReklamId) => setReklamlar((r) => r.filter((x) => x !== id));
  const yandaMenu = yer === "sol" || yer === "sag";

  const menu = (
    <nav aria-label="Ana menü" className={yandaMenu ? "flex w-24 shrink-0 flex-col gap-1 bg-[#cfd8b0] p-1" : "flex flex-wrap gap-1 bg-[#b7c4de] p-1"}>
      <button type="button" className="sl-gri text-left text-[0.7rem]" onClick={basaDon}>Giriş</button>
      <button type="button" data-yanlis="Kurumsal menüsüne tıkladı" className="sl-mavi text-left text-[0.75rem]">Kurumsal</button>
      <button type="button" className="sl-gri sl-dakt text-left text-[0.66rem]" onClick={() => git("katalog")}>Gıda Talep İşlemleri</button>
      <button type="button" data-yanlis="Çalışmayan “Sipariş” menüsüne tıkladı" className="sl-mavi sl-komik text-left text-[0.8rem]">Sipariş</button>
      <button type="button" data-yanlis="Mevzuat menüsüne tıkladı" className="sl-gri text-left text-[0.7rem]">Mevzuat</button>
    </nav>
  );

  return (
    <div className="sl relative h-full overflow-hidden">
      <div ref={kaydirma} className="flex h-full flex-col overflow-y-auto">
        <header className="sl-ust px-2 py-2">
          <p className="sl-baslik text-[1.15rem] leading-tight">{SITE_ADI}</p>
          <p className="sl-dakt text-[0.62rem] opacity-90">Sürüm 1.0 | Onaylı tasarım | Evrak: YHS-2019/114</p>
        </header>
        {yer === "ust" && menu}
        {reklamlar.includes("ust") && <Reklam id="ust" kapat={reklamKapat} className="m-1" />}
        {uyari && (
          <p role="alert" className="sl-dakt sticky top-0 z-10 m-1 border-2 border-[#a11] bg-[#ffd9d9] p-1.5 font-bold text-[#8a0000]">{uyari}</p>
        )}

        <div className="flex flex-1 items-start">
          {yer === "sol" && menu}
          <main className="min-w-0 flex-1 p-2">
            {sayfa === "ana" && <Ana git={git} />}

            {sayfa === "katalog" && (
              <section>
                <h2 className="sl-komik mb-1 text-right text-[1.1rem] text-[#7b2d8b]">Hizmet Kataloğu</h2>
                <p className="mb-2 text-justify">Talep edilecek hizmet kalemi listeden işaretlenerek onaylanmalı, akabinde listeleme yapılmalıdır.</p>
                <label className="sl-dakt block text-[0.7rem]" htmlFor="sl-katalog">Hizmet kalemi:</label>
                {/* Üç satırlık kutuda on bir seçenek: gereksiz kaydırma */}
                <select id="sl-katalog" size={3} value={katalogSecim} onChange={(e) => setKatalogSecim(e.target.value)} className="w-[78%] text-[0.8rem]">
                  {KATALOG.map((k) => <option key={k.deger} value={k.deger}>{k.ad}</option>)}
                </select>
                <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
                  <button
                    type="button"
                    className="sl-yesil text-[1rem]"
                    onClick={() => {
                      if (!katalogOnay) return hataVer("Hata: Listeleme yapılamadı.", "Kategoriyi onaylamadan listelemeye çalıştı");
                      if (!kategori) return hataVer("Hata: Kayıt bulunamadı.", "Yemekle ilgisi olmayan hizmeti seçti");
                      setUrunSecim("");
                      adim(2);
                      git("liste");
                    }}
                  >
                    LİSTELE
                  </button>
                  <button type="button" className="sl-bag" onClick={() => { setKatalogOnay(katalogSecim); setUyari(null); }}>seçimi onayla</button>
                </div>
                <p className="sl-dakt mt-2 text-[0.66rem]">Onaylanan: {KATALOG.find((k) => k.deger === katalogOnay)?.ad ?? "(yok)"}</p>
              </section>
            )}

            {sayfa === "liste" && kategori && (
              <section>
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h2 className="sl-baslik text-[1rem]">Ürün Listesi: {kategoriAdi(kategori)}</h2>
                  <button
                    type="button"
                    className="sl-bag shrink-0"
                    onClick={() => {
                      if (!urunSecim) return hataVer("Hata: Parametre eksik.", "Ürün işaretlemeden ilerlemeye çalıştı");
                      setOkudum(false);
                      adim(3);
                      git("kunye");
                    }}
                  >
                    ileri &gt;&gt;
                  </button>
                </div>
                <fieldset className="flex flex-wrap items-start gap-1.5">
                  <legend className="sr-only">Ürün seçimi</legend>
                  {URUNLER.filter((u) => u.kategori === kategori).map((u, i) => (
                    <div key={u.id} className="sl-kutu p-1.5" style={{ width: ["58%", "38%", "46%", "49%"][i % 4], marginTop: [0, 14, 4, 0][i % 4], background: ["#fffef2", "#eef6ff", "#fdeef4", "#f2ffe9"][i % 4] }}>
                      <label className="block">
                        <Tabak id={u.id} className={["h-16", "h-10", "h-20", "h-12"][i % 4]} />
                        <span className={["sl-baslik", "sl-komik", "sl-dakt", ""][i % 4]}>{u.ad}</span>
                        <span className="block text-[0.7rem]">{tl(u.fiyat)}</span>
                        <input type="radio" name="sl-urun" value={u.id} checked={urunSecim === u.id} onChange={() => setUrunSecim(u.id)} /> <span className="text-[0.62rem]">işaretle</span>
                      </label>
                      <button type="button" data-yanlis="Çalışmayan “Sepete at” düğmesine tıkladı" className="sl-mavi mt-1 text-[0.72rem]" onClick={() => hataVer("Hata: İşlem gerçekleştirilemedi. (Kod 0x17)", "Listedeki çalışmayan sepet düğmesini denedi")}>
                        Sepete at
                      </button>
                    </div>
                  ))}
                </fieldset>
              </section>
            )}

            {sayfa === "kunye" && urun && (
              <section>
                <h2 className="sl-dakt mb-1 text-center font-bold">ÜRÜN KÜNYESİ</h2>
                <Tabak id={urun.id} className="float-right h-20" />
                <table className="sl-kutu mb-2 w-[62%] border-collapse text-[0.74rem] [&_td]:border [&_td]:border-[#b5b59a] [&_td]:p-1">
                  <tbody>
                    <tr><td>Kalem adı</td><td className="sl-baslik">{urun.ad}</td></tr>
                    <tr><td>Birim bedel</td><td className="sl-dakt">{tl(urun.fiyat)}</td></tr>
                    <tr><td>Enerji</td><td>{urun.kalori} kcal</td></tr>
                    <tr><td>Porsiyon</td><td className="sl-komik">{urun.porsiyon}</td></tr>
                    <tr><td>Hazırlama</td><td>{urun.sureDk} dk</td></tr>
                    <tr><td>Alerjen</td><td>{urun.alerjen}</td></tr>
                  </tbody>
                </table>
                <p className="mb-2">{urun.aciklama}</p>
                <label className="block text-[0.66rem]">
                  <input type="checkbox" checked={okudum} onChange={(e) => { setOkudum(e.target.checked); if (e.target.checked) adim(4); }} /> Ürün künyesini okudum, inceledim.
                </label>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    className="sl-gri ml-6 text-[0.62rem]"
                    onClick={() => {
                      if (!okudum) return hataVer("Hata: Ön koşul sağlanmadı.", "Künye onayını işaretlemeden sepete eklemeye çalıştı");
                      setAdet(0); setIslenenAdet(0);
                      adim(5);
                      git("sepet");
                    }}
                  >
                    talep sepetine aktar
                  </button>
                  {/* Beklenen yerde, en belirgin biçimde duran düğme işlemi iptal eder */}
                  <button type="button" data-yanlis="“Sepete ekle” sanıp iptal düğmesine tıkladı" className="sl-yesil" onClick={basaDon}>VAZGEÇ</button>
                </div>
              </section>
            )}

            {sayfa === "sepet" && urun && (
              <section>
                <h2 className="sl-komik mb-2 text-[1.2rem] text-[#a34700]">Talep Sepeti</h2>
                <div className="sl-kutu flex flex-wrap items-center gap-2 p-2">
                  <span className="sl-baslik flex-1">{urun.ad}</span>
                  <label className="text-[0.7rem]">
                    Adet <input type="number" min={0} max={9} value={adet} onChange={(e) => setAdet(Math.max(0, Math.min(9, Number(e.target.value) || 0)))} className="w-12" />
                  </label>
                  <span className="sl-dakt">{tl(urun.fiyat * islenenAdet)}</span>
                </div>
                <div className="mt-5 flex items-start justify-between">
                  <button
                    type="button"
                    className="sl-mavi"
                    onClick={() => {
                      if (islenenAdet < 1 || islenenAdet !== adet) return hataVer("Hata: Sepet tutarsız.", "Adedi girip sepeti güncellemeden devam etmeye çalıştı");
                      git("uyelik");
                    }}
                  >
                    Devam
                  </button>
                  <button type="button" className="sl-bag mt-6" onClick={() => { setIslenenAdet(adet); setUyari(null); }}>sepeti güncelle</button>
                </div>
              </section>
            )}

            {sayfa === "uyelik" && <Uyelik hataVer={hataVer} tamam={() => git("onay")} />}

            {sayfa === "onay" && urun && (
              <section>
                <h2 className="sl-baslik mb-2 text-[1rem] underline">Talep Onay Formu</h2>
                <p className="sl-kutu sl-dakt p-2 text-[0.74rem]">{urun.ad} x {islenenAdet} = {tl(urun.fiyat * islenenAdet)}</p>
                <p className="mt-3 text-[0.9rem] font-bold">Siparişinizi iptal etmek istemediğinizden emin değil misiniz?</p>
                <div className="mt-3 flex gap-8">
                  <button
                    type="button"
                    data-yanlis="Çift olumsuz soruya ters yanıt verdi"
                    className="sl-yesil"
                    onClick={() => { setIslenenAdet(0); setAdet(0); git("sepet"); hataVer("Hata: Talep geri çekildi.", "Çift olumsuz onay sorusunu yanlış anladı"); }}
                  >
                    Evet
                  </button>
                  <button type="button" className="sl-gri" onClick={() => { adim(6); git("bitti"); }}>Hayır</button>
                </div>
                <p className="mt-3 text-[0.62rem] text-[#555]">Hayır: emin olunduğu, talebin işleme alınacağı anlamına gelir.</p>
              </section>
            )}

            {sayfa === "bitti" && urun && (
              <section className="sl-kutu p-3 text-center">
                <p className="sl-baslik text-[1.1rem]">Talebiniz kayda alınmıştır.</p>
                <p className="sl-dakt mt-1">Evrak no: YHS-{urun.id.length}{urun.fiyat}/01</p>
                <p className="mt-1">{urun.ad}, {tl(urun.fiyat * islenenAdet)}</p>
                <button type="button" className="sl-gri mt-3" onClick={basaDon}>Giriş sayfası</button>
              </section>
            )}
          </main>
          {yer === "sag" && menu}
          {reklamlar.includes("yan") && <Reklam id="yan" kapat={reklamKapat} className="m-1 w-[5.6rem] shrink-0" />}
        </div>

        {yer === "alt" && menu}
        {reklamlar.includes("alt") && <Reklam id="alt" kapat={reklamKapat} className="m-1" />}
        <footer className="flex flex-wrap justify-between gap-2 border-t border-[#8d8d73] bg-[#c6c9b4] px-2 py-1">
          <button type="button" className="sl-bag" onClick={() => setPencere("degisiklik")}>Değişiklik talebi</button>
          <button type="button" className="sl-bag" onClick={() => setPencere("sorun")}>Sorun bildir{kayitlar.length > 0 && ` (${kayitlar.length} beklemede)`}</button>
        </footer>
      </div>

      <Bildirimler />
      {pencere && (
        <TalepPenceresi
          tur={pencere}
          sira={kayitlar.length + 1}
          kapat={() => setPencere(null)}
          gonder={(metin) => { geriBildirim(metin); setKayitlar((k) => [...k, metin]); }}
        />
      )}
    </div>
  );
}

function Ana({ git }: { git: (s: Sayfa) => void }) {
  return (
    <section className="space-y-2">
      <div className="sl-kutu p-2">
        <h2 className="sl-baslik text-center text-[1.2rem] text-[#0d2c57]">Hoş Geldiniz</h2>
        <p className="text-justify">İşbu sistem, yemekhane hizmetlerinin elektronik ortamda talep edilmesi amacıyla ilgili şartname hükümlerine uygun olarak hazırlanmıştır.</p>
      </div>
      <div className="flex items-start gap-2">
        {/* En belirgin düğme: şartnamede vardı, bağlanacağı modül yazılmadı */}
        <button type="button" data-yanlis="Çalışmayan SİPARİŞ VER düğmesine tıkladı" className="sl-yesil text-[1.15rem]">SİPARİŞ VER</button>
        <ul className="sl-dakt list-disc pl-5 text-[0.66rem]">
          <li>Duyuru: Komisyon kararı (PDF)</li>
          <li>Duyuru: Turnike bakımı</li>
          <li><button type="button" className="underline" onClick={() => git("katalog")}>Gıda Talep İşlemleri modülü</button></li>
        </ul>
      </div>
      <div className="flex gap-1.5">
        {["kofte", "sutlac", "mercimek"].map((id, i) => (
          <button key={id} type="button" data-yanlis="Bağlantısız yemek görseline tıkladı" aria-label={`${urunBul(id).ad} görseli`} className="sl-kutu p-1" style={{ width: ["42%", "24%", "30%"][i], marginTop: [0, 10, 3][i] }}>
            <Tabak id={id} className="max-h-52 w-full" />
          </button>
        ))}
      </div>
    </section>
  );
}

function Uyelik({ hataVer, tamam }: { hataVer: (m: string, n: string) => void; tamam: () => void }) {
  const [ad, setAd] = useState("");
  const [no, setNo] = useState("");
  const [sifre, setSifre] = useState("");
  const [kural, setKural] = useState(1);
  const [deneme, setDeneme] = useState(0);

  const gonder = (e: FormEvent) => {
    e.preventDefault();
    const neden =
      ad.trim().length < 2 ? "Üyelikte adı boş bıraktı"
      : !/^\d{9}$/.test(no) ? "Üyelikte öğrenci no biçimini bilemedi"
      : !sifreGecerli(sifre) ? "Üyelikte şifre kurallarına takıldı"
      : null;
    if (!neden) return tamam();
    setDeneme((n) => n + 1);
    hataVer("Hata: Geçersiz giriş.", neden);
  };

  return (
    <form onSubmit={gonder} autoComplete="off" noValidate>
      <h2 className="sl-dakt mb-1 font-bold">ÜYELİK KAYIT FORMU (FR-03)</h2>
      <p className="mb-2 text-[0.66rem]">Simülasyon: gerçek şifreni yazma. Girilenler kaydedilmez.</p>
      <Alan etiket="Ad soyad" kayma="0">
        {(id) => <input id={id} type="text" value={ad} onChange={(e) => setAd(e.target.value)} className="w-[70%]" />}
      </Alan>
      <Alan etiket="Sicil / Ö. No" kayma="1.6rem">
        {(id) => <input id={id} type="text" inputMode="numeric" value={no} onChange={(e) => setNo(e.target.value)} className="w-[45%]" />}
      </Alan>
      <Alan etiket="Şifre" kayma="0.5rem">
        {(id) => (
          <input
            id={id}
            type="text"
            autoComplete="off"
            spellCheck={false}
            value={sifre}
            aria-describedby="sl-kurallar"
            onChange={(e) => { const s = e.target.value; setSifre(s); setKural((k) => acikKuralSayisi(s, k)); }}
            className="sifre-gizli w-[58%]"
          />
        )}
      </Alan>
      <ul id="sl-kurallar" aria-live="polite" className="mb-2 text-[0.68rem]">
        {SIFRE_KURALLARI.slice(0, kural).map((k) => (
          <li key={k.metin} className={k.gecer(sifre) ? "text-[#4c6b3c] line-through" : "font-bold text-[#8a0000]"}>{k.metin}</li>
        ))}
      </ul>
      {/* Çıkışsız kalmasın: üç başarısız denemeden sonra gizli kural açıklanır */}
      {deneme >= 3 && <p className="sl-dakt mb-2 text-[0.64rem]">Bkz. şartname md. 4.2: Ö. No 9 hanedir (ör. 202612345).</p>}
      <div className="flex justify-end gap-2">
        <button type="reset" data-yanlis="Kaydet yerine Temizle düğmesine tıkladı" className="sl-mavi" onClick={() => { setAd(""); setNo(""); setSifre(""); }}>Temizle</button>
        <button type="submit" className="sl-gri text-[0.7rem]">Kaydet</button>
      </div>
    </form>
  );
}

function Alan({ etiket, kayma, children }: { etiket: string; kayma: string; children: (id: string) => ReactNode }) {
  const id = `sl-${etiket.replace(/\W+/g, "")}`;
  return (
    <div className="mb-1.5" style={{ paddingLeft: kayma }}>
      <label htmlFor={id} className="block text-[0.68rem]">{etiket}:</label>
      {children(id)}
    </div>
  );
}

function TalepPenceresi({ tur, sira, kapat, gonder }: { tur: "degisiklik" | "sorun"; sira: number; kapat: () => void; gonder: (metin: string) => void }) {
  const [metin, setMetin] = useState("");
  const [yanit, setYanit] = useState<string | null>(null);
  const alan = useRef<HTMLTextAreaElement>(null);
  useEffect(() => alan.current?.focus(), []);

  return (
    <div
      role="dialog"
      aria-label={tur === "degisiklik" ? "Değişiklik talebi" : "Sorun bildir"}
      className="absolute inset-x-[6%] bottom-[8%] z-30 border-2 border-[#0d2c57] bg-[#eef1f7] shadow-[5px_5px_0_rgb(0_0_0/.3)]"
      onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); kapat(); } }}
    >
      <p className="sl-ust px-2 py-1 text-[0.75rem]">{tur === "degisiklik" ? "Tasarım Değişiklik Talebi (FR-11)" : "Sorun Bildirim Formu (FR-12)"}</p>
      {yanit ? (
        <div className="p-3">
          <p role="status" className="sl-baslik text-[0.95rem]">{yanit}</p>
          <button type="button" className="sl-gri mt-3" onClick={kapat}>Tamam</button>
        </div>
      ) : (
        <form
          className="p-3"
          onSubmit={(e) => {
            e.preventDefault();
            gonder(metin.trim() || (tur === "degisiklik" ? "Değişiklik talebi" : "Sorun bildirimi"));
            setYanit(tur === "degisiklik" ? DEGISIKLIK_YANITI : `Bildiriminiz SB-${String(sira).padStart(4, "0")} numarasıyla kaydedildi. Bakım aşamasında değerlendirilecektir.`);
          }}
        >
          <label className="block text-[0.72rem]">
            {tur === "degisiklik" ? "Talep edilen değişiklik" : "Karşılaşılan sorun"}
            <textarea ref={alan} rows={2} value={metin} onChange={(e) => setMetin(e.target.value)} className="w-full" />
          </label>
          <div className="mt-1 flex justify-between">
            <button type="submit" className="sl-gri">Gönder</button>
            <button type="button" className="sl-bag" onClick={kapat}>kapat</button>
          </div>
        </form>
      )}
    </div>
  );
}
