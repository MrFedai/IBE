import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import "./selale.css";
import { useSite } from "../../olcum/baglam";
import { Tabak } from "../../ortak/Tabak";
import { KATEGORILER, SITE_ADI, URUNLER, kategoriAdi, tl, urunBul, type KategoriId } from "../../veri/menu";
import { SIFRE_KURALLARI, sifreGecerli } from "./sifre";

type Sayfa = "ana" | "kurumsal" | "mevzuat" | "katalog" | "liste" | "kunye" | "sepet" | "uyelik" | "onay" | "bitti";

/** Menünün göreve götürmeyen sayfaları: çalışır, ama kullanıcının işine değil kuruma göre düzenlenmiştir. */
const BILGI = {
  kurumsal: { ad: "Kurumsal", metin: "Yemekhane hizmetleri, ilgili daire başkanlığı bünyesinde yürütülmektedir. Hizmet talepleri Gıda Talep İşlemleri modülünden alınır." },
  mevzuat: { ad: "Mevzuat", metin: "İşbu sistem, Yemekhane Hizmetleri Yönergesi ve eki YHS-2019/114 sayılı şartname hükümlerine göre işletilir." },
} as const;

const DEGISIKLIK_YANITI = "Bu tasarım başlangıçta onaylanmıştır. Değişiklik talebi yeni bir geliştirme süreci gerektirir.";

