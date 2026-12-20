import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, ChartColumn, RotateCcw } from "lucide-react";
import { useLab } from "../olcum/baglam";
import { TASARIM_ADI, sonlandi, sureYaz, type TasarimId } from "../olcum/durum";
import { yontemRengi } from "../ortak/Sembol";
import { KAVRAMLAR } from "../veri/kavramlar";

/** Akademik açıklama. Görev bitince kendiliğinden, istenince "Kavramlar" düğmesiyle açılır; açıkken saat durur. */
export function KavramPaneli({ id, kapat, siradaki, sonrakineGec }: { id: TasarimId; kapat: () => void; siradaki: TasarimId | null; sonrakineGec: (t: TasarimId) => void }) {
  const { d, gonder } = useLab();
  const git = useNavigate();
  const o = d.olcumler[id];
  const bitti = sonlandi(o);
  const set = KAVRAMLAR[id];
  const baslik = useRef<HTMLHeadingElement>(null);
  useEffect(() => baslik.current?.focus(), []);

  return (
    <div role="dialog" aria-label={`${TASARIM_ADI[id]}: kavramlar`} onKeyDown={(e) => e.key === "Escape" && kapat()} className="@container absolute inset-0 z-40 flex flex-col bg-surface">
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
        <div className="mx-auto max-w-7xl">
          <h3 ref={baslik} tabIndex={-1} className="text-[1.15rem] font-bold outline-none s18">{TASARIM_ADI[id]} sana ne gösterdi?</h3>
          <p className="mt-1 text-[0.95rem] s18">{set.ozet}</p>
          {bitti && (
            <dl style={yontemRengi(id)} aria-label="Senin ölçümün" className="yontem-zemin mt-3 flex flex-wrap gap-x-8 gap-y-2 rounded-[10px] px-4 py-2.5">
              <Olcu ad="Süre" deger={sureYaz(o.birikenMs)} />
              <Olcu ad="Yanlış tıklama" deger={o.yanlisTiklama} />
              <Olcu ad="Hata" deger={o.hatalar.length} />
              {o.memnuniyet !== null && <Olcu ad="Memnuniyet" deger={`${o.memnuniyet}/5`} />}
            </dl>
          )}
          <dl className="mt-3 grid gap-3 @3xl:grid-cols-2 @6xl:grid-cols-3">
            {set.kavramlar.map((k) => (
              <div key={k.ad} className="flex flex-col rounded-[10px] border border-line bg-surface2 p-3">
                <dt className="text-[1.05rem] font-semibold s18">{k.ad}</dt>
                <dd className="mb-2 mt-0.5 text-[0.88rem]">{k.aciklama}</dd>
                <dd style={yontemRengi(id)} className="yontem-zemin mt-auto rounded-[8px] px-2.5 py-1.5 text-[0.84rem] s12"><span className="font-semibold">Arayüzde: </span>{k.arayuzde}</dd>
              </div>
            ))}
            {/* Beş kavramda boş kalan altıncı hücreyi doldurur, altı kavramda kendi satırını alır */}
            <div className={`rounded-[10px] border border-primary-ink bg-primary-soft p-3 ${set.kavramlar.length % 6 ? "" : "col-span-full"}`}>
              <dt className="text-[1.05rem] font-semibold s18">Tartışma</dt>
              <dd className="mt-0.5 text-[0.95rem] s18">{set.soru}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="flex flex-wrap justify-end gap-2 border-t border-line px-4 py-3">
        {bitti && <button type="button" className="dgm" onClick={() => { gonder({ tip: "yenidenDene", id }); kapat(); }}><RotateCcw aria-hidden />Yeniden dene</button>}
        <button type="button" className="dgm" onClick={kapat}>{bitti ? "Sitede serbest gez" : "Siteye dön"}</button>
        {bitti && (siradaki ? (
          <button type="button" className="dgm dgm-ana" onClick={() => sonrakineGec(siradaki)}>Sıradaki: {TASARIM_ADI[siradaki]}<ArrowRight aria-hidden /></button>
        ) : (
          <button type="button" className="dgm dgm-ana" onClick={() => git("/sonuclar")}><ChartColumn aria-hidden />Sonuçları göster</button>
        ))}
      </div>
    </div>
  );
}

const Olcu = ({ ad, deger }: { ad: string; deger: string | number }) => (
  <div className="flex flex-col-reverse"><dt className="text-[0.8rem] text-muted s12">{ad}</dt><dd className="text-[1.5rem] font-bold leading-tight tabular-nums s18">{deger}</dd></div>
);
