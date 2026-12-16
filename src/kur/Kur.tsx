import { useEffect, useRef, useState, type Dispatch, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Check, Flag, House, Play, RotateCcw, Undo2, UserRound } from "lucide-react";
import { sureYaz } from "../olcum/durum";
import { yanlisTik } from "../olcum/tik";
import { useTelefon } from "../ortak/telefon";
import type { Asama, KurDurum, KurEylem, TestSonucu } from "./durum";
import "./fontlar";
import { ModulerSite } from "./ModulerSite";
import { KONULAR, RENKLER, YAZILAR, YERLESIMLER, kimlikler, type Secim, type YerlesimId } from "./secenekler";

type Ozellik = { d: KurDurum; gonder: Dispatch<KurEylem> };

const ADIMLAR: { ad: string; asamalar: Asama[] }[] = [
  { ad: "Kur", asamalar: ["kur"] },
  { ad: "Başkası denesin", asamalar: ["devret", "test"] },
  { ad: "Düzelt", asamalar: ["sonuc", "duzelt"] },
  { ad: "Önce / sonra", asamalar: ["karsilastir"] },
];

/** Etkinlik 3: siteyi kuran değil başkası dener (ders: tasarımcı kendi test deneği olmamalı). */
export function Kur({ d, gonder }: Ozellik) {
  const onay = useRef<HTMLDialogElement>(null);
  const simdiki = ADIMLAR.findIndex((a) => a.asamalar.includes(d.asama));

  // Adım değişince klavye ve ekran okuyucu yeni adımın başlığından sürsün.
  const onceki = useRef(d.asama);
  useEffect(() => {
    if (onceki.current !== d.asama) document.getElementById("kur-baslik")?.focus();
    onceki.current = d.asama;
  }, [d.asama]);

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line px-4 py-2">
        <h2 className="text-[1.15rem] font-bold">Etkinlik 3: Kendi siteni kur</h2>
        <ol aria-label="Adımlar" className="flex flex-wrap gap-x-5 gap-y-1 text-[0.9rem]">
          {ADIMLAR.map((a, i) => (
            <li key={a.ad} aria-current={i === simdiki ? "step" : undefined} className={`flex items-center gap-1.5 ${i === simdiki ? "font-semibold" : "text-muted"}`}>
              <span className={`grid size-6 place-items-center rounded-full font-mono text-[0.8rem] ${i === simdiki ? "bg-primary text-white" : i < simdiki ? "bg-primary-soft text-primary-ink" : "border border-line2"}`}>
                {i < simdiki ? <Check role="img" aria-label="Tamam" className="size-3.5" /> : i + 1}
              </span>
              {a.ad}
            </li>
          ))}
        </ol>
        {d.asama !== "kur" && d.asama !== "test" && <button type="button" className="dgm" onClick={() => onay.current?.showModal()}><RotateCcw aria-hidden />Yeni site</button>}
      </div>

      {(d.asama === "kur" || d.asama === "duzelt" || d.asama === "sonuc") && <Masa d={d} gonder={gonder} />}
      {d.asama === "devret" && <Devret d={d} gonder={gonder} />}
      {d.asama === "test" && <Test d={d} gonder={gonder} />}
      {d.asama === "karsilastir" && <Karsilastir d={d} />}

      <dialog ref={onay} aria-labelledby="bastan-baslik" className="kart m-auto w-[min(28rem,92vw)] rounded-[14px] p-5 text-text backdrop:bg-black/60">
        <h2 id="bastan-baslik" className="text-[1.05rem] font-bold">Yeni site kurulsun mu?</h2>
        <p className="mt-1 text-muted">Bu site ve test sonucu silinir. Etkinlik 2 ölçümleri kalır.</p>
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button type="button" className="dgm" onClick={() => onay.current?.close()}>Vazgeç</button>
          <button type="button" className="dgm dgm-ana" onClick={() => { onay.current?.close(); gonder({ tip: "bastan" }); }}>Sil ve yeniden kur</button>
        </div>
      </dialog>
    </main>
  );
}

const Baslik = ({ children }: { children: ReactNode }) => <h3 id="kur-baslik" tabIndex={-1} className="text-[1.15rem] font-bold outline-none">{children}</h3>;

