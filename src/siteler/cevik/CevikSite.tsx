import { useEffect, useRef, useState } from "react";
import { Check, MessageSquareText, Moon, SlidersHorizontal, Sun } from "lucide-react";
import "./cevik.css";
import { useSite } from "../../olcum/baglam";
import { Tabak } from "../../ortak/Tabak";
import { SITE_ADI, tl, type KategoriId, type Urun } from "../../veri/menu";
import { AdetSecici, DetayEkrani, GeriDugmesi, MenuEkrani, SiparisFormu, type Uye } from "./Ekranlar";
import { GeriBildirimLevhasi, SurumLevhasi, TercihLevhasi, cvNitelik } from "./Paneller";
import { DONGU, ILK_AYAR, ILK_SURUM, type Surum } from "./ayar";

type Sayfa = "menu" | "detay" | "sepet" | "bitti";

export function CevikSite() {
  const { adim, hata, geriBildirim } = useSite();
  const [ayar, setAyar] = useState(ILK_AYAR);
  const [surumler, setSurumler] = useState<Surum[]>([ILK_SURUM]);
  /** Kullanılan sürümün sırası; eski sürüme dönülünce sonuncu değildir */
  const [surumNo, setSurumNo] = useState(0);
  const [levha, setLevha] = useState<null | "geri" | "surum" | "tercih">(null);
  /** Döngüdeki yer (0–4), DONGU dizisinin sırası */
  const [asama, setAsama] = useState(0);

  const [sayfa, setSayfa] = useState<Sayfa>("menu");
  const [kategori, setKategori] = useState<KategoriId | null>(null);
  const [urun, setUrun] = useState<Urun | null>(null);
  const [adet, setAdet] = useState(1);
  const [uye, setUye] = useState<Uye | null>(null);

  const kaydirma = useRef<HTMLDivElement>(null);
  useEffect(() => { kaydirma.current?.scrollTo(0, 0); }, [sayfa]);

  const testte = () => setAsama((a) => (a === 0 ? 1 : a));
  const kategoriSec = (k: KategoriId | null) => { setKategori(k); if (k) adim(2); testte(); };
  const urunAc = (u: Urun) => { setUrun(u); setAdet(1); adim(2); adim(3); adim(4); setSayfa("detay"); testte(); };
  const menuyeDon = () => { setKategori(null); setSayfa("menu"); };
  const kapat = () => { setLevha(null); setAsama(surumler.length > 1 ? 4 : 1); };

  const form = urun && (
    <SiparisFormu uye={uye} tutar={urun.fiyat * adet} hata={hata} tamam={(u) => { setUye(u); adim(5); adim(6); setSayfa("bitti"); }} />
  );

  return (
    <div className="cv relative flex h-full flex-col overflow-hidden" {...cvNitelik(ayar)}>
      <div inert={levha !== null} className="flex min-h-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-2 px-4 py-2.5 @4xl:px-10">
          <button type="button" className="text-left text-[1.02em] font-bold leading-tight tracking-tight" onClick={menuyeDon}>{SITE_ADI}</button>
          <div className="flex shrink-0 gap-1">
            <button type="button" aria-label={ayar.tema === "acik" ? "Koyu temaya geç" : "Açık temaya geç"} className="grid size-11 place-items-center rounded-xl hover:bg-[var(--cv-yuzey)]" onClick={() => setAyar({ ...ayar, tema: ayar.tema === "acik" ? "koyu" : "acik" })}>
              {ayar.tema === "acik" ? <Moon aria-hidden className="size-5" /> : <Sun aria-hidden className="size-5" />}
            </button>
            <button type="button" aria-label="Tercihler" className="grid size-11 place-items-center rounded-xl hover:bg-[var(--cv-yuzey)]" onClick={() => setLevha("tercih")}><SlidersHorizontal aria-hidden className="size-5" /></button>
          </div>
        </header>

        <div ref={kaydirma} className="min-h-0 flex-1 overflow-y-auto px-4 pb-6 pt-2 @4xl:px-10">
          {sayfa === "menu" && <MenuEkrani ayar={ayar} kategori={kategori} kategoriSec={kategoriSec} urunAc={urunAc} />}
          {sayfa === "detay" && urun && (
            <DetayEkrani ayar={ayar} urun={urun} adet={adet} setAdet={setAdet} geri={() => setSayfa("menu")} sepeteEkle={() => { adim(5); setSayfa("sepet"); }} siparisFormu={form} />
          )}
          {sayfa === "sepet" && urun && (
            <div className="mx-auto max-w-xl">
              <GeriDugmesi onClick={() => setSayfa("detay")}>{urun.ad}</GeriDugmesi>
              <h2 className="mb-3 text-[1.5em] font-bold tracking-tight">Sepetin</h2>
              <div className="mb-4 flex items-center gap-3 rounded-2xl bg-[var(--cv-yuzey)] p-3">
                <Tabak id={urun.id} className="size-16 shrink-0" />
                <span className="min-w-0 flex-1"><b className="block font-semibold">{urun.ad}</b><span className="font-mono text-[var(--cv-soluk)]">{tl(urun.fiyat * adet)}</span></span>
                <AdetSecici adet={adet} setAdet={setAdet} />
              </div>
              {form}
            </div>
          )}
          {sayfa === "bitti" && urun && uye && (
            <div className="mx-auto max-w-xl pt-4 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-[var(--cv-ana)] text-[var(--cv-ana-ust)]"><Check aria-hidden className="size-7" /></span>
              <h2 className="mt-3 text-[1.5em] font-bold tracking-tight">Afiyet olsun {uye.ad.split(" ")[0]}</h2>
              <p className="mt-1">{adet} × {urun.ad}, {tl(urun.fiyat * adet)}</p>
              <p className="text-[var(--cv-soluk)]">Yaklaşık {urun.sureDk} dakika sonra bankodan alabilirsin.</p>
              <button type="button" className="cv-sade mt-5" onClick={menuyeDon}>Yeni sipariş</button>
            </div>
          )}
        </div>

        <footer className="flex items-center gap-3 border-t border-[var(--cv-cizgi)] px-4 py-2 @4xl:px-10">
          <button type="button" className="min-w-0 flex-1 text-left text-[0.86em]" onClick={() => setLevha("surum")} aria-label={`Sürüm ${surumNo + 1}, ${DONGU[asama]}. Sürümleri aç`}>
            <span className="mb-1 flex gap-1" aria-hidden>
              {DONGU.map((ad, i) => <span key={ad} className="h-1 max-w-10 flex-1 rounded-full" style={{ background: i <= asama ? "var(--cv-ana)" : "var(--cv-cizgi)" }} />)}
            </span>
            <span className="block truncate"><b className="font-semibold">Sürüm {surumNo + 1}</b> · {asama + 1}. {DONGU[asama]}</span>
          </button>
          <button type="button" className="cv-sade flex shrink-0 items-center gap-2" onClick={() => { setAsama(2); setLevha("geri"); }}>
            <MessageSquareText aria-hidden className="size-4" />Geri bildirim
          </button>
        </footer>
      </div>

      {levha === "geri" && (
        <GeriBildirimLevhasi
          ayar={ayar}
          kapat={kapat}
          gonderildi={(s) => { geriBildirim(s.metin); setAsama(3); }}
          kabul={(s, yeni) => {
            setSurumler((l) => [...l, { once: ayar, ayar: yeni, neden: s.metin, degisen: s.degisen, ekran: s.ekran }]);
            setSurumNo(surumler.length);
            setAyar(yeni);
            if (s.id === "menu") setKategori(null);
            setAsama(4);
            setLevha(null);
          }}
        />
      )}
      {levha === "surum" && <SurumLevhasi surumler={surumler} kullanilan={surumNo} kapat={() => setLevha(null)} don={(i) => { setSurumNo(i); setAyar(surumler[i].ayar); setLevha(null); }} />}
      {levha === "tercih" && <TercihLevhasi ayar={ayar} degistir={setAyar} kapat={() => setLevha(null)} />}
    </div>
  );
}