/** Hizmet kodu sırasıyla: şartnamedeki düzen. Yemek kategorileri öteki hizmetlerin arasında kalır. */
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
  const [pencere, setPencere] = useState<null | "degisiklik" | "sorun">(null);
  const [kayitlar, setKayitlar] = useState<string[]>([]);

  const [katalogSecim, setKatalogSecim] = useState(KATALOG[0]!.deger); // liste ilk satırı seçili gösterir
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
    setKatalogSecim(KATALOG[0]!.deger); setKatalogOnay(""); setUrunSecim(""); setOkudum(false); setAdet(0); setIslenenAdet(0);
    git("ana");
  };

  const kategori = KATEGORILER.find((k) => k.id === katalogOnay)?.id as KategoriId | undefined;
  const urun = urunSecim ? urunBul(urunSecim) : null;
  return (
    <div className="sl relative h-full overflow-hidden">
      <div ref={kaydirma} className="flex h-full flex-col overflow-y-auto">
        <header className="sl-ust px-4 py-3">
          <p className="text-[1.15rem] leading-tight font-bold">{SITE_ADI}</p>
          <p className="text-[0.8rem]">Sürüm 1.0 | Onaylı tasarım | Evrak: YHS-2019/114</p>
        </header>
        <nav aria-label="Ana menü" className="sl-menu flex flex-wrap">
          <button type="button" onClick={basaDon}>Giriş</button>
          <button type="button" data-yanlis="Kurumsal menüsüne tıkladı" onClick={() => git("kurumsal")}>Kurumsal</button>
          <button type="button" onClick={() => git("katalog")}>Gıda Talep İşlemleri</button>
          <button type="button" data-yanlis="Mevzuat menüsüne tıkladı" onClick={() => git("mevzuat")}>Mevzuat</button>
        </nav>
        {uyari && (
          <p role="alert" className="sticky top-0 z-10 border-y border-[#a11] bg-[#ffe3e3] px-4 py-2 font-bold text-[#8a0000]">{uyari}</p>
        )}

        <main className="mx-auto w-full max-w-[52rem] flex-1 p-4">
          {sayfa === "ana" && <Ana git={git} />}

          {(sayfa === "kurumsal" || sayfa === "mevzuat") && (
            <section>
              <h2>{BILGI[sayfa].ad}</h2>
              <p>{BILGI[sayfa].metin}</p>
            </section>
          )}

          {sayfa === "katalog" && (
            <section>
              <h2>Hizmet Kataloğu</h2>
              <p className="mb-3">Talep edilecek hizmet kalemi listeden işaretlenerek onaylanmalı, akabinde listeleme yapılmalıdır.</p>
              <label className="block" htmlFor="sl-katalog">Hizmet kalemi:</label>
              <select id="sl-katalog" size={KATALOG.length} value={katalogSecim} onChange={(e) => setKatalogSecim(e.target.value)} className="w-full">
                {KATALOG.map((k) => <option key={k.deger} value={k.deger}>{k.ad}</option>)}
              </select>
              <p className="mt-2">Onaylanan: {KATALOG.find((k) => k.deger === katalogOnay)?.ad ?? "(yok)"}</p>
              <div className="sl-islem">
                <button type="button" className="sl-dugme" onClick={() => { setKatalogOnay(katalogSecim); setUyari(null); }}>Seçimi onayla</button>
                <button
                  type="button"
                  className="sl-dugme sl-ana"
                  onClick={() => {
                    if (!katalogOnay) return hataVer("Hata: Listeleme yapılamadı.", "Kategoriyi onaylamadan listelemeye çalıştı");
                    if (!kategori) return hataVer("Hata: Kayıt bulunamadı.", "Yemekle ilgisi olmayan hizmeti seçti");
                    setUrunSecim("");
                    adim(2);
                    git("liste");
                  }}
                >
                  Listele
                </button>
              </div>
            </section>
          )}

          {sayfa === "liste" && kategori && (
            <section>
              <h2>Ürün Listesi: {kategoriAdi(kategori)}</h2>
              <fieldset className="grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-2">
                <legend className="sr-only">Ürün seçimi</legend>
                {URUNLER.filter((u) => u.kategori === kategori).map((u) => (
                  <label key={u.id} className="sl-kutu block p-2">
                    <Tabak id={u.id} className="mx-auto h-20" />
                    <span className="mt-1 flex items-baseline gap-1.5">
                      <input type="radio" name="sl-urun" value={u.id} checked={urunSecim === u.id} onChange={() => setUrunSecim(u.id)} />
                      <span className="flex-1 font-bold">{u.ad}</span>
                    </span>
                    <span className="block">{tl(u.fiyat)}</span>
                  </label>
                ))}
              </fieldset>
              <div className="sl-islem">
                <button
                  type="button"
                  className="sl-dugme sl-ana"
                  onClick={() => {
                    if (!urunSecim) return hataVer("Hata: Parametre eksik.", "Ürün işaretlemeden ilerlemeye çalıştı");
                    setOkudum(false);
                    adim(3);
                    git("kunye");
                  }}
                >
                  İleri
                </button>
              </div>
            </section>
          )}

          {sayfa === "kunye" && urun && (
            <section>
              <h2>Ürün Künyesi</h2>
              <div className="flex flex-wrap items-start gap-4">
                <table className="sl-kutu min-w-[14rem] flex-1 border-collapse [&_td]:border [&_td]:border-[#b9c0cc] [&_td]:px-2 [&_td]:py-1">
                  <tbody>
                    <tr><td>Kalem adı</td><td className="font-bold">{urun.ad}</td></tr>
                    <tr><td>Birim bedel</td><td>{tl(urun.fiyat)}</td></tr>
                    <tr><td>Enerji</td><td>{urun.kalori} kcal</td></tr>
                    <tr><td>Porsiyon</td><td>{urun.porsiyon}</td></tr>
                    <tr><td>Hazırlama</td><td>{urun.sureDk} dk</td></tr>
                    <tr><td>Alerjen</td><td>{urun.alerjen}</td></tr>
                  </tbody>
                </table>
                <Tabak id={urun.id} className="h-32" />
              </div>
              <p className="my-3">{urun.aciklama}</p>
              <label className="block">
                <input type="checkbox" checked={okudum} onChange={(e) => { setOkudum(e.target.checked); if (e.target.checked) adim(4); }} /> Ürün künyesini okudum, inceledim.
              </label>
              <div className="sl-islem">
                <button type="button" className="sl-dugme" onClick={basaDon}>Vazgeç</button>
                <button
                  type="button"
                  className="sl-dugme sl-ana"
                  onClick={() => {
                    if (!okudum) return hataVer("Hata: Ön koşul sağlanmadı.", "Künye onayını işaretlemeden sepete eklemeye çalıştı");
                    setAdet(0); setIslenenAdet(0);
                    adim(5);
                    git("sepet");
                  }}
                >
                  Talep sepetine aktar
                </button>
              </div>
            </section>
          )}

          {sayfa === "sepet" && urun && (
            <section>
              <h2>Talep Sepeti</h2>
              <div className="sl-kutu flex flex-wrap items-center gap-3 p-3">
                <span className="flex-1 font-bold">{urun.ad}</span>
                <label>
                  Adet <input type="number" min={0} max={9} value={adet} onChange={(e) => setAdet(Math.max(0, Math.min(9, Number(e.target.value) || 0)))} className="w-14" />
                </label>
                <span>{tl(urun.fiyat * islenenAdet)}</span>
              </div>
              <div className="sl-islem">
                <button type="button" className="sl-dugme" onClick={() => { setIslenenAdet(adet); setUyari(null); }}>Sepeti güncelle</button>
                <button
                  type="button"
                  className="sl-dugme sl-ana"
                  onClick={() => {
                    if (islenenAdet < 1 || islenenAdet !== adet) return hataVer("Hata: Sepet tutarsız.", "Adedi girip sepeti güncellemeden devam etmeye çalıştı");
                    git("uyelik");
                  }}
                >
                  Devam
                </button>
              </div>
            </section>
          )}

          {sayfa === "uyelik" && <Uyelik hataVer={hataVer} tamam={() => git("onay")} />}

          {sayfa === "onay" && urun && (
            <section>
              <h2>Talep Onay Formu</h2>
              <p className="sl-kutu p-3">{urun.ad} x {islenenAdet} = {tl(urun.fiyat * islenenAdet)}</p>
              <p className="mt-3 font-bold">Talebin işleme alınmasını onaylıyor musunuz?</p>
              <div className="sl-islem">
                <button type="button" className="sl-dugme" onClick={() => git("sepet")}>Sepete dön</button>
                <button type="button" className="sl-dugme sl-ana" onClick={() => { adim(6); git("bitti"); }}>Onayla</button>
              </div>
            </section>
          )}

          {sayfa === "bitti" && urun && (
            <section className="sl-kutu p-4 text-center">
              <h2>Talebiniz kayda alınmıştır.</h2>
              <p>Evrak no: YHS-{urun.id.length}{urun.fiyat}/01</p>
              <p className="mb-3">{urun.ad}, {tl(urun.fiyat * islenenAdet)}</p>
              <button type="button" className="sl-dugme" onClick={basaDon}>Giriş sayfası</button>
            </section>
          )}
        </main>

        <footer className="flex flex-wrap justify-between gap-2 border-t border-[#b9c0cc] bg-[#e3e7ee] px-4 py-1.5">
          <button type="button" className="sl-bag" onClick={() => setPencere("degisiklik")}>Değişiklik talebi</button>
          <button type="button" className="sl-bag" onClick={() => setPencere("sorun")}>Sorun bildir{kayitlar.length > 0 && ` (${kayitlar.length} beklemede)`}</button>
        </footer>
      </div>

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
    <section>
      <h2>Hoş Geldiniz</h2>
      <p className="mb-3">İşbu sistem, yemekhane hizmetlerinin elektronik ortamda talep edilmesi amacıyla ilgili şartname hükümlerine uygun olarak hazırlanmıştır.</p>
      <button type="button" className="sl-dugme sl-ana" onClick={() => git("katalog")}>Gıda Talep İşlemleri modülü</button>
      <div className="my-4 grid grid-cols-3 gap-2">
        {["kofte", "sutlac", "mercimek"].map((id) => <div key={id} className="sl-kutu p-2"><Tabak id={id} className="mx-auto h-24 max-w-full" /></div>)}
      </div>
      <h3>Duyurular</h3>
      <ul className="list-disc pl-5">
        <li>Yemekhane Hizmetleri Yönergesi güncellenmiştir.</li>
        <li>Turnike bakımı hafta sonu yapılacaktır.</li>
      </ul>
    </section>
  );
}