/** Solda seçimler ya da test sonucu, sağda canlı önizleme */
function Masa({ d, gonder }: Ozellik) {
  const { secim } = d;
  const sec = (s: Partial<Secim>) => gonder({ tip: "sec", secim: s });
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 p-3 min-[900px]:grid min-[900px]:grid-cols-[23rem_minmax(0,1fr)]">
      <div className="kart flex min-h-0 flex-col gap-4 overflow-y-auto p-4 [@media(max-height:850px)]:gap-2.5 [@media(max-height:850px)]:py-3">
        {d.asama === "sonuc" ? (
          <>
            <div>
              <Baslik>Bilgisayarı siteyi kurana geri ver</Baslik>
              <p className="mt-1 text-muted">Kurana: sitende "{KONULAR[secim.konu].gorev}" görevi denendi.</p>
            </div>
            <Sonuc test={d.test!} />
            <p>Deneyen kişi nerede durakladı, neyi aradı? Sor, sonra tasarımını bir kez düzelt.</p>
            <button type="button" className="dgm dgm-ana mt-auto" onClick={() => gonder({ tip: "duzelt" })}>Tasarımımı düzelt<ArrowRight aria-hidden /></button>
          </>
        ) : (
          <>
            {d.asama === "kur" ? (
              <Baslik>Siteni kur</Baslik>
            ) : (
              <div>
                <Baslik>Tasarımını düzelt</Baslik>
                <p className="mt-0.5 text-[0.85rem] text-muted">İlk test: {kisaSonuc(d.test!)}. Konu sabit kalır, görev değişmesin.</p>
              </div>
            )}
            {d.asama === "kur" && (
              <Secenekler ad="Konu" sutun="grid-cols-2 min-[900px]:grid-cols-3" secili={secim.konu} sec={(konu) => sec({ konu })} kimlikler={kimlikler(KONULAR)}
                ciz={(k) => { const { Simge, ad } = KONULAR[k]; return <><Simge aria-hidden className="size-4 shrink-0" />{ad}</>; }} />
            )}
            <Secenekler ad="Yazı tipi" sutun="grid-cols-2" secili={secim.yazi} sec={(yazi) => sec({ yazi })} kimlikler={kimlikler(YAZILAR)}
              ciz={(k) => <span className="text-[1.05rem]" style={{ fontFamily: YAZILAR[k].aile }}>{YAZILAR[k].ad}</span>} />
            <Secenekler ad="Tema rengi" sutun="grid-cols-5" dikey secili={secim.renk} sec={(renk) => sec({ renk })} kimlikler={kimlikler(RENKLER)}
              ciz={(k) => <><span className="h-7 w-full rounded-[5px]" style={{ background: RENKLER[k].ana }} /><span className="text-[0.75rem]">{RENKLER[k].ad}</span></>} />
            <Secenekler ad="Sayfa yerleşimi" sutun="grid-cols-3" dikey secili={secim.yerlesim} sec={(yerlesim) => sec({ yerlesim })} kimlikler={kimlikler(YERLESIMLER)}
              ciz={(k) => <><Kroki id={k} /><span className="text-[0.85rem]">{YERLESIMLER[k].ad}</span></>} />
            <p className="text-[0.85rem] text-muted [@media(min-width:900px)_and_(max-height:850px)]:hidden">{YERLESIMLER[secim.yerlesim].aciklama}.</p>
            {d.asama === "kur" ? (
              <>
                <p className="mt-auto text-[0.9rem]"><span className="text-muted">Deneyecek kişinin görevi: </span>{KONULAR[secim.konu].gorev}</p>
                <button type="button" className="dgm dgm-ana" onClick={() => gonder({ tip: "devret" })}><UserRound aria-hidden />Sırayı başkasına ver</button>
              </>
            ) : (
              <button type="button" className="dgm dgm-ana mt-auto" onClick={() => gonder({ tip: "duzeltmeBitir" })}><Check aria-hidden />Düzeltmeyi bitir</button>
            )}
          </>
        )}
      </div>
      <section aria-label="Önizleme" inert={d.asama === "sonuc"} className="kart min-w-0 overflow-hidden max-[899px]:sticky max-[899px]:top-0 max-[899px]:z-10 max-[899px]:order-first max-[899px]:h-[44dvh] min-[900px]:min-h-0">
        <ModulerSite key={secim.konu} secim={secim} />
      </section>
    </div>
  );
}

