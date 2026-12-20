import { useState } from "react";
import { useNavigate } from "react-router";
import { UserPlus } from "lucide-react";
import { GozSonuclari } from "../goz/GozSonuclari";
import { useLab } from "../olcum/baglam";
import { TASARIMLAR, TASARIM_ADI, ozetle, sonlandi, sureYaz, type Olcum, type Ozet, type TasarimId } from "../olcum/durum";
import { Sembol, yontemRengi } from "../ortak/Sembol";
import { BoyutSorusu } from "./BoyutSorusu";
import { AdimGrafigi, CubukGrafik } from "./Grafikler";

const sayi = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 1 });
const yuzde = (n: number) => `%${Math.round(n * 100)}`;

type SayiAlani = { [K in keyof Ozet]: Ozet[K] extends number | null ? K : never }[keyof Ozet];
/** `boyut`: Hafta 12 kullanılabilirlik ölçütü (etkinlik, verimlilik, memnuniyet); `tanim`: README "Ölçümler" */
const OLCUTLER: { alan: SayiAlani; ad: string; yon: string; yaz: (n: number) => string; enCok?: number; boyut: string; tanim: string }[] = [
  { alan: "sure", ad: "Görev süresi", yon: "kısa iyi", yaz: sureYaz, boyut: "Verimlilik", tanim: "Başlatmadan siparişin tamamlanmasına; duraklatmalar sayılmaz." },
  { alan: "yanlisTiklama", ad: "Yanlış tıklama", yon: "az iyi", yaz: sayi, boyut: "Verimlilik", tanim: "Tıklanamayan yere ya da göreve götürmeyen öğeye tıklama; üç sitede aynı kural." },
  { alan: "hata", ad: "Hata sayısı", yon: "az iyi", yaz: sayi, boyut: "Etkinlik", tanim: "Ekranda beliren her hata iletisi, nedeniyle birlikte." },
  { alan: "memnuniyet", ad: "Memnuniyet", yon: "5 üzerinden", yaz: sayi, enCok: 5, boyut: "Memnuniyet", tanim: "Görev sonunda verilen 1–5 puan." },
  { alan: "tamamlamaOrani", ad: "Görev tamamlama", yon: "yüksek iyi", yaz: yuzde, enCok: 1, boyut: "Etkinlik", tanim: "Tamamlayan / deneyen; bırakılan görev de deneme sayılır." },
  { alan: "geriBildirim", ad: "Geri bildirim", yon: "katılım ölçüsü", yaz: sayi, boyut: "Katılım", tanim: "Şelale'de talep, Spiral'de prototip görüşü, Çevik'te geri bildirim." },
];

