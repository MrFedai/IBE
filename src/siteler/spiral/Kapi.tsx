import { useEffect, useRef, useState } from "react";
import { ArrowRight, RotateCcw, TriangleAlert } from "lucide-react";
import { useSite } from "../../olcum/baglam";
import { Prototip } from "./Prototip";
import { Sarmal } from "./Sarmal";
import {
  GORUSLER, OZELLIKLER, RISKLER, RISK_ADI, SECENEKLER, SEVIYE_ADI, gorusUygula, kararUygula, seviye, yuksekRiskler,
  type Gorus, type Proje, type Secenek,
} from "./risk";

type Asama = "risk" | "prototip" | "karar";
const TUR_PAYI: Record<Asama, number> = { risk: 0.35, prototip: 0.65, karar: 0.9 };

/** Değerlendirme kapısı: talep → risk analizi → prototip → müşteri görüşü → Git / Gitme */
export function Kapi({ dongu, proje, urunAdi, git, projeyiGuncelle }: {
  dongu: 1 | 2 | 3;
  proje: Proje;
  urunAdi: string;
  git: () => void;
  projeyiGuncelle: (p: Proje) => void;
}) {
  const { geriBildirim } = useSite();
  const ozellik = OZELLIKLER[dongu - 1];
  const [baslangic] = useState(proje); // yeniden değerlendirmede dönülecek an
  const [asama, setAsama] = useState<Asama>("risk");
  const [secenek, setSecenek] = useState<Secenek | null>(null);
  const [gorus, setGorus] = useState<Gorus | null>(null);
  const baslik = useRef<HTMLHeadingElement>(null);
  useEffect(() => baslik.current?.focus(), [asama]);

  const kararVer = () => {
    if (!secenek) return;
    projeyiGuncelle(kararUygula(baslangic, ozellik, secenek));
    setAsama(secenek === "ertele" ? "karar" : "prototip");
  };
  const gorusVer = (g: Gorus) => {
    setGorus(g);
    geriBildirim(`${ozellik.ad} prototipi: ${GORUSLER.find((x) => x.id === g)!.ad}`);
    projeyiGuncelle(gorusUygula(proje, g));
    setAsama("karar");
  };
  const yeniden = () => {
    projeyiGuncelle(baslangic);
    setSecenek(null);
    setGorus(null);
    setAsama("risk");
  };
  const yuksek = yuksekRiskler(proje);

  return (
    <div role="dialog" aria-label={`Değerlendirme kapısı, döngü ${dongu}`} data-test="spiral-kapi" className="absolute inset-0 z-20 overflow-y-auto bg-[var(--sp-zemin)] p-4 @4xl:p-8">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center gap-4">
          <Sarmal tur={dongu - 1 + TUR_PAYI[asama]} className="w-[42%] max-w-72 shrink-0" />
          <div>
            <p className="text-[0.78rem] font-semibold text-[var(--sp-vurgu)]">Döngü {dongu} / 3</p>
            <h2 ref={baslik} tabIndex={-1} className="text-[1.15rem] font-bold leading-tight outline-none">
              {asama === "risk" ? `Yeni talep: ${ozellik.ad}` : asama === "prototip" ? "Prototipi dene" : "Git / Gitme kararı"}
            </h2>
            <p className="mt-1 text-[0.82rem] text-[var(--sp-soluk)]">
              {asama === "risk" ? `Müşteri: “${ozellik.talep}”` : asama === "prototip" ? `${ozellik.ad}, ${ozellik.secenekler[secenek!].ad.toLocaleLowerCase("tr")}` : "Riskler güncellendi. Projeye devam edilsin mi?"}
            </p>
          </div>
        </div>

        {asama === "risk" && (
          <>
            <div role="radiogroup" aria-label="Talebe karar" className="mt-4 grid gap-2 @4xl:grid-cols-3">
              {SECENEKLER.map((s) => {
                const { ad, aciklama, etki } = ozellik.secenekler[s];
                const sonra = kararUygula(baslangic, ozellik, s);
                const degisen = RISKLER.filter((r) => sonra.riskler[r] !== baslangic.riskler[r]);
                return (
                  <label key={s} className={`sp-kart block p-3 ${secenek === s ? "!border-[var(--sp-vurgu)] !bg-[var(--sp-vurgu-acik)]" : ""}`}>
                    <span className="flex items-baseline justify-between gap-2 @4xl:flex-col @4xl:gap-0">
                      <span className="font-bold">
                        <input type="radio" name={`sp-karar-${dongu}`} className="mr-2 accent-[var(--sp-vurgu)]" checked={secenek === s} onChange={() => setSecenek(s)} />
                        {ad}
                      </span>
                      <span className="shrink-0 font-mono text-[0.8rem]">{etki.maliyet} bin ₺ · +{etki.hafta} hafta</span>
                    </span>
                    <span className="block text-[0.78rem] text-[var(--sp-soluk)]">{aciklama}</span>
                    <span className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[0.72rem]">
                      {degisen.map((r) => {
                        const f = sonra.riskler[r] - baslangic.riskler[r];
                        return <span key={r} style={{ color: f > 0 ? "var(--sp-yuksek)" : "var(--sp-dusuk)" }}>{f > 0 ? "▲" : "▼"} {RISK_ADI[r]}</span>;
                      })}
                    </span>
                  </label>
                );
              })}
            </div>
            <button type="button" className="sp-dugme mt-4 w-full @4xl:w-auto" disabled={!secenek} onClick={kararVer}>Kararı uygula</button>
          </>
        )}

        {asama === "prototip" && secenek && secenek !== "ertele" && (
          <>
            <div className="sp-kart mt-4 border-dashed p-4">
              <Prototip id={ozellik.id} secenek={secenek} urunAdi={urunAdi} />
            </div>
            <p className="mt-4 font-semibold">Müşteri olarak görüşün?</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {GORUSLER.map((g) => <button key={g.id} type="button" className="sp-ikincil !px-2" onClick={() => gorusVer(g.id)}>{g.ad}</button>)}
            </div>
          </>
        )}

        {asama === "karar" && (
          <>
            <table className="sp-kart mt-4 w-full border-separate border-spacing-0 text-[0.82rem] [&_td]:px-3 [&_td]:py-1.5 [&_th]:px-3 [&_th]:py-1.5 [&_th]:text-left [&_tr+tr>*]:border-t [&_tr+tr>*]:border-[var(--sp-cizgi)]">
              <thead className="text-[var(--sp-soluk)]"><tr><th className="font-medium">Risk</th><th className="font-medium">Önce</th><th className="font-medium">Şimdi</th></tr></thead>
              <tbody>
                {RISKLER.map((r, i) => {
                  const o = seviye(baslangic.riskler[r]);
                  const s = seviye(proje.riskler[r]);
                  return (
                    <tr key={r} className={i === 0 ? "[&>*]:border-t [&>*]:border-[var(--sp-cizgi)]" : ""}>
                      <th scope="row" className="font-normal">{RISK_ADI[r]}</th>
                      <td style={{ color: `var(--sp-${o})` }}>{SEVIYE_ADI[o]} <span className="font-mono">{baslangic.riskler[r]}</span></td>
                      <td className="font-bold" style={{ color: `var(--sp-${s})` }}>{SEVIYE_ADI[s]} <span className="font-mono">{proje.riskler[r]}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-2 text-[0.8rem]">
              Harcanan <b className="font-mono">{proje.harcanan}/{proje.butce}</b> bin ₺ · Süre <b className="font-mono">{proje.hafta}</b> hafta
              {gorus && <> · Görüşün: <b>{GORUSLER.find((g) => g.id === gorus)!.ad}</b></>}
            </p>
            {yuksek.length > 0 && (
              <p className="mt-2 flex gap-2 rounded-md border border-[var(--sp-yuksek)] p-2 text-[0.8rem] text-[var(--sp-yuksek)]">
                <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
                Yüksek risk: {yuksek.map((r) => RISK_ADI[r]).join(", ")}. Yeniden değerlendirmek daha güvenli.
              </p>
            )}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" className="sp-ikincil flex items-center justify-center gap-2" onClick={yeniden}><RotateCcw aria-hidden className="size-4" />Yeniden değerlendir</button>
              <button type="button" className="sp-dugme flex items-center justify-center gap-2" onClick={git}>Git, devam et<ArrowRight aria-hidden className="size-4" /></button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