function Uyelik({ hataVer, tamam }: { hataVer: (m: string, n: string) => void; tamam: () => void }) {
  const [ad, setAd] = useState("");
  const [no, setNo] = useState("");
  const [sifre, setSifre] = useState("");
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
      <h2>Üyelik Kayıt Formu (FR-03)</h2>
      <p className="mb-3">Simülasyon: gerçek şifreni yazma. Girilenler kaydedilmez.</p>
      <Alan etiket="Ad soyad">
        {(id) => <input id={id} type="text" value={ad} onChange={(e) => setAd(e.target.value)} className="w-full" />}
      </Alan>
      <Alan etiket="Sicil / Ö. No">
        {(id) => <input id={id} type="text" inputMode="numeric" value={no} onChange={(e) => setNo(e.target.value)} className="w-full" />}
      </Alan>
      <Alan etiket="Şifre">
        {(id) => (
          <input
            id={id}
            type="text"
            autoComplete="off"
            spellCheck={false}
            value={sifre}
            aria-describedby="sl-kurallar"
            onChange={(e) => setSifre(e.target.value)}
            className="sifre-gizli w-full"
          />
        )}
      </Alan>
      <ul id="sl-kurallar" className="mb-2 list-disc pl-5">
        {SIFRE_KURALLARI.map((k) => <li key={k.metin}>{k.metin}</li>)}
      </ul>
      {/* Çıkışsız kalmasın: üç başarısız denemeden sonra gizli kural açıklanır */}
      {deneme >= 3 && <p className="mb-2">Bkz. şartname md. 4.2: Ö. No 9 hanedir (ör. 202612345).</p>}
      <div className="sl-islem">
        <button type="reset" className="sl-dugme" onClick={() => { setAd(""); setNo(""); setSifre(""); }}>Temizle</button>
        <button type="submit" className="sl-dugme sl-ana">Kaydet</button>
      </div>
    </form>
  );
}