export function Sonuclar() {
  const { d, gonder } = useLab();
  const git = useNavigate();
  const kayitlar = [...d.gecmis, { no: d.katilimciNo, olcumler: d.olcumler, boyut: d.boyut }];
  const [secim, setSecim] = useState<number | "hepsi">(d.katilimciNo);
  const secili = kayitlar.find((k) => k.no === secim);
  const kapsam = secili ? [secili] : kayitlar;

  const olcumler = (t: TasarimId): Olcum[] => kapsam.map((k) => k.olcumler[t]);
  const ozet = Object.fromEntries(TASARIMLAR.map((t) => [t, ozetle(olcumler(t))])) as Record<TasarimId, Ozet>;
  /** Değeri olmayan hücre: denenip hiç bitmeyen görevin süresi ölçüldü ama "Tamamlanmadı"; grafik ve tablo aynı yazar */
  const bosYazi = (alan: keyof Ozet, t: TasarimId) => (alan === "sure" && ozet[t].deneyen > 0 ? "Tamamlanmadı" : "Ölçülmedi");
  const olculen = TASARIMLAR.filter((t) => ozet[t].deneyen > 0).length;
  const simdikiOlculdu = TASARIMLAR.some((t) => sonlandi(d.olcumler[t]));

  return (
    <main className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3">
      <div className="flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <h2 className="text-[1.25rem] font-bold s18">Kullanılabilirlik sonuçları</h2>
          <p className="text-[0.85rem] text-muted">
            {olculen === 0 ? "Henüz ölçüm yok. Bir görevi bitirince değerler burada görünür." : olculen < 3 ? `${olculen}/3 tasarım ölçüldü. Yalnız gerçek ölçümler gösterilir, boşluklar doldurulmaz.` : "Bütün değerler bu cihazda yapılan gerçek ölçümlerdir."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 text-[0.85rem] s18">
            Göster
            <select className="dgm" value={String(secim)} onChange={(e) => setSecim(e.target.value === "hepsi" ? "hepsi" : Number(e.target.value))}>
              {kayitlar.map((k) => <option key={k.no} value={k.no}>Katılımcı {k.no}{k.no === d.katilimciNo ? " (şimdiki)" : ""}</option>)}
              {kayitlar.length > 1 && <option value="hepsi">Bütün katılımcılar, ortalama</option>}
            </select>
          </label>
          {simdikiOlculdu && (
            <button type="button" className="dgm" onClick={() => { gonder({ tip: "yeniKatilimci", simdi: Date.now() }); git("/tasarimlar"); }}><UserPlus aria-hidden />Yeni katılımcı</button>
          )}
        </div>
      </div>

      <BoyutSorusu secili={secili ?? null} kayitlar={kayitlar} />

      <div className="grid flex-1 gap-3 min-[1200px]:grid-cols-[1.5fr_1fr] sunum:grid-cols-1">
        <div className="flex min-w-0 flex-col gap-3">
          {olculen === 0 ? <BosSonuc /> : <>
          <div className="grid flex-1 gap-3 min-[600px]:grid-cols-2 [@media(min-width:900px)_and_(max-height:950px)]:grid-cols-3 sunum:grid-cols-2">
            {OLCUTLER.map((m) => (
              <CubukGrafik key={m.alan} baslik={m.ad} yon={m.yon} yaz={m.yaz} enCok={m.enCok} bos={(t) => bosYazi(m.alan, t)} degerler={{ selale: ozet.selale[m.alan], spiral: ozet.spiral[m.alan], cevik: ozet.cevik[m.alan] }} />
            ))}
          </div>
          <div className="kart overflow-x-auto">
            <table className="w-full text-[0.9rem] [&_td]:px-4 [&_td]:py-2 [&_th]:px-4 [&_th]:py-2 [&_th]:text-left" data-test="sonuc-tablosu">
              <thead>
                <tr className="border-b border-line">
                  <th className="font-medium text-muted">Ölçüt</th>
                  {TASARIMLAR.map((t) => <th key={t} style={yontemRengi(t)} className="yontem-zemin"><span className="flex items-center gap-2 font-semibold s18"><Sembol id={t} className="size-5" />{TASARIM_ADI[t]}</span></th>)}
                </tr>
              </thead>
              <tbody className="[&_tr+tr]:border-t [&_tr+tr]:border-line">
                {OLCUTLER.map((m) => (
                  <tr key={m.alan}>
                    <th scope="row" className="font-normal">{m.ad}</th>
                    {TASARIMLAR.map((t) => {
                      const v = ozet[t][m.alan];
                      return <td key={t} className={v === null ? "text-muted s18" : "tabular-nums font-semibold s18"}>{v === null ? bosYazi(m.alan, t) : `${m.yaz(v)}${m.alan === "memnuniyet" ? " / 5" : ""}`}</td>;
                    })}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="font-normal">Görev başarısı</th>
                  {TASARIMLAR.map((t) => <td key={t} className={`s18 ${ozet[t].deneyen ? "" : "text-muted"}`}>{ozet[t].deneyen === 0 ? "Ölçülmedi" : `${ozet[t].deneyen} denemede ${ozet[t].tamamlayan} tamam, ${sayi(ozet[t].adim ?? 0)}/6 adım`}</td>)}
                </tr>
              </tbody>
            </table>
          </div>
          </>}
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          {olculen > 0 && secili && <AdimGrafigi olcumler={secili.olcumler} />}
          {olculen > 0 && <Takilmalar olcumler={olcumler} />}
          <section className="kart p-3 text-[0.83rem] s12">
            <h3 className="font-semibold s18">Sonuçları okurken</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-muted">
              <li>Yanlış tıklama: tıklanamayan yere ya da göreve götürmeyen öğeye tıklama. Kural üç sitede aynı.</li>
              <li>Süre, duraklatmaları saymaz; yarım kalan görev ortalamaya girmez.</li>
              <li>Spiral'in süresine üç değerlendirme kapısı da girer: fark yalnız arayüzden değil, sürecin yükünden de gelir.</li>
              <li>Aynı görev üç kez yapıldığı için öğrenme etkisi var. Önerilen sıra bu yüzden katılımcıya göre değişir.</li>
              <li>Az sayıda katılımcı eğilim gösterir, kanıt sayılmaz. Arayüzler de yöntemin tipik sonucunu canlandırır; aynı yöntemle daha iyisi de daha kötüsü de çıkabilir.</li>
            </ul>
          </section>
        </div>
      </div>

      <GozSonuclari />
    </main>
  );
}

/** Hiç ölçüm yokken 6 ölçüt × 3 tasarım "Ölçülmedi" yerine: grafiklerin yerinde her ölçütün ne olduğu yazar, değer uydurulmaz */
function BosSonuc() {
  return (
    <div className="flex flex-1 flex-col gap-3" data-test="sonuc-bos">
      <p className="px-1 text-[0.9rem] text-muted s18">Bir görev bitince her kutuda üç tasarımın değeri yan yana çizilir. Ölçülmeyen değer uydurulmaz.</p>
      <ul aria-label="Ölçülecekler" className="grid flex-1 gap-3 min-[600px]:grid-cols-2 [@media(min-width:900px)_and_(max-height:950px)]:grid-cols-3 sunum:grid-cols-2">
        {OLCUTLER.map((m) => (
          <li key={m.alan} className="kart flex min-w-0 flex-col gap-2 p-3">
            <p className="flex items-baseline justify-between gap-2">
              <span className="font-semibold s18">{m.ad}</span>
              <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[0.75rem] font-medium text-primary-ink s12">{m.boyut}</span>
            </p>
            <p className="text-[0.85rem] s18">{m.tanim}</p>
            <p className="mt-auto text-[0.75rem] text-muted s12">{m.yon}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Hata nedenlerinin en sık görülenleri, tasarım başına */
function Takilmalar({ olcumler }: { olcumler: (t: TasarimId) => Olcum[] }) {
  return (
    <section className="kart flex-1 p-3">
      <h3 className="font-semibold s18">Nerede takılındı?</h3>
      <div className="mt-2 space-y-3">
        {TASARIMLAR.map((t) => {
          const denenen = olcumler(t).filter(sonlandi);
          const say = new Map<string, number>();
          denenen.flatMap((o) => o.hatalar).forEach((h) => say.set(h, (say.get(h) ?? 0) + 1));
          const liste = [...say].sort((a, b) => b[1] - a[1]).slice(0, 4);
          return (
            <div key={t}>
              <p className="flex items-center gap-2 text-[0.88rem] font-medium s18"><Sembol id={t} className="size-4" />{TASARIM_ADI[t]}</p>
              {liste.length === 0 ? (
                <p className="text-[0.83rem] text-muted s12">{denenen.length ? "Hata iletisi görülmedi." : "Ölçülmedi."}</p>
              ) : (
                <ul className="text-[0.83rem] s12">
                  {liste.map(([h, n]) => <li key={h} className="flex justify-between gap-3"><span>{h}</span><span className="shrink-0 tabular-nums text-muted">{n} kez</span></li>)}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
