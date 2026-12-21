import { sureYaz } from "../olcum/durum";
import { useEffect, useRef, useState } from "react";
import { BOLGE_ADI, TUM_BOLGELER, sapmaBuyuk, yogunluk, type Bolge, type Paylar } from "./hesap";
import { sahneleri, type BakisKaydi, type Sahne } from "./kayit";

const yuzde = (n: number) => `%${Math.round(n * 100)}`;
/** Tek renk, açıktan koyuya; seyrek bakış saydam kalır */
const ACIK = [255, 170, 90], KOYU = [190, 30, 10];

/** Bölge payları: çoktan aza, sonra "Bölge dışı", en sonda olmayan bölgeler. `kisi` verilirse ortalamadır ve her bölgeyi kaç kişinin gördüğü yazar. */
export function PayTablosu({ paylar, baslik, kisi }: { paylar: Paylar; baslik: string; kisi?: Record<Bolge, number> }) {
  const sira = (b: Bolge) => (paylar[b] === null ? -2 : b === "dis" ? -1 : paylar[b]);
  const enCok = Math.max(...Object.values(paylar).map((p) => p ?? 0));
  return (
    <table className="w-full text-[0.9rem]" data-test="bakis-tablosu">
      <caption className="pb-1 text-left font-semibold s18">{baslik}</caption>
      <thead className="sr-only"><tr><th>Bölge</th><th>Grafik</th><th>Pay</th>{kisi && <th>Kişi</th>}</tr></thead>
      <tbody>
        {[...TUM_BOLGELER].sort((a, b) => sira(b) - sira(a)).map((b) => (
          <tr key={b} className={sira(b) < 0 ? "text-muted" : ""}>
            <th scope="row" className="whitespace-nowrap py-0.5 pr-3 text-left font-normal">{BOLGE_ADI[b]}</th>
            {paylar[b] === null ? <td colSpan={2} className="py-0.5 text-right">{kisi ? "Ölçülmedi" : "Bu sitede yok"}</td> : (
              <>
                <td className="w-full py-0.5"><div aria-hidden className={`h-3 min-w-px rounded-r-[4px] ${b === "dis" ? "bg-line2" : "bg-primary"}`} style={{ width: `${(paylar[b] / enCok) * 100}%` }} /></td>
                <td className="py-0.5 pl-3 text-right tabular-nums font-semibold s18">{yuzde(paylar[b])}</td>
              </>
            )}
            {kisi && <td className="whitespace-nowrap py-0.5 pl-3 text-right text-muted s12">{kisi[b]} kişi</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Ölçümün ne kadar güvenilir olduğu, sonucun yanında */
export function OlcumNotu({ kayit }: { kayit: BakisKaydi }) {
  return (
    <p className="text-[0.9rem]" data-test="olcum-notu">
      <span className={`font-semibold s18 ${sapmaBuyuk(kayit.sapma, innerWidth) ? "text-warn" : ""}`}>{kayit.sapma === null ? "Sapma ölçülmedi." : `Sapma ortalama ${Math.round(kayit.sapma)} piksel.`}</span>{" "}
      <span className="text-muted">
        Bundan yakın bölgeler birbirine karışabilir. Bakış, sürenin {yuzde(kayit.yakalanan)} kadarında yakalandı
        {typeof kayit.bakisMs === "number" && typeof kayit.testMs === "number" ? ` (izlenen süre ${sureYaz(kayit.bakisMs)}, test ${sureYaz(kayit.testMs)}).` : "; izlenen süre bu kayıtta ölçülmedi."}
        {kayit.pencereDegisti && " Pencere boyutu ayardan sonra değişti; yerler kaymış olabilir."}
      </span>
    </p>
  );
}

export function IsiHaritasi({ kayit }: { kayit: BakisKaydi }) {
  const sahneler = sahneleri(kayit.id);
  const [no, setNo] = useState(0);
  const sahne = sahneler[no] ?? sahneler[0];
  if (!sahne) return null;
  // Aynı bölüm kaydırılınca ayrı kare alınır; adları ayırt edilsin.
  const ad = (s: Sahne, i: number) => { const k = sahneler.slice(0, i).filter((o) => o.ad === s.ad).length; return k ? `${s.ad} ${k + 1}` : s.ad; };
  return (
    <section aria-label="Isı haritası" className="flex min-w-0 flex-col gap-2" data-test="isi-haritasi">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="group" aria-label="Bölüm" className="flex flex-wrap gap-1.5">
          {sahneler.map((s, i) => (
            <button key={i} type="button" aria-pressed={s === sahne} onClick={() => setNo(i)} className={`dgm ${s === sahne ? "!border-primary-ink !bg-primary-soft font-semibold" : ""}`}>{ad(s, i)}</button>
          ))}
        </div>
        <p className="flex items-center gap-2 text-[0.85rem] text-muted">Az bakıldı<span aria-hidden className="h-3 w-24 rounded-[4px]" style={{ background: `linear-gradient(90deg, rgb(${ACIK}), rgb(${KOYU}))` }} />Çok bakıldı</p>
      </div>
      <Harita sahne={sahne} yayilim={Math.min(250, Math.max(50, kayit.sapma ?? 100))} etiket={`${kayit.ad}, ${ad(sahne, sahneler.indexOf(sahne))}: ekran karesi üstünde bakış yoğunluğu. Sayılar bölge tablosunda.`} />
    </section>
  );
}

function Harita({ sahne, yayilim, etiket }: { sahne: Sahne; yayilim: number; etiket: string }) {
  const tuval = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const t = tuval.current!;
    const { kare, en, boy, noktalar } = sahne;
    t.width = kare.width;
    t.height = kare.height;
    const c = t.getContext("2d")!;
    c.drawImage(kare, 0, 0);
    const { g, y, izgara } = yogunluk(noktalar, en, boy, yayilim);
    const leke = new ImageData(g, y);
    izgara.forEach((v, i) => {
      for (let k = 0; k < 3; k++) leke.data[i * 4 + k] = ACIK[k]! + (KOYU[k]! - ACIK[k]!) * v;
      leke.data[i * 4 + 3] = v < 0.01 ? 0 : 255 * 0.8 * v ** 0.6;
    });
    const kucuk = document.createElement("canvas");
    kucuk.width = g;
    kucuk.height = y;
    kucuk.getContext("2d")!.putImageData(leke, 0, 0);
    c.imageSmoothingQuality = "high";
    const olcek = kare.width / en;
    c.drawImage(kucuk, 0, 0, g * 8 * olcek, y * 8 * olcek);
  }, [sahne, yayilim]);
  return <canvas ref={tuval} role="img" aria-label={etiket} className="max-h-[66dvh] max-w-full self-start rounded-[8px] border border-line" />;
}
