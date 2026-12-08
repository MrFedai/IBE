import { useEffect, useRef, useState, type FormEvent } from "react";
import { ChevronLeft } from "lucide-react";
import "./spiral.css";
import { useSite } from "../../olcum/baglam";
import { Tabak } from "../../ortak/Tabak";
import { KATEGORILER, SITE_ADI, URUNLER, kategoriAdi, tl, urunBul, type KategoriId } from "../../veri/menu";
import { Kapi } from "./Kapi";
import { Prototip } from "./Prototip";
import { RiskPaneli } from "./RiskPaneli";
import { Sarmal } from "./Sarmal";
import { OZELLIKLER, ilkProje, type Proje } from "./risk";

type Sayfa = "kategori" | "liste" | "detay" | "sepet" | "bitti";
type Dongu = 1 | 2 | 3;

export function SpiralSite() {
  const { adim, hata } = useSite();
  const [sayfa, setSayfa] = useState<Sayfa>("kategori");
  const [proje, setProje] = useState<Proje>(ilkProje);
  const [gecilen, setGecilen] = useState(0);
  /** Açık kapı ve geçilince gidilecek sayfa */
  const [kapi, setKapi] = useState<{ dongu: Dongu; sonra: () => void } | null>(null);
  const [kategori, setKategori] = useState<KategoriId>("corba");
  const [urunId, setUrunId] = useState("mercimek");
  const [adet, setAdet] = useState(1);
  const urun = urunBul(urunId);

  const kaydirma = useRef<HTMLDivElement>(null);
  useEffect(() => { kaydirma.current?.scrollTo(0, 0); }, [sayfa]);

  /** Her döngü sipariş boyunca bir kez değerlendirilir; geri dönüşte kapı yinelenmez. */
  const kapidanGec = (dongu: Dongu, sonra: () => void) => (gecilen >= dongu ? sonra() : setKapi({ dongu, sonra }));

  const kategoriSec = (k: KategoriId) => {
    setKategori(k);
    adim(2);
    kapidanGec(1, () => setSayfa("liste"));
  };

  const geri: Partial<Record<Sayfa, Sayfa>> = { liste: "kategori", detay: "liste", sepet: "detay" };

  return (
    <div className="sp relative h-full overflow-hidden">
      <div ref={kaydirma} inert={kapi !== null} className="h-full overflow-y-auto">
        <header className="border-b border-[var(--sp-cizgi)] bg-[var(--sp-kagit)] px-4 py-2.5 @4xl:px-8">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-[0.98rem] font-bold leading-tight">{SITE_ADI}</p>
            <p className="shrink-0 text-[0.74rem] text-[var(--sp-vurgu)]">{gecilen === 3 ? "Üç döngü tamamlandı" : `Prototip ${gecilen + 1} · Döngü ${gecilen + 1}/3`}</p>
          </div>
          <div className="mt-2 @4xl:hidden"><RiskPaneli proje={proje} /></div>
        </header>

        <div className="@4xl:grid @4xl:grid-cols-[1fr_22rem] @4xl:gap-8 @4xl:p-8">
          <main className="p-4 @4xl:p-0">
            {geri[sayfa] && (
              <button type="button" className="mb-2 flex items-center gap-1 text-[0.8rem] font-semibold text-[var(--sp-vurgu)]" onClick={() => setSayfa(geri[sayfa]!)}>
                <ChevronLeft aria-hidden className="size-4" />Geri
              </button>
            )}

            {sayfa === "kategori" && (
              <section>
                <h2 className="text-[1.1rem] font-bold">Yemek kategorisi seç</h2>
                <p className="mb-3 text-[0.8rem] text-[var(--sp-soluk)]">Seçimden sonra ilk değerlendirme kapısı açılır.</p>
                <ul className="grid grid-cols-2 gap-2 @4xl:grid-cols-3">
                  {KATEGORILER.map((k) => {
                    const urunler = URUNLER.filter((u) => u.kategori === k.id);
                    return (
                      <li key={k.id}>
                        <button type="button" className="sp-kart flex w-full items-center gap-2 p-2.5 text-left hover:border-[var(--sp-vurgu)]" onClick={() => kategoriSec(k.id)}>
                          <Tabak id={urunler[0].id} className="size-12 shrink-0 @4xl:size-16" />
                          <span><b className="block text-[0.88rem] leading-tight">{k.ad}</b><span className="text-[0.74rem] text-[var(--sp-soluk)]">{urunler.length} ürün</span></span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <Sarmal tur={gecilen} className="mx-auto mt-5 w-[62%] @4xl:hidden" />
              </section>
            )}

            {sayfa === "liste" && (
              <section>
                <h2 className="mb-3 text-[1.1rem] font-bold">{kategoriAdi(kategori)}</h2>
                <ul className="grid gap-2 @4xl:grid-cols-2">
                  {URUNLER.filter((u) => u.kategori === kategori).map((u) => (
                    <li key={u.id} className="sp-kart flex items-center gap-3 p-2.5">
                      <Tabak id={u.id} className="size-14 shrink-0" />
                      <span className="min-w-0 flex-1"><b className="block text-[0.9rem]">{u.ad}</b><span className="font-mono text-[0.8rem]">{tl(u.fiyat)}</span></span>
                      <button type="button" className="sp-ikincil !px-3 !py-1.5" aria-label={`${u.ad} detayı`} onClick={() => { setUrunId(u.id); adim(3); adim(4); setSayfa("detay"); }}>Detay</button>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {sayfa === "detay" && (
              <section>
                <div className="flex items-center gap-4">
                  <Tabak id={urun.id} className="size-28 shrink-0 @4xl:size-44" />
                  <div>
                    <h2 className="text-[1.15rem] font-bold">{urun.ad}</h2>
                    <p className="font-mono text-[1.05rem]">{tl(urun.fiyat)}</p>
                    <p className="mt-1 text-[0.82rem] text-[var(--sp-soluk)]">{urun.aciklama}</p>
                  </div>
                </div>
                <dl className="sp-kart mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 p-3 text-[0.82rem]">
                  {[["Porsiyon", urun.porsiyon], ["Enerji", `${urun.kalori} kcal`], ["Hazırlama", `${urun.sureDk} dk`], ["Alerjen", urun.alerjen]].map(([k, v]) => (
                    <div key={k}><dt className="text-[0.72rem] text-[var(--sp-soluk)]">{k}</dt><dd className="font-semibold">{v}</dd></div>
                  ))}
                </dl>
                <button type="button" className="sp-dugme mt-3 w-full @4xl:w-auto" onClick={() => { adim(5); kapidanGec(2, () => setSayfa("sepet")); }}>Sepete ekle</button>
              </section>
            )}

            {sayfa === "sepet" && (
              <Sepet
                ad={urun.ad}
                fiyat={urun.fiyat}
                adet={adet}
                setAdet={setAdet}
                hata={hata}
                tamam={() => kapidanGec(3, () => { adim(6); setSayfa("bitti"); })}
              />
            )}

            {sayfa === "bitti" && (
              <section>
                <h2 className="text-[1.15rem] font-bold">Siparişin alındı</h2>
                <p className="text-[0.85rem]">{adet} × {urun.ad}, {tl(urun.fiyat * adet)}. Yaklaşık {urun.sureDk} dakika.</p>
                <div className="mt-3 space-y-2">
                  {OZELLIKLER.map((o) => {
                    const s = proje.kararlar[o.id];
                    return (
                      <div key={o.id} className="sp-kart p-3">
                        <p className="mb-2 text-[0.78rem] font-semibold text-[var(--sp-soluk)]">{o.ad}</p>
                        {s && s !== "ertele" ? <Prototip id={o.id} secenek={s} urunAdi={urun.ad} /> : <p className="text-[0.8rem]">Bu sürümde yok, ertelendi.</p>}
                      </div>
                    );
                  })}
                </div>
                <button type="button" className="sp-ikincil mt-3" onClick={() => setSayfa("kategori")}>Yeni sipariş</button>
              </section>
            )}
          </main>

          <aside className="sp-kart hidden self-start p-5 @4xl:block">
            <h2 className="mb-3 font-bold">Risk yönetimi</h2>
            <Sarmal tur={gecilen} className="mx-auto mb-4 w-[78%]" />
            <RiskPaneli proje={proje} liste />
          </aside>
        </div>
      </div>

      {kapi && (
        <Kapi
          key={kapi.dongu}
          dongu={kapi.dongu}
          proje={proje}
          urunAdi={kapi.dongu === 1 ? "Siparişin" : urun.ad}
          projeyiGuncelle={setProje}
          git={() => { setGecilen(kapi.dongu); setKapi(null); kapi.sonra(); }}
        />
      )}
    </div>
  );
}

function Sepet({ ad, fiyat, adet, setAdet, hata, tamam }: {
  ad: string; fiyat: number; adet: number; setAdet: (n: number) => void; hata: (n: string) => void; tamam: () => void;
}) {
  const [f, setF] = useState({ ad: "", no: "", sifre: "" });
  const [hatalar, setHatalar] = useState<Partial<Record<keyof typeof f, string>>>({});

  const gonder = (e: FormEvent) => {
    e.preventDefault();
    const h: typeof hatalar = {};
    if (f.ad.trim().length < 2) h.ad = "Adını yaz.";
    if (!/^\d{9}$/.test(f.no)) h.no = "Öğrenci numarası 9 rakam olmalı.";
    if (f.sifre.length < 8) h.sifre = "Şifre en az 8 karakter olmalı.";
    setHatalar(h);
    const adlar = Object.values(h);
    if (adlar.length) hata(`Üyelik formu: ${adlar.join(" ")}`);
    else tamam();
  };

  const alan = (k: keyof typeof f, etiket: string, ipucu: string, ek?: object) => (
    <div>
      <label htmlFor={`sp-${k}`} className="text-[0.8rem] font-semibold">{etiket}</label>
      <input id={`sp-${k}`} type="text" autoComplete="off" className={`sp-girdi ${k === "sifre" ? "sifre-gizli" : ""}`} value={f[k]} aria-invalid={!!hatalar[k]} aria-describedby={`sp-${k}-ipucu`} onChange={(e) => setF({ ...f, [k]: e.target.value })} {...ek} />
      <p id={`sp-${k}-ipucu`} className={`text-[0.72rem] ${hatalar[k] ? "font-semibold text-[var(--sp-yuksek)]" : "text-[var(--sp-soluk)]"}`}>{hatalar[k] ?? ipucu}</p>
    </div>
  );

  return (
    <form onSubmit={gonder} noValidate autoComplete="off">
      <h2 className="mb-2 text-[1.1rem] font-bold">Sepet ve üyelik</h2>
      <div className="sp-kart mb-3 flex items-center justify-between gap-3 p-3">
        <b>{ad}</b>
        <label className="flex items-center gap-2 text-[0.8rem]">
          Adet
          <select className="sp-girdi !w-auto !py-1" value={adet} onChange={(e) => setAdet(Number(e.target.value))}>{[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}</select>
        </label>
        <span className="font-mono font-bold">{tl(fiyat * adet)}</span>
      </div>
      <div className="space-y-2.5">
        {alan("ad", "Ad soyad", "Teslimde sorulur.")}
        {alan("no", "Öğrenci numarası", "9 rakam, ör. 202612345", { inputMode: "numeric" })}
        {alan("sifre", "Şifre", "En az 8 karakter. Simülasyon: gerçek şifreni yazma, kaydedilmez.", { spellCheck: false })}
      </div>
      <button type="submit" className="sp-dugme mt-3 w-full">Siparişi tamamla</button>
    </form>
  );
}