function Alan({ etiket, children }: { etiket: string; children: (id: string) => ReactNode }) {
  const id = `sl-${etiket.replace(/\W+/g, "")}`;
  return (
    <div className="mb-2.5">
      <label htmlFor={id} className="block">{etiket}:</label>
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
      className="absolute inset-x-[6%] bottom-[8%] z-30 border-2 border-[#0d2c57] bg-[#eef1f7] "
      onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); kapat(); } }}
    >
      <p className="sl-ust px-3 py-1.5 font-bold">{tur === "degisiklik" ? "Tasarım Değişiklik Talebi (FR-11)" : "Sorun Bildirim Formu (FR-12)"}</p>
      {yanit ? (
        <div className="p-3">
          <p role="status" className="font-bold">{yanit}</p>
          <button type="button" className="sl-dugme mt-3" onClick={kapat}>Tamam</button>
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
          <label className="block">
            {tur === "degisiklik" ? "Talep edilen değişiklik" : "Karşılaşılan sorun"}
            <textarea ref={alan} rows={2} value={metin} onChange={(e) => setMetin(e.target.value)} className="w-full" />
          </label>
          <div className="sl-islem">
            <button type="button" className="sl-dugme" onClick={kapat}>Kapat</button>
            <button type="submit" className="sl-dugme sl-ana">Gönder</button>
          </div>
        </form>
      )}
    </div>
  );
}