function Secenekler<T extends string>({ ad, kimlikler, secili, sec, ciz, sutun, dikey }: { ad: string; kimlikler: T[]; secili: T; sec: (k: T) => void; ciz: (k: T) => ReactNode; sutun: string; dikey?: boolean }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 font-semibold">{ad}</legend>
      <div className={`grid gap-1.5 ${sutun}`}>
        {kimlikler.map((k) => (
          <label key={k} className={`dgm relative min-w-0 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary-ink ${dikey ? "flex-col !gap-1 !p-1.5" : "!justify-start !px-2.5"} ${k === secili ? "!border-primary-ink !bg-primary-soft font-semibold" : ""}`}>
            <input type="radio" name={ad} value={k} checked={k === secili} onChange={() => sec(k)} className="absolute inset-0 size-full cursor-pointer opacity-0" />
            {ciz(k)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Yerleşimin küçük krokisi: dolu alan menü / tanıtım, açık alan içerik */
function Kroki({ id }: { id: YerlesimId }) {
  const dolu = { fill: "var(--primary-ink)" }, acik = { fill: "var(--line2)" };
  return (
    <svg viewBox="0 0 48 32" className="h-10 w-full" aria-hidden>
      {id === "vitrin" && <><rect {...acik} x="2" y="1" width="44" height="3" /><rect {...dolu} x="2" y="6" width="44" height="11" />{[2, 17.5, 33].map((x) => <rect key={x} {...acik} x={x} y="19" width="13" height="12" />)}</>}
      {id === "yan" && <><rect {...dolu} x="2" y="1" width="11" height="30" />{[1, 11.5, 22].map((y) => <rect key={y} {...acik} x="16" y={y} width="30" height="9" />)}</>}
      {id === "akis" && <><rect {...dolu} x="14" y="1" width="20" height="3" /><rect {...acik} x="14" y="6" width="20" height="14" /><rect {...acik} x="14" y="22" width="20" height="9" /></>}
    </svg>
  );
}

function Devret({ d, gonder }: Ozellik) {
  const telefon = useTelefon();
  return (
    <div className="grid flex-1 place-items-center p-4">
      <div className="w-full max-w-[38rem]">
        {d.yarim && <p role="status" className="mb-4 font-medium text-warn">Önceki deneme yarıda kaldı ve sayılmadı. Yeniden başlat.</p>}
        <h3 id="kur-baslik" tabIndex={-1} className="text-[1.8rem] font-bold leading-tight outline-none">Yerini başka birine bırak</h3>
        <p className="mt-2 text-[1.05rem]">Siteyi kuran, her şeyin yerini zaten biliyor. Kendi denerse sorunları göremez.</p>
        <div className="kart mt-5 p-4">
          <p className="text-muted">Deneyecek kişiye</p>
          <p className="mt-1 text-[1.25rem] font-semibold">{KONULAR[d.secim.konu].gorev}</p>
          <p className="mt-2">{telefon ? "Telefonda ölçüm yapılmaz; siteyi yine de deneyebilirsin." : "Başlatınca süre işler, yanlış tıklamalar sayılır. Ölçülen sen değilsin, tasarım."}</p>
          <button type="button" className="dgm dgm-ana mt-4 w-full" onClick={() => gonder({ tip: "testBaslat", simdi: Date.now(), olculur: !telefon })}><Play aria-hidden />Siteyi ben kurmadım, başlat</button>
        </div>
        <button type="button" className="dgm mt-3" onClick={() => gonder({ tip: "kurmayaDon" })}><Undo2 aria-hidden />Kurmaya dön</button>
      </div>
    </div>
  );
}

function Test({ d, gonder }: Ozellik) {
  const { basi, olculur } = d.suren!;
  const [simdi, setSimdi] = useState(basi);
  useEffect(() => {
    const t = setInterval(() => setSimdi(Date.now()), 250);
    return () => clearInterval(t);
  }, []);
  const bitir = (bitti: boolean) => gonder({ tip: "testBitir", simdi: Date.now(), bitti });
  return (
    <>
      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line bg-surface px-4 py-2">
        <h3 id="kur-baslik" tabIndex={-1} className="min-w-0 flex-1 basis-60 text-[1.05rem] font-semibold outline-none"><span className="font-normal text-muted">Görevin: </span>{KONULAR[d.secim.konu].gorev}</h3>
        {olculur ? <p className="font-mono text-[1.4rem] font-semibold leading-none" aria-label="Görev süresi" data-test="kur-sure">{sureYaz(Math.max(0, simdi - basi))}</p> : <p className="text-muted">Ölçülmüyor</p>}
        <button type="button" className="dgm" onClick={() => bitir(false)}><Flag aria-hidden />Görevi bırak</button>
      </div>
      <div className="min-h-[70dvh] flex-1 min-[900px]:min-h-0" data-test="kur-site" onClick={(e) => gonder({ tip: "tik", yanlis: yanlisTik(e.target as Element) })}>
        <ModulerSite secim={d.secim} gorevde tamam={() => bitir(true)} />
      </div>
    </>
  );
}

const kisaSonuc = (t: TestSonucu) =>
  `${t.bitti ? "görev tamamlandı" : "görev bırakıldı"}, ${t.sureMs === null ? "süre ve yanlış tıklama ölçülmedi" : `${sureYaz(t.sureMs)} süre, ${t.yanlis} yanlış tıklama`}`;

function Sonuc({ test }: { test: TestSonucu }) {
  return (
    <div data-test="kur-sonuc">
      <p className={`font-semibold ${test.bitti ? "text-pos" : "text-neg"}`}>{test.bitti ? "Görev tamamlandı" : "Görev bırakıldı"}</p>
      <dl className="mt-2 grid grid-cols-2 gap-3">
        {[["Süre", test.sureMs === null ? null : sureYaz(test.sureMs)], ["Yanlış tıklama", test.yanlis]].map(([ad, deger]) => (
          <div key={ad} className="flex flex-col-reverse justify-end rounded-[8px] bg-surface2 p-3">
            <dt className="text-[0.85rem] text-muted">{ad}</dt>
            <dd className={deger === null ? "text-[1.1rem] font-semibold" : "font-mono text-[2rem] font-semibold leading-tight"}>{deger ?? "Ölçülmedi"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Karsilastir({ d }: { d: KurDurum }) {
  const git = useNavigate();
  const ilk = d.ilk!;
  const satirlar = [
    { ad: "Yazı tipi", once: YAZILAR[ilk.yazi].ad, sonra: YAZILAR[d.secim.yazi].ad },
    { ad: "Tema rengi", once: RENKLER[ilk.renk].ad, sonra: RENKLER[d.secim.renk].ad },
    { ad: "Sayfa yerleşimi", once: YERLESIMLER[ilk.yerlesim].ad, sonra: YERLESIMLER[d.secim.yerlesim].ad },
  ];
  const degisen = satirlar.filter((s) => s.once !== s.sonra).length;
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3">
      <div className="px-1">
        <Baslik>{degisen === 0 ? "Tasarımını değiştirmedin" : `${degisen} seçimini değiştirdin`}</Baslik>
        <p className="text-muted">İlk test: {kisaSonuc(d.test!)}. Düzeltilmiş tasarım test edilmedi; işe yarayıp yaramadığını ancak yeni bir deneme gösterir.</p>
      </div>
      <div className="grid flex-1 gap-3 min-[900px]:min-h-72 min-[900px]:grid-cols-2" data-test="kur-once-sonra">
        {([["Önce", ilk], ["Sonra", d.secim]] as const).map(([ad, s]) => (
          <figure key={ad} className="kart flex min-h-0 min-w-0 flex-col overflow-hidden">
            <figcaption className="border-b border-line px-3 py-1.5 font-semibold">{ad}</figcaption>
            <div inert className="h-80 [zoom:.6] max-[899px]:h-[32rem] min-[900px]:h-auto min-[900px]:min-h-0 min-[900px]:flex-1"><ModulerSite secim={s} /></div>
          </figure>
        ))}
      </div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="kart min-w-0 overflow-x-auto">
          <table className="text-[0.95rem] [&_td]:px-4 [&_td]:py-1.5 [&_th]:px-4 [&_th]:py-1.5 [&_th]:text-left" data-test="kur-secimler">
            <thead><tr className="border-b border-line text-muted"><th className="font-medium">Seçim</th><th className="font-medium">Önce</th><th className="font-medium">Sonra</th></tr></thead>
            <tbody>
              {satirlar.map((s) => (
                <tr key={s.ad}>
                  <th scope="row" className="font-normal">{s.ad}</th>
                  <td>{s.once}</td>
                  <td className={s.once === s.sonra ? "text-muted" : "font-semibold text-primary-ink"}>{s.once === s.sonra ? "Aynı kaldı" : s.sonra}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button type="button" className="dgm dgm-ana" onClick={() => git("/")}><House aria-hidden />Etkinliklere dön</button>
      </div>
    </div>
  );
}
