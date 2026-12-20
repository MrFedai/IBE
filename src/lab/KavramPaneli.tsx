import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, ChartColumn, RotateCcw } from "lucide-react";
import { useLab } from "../olcum/baglam";
import { TASARIM_ADI, sonlandi, sureYaz, type TasarimId } from "../olcum/durum";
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
        <div className="mx-auto max-w-5xl">
          <h3 ref={baslik} tabIndex={-1} className="text-[1.15rem] font-bold outline-none s18">{TASARIM_ADI[id]} sana ne gösterdi?</h3>
          <p className="mt-1 text-[0.95rem] s18">{set.ozet}</p>
          {bitti && (
            <p className="mt-2 text-[0.85rem] text-muted">
              Senin ölçümün: <b className="tabular-nums text-text">{sureYaz(o.birikenMs)}</b> süre, <b className="tabular-nums text-text">{o.yanlisTiklama}</b> yanlış tıklama, <b className="tabular-nums text-text">{o.hatalar.length}</b> hata
              {o.memnuniyet !== null && <>, memnuniyet <b className="tabular-nums text-text">{o.memnuniyet}/5</b></>}
            </p>
          )}
          <dl className="mt-4 grid gap-x-8 gap-y-4 @3xl:grid-cols-2">
            {set.kavramlar.map((k) => (
              <div key={k.ad} className="border-t border-line pt-3">
                <dt className="text-[0.98rem] font-semibold s18">{k.ad}</dt>
                <dd className="mt-0.5 text-[0.88rem]">{k.aciklama}</dd>
                <dd className="mt-1 text-[0.84rem] text-muted s12"><span className="font-medium text-text">Arayüzde: </span>{k.arayuzde}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 rounded-[10px] bg-surface2 p-3 text-[0.92rem] s18"><b className="font-semibold">Tartışma: </b>{set.soru}</p>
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
